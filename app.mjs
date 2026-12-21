import {runEnterprise} from "./contract.mjs";
const $ = id => document.getElementById(id);
const local = ["127.0.0.1","localhost","[::1]"].includes(location.hostname) && location.protocol === "http:";
let runtime = {cognition:false,language:false};
function setStatus(id, value, ok=false) { const el=$(id);el.textContent=value;el.classList.toggle("green",ok); }
function renderRuntime(){
  setStatus("cognition-status",runtime.cognition?"Service reachable":"Not connected",runtime.cognition);
  setStatus("language-status",runtime.language?"Model available":"Not connected",runtime.language);
  const mode=$("mode");mode.querySelector('[value="combined"]').disabled=!(runtime.cognition&&runtime.language);
  mode.querySelector('[value="perceive"]').disabled=!runtime.cognition;
  if(mode.selectedOptions[0].disabled)mode.value="enterprise";
}
async function check(){
  $("refresh").disabled=true;
  if(!local){$("runtime-label").textContent="Hosted preview · live services require the local gateway";renderRuntime();$("refresh").disabled=false;return;}
  try{
    const res=await fetch("/api/status",{cache:"no-store",signal:AbortSignal.timeout(8000)});
    if(!res.ok)throw Error("Gateway not available");
    runtime=await res.json();$("runtime-label").textContent="Local gateway · service checks complete";
  }catch{runtime={cognition:false,language:false};$("runtime-label").textContent="Local gateway unavailable · scripted mode remains available";}
  renderRuntime();$("refresh").disabled=false;
}
$("refresh").addEventListener("click",check);
$("prompt").addEventListener("input",()=>{$("count").textContent=$("prompt").value.length+" / 1000";});
$("prompt").dispatchEvent(new Event("input"));
$("run").addEventListener("click",async()=>{
  const mode=$("mode").value,text=$("prompt").value;
  $("run").disabled=true;$("output-badge").textContent="Running";$("output").textContent="Running test…";
  try{
    if(!text.trim()||text.length>1000)throw Error("Enter between 1 and 1,000 characters.");
    let data;
    if(mode==="enterprise"){
      data=runEnterprise({version:"kinora.enterprise/1",scenario:"communication-practice",user_text:text});
      data.provenance="Scripted browser contract; no model call";
    }else{
      if(!local)throw Error("Live mode requires the local gateway.");
      const res=await fetch("/api/run",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mode,text}),signal:AbortSignal.timeout(65000)});
      data=await res.json();if(!res.ok)throw Error(data.error||"Runtime request failed");
    }
    $("output").textContent=JSON.stringify(data,null,2);$("output-badge").textContent=mode==="enterprise"?"Scripted":"Local service";
  }catch(e){$("output").textContent=e.message;$("output-badge").textContent="Error";}
  finally{$("run").disabled=false;}
});
check();
