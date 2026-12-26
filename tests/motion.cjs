// Offline integration check, not a reusable scene. Use an existing Node project via NODE_PATH.
const {buildSync} = require("esbuild");
const {chromium} = require("playwright-core");
const {createHash} = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const kit = "sources/loerstudio/remotion-motion-graphics/src";
const out = path.join(root, ".work", "frames");
fs.mkdirSync(out, {recursive: true});
const code = buildSync({
  stdin: {loader:"tsx", resolveDir:root, contents:`
    import React from "react";
    import {createRoot} from "react-dom/client";
    import {Player} from "@remotion/player";
    import {PunchCamera} from "./${kit}/Camera";
    import {KineticCaptions} from "./${kit}/Captions";
    import {Versus} from "./${kit}/Explainers";
    const ref=React.createRef();
    const captions=["少","一次","转机"].map((text,i)=>({
      text, startMs: i*750,endMs:(i+1)*750,timestampMs:null,confidence:null
    }));
    function Fixture(){
      return <PunchCamera beats={[{at:0,scale:1},{at:20,scale:1.06}]}>
        <Versus leftTitle="原方案" rightTitle="新方案" left={["两次转机"]} right={["一次转机"]} durationInFrames={90}/>
        <KineticCaptions captions={captions} accent={["一次"]}/>
      </PunchCamera>
    }
    window.position = n => ref.current?.seekTo(n);
    window.at = () => ref.current?.getCurrentFrame();
    createRoot(document.getElementById("scene")).render(
      <Player ref={ref} component={Fixture} durationInFrames={90} fps={30}
        compositionWidth={720} compositionHeight={1280} style={{width:720,height:1280}}/>
    );
  `}, bundle:true, write:false, define:{"process.env.NODE_ENV":'"production"'},
  nodePaths:(process.env.NODE_PATH||"").split(path.delimiter).filter(Boolean)
}).outputFiles[0].text;
(async()=>{
  const browser = await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true});
  try {
    const errors=[];
    const p=await browser.newPage({viewport:{width:720,height:1280}});
    p.on("pageerror", e=>errors.push(e.message));
    await p.route("**/*",r=>r.abort());
    await p.setContent('<body style="margin:0;background:#0a0a0a"><div id="scene"></div>');
    await p.addScriptTag({content:code});
    await p.waitForFunction(()=>window.at?.()===0,null,{timeout:10000});
    const hashes=[];
    for(const n of [10,24,45,73,24]){
      await p.evaluate(f=>window.position(f),n);
      await p.waitForFunction(f=>window.at()===f,n,{timeout:5000});
      await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
      const text=await p.locator("#scene").innerText();
      if(!text.includes("方案"))throw Error("Missing card at "+n+" "+text);
      if(n===24&&!text.includes("一次"))throw Error("Missing caption");
      const img=await p.screenshot({path:path.join(out,n+".png")});
      hashes.push(createHash("sha256").update(img).digest("hex"));
    }
    if(errors.length || hashes[1]!==hashes[4] || new Set(hashes).size!==4)
      throw Error("Frame check failed "+JSON.stringify({errors,hashes}));
    console.log("PASS: 4 distinct frames, repeated seek to frame 24 identical.");
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
