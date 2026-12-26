// Isolated adapter for the pinned HTML components. No network requests from the page.
const fs = require("node:fs");
const path = require("node:path");
const {spawnSync} = require("node:child_process");
const {createHash} = require("node:crypto");
const {items} = require("../references/catalog.json");
const lock = require("../references/upstream.lock.json");
const root = path.resolve(__dirname,"..");
const video = process.argv.includes("--video");
const [query,custom,...unknown] = process.argv.slice(2).filter(v=>v!=="--video");
const item = items.find(a=>a.id===query && a.files[0]?.endsWith(".html"));

async function encode(p, folder, id){
  const fps = 30;
  const frames = await p.evaluate(fps=>Math.ceil(Object.values(window.__timelines)[0].duration()*fps),fps);
  if (!(frames>0 && frames<=fps*30)) throw Error("源时间线无效或超过 30 秒预览范围");
  for(let n=0;n<frames;n++){
    await p.evaluate(t=>Object.values(window.__timelines)[0].seek(t,false) && true,n/fps);
    await p.screenshot({path:path.join(folder,String(n).padStart(4,"0")+".png")});
  }
  const target = path.join(folder,id+".mp4");
  const run = spawnSync("ffmpeg",["-v","error","-nostdin","-n","-framerate",String(fps),
    "-i",path.join(folder,"%04d.png"),"-an","-c:v","libx264","-crf","15",
    "-pix_fmt","yuv420p","-movflags","+faststart",target],{stdio:"inherit"});
  if(run.error)throw run.error;
  if(run.status!==0) throw Error("FFmpeg 编码失败");
  console.log(target);
}
async function preview(browser, folder) {
  const p = await browser.newPage({viewport:{width:1920,height:1080}});
  try {
    const errors = [];
    p.on("pageerror",e=>errors.push(e.message));
    await p.route("**/*",route=>route.abort());
    await p.setContent('<body style="margin:0"></body>');
    await p.addScriptTag({path:require.resolve("gsap/dist/gsap.min.js")});
    const raw = fs.readFileSync(path.join(root,item.files[0]));
    if(createHash("sha256").update(raw).digest("hex")!==lock[item.files[0]].sha256) throw Error("组件哈希不一致");
    const html = raw.toString("utf8");
    const typing = item.id==="typewriter";
    const text = custom;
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
      if(!line) throw Error("缺少打字机原时间线");
      await p.addScriptTag({content:"{const tl=gsap.timeline({paused:true}),startTime=0;\n"+
        line+"\nwindow.__timelines={typewriter:tl};}"});
    }
    if(errors.length) throw Error(errors.join("; "));
    if(typing){
      const fits = await p.evaluate(()=>{
        window.__timelines.typewriter.seek(1.21,false);
        const word=document.querySelector(".hf-catalog-typewriter span");
        const box=word.getBoundingClientRect();
        return word.scrollWidth<=word.clientWidth && box.left>=0 && box.right<=innerWidth;
      });
      if(!fits) throw Error("文案已溢出，缩短文案或在原宿主调整版面");
    }
    if(video) await encode(p,folder,item.id);
    else {
      for(const frac of (item.id==="paper-collage" ? [0.11,0.25,0.85] : [0.11,0.47,0.85])){
        await p.evaluate(t=>{
          const tl=Object.values(window.__timelines)[0];
          tl.seek(t*tl.duration(),false);
        },frac);
        await p.screenshot({path:path.join(folder,Math.round(frac*100)+".png")});
      }
      console.log(folder);
    }
    if(errors.length) throw Error(errors.join("; "));
  } finally {await p.close()}
}

(async()=>{
  if(!item || unknown.length || (custom!==undefined && query!=="typewriter"))
    throw Error('用法 node scripts/preview.cjs 组件ID [打字机文案] [--video]');
  if(query==="typewriter" && !custom?.trim()) throw Error("请提供打字机文案");
  let chromium;
  try {
    chromium=require("playwright-core").chromium;
    require.resolve("gsap/dist/gsap.min.js");
  } catch {throw Error("预览依赖缺失，请在 Skill 目录执行 npm install --prefix scripts --ignore-scripts --no-package-lock");}
  if(!process.env.CHROME_BIN) throw Error("请将 CHROME_BIN 指向本机 Chromium 可执行文件");
  const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
  try {
    const out=path.resolve("out");
    fs.mkdirSync(out,{recursive:true});
    await preview(browser,fs.mkdtempSync(path.join(out,item.id+"-")));
  } finally {await browser.close()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
