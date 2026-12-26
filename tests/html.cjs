// Minimal isolated test host. Run only after reviewing and verifying upstream HTML.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const {spawnSync} = require("node:child_process");
const {createHash} = require("node:crypto");
const {chromium} = require("playwright-core");
const assets = require("../catalog/assets.json");
const lock = require("../catalog/upstream.lock.json");
const video = process.argv.includes("--video");
const [query,custom] = process.argv.slice(2).filter(v=>v!=="--video");
const text = custom || "如何用 AI 做旅行规划？";
assert.ok(!video || query, "Select one component to preview");
assert.ok(!custom || query==="typewriter", "Only typewriter accepts a text argument");
const root = path.resolve(__dirname,"..");
const out = path.join(root,".work","html");
fs.mkdirSync(out,{recursive:true});
async function encode(p, id){
  const folder = fs.mkdtempSync(path.join(out,id+"-"));
  const fps = 30;
  const frames = await p.evaluate(fps=>Math.ceil(Object.values(window.__timelines)[0].duration()*fps),fps);
  assert.ok(frames>0 && frames<=fps*30);
  for(let n=0;n<frames;n++){
    await p.evaluate(t=>Object.values(window.__timelines)[0].seek(t,false) && true,n/fps);
    await p.screenshot({path:path.join(folder,String(n).padStart(4,"0")+".png")});
  }
  const target = path.join(folder,id+".mp4");
  const run = spawnSync("ffmpeg",["-v","error","-nostdin","-n","-framerate",String(fps),
    "-i",path.join(folder,"%04d.png"),"-an","-c:v","libx264","-crf","15",
    "-pix_fmt","yuv420p","-movflags","+faststart",target],{stdio:"inherit"});
  if(run.error)throw run.error;
  assert.equal(run.status,0);
  console.log(target);
}
async function check(browser, item) {
  const p = await browser.newPage({viewport:{width:1920,height:1080}});
  try {
    const errors = [];
    p.on("pageerror",e=>errors.push(e.message));
    await p.route("**/*",route=>route.abort());
    await p.setContent('<body style="margin:0"></body>');
    await p.addScriptTag({path:require.resolve("gsap/dist/gsap.min.js")});
    const raw = fs.readFileSync(path.join(root,item.files[0]));
    assert.equal(createHash("sha256").update(raw).digest("hex"),lock[item.files[0]].sha256);
    const html = raw.toString("utf8");
    const typing = item.id==="typewriter";
    const scripts = await p.evaluate(({html,typing,text})=>{
      const doc = new DOMParser().parseFromString(html,"text/html");
      const fragment = typing ? doc.body : doc.querySelector("template").content;
      const scripts = [...fragment.querySelectorAll("script")];
      scripts.forEach(el=>el.remove());
      document.body.append(...fragment.childNodes);
      window.__hyperframes = {getVariables:()=>typing ?
        {text,caret:"block",tone:"ink"} : {}};
      return scripts.filter(el=>!el.src).map(el=>el.textContent);
    },{html,typing,text});
    for(const content of scripts) await p.addScriptTag({content});
    if(typing){
      // Position the bare fragment in the preview viewport without changing its CSS.
      await p.addStyleTag({content:"body{height:100vh;display:grid;place-items:center}"});
      // Use the actual upstream timeline example in the closing comment.
      const line = html.split("\n").find(s=>s.trim().startsWith("tl.fromTo("));
      assert.ok(line);
      await p.addScriptTag({content:"{const tl=gsap.timeline({paused:true}),startTime=0;\n"+
        line+"\nwindow.__timelines={typewriter:tl};}"});
    }
    const frames = [];
    // The collage holds the revealed card for the latter part of the clip.
    const times = item.id==="paper-collage" ? [0.11,0.25,0.85,0.25,0.95] : [0.11,0.47,0.85,0.47];
    for(const t of (typing ? [0.1,0.6,1.21,0.6] : times)){
      const width = await p.evaluate(({t,typing})=>{
        const tl=Object.values(window.__timelines)[0];
        tl.seek(typing?t:tl.duration()*t,false);
        const line=document.querySelector(".hf-catalog-typewriter span");
        return line && [line.clientWidth,line.scrollWidth,line.textContent];
      },{t,typing});
      if(typing) {
        assert.equal(width[2],text);
        assert.ok(t>=1.2 ? width[0]===width[1] : width[0]<width[1]);
      }
      const frame = await p.screenshot({path:path.join(out,item.id+"-"+t+".png")});
      frames.push(frame);
    }
    assert.deepEqual(errors,[]);
    assert.ok(!frames[0].equals(frames[1]) && !frames[1].equals(frames[2]),"no visible change");
    assert.ok(frames[1].equals(frames[3]),"repeat frame differs");
    if(item.id==="paper-collage") assert.ok(frames[2].equals(frames[4]),"card should hold");
    if(video) await encode(p,item.id);
    assert.deepEqual(errors,[]);
    console.log("PASS",item.id);
  } finally {await p.close()}
}
(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
  try {
    const items = assets.filter(a=>a.files[0]?.endsWith(".html") && (!query || a.id===query));
    assert.ok(items.length,"Unknown HTML component");
    for(const item of items){
      try { await check(browser,item) }
      catch(err){console.error(item.id,err.message);process.exitCode=1}
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
