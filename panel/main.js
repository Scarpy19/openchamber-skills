"use strict";(()=>{var A="openchamber.sdk";var it="data-oc-scrolling",Nt=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [${it}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${it}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${it}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${it}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function Lt(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",n=>{let s=n.target===e?t:n.target;if(!(s instanceof Element))return;s.hasAttribute("data-oc-scrolling")||s.setAttribute("data-oc-scrolling","");let a=o.get(s);a!==void 0&&clearTimeout(a),o.set(s,setTimeout(()=>{o.delete(s),s.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Un=`(${Lt.toString()})(document);`;var tr=e=>{let t=[],o=0,n=0;return{push:s=>{for(t.push(s),n+=s.length;n-o>e&&t.length>1;){let a=t.shift();n-=a?.length??0,o=0}},pull:s=>{let a=0;for(;a<s.length&&t.length>0;){let l=t[0],u=Math.min(s.length-a,l.length-o);s.set(l.subarray(o,o+u),a),a+=u,o+=u,o>=l.length&&(t.shift(),n-=l.length,o=0)}s.fill(0,a)},clear:()=>{t.length=0,o=0,n=0},get size(){return n-o}}};var sr=/^[a-z][a-z0-9-]{0,39}$/;var or=e=>Object(e)===e&&!Array.isArray(e),Pt=(e,t)=>Object.keys(e).every(o=>t.includes(o)),rr=e=>String(e)===e&&e.length>=1&&e.length<=60,nr=e=>String(e)===e&&e.length>=1&&e.length<=80,ir=e=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!or(o)||!sr.test(o.id)||!rr(o.label)||o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1||t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!Pt(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!Pt(o,["kind","id","label","value","options","disabled"])||!nr(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let s of o.options){if(!or(s)||!Pt(s,["value","label"])||!nr(s.value)||!rr(s.label)||n.has(s.value))return!1;n.add(s.value)}if(!n.has(o.value))return!1}return!0};var Ln=1024*1024;var ar=["{id}","{segment}","{segments+}"];var zs=new Set(ar);var cr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Ys=new Set(cr);var Dt=e=>"bytes"in e?e.bytes.byteLength:e.content.length,lr=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var dr=/^[A-Za-z0-9_-]{1,80}$/;var pr=["left","right","top","bottom"];var ur=(e,t=0,o={remaining:16e3})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let s of n)if(!ur(s,t+1,o))return!1;return!0},Gt=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(t=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Gt);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Gt)}return String(e)===e||Number.isFinite(e)},Ht=e=>{try{return String(e.id)!==e.id||!dr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!pr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ur(e.data)||!Gt(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var Vt=2e3;var _r=["file","directory","other","missing"],Xt=e=>!!(e&&"sessionId"in e),Ft=e=>!!(e&&"sent"in e&&!("sessionId"in e));var fr=/^[0-9a-f]{7,64}$/i,Bt=e=>fr.test(e),at=500,ct=32e3,Sr=16e3,Tr=128,mr=200,hr=2e3,gr=16e3,kr=80,Ar=200,br=16e3;var xr=2e3;var Kt=2e4,lt=1024,dt=2e6;var pt=64e3,ut=8e3,Wt=4e3;var jt=96e4,Pn=60*6e4;var Or=999,Rr=1e4,Je=500,yr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ir=["stopped","starting","ready","failed"],Dn=new Set(yr),vr=e=>Dn.has(e),Cr=e=>e&&vr(e)?e:"HOST_REJECTED",Ge=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(Ge):Object(e)===e?Object.values(e).every(Ge):!1,Mr=e=>Ge(e)&&JSON.stringify(e).length<=br,Er=e=>e?.trim().slice(0,Ar)??"",He=e=>{let t=e.id.trim().slice(0,Tr),o=e.title.trim().slice(0,mr),n=e.url.trim().slice(0,hr),s=e.text?.trim().slice(0,gr),a=e.author?.trim().slice(0,kr),l=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:l};if(s&&(u.text=s),a&&(u.author=a),l==="pull"){let g=Er(e.branches?.head),k=Er(e.branches?.base);g&&k&&(u.branches={head:g,base:k})}return Mr(e.data)&&(u.data=e.data),u},zt=e=>{let t=He(e);return e.projectId&&(t.projectId=e.projectId),e.navigation&&(t.navigation=e.navigation),e.worktree&&(t.worktree=e.worktree),t},qt=e=>{let t={text:e.text.trim().slice(0,Sr)};return e.send&&(t.send=!0),t},Yt=e=>e===null||!Number.isFinite(e)?null:Math.min(Or,Math.max(0,Math.round(e))),Jt=e=>Number.isFinite(e)?Math.min(Rr,Math.max(0,Math.ceil(e))):0;var $e=e=>e.length>0&&e.length<=lt&&!e.includes("\0")&&!e.includes("\\");var Et=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>xr?!1:!e.split("/").some(o=>o==="."||o===".."),Gn=new Set(Ir),Qt=e=>!!(e&&"status"in e&&Gn.has(String(e.status))&&!("body"in e)),_t=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Zt=e=>!!(e&&"content"in e&&String(e.content)===e.content),eo=e=>!!(e&&"written"in e&&e.written===!0),to=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),Hn=new Set(_r),oo=e=>!!(e&&"kind"in e&&"size"in e&&Hn.has(String(e.kind))&&Number.isFinite(e.size)),ro=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),$n=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Vn=e=>Object(e)===e?e:null,$t=e=>String(e)===e&&e.length>0,Xn=e=>{if(!$t(e.id))return null;if(e.ok===!0){let t={channel:A,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(t.payload=e.payload),t}return e.ok===!1&&$t(e.error)?{channel:A,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:Cr($t(e.code)?e.code:void 0)}:null},no=e=>{let t=Vn(e);return!t||t.channel!==A||t.v!==1?null:t.type==="result"?Xn(t):!$n.has(String(t.type))||Object(t.payload)!==t.payload?null:t};var wr=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,Fn=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",S=class extends Error{code;constructor(t,o){super(o),this.name="HostRequestError",this.code=t}},Ur=()=>Promise.reject(new S("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),ft=()=>Promise.reject(new S("BAD_PATH",`File path must be 1 to ${lt} characters without NUL or backslash.`)),St=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new S("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},h=e=>(e.value+=1,`oc-${e.value}`),lo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new S("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??(r=>r===t.parent),n=e.requestTimeoutMs??Kt,s=new Set,a=new Set,l=new Set,u=new Set,g=new Set,k=new Set,T=new Set,v=new Set,F=new Set,G=new Set,j=new Set,ie=new Set,Le=[],ae=null,ce=null,Z=new Set,Oe=new Set,me=null,he=null,Pe=!1,le=new Map,de=new Map,pe=new Map,B=!1,p={value:0},E=null,ue=null,qe=!1,Ye=!1,Fo=null,z=null,Bo=r=>r?{sessionId:r.id,phase:r.busy?"started":"completed"}:null,K=r=>{t.parent.postMessage(r,"*")},Ko=()=>{B||t.parent===t||ie.size===0||E?.features?.lateGenerateResults!==!0||K({channel:A,v:1,type:"generate-late-listen"})},C=(r,i)=>{for(let f of r)try{f(i)}catch(_){console.error(_)}},Wo=r=>{if(!(r instanceof MessageEvent)||!o(r.source))return;let i=no(r.data);if(!i)return;if(i.type==="workspace"){let _=de.get(i.payload.subscriptionId);_&&C([_],i.payload.snapshot);return}if(i.type==="shells"){let _=pe.get(i.payload.subscriptionId);_&&C([_],i.payload.snapshot);return}if(i.type==="microphone-audio"){z?.queue.push(i.payload.samples);return}if(i.type==="microphone-ended"){let _=z;if(!_)return;z=null,_.release(),C(_.endedListeners,i.payload.reason);return}if(i.type==="ready"){E=i.payload,ue=Bo(i.payload.session),C(s,i.payload),C(a,i.payload.directory),C(l,i.payload.session),ue&&C(u,ue),C(g,i.payload.connection),C(k,i.payload.settings),C(T,i.payload.item),i.payload.block&&C(v,i.payload.block),Ko();return}if(i.type==="service-event"){C(F,i.payload);return}if(i.type==="generate-late"){ie.size===0?Le.push(i.payload):C(ie,i.payload);return}if(i.type==="directory"){E&&(E={...E,directory:i.payload.directory}),C(a,i.payload.directory);return}if(i.type==="session"){E&&(E={...E,session:i.payload.session}),i.payload.session?ue?.sessionId!==i.payload.session.id&&(ue=Bo(i.payload.session)):ue=null,C(l,i.payload.session);return}if(i.type==="session-lifecycle"){ue=i.payload,C(u,i.payload);return}if(i.type==="connection"){E&&(E={...E,connection:i.payload.connection}),C(g,i.payload.connection);return}if(i.type==="settings"){E&&(E={...E,settings:i.payload.settings}),C(k,i.payload.settings);return}if(i.type==="item"){E&&(E={...E,item:i.payload.item}),C(T,i.payload.item);return}if(i.type==="status-control-event"){C(G,i.payload);return}if(i.type==="popover-closed"){C(j,i.payload);return}if(i.type==="action"){let _=R=>{B||K({channel:A,v:1,type:"action-result",id:i.id,payload:R})},O=ce;if(!O){_({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>O(i.payload)).then(()=>_({ok:!0}),R=>{let M=(R instanceof Error?R.message:String(R)).trim();_({ok:!1,error:(M||"Action failed.").slice(0,Je)})});return}if(i.type==="file-open"){let _=i.payload;if(he&&lr(he,_))return;he=_,C(Z,i.payload);return}if(i.type==="file-saved"){C(Oe,i.payload.version);return}if(i.type==="file-snapshot"){let _=M=>{B||K({channel:A,v:1,type:"file-snapshot-result",id:i.id,payload:M})},O=M=>_({error:(M.trim()||"Could not read the edited file.").slice(0,Je)}),R=me;if(!R){O("This extension does not edit files.");return}Promise.resolve().then(()=>R(i.payload.purpose)).then(M=>{if(Dt(M)>2e7){O(`The file is over ${2e7} ${"bytes"in M?"bytes":"characters"}.`);return}if(M.version.length>256){O(`The snapshot version is over ${256} characters.`);return}_({snapshot:"bytes"in M?{bytes:M.bytes,version:M.version}:{content:M.content,version:M.version}})},M=>O(M instanceof Error?M.message:String(M)));return}if(i.type==="resolve"){let _=R=>{K({channel:A,v:1,type:"resolve-result",id:i.id,payload:R})},O=ae;if(!O){_({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>O(i.payload)).then(R=>_({item:R?He(R):null}),R=>{let M=(R instanceof Error?R.message:String(R)).trim();_({error:(M||"Command failed.").slice(0,Je)})});return}let f=le.get(i.id);if(f){if(clearTimeout(f.timer),le.delete(i.id),i.ok){f.resolve(i.payload);return}f.reject(new S(i.code,i.error))}};t.addEventListener("message",Wo),K({channel:A,v:1,type:"hello"});let V=(r,i=n)=>B||t.parent===t?Promise.reject(new S("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((f,_)=>{let O=setTimeout(()=>{le.delete(r.id),_(new S("HOST_TIMEOUT","Host did not answer in time."))},i);le.set(r.id,{resolve:f,reject:_,timer:O}),K(r)}),D=r=>V(r).then(()=>{}),N={channel:A,v:1},Ct=r=>{!B&&t.parent!==t&&K(r)},jo=()=>Ct({...N,type:"file-save"}),Mt=()=>{!B&&t.parent!==t&&K({...N,type:"microphone-close",id:h(p)})},Mn=async()=>{if(z)throw new S("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new S("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let r=globalThis.AudioContext;if(typeof r!="function")throw new S("UNSUPPORTED","This frame has no Web Audio.");let i=new r;if(i.sampleRate<8e3||i.sampleRate>192e3)throw i.close().catch(()=>{}),new S("UNSUPPORTED",`Audio at ${i.sampleRate} Hz is not supported.`);let f=i.state==="suspended"?i.resume().catch(()=>{}):void 0,_=tr(Math.round(i.sampleRate/4)),O=i.createScriptProcessor(1024,1,1);O.onaudioprocess=J=>_.pull(J.outputBuffer.getChannelData(0));let R=i.createMediaStreamDestination();O.connect(R);let M=new Set,De={queue:_,endedListeners:M,release:()=>{O.onaudioprocess=null,O.disconnect(),_.clear();for(let J of R.stream.getTracks())J.stop();i.close().catch(()=>{})}};z=De;try{let J=await V({...N,type:"microphone-open",id:h(p),payload:{sampleRate:i.sampleRate}},12e4);if(!J||!("opened"in J)||J.opened!==!0)throw new S("HOST_REJECTED","Host did not open the microphone.");if(await f,z!==De)throw new S("DISCONNECTED","The microphone closed while it was opening.")}catch(J){throw z===De&&(z=null),De.release(),Mt(),J}return{stream:R.stream,close:()=>{z===De&&(z=null,De.release(),Mt())},onEnded:J=>(M.add(J),()=>{M.delete(J)})}},zo=r=>{!wr(r)||!Fn(r)||(r.preventDefault(),jo())},qo=r=>{!wr(r)||r.key!=="Escape"||E?.surface!=="popover"||!E.popover||(r.preventDefault(),Zo(E.popover.id,"escape").catch(()=>{}))},rt=()=>{let r=E?.surface==="popover"?E.popover:void 0;if(!r)return;let i=qe||Ye;Fo!==i&&(Fo=i,er(r.id,i).catch(()=>{}))},nt=()=>{E?.surface!=="popover"||qe||(qe=!0,rt())},Yo=r=>{E?.surface!=="popover"||r.relatedTarget!==null||!qe||(qe=!1,rt())},Jo=()=>{E?.surface!=="popover"||Ye||(Ye=!0,rt())},Qo=()=>{E?.surface!=="popover"||!Ye||(Ye=!1,rt())},ee=(r,i=1024)=>{if(!r.trim()||r.length>i)throw new S("HOST_REJECTED",`Identity must contain 1 to ${i} characters.`)},wt=async r=>{r.kind!=="projects"&&ee(r.projectId);let i=await V({...N,type:"workspace-read",id:h(p),payload:r});if(!i||!("kind"in i)||!("state"in i)||i.kind!==r.kind)throw new S("HOST_REJECTED","Host did not return workspace data.");return i},Ut=async(r,i)=>{r.kind!=="projects"&&ee(r.projectId);let f=h(p);de.set(f,i);try{await D({...N,type:"workspace-subscribe",id:h(p),payload:{subscriptionId:f,query:r}})}catch(_){throw de.delete(f),B||K({...N,type:"workspace-unsubscribe",id:h(p),payload:{subscriptionId:f}}),_}return()=>{!de.delete(f)||B||K({...N,type:"workspace-unsubscribe",id:h(p),payload:{subscriptionId:f}})}},wn=async(r,i)=>{r.kind==="session"&&ee(r.sessionId),r.kind==="project"&&ee(r.projectId);let f=h(p);pe.set(f,i);try{await D({...N,type:"shells-subscribe",id:h(p),payload:{subscriptionId:f,scope:r}})}catch(_){throw pe.delete(f),B||K({...N,type:"shells-unsubscribe",id:h(p),payload:{subscriptionId:f}}),_}return()=>{!pe.delete(f)||B||K({...N,type:"shells-unsubscribe",id:h(p),payload:{subscriptionId:f}})}},st=async r=>{if("key"in r&&(r.key.length===0||r.key.length>128))throw new S("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!Ge(r.value))throw new S("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>65536)throw new S("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&E?.features?.deviceStorage!==!0)throw new S("UNSUPPORTED","This host does not support device storage.");let i=await V({...N,type:"storage",id:h(p),payload:r});if(!i||!("storage"in i)||i.op!==r.op)throw new S("HOST_REJECTED","Host did not return storage data.");return i},Zo=(r,i)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...N,type:"popover-close",id:h(p),payload:i?{id:r,reason:i}:{id:r}}),er=(r,i)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...N,type:"popover-anchor",id:h(p),payload:{id:r,active:i}});return t.addEventListener("keydown",qo,!0),t.addEventListener("pointerover",nt),t.addEventListener("pointermove",nt),t.addEventListener("pointerout",Yo),t.addEventListener("focus",Jo),t.addEventListener("blur",Qo),{onAction:r=>(ce=r,()=>{ce===r&&(ce=null)}),listProjects:async()=>{let r=await wt({kind:"projects"});if(r.kind!=="projects")throw new S("HOST_REJECTED","Expected projects.");return r},listWorktrees:async r=>{let i=await wt({kind:"worktrees",projectId:r});if(i.kind!=="worktrees")throw new S("HOST_REJECTED","Expected worktrees.");return i},listSessions:async r=>{let i=await wt({kind:"sessions",projectId:r});if(i.kind!=="sessions")throw new S("HOST_REJECTED","Expected sessions.");return i},onProjects:r=>Ut({kind:"projects"},i=>{i.kind==="projects"&&r(i)}),onWorktrees:(r,i)=>Ut({kind:"worktrees",projectId:r},f=>{f.kind==="worktrees"&&i(f)}),onSessions:(r,i)=>Ut({kind:"sessions",projectId:r},f=>{f.kind==="sessions"&&i(f)}),onRunningShells:(r,i)=>wn(r,i),readShellOutput:async(r,i)=>{ee(r,128);let f=i?.cursor;if(f!==void 0&&(!Number.isInteger(f)||f<0))throw new S("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let _=i?.tailBytes;if(_!==void 0&&(!Number.isInteger(_)||_<1||_>65536))throw new S("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let R=await V({...N,type:"shell-output",id:h(p),payload:{shellId:r,cursor:f,tailBytes:_}});if(!R||typeof R.output!="string"||!Number.isFinite(R.cursor))throw new S("HOST_REJECTED","Host did not return shell output.");return R},stopShell:async r=>{if(ee(r,128),(await V({...N,type:"shell-stop",id:h(p),payload:{shellId:r}}))?.stopped!==!0)throw new S("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async r=>{ee(r),await D({...N,type:"open-session",id:h(p),payload:{sessionId:r}})},storage:{get:async(r,i)=>{let f=St(i),_={op:"get",key:r};f&&(_.scope=f);let O=await st(_);return O.op==="get"&&O.found?O.value:void 0},set:async(r,i,f)=>{let _=St(f),O={op:"set",key:r,value:i};_&&(O.scope=_),await st(O)},delete:async(r,i)=>{let f=St(i),_={op:"delete",key:r};f&&(_.scope=f),await st(_)},keys:async r=>{let i=St(r),f={op:"keys"};i&&(f.scope=i);let _=await st(f);if(_.op!=="keys")throw new S("HOST_REJECTED","Expected storage keys.");return _.keys}},onReady:r=>(s.add(r),E&&r(E),()=>{s.delete(r)}),onDirectory:r=>(a.add(r),E&&r(E.directory),()=>{a.delete(r)}),onSession:r=>(l.add(r),E&&r(E.session),()=>{l.delete(r)}),onSessionLifecycle:r=>(u.add(r),ue&&r(ue),()=>{u.delete(r)}),onConnection:r=>(g.add(r),E&&r(E.connection),()=>{g.delete(r)}),onSettings:r=>(k.add(r),E&&r(E.settings),()=>{k.delete(r)}),onItem:r=>(T.add(r),E&&r(E.item),()=>{T.delete(r)}),onBlock:r=>(v.add(r),E?.block&&r(E.block),()=>{v.delete(r)}),onServiceEvent:r=>(F.add(r),()=>{F.delete(r)}),onStatusControl:r=>(G.add(r),()=>{G.delete(r)}),onPopoverClosed:r=>(j.add(r),()=>{j.delete(r)}),setStatusControls:r=>E?.features?.statusControls!==!0?Promise.reject(new S("UNSUPPORTED","This host does not support status controls.")):ir(r)?D({...N,type:"status-controls",id:h(p),payload:{controls:r}}):Promise.reject(new S("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:r=>E?.features?.popovers!==!0?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):Ht(r)?D({...N,type:"popover-open",id:h(p),payload:r}):Promise.reject(new S("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:Zo,setPopoverAnchorActive:er,onResolve:r=>(ae=r,()=>{ae===r&&(ae=null)}),toast:r=>{let i=r.message.trim();return!i||i.length>at?Promise.reject(new S("HOST_REJECTED",`Toast message must contain 1 to ${at} characters.`)):r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>ct)?Promise.reject(new S("HOST_REJECTED",`Toast copy text must contain 1 to ${ct} characters.`)):D({channel:A,v:1,type:"toast",id:h(p),payload:{...r,message:i}})},openUrl:r=>D({channel:A,v:1,type:"open-url",id:h(p),payload:{url:r}}),openCommit:r=>Bt(r)?D({channel:A,v:1,type:"open-commit",id:h(p),payload:{sha:r}}):Promise.reject(new S("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:r=>D({channel:A,v:1,type:"block-answer",id:h(p),payload:{text:r.trim().slice(0,Vt)}}),openSurface:r=>D({channel:A,v:1,type:"open-surface",id:h(p),payload:{surfaceId:r}}),writeClipboard:r=>D({channel:A,v:1,type:"clipboard-write",id:h(p),payload:{text:r}}),compose:r=>D({channel:A,v:1,type:"compose",id:h(p),payload:r}),attach:r=>D({channel:A,v:1,type:"attach",id:h(p),payload:He(r)}),startSession:async r=>{r.projectId!==void 0&&ee(r.projectId);let i=r.worktree;i&&i!==!0&&(i.kind==="existing"?ee(i.directory):(i.name!==void 0&&ee(i.name,200),i.baseBranch!==void 0&&ee(i.baseBranch,200)));let f=await V({channel:A,v:1,type:"start-session",id:h(p),payload:zt(r)},e.requestTimeoutMs??18e4);if(!Xt(f))throw new S("HOST_REJECTED","Host did not return a session.");return f},prompt:r=>V({channel:A,v:1,type:"prompt",id:h(p),payload:qt(r)}).then(i=>{if(!Ft(i))throw new S("HOST_REJECTED","Host did not return a prompt result.");return i}),sessionLink:r=>D({channel:A,v:1,type:"session-link",id:h(p),payload:He(r)}),close:()=>D({channel:A,v:1,type:"close",id:h(p)}),oauthStart:()=>D({channel:A,v:1,type:"oauth-start",id:h(p)}),oauthDisconnect:()=>D({channel:A,v:1,type:"oauth-disconnect",id:h(p)}),request:r=>(Et(r.path)?V({channel:A,v:1,type:"request",id:h(p),payload:r}):Ur()).then(i=>{if(!_t(i))throw new S("HOST_REJECTED","Host request result was empty.");return i}),serviceRequest:r=>(Et(r.path)?V({channel:A,v:1,type:"service-request",id:h(p),payload:r}):Ur()).then(i=>{if(!_t(i))throw new S("HOST_REJECTED","Host service request result was empty.");return i}),serviceStatus:()=>V({channel:A,v:1,type:"service-status",id:h(p)}).then(r=>{if(!Qt(r))throw new S("HOST_REJECTED","Host did not return service status.");return r}),readFile:r=>($e(r)?V({channel:A,v:1,type:"file-read",id:h(p),payload:{path:r}}):ft()).then(i=>{if(!Zt(i))throw new S("HOST_REJECTED","Host did not return file content.");return i}),writeFile:(r,i)=>$e(r)?i.length>dt?Promise.reject(new S("FILE_TOO_LARGE",`Content is over ${dt} characters.`)):V({channel:A,v:1,type:"file-write",id:h(p),payload:{path:r,content:i}}).then(f=>{if(!eo(f))throw new S("HOST_REJECTED","Host did not confirm the write.");return f}):ft(),listDir:r=>($e(r)?V({channel:A,v:1,type:"file-list",id:h(p),payload:{path:r}}):ft()).then(i=>{if(!to(i))throw new S("HOST_REJECTED","Host did not return directory entries.");return i}),stat:r=>($e(r)?V({channel:A,v:1,type:"file-stat",id:h(p),payload:{path:r}}):ft()).then(i=>{if(!oo(i))throw new S("HOST_REJECTED","Host did not return file status.");return i}),generate:r=>{let i=r.prompt.trim(),f=r.system?.trim();if(i.length===0||i.length>pt)return Promise.reject(new S("HOST_REJECTED",`Prompt must be 1 to ${pt} characters.`));if(f!==void 0&&(f.length===0||f.length>ut))return Promise.reject(new S("HOST_REJECTED",`System prompt must be 1 to ${ut} characters.`));let _=r.maxOutputTokens===void 0?void 0:Math.min(Wt,Math.max(1,Math.floor(r.maxOutputTokens)));if(_!==void 0&&!Number.isFinite(_))return Promise.reject(new S("HOST_REJECTED","maxOutputTokens must be a number."));let O={prompt:i};return f!==void 0&&(O.system=f),_!==void 0&&(O.maxOutputTokens=_),V({channel:A,v:1,type:"generate",id:h(p),payload:O},e.requestTimeoutMs??jt).then(R=>{if(!ro(R))throw new S("HOST_REJECTED","Host did not return generated text.");return R})},onLateGenerateResult:r=>{ie.add(r);for(let i of Le.splice(0))C([r],i);return Ko(),()=>{ie.delete(r)}},openMicrophone:Mn,setBadge:r=>D({channel:A,v:1,type:"badge",id:h(p),payload:{count:Yt(r)}}),setHeight:r=>D({channel:A,v:1,type:"resize",id:h(p),payload:{height:Jt(r)}}),onFileOpen:r=>(Z.add(r),Pe||(Pe=!0,t.addEventListener("keydown",zo,!0)),he&&r(he),()=>{Z.delete(r)}),onFileSnapshot:r=>(me=r,()=>{me===r&&(me=null)}),onFileSaved:r=>(Oe.add(r),()=>{Oe.delete(r)}),reportFileChange:r=>Ct({...N,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:jo,reportFileUnsupported:()=>Ct({...N,type:"file-unsupported"}),dispose:()=>{for(let r of de.keys())K({...N,type:"workspace-unsubscribe",id:h(p),payload:{subscriptionId:r}});de.clear();for(let r of pe.keys())K({...N,type:"shells-unsubscribe",id:h(p),payload:{subscriptionId:r}});pe.clear(),z&&(Mt(),z.release(),z=null),B=!0,ae=null,ce=null,me=null,Z.clear(),Oe.clear(),Pe&&t.removeEventListener("keydown",zo,!0),t.removeEventListener("message",Wo),t.removeEventListener("keydown",qo,!0),t.removeEventListener("pointerover",nt),t.removeEventListener("pointermove",nt),t.removeEventListener("pointerout",Yo),t.removeEventListener("focus",Jo),t.removeEventListener("blur",Qo);for(let r of le.values())clearTimeout(r.timer),r.reject(new S("HOST_UNAVAILABLE","Host client was disposed."));le.clear(),s.clear(),a.clear(),l.clear(),u.clear(),g.clear(),k.clear(),T.clear(),v.clear(),F.clear(),G.clear(),j.clear(),ie.clear(),Le.length=0}}};var Hr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ei=new Set(Hr);var Bn=10*6e4;var Kn=10*6e4;var Wn=10*6e4;var jn=10*6e4;var $r=["none","agent","user"];var fi=new Set($r);var zn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],qn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Vr=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of zn)t.style.setProperty(o,e.tokens[n]);for(let[o,n,s]of qn){let a=e.tokens[s]??"";t.style.setProperty(o,a),t.style.setProperty(n,a)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},po=(e,t)=>{Vr(e.theme,t),t.dataset&&(t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode)};var Yn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},w=(e,t)=>`var(--${e}, var(--oc-${Yn[e]}, ${t}))`,_e=w("surface-background","transparent"),mt=w("surface-elevated","transparent"),Ve=w("surface-elevated-foreground","inherit"),q=w("surface-foreground","inherit"),L=w("surface-muted-foreground","gray"),Jn=w("surface-muted","transparent"),Re=w("interactive-border","currentColor"),W=w("interactive-hover","transparent"),ye=w("interactive-active","transparent"),uo=w("interactive-selection","transparent"),Eo=w("interactive-selection-foreground","inherit"),Ee=w("primary","currentColor"),_o=w("primary-text","inherit"),fo=w("error-text","inherit"),Qn=w("font-sans","inherit"),So=w("font-mono","monospace"),Kr=w("radius","9px"),To=`calc(${Kr} - 2px)`,Xr=`calc(${Kr} - 4px)`,P=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${o})`,Fr=`background-image: linear-gradient(${W}, ${W});`,mo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,ho="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Br="box-shadow: var(--oc-sdk-lit);",go=`inset 0 0.5px 0 0 ${P(q,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Zn=`
:root {
  --oc-sdk-edge: ${P(q,16)};
  --oc-sdk-field-bg: ${mt};
  --oc-sdk-raised-bg: ${_e};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${P(q,14)};
  --oc-sdk-field-bg: ${P(_e,50,mt)};
  --oc-sdk-raised-bg: ${mt};
  --oc-sdk-field-lift: ${go};
  --oc-sdk-raised-lift: ${go};
  --oc-sdk-lit: ${go};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Tt=e=>{let t=w(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${w(`${e}-text`,"inherit")}; }`},d=e=>`calc(${e}rem / 14)`,es=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${d(8)}; height: ${d(32)}; padding: 0 ${d(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${d(6)}; height: ${d(28)}; padding: 0 ${d(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${d(4)}; height: ${d(24)}; padding: 0 ${d(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${d(14)}; height: ${d(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${d(32)}; padding: 0 ${d(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${d(8)} ${d(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${d(34)}; padding-right: ${d(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${d(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${d(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${d(24)}; height: ${d(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${d(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${d(28)}; padding: 0 ${d(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${d(2)}; min-width: ${d(160)}; max-width: calc(100vw - ${d(16)}); max-height: min(${d(320)}, calc(100vh - ${d(16)})); overflow: auto; padding: ${d(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${d(2)} ${d(2)} ${d(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${d(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${d(8)}; width: 100%; padding: ${d(6)} ${d(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${d(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${d(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${d(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${d(14)}; height: ${d(14)}; margin-top: ${d(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${d(36)}; height: ${d(20)}; --oc-sdk-thumb-travel: ${d(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${d(2)}; left: ${d(2)}; width: ${d(16)}; height: ${d(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${d(2)}; padding: ${d(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${d(6)}; height: ${d(28)}; padding: 0 ${d(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${d(1)} ${d(6)}; font-size: ${d(11)}; font-weight: 500; line-height: ${d(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${d(8)}; width: 100%; padding: ${d(6)} ${d(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${d(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${d(16)} ${d(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${d(4)}; padding: ${d(40)} ${d(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${d(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${d(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${d(16)}; height: ${d(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${d(12)}; height: ${d(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${d(12)}; padding: ${d(8)} ${d(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${d(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${d(8)}; width: 100%; margin: ${d(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${d(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${d(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${d(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${d(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${d(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${d(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${d(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${d(36)}; height: ${d(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${d(44)}; }
  .oc-sdk-check { min-height: ${d(36)}; padding: ${d(8)} 0; }
}
`,Wr=`${Zn}
.oc-sdk { color: ${q}; font-family: ${Qn}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Fr} }
.oc-sdk-mono { font-family: ${So}; }
.oc-sdk-muted { color: ${L}; }
${Tt("success")}${Tt("warning")}${Tt("error")}${Tt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Ee}; --oc-sdk-tone-text: ${_o}; }

.oc-sdk-btn { border-radius: ${To}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Xr}; }
.oc-sdk-btn[data-variant="default"] { color: ${_o}; background: ${P(Ee,10,_e)}; border-color: ${P(Ee,12)}; ${Br} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${P(Ee,16,_e)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${P(Ee,22,_e)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Jn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ye}, ${ye}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ve}; ${ho} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ye}, ${ye}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${W}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ye}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${w("status-error","red")}; color: ${fo}; background: ${P("var(--oc-sdk-tone)",7,_e)}; border-color: ${P("var(--oc-sdk-tone)",12)}; ${Br} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${P("var(--oc-sdk-tone)",9,_e)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${P("var(--oc-sdk-tone)",11,_e)}; box-shadow: none; }

.oc-sdk-field-note { color: ${L}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${fo}; }
.oc-sdk-input { border-radius: ${To}; background: var(--oc-sdk-field-bg); color: ${Ve}; ${mo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${L}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${mo(P(q,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${mo(w("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${So}; }

.oc-sdk-search-icon { color: ${L}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Ee}; }
.oc-sdk-search-clear { border-radius: ${Xr}; color: ${L}; }
.oc-sdk-search-clear:hover { background: ${W}; color: ${q}; }

.oc-sdk-trigger { border-radius: ${To}; background: var(--oc-sdk-raised-bg); color: ${Ve}; ${ho} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ye}, ${ye}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${L}; }
.oc-sdk-trigger-chevron { color: ${L}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ve}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${mt}; background-clip: padding-box; color: ${Ve}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${W}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${uo}; color: ${Eo}; }
.oc-sdk-option-check { color: ${q}; }
.oc-sdk-option[data-destructive="true"] { color: ${fo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${P(w("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${L}; }
.oc-sdk-popup-empty { color: ${L}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Re}; border-radius: 4px; color: ${q}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${P(q,60,Re)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Re}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${_e}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Ee}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Fr} }
.oc-sdk-check-desc { color: ${L}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${P(q,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${L}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${q}; }
.oc-sdk-tab[aria-selected="true"] { color: ${Eo}; background: ${uo}; border-color: ${Re}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ve}; background: var(--oc-sdk-raised-bg); ${ho} }
.oc-sdk-tab-count { color: ${L}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${P(q,6)}; color: ${L}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${P("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${W}; }
.oc-sdk-row[aria-selected="true"] { background: ${uo}; color: ${Eo}; }
.oc-sdk-row-lead { font-family: ${So}; color: ${L}; }
.oc-sdk-row-sub { color: ${L}; }
.oc-sdk-row-meta { color: ${L}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${L}; }

.oc-sdk-empty-body { color: ${L}; }

.oc-sdk-spinner { color: ${L}; }
.oc-sdk-spinner-ring { border-color: ${Re}; border-top-color: ${Ee}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${P("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${L}; }

.oc-sdk-separator { color: ${L}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${P(Re,40)}; }

.oc-sdk-progress-label { color: ${L}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${P(q,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Ee}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${w("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${w("success-text","inherit")}; }

.oc-sdk-text a { color: ${_o}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${P(Re,60)}; }
`,H=`
${Nt}
${es}
${Wr}`;var jr="oc-sdk-ui-style",Xe=e=>{for(;e.firstChild;)e.removeChild(e.firstChild)},$=e=>{let t=document.getElementById(jr);if(t instanceof HTMLStyleElement){t.textContent!==e&&(t.textContent=e);return}Lt(document);let o=document.createElement("style");o.id=jr,o.textContent=e,document.head.appendChild(o)},y=(e,t)=>{let o=document.createElement(e);return t&&(o.className=t),o},te=e=>{let t=y("button",e);return t.type="button",t},Y=(e,t)=>{let o=t??"";e.textContent!==o&&(e.textContent=o)},ge=(e,t,o)=>{o==null||o===""?e.removeAttribute(t):e.getAttribute(t)!==o&&e.setAttribute(t,o)},zr=(e,t)=>{let o=n=>{n.target instanceof Node&&e.contains(n.target)||t()};return document.addEventListener("pointerdown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0)}};var ts=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ke=(e,t)=>{$(H);let o=t,n=te("oc-sdk oc-sdk-btn"),s=ts(),a=document.createElement("span");n.append(a),e.append(n);let l=()=>{n.dataset.variant=o.variant??"default",n.dataset.size=o.size??"default",n.disabled=!!o.disabled||!!o.loading,n.dataset.loading=o.loading?"true":"false",n.setAttribute("aria-busy",o.loading?"true":"false"),o.loading&&s.parentNode!==n?n.prepend(s):!o.loading&&s.parentNode===n&&s.remove(),Y(a,o.label)},u=()=>{o.disabled||o.loading||o.onClick()};return n.addEventListener("click",u),l(),{update:g=>{o={...o,...g},l()},dispose:()=>{n.removeEventListener("click",u),n.remove()}}};var qr="http://www.w3.org/2000/svg",os={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},fe=(e,t,o)=>{let n=document.createElementNS(qr,"svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("width",String(t)),n.setAttribute("height",String(t)),n.style.width=d(t),n.style.height=d(t),n.setAttribute("aria-hidden","true"),n.setAttribute("fill","currentColor"),o&&n.setAttribute("class",o);let s=document.createElementNS(qr,"path");return s.setAttribute("d",os[e]),n.append(s),n};var ko=(e,t)=>{$(H);let o=t,n=y("div","oc-sdk oc-sdk-search"),s=y("input","oc-sdk-input");s.type="text",s.spellcheck=!1,s.autocomplete="off",s.setAttribute("role","searchbox");let a=te("oc-sdk-search-clear");a.append(fe("close",14)),a.tabIndex=-1,n.append(fe("search",16,"oc-sdk-search-icon"),s,a),e.append(n);let l=()=>{let T=o.placeholder??"Search";ge(s,"placeholder",T),s.setAttribute("aria-label",o.label??T),a.setAttribute("aria-label","Clear search"),s.value!==o.value&&(s.value=o.value),n.dataset.active=o.value.trim()===""?"false":"true"},u=()=>{o.value!==""&&o.onChange(""),s.focus()},g=()=>{o.onChange(s.value)},k=T=>{T.key==="Escape"&&s.value!==""&&(T.preventDefault(),u())};return s.addEventListener("input",g),s.addEventListener("keydown",k),a.addEventListener("click",u),l(),o.autofocus&&s.focus(),{update:T=>{o={...o,...T},l()},dispose:()=>{s.removeEventListener("input",g),s.removeEventListener("keydown",k),a.removeEventListener("click",u),n.remove()}}};var Ie=(e,t="vertical")=>{let[o,n]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];return e.key===o||e.ctrlKey&&e.key.toLowerCase()==="n"?"next":e.key===n||e.ctrlKey&&e.key.toLowerCase()==="p"?"previous":e.key==="Home"?"first":e.key==="End"?"last":null},Fe=(e,t,o)=>{let n=e.filter(g=>!g.disabled);if(n.length===0)return null;let s=n[0],a=n[n.length-1];if(o==="first"||!s||!a)return s?.id??null;if(o==="last")return a.id;let l=n.findIndex(g=>g.id===t);return l===-1?o==="next"?s.id:a.id:n[Math.min(n.length-1,Math.max(0,l+(o==="next"?1:-1)))]?.id??null};var Yr=(e,t)=>`${e}-${t??""}`,Ao=(e,t,o,n)=>{let s=te("oc-sdk-option");s.id=Yr(e,o.id),s.setAttribute("role",t),s.tabIndex=-1,s.disabled=!!o.disabled,t==="option"&&s.setAttribute("aria-selected",o.selected?"true":"false"),s.dataset.destructive=o.destructive?"true":"false";let a=y("span","oc-sdk-option-label");if(a.textContent=o.label,s.append(a),o.hint){let l=y("span","oc-sdk-option-hint");l.textContent=o.hint,s.append(l)}if(t==="option"){s.dataset.mark="check";let l=y("span","oc-sdk-option-check");l.append(fe("check",14)),s.append(l)}return s.addEventListener("pointerenter",n.hover),s.addEventListener("click",n.pick),s},bo=(e,t,o,n)=>{let s=Yr(o,n);for(let a of Array.from(e.children))a instanceof HTMLElement&&a.classList.contains("oc-sdk-option")&&(a.dataset.active=a.id===s?"true":"false");ge(t,"aria-activedescendant",n?s:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var rs=(e,t)=>{let o=t.getBoundingClientRect();e.style.minWidth=`${Math.round(o.width)}px`,e.style.left=`${Math.round(o.left)}px`,e.style.top=`${Math.round(o.bottom+4)}px`;let n=e.offsetHeight,s=window.innerHeight-o.bottom-8;n>s&&o.top-8>s&&(e.style.top=`${Math.max(8,Math.round(o.top-4-n))}px`);let a=o.left+e.offsetWidth-window.innerWidth+8;a>0&&(e.style.left=`${Math.max(8,Math.round(o.left-a))}px`)},xo=(e,t,o,n)=>{e.append(o),rs(o,t);let s=zr(e,n),a=()=>{n()},l=u=>{u.target instanceof Node&&o.contains(u.target)||n()};return window.addEventListener("resize",a),window.addEventListener("scroll",l,!0),()=>{s(),window.removeEventListener("resize",a),window.removeEventListener("scroll",l,!0),o.remove()}};var Jr=(e,t)=>{let o=t.trim().toLowerCase();return o?e.filter(n=>n.label.toLowerCase().includes(o)||n.id.toLowerCase().includes(o)):[...e]},ns=0,Qe=(e,t)=>{$(H);let o=t,n=`oc-sdk-select-${ns+=1}`,s=y("div","oc-sdk oc-sdk-select"),a=y("span","oc-sdk-field-label");a.id=`${n}-label`;let l=te("oc-sdk-trigger");l.setAttribute("aria-haspopup","listbox"),l.setAttribute("aria-labelledby",a.id);let u=y("span","oc-sdk-trigger-value");l.append(u,fe("chevron",14,"oc-sdk-trigger-chevron")),s.append(a,l),e.append(s);let g="",k=null,T=null,v=y("div","oc-sdk oc-sdk-popup"),F=y("div","oc-sdk-popup-search"),G=y("input","oc-sdk-input");G.type="text",G.autocomplete="off",F.append(G);let j=y("div");j.setAttribute("role","listbox"),j.tabIndex=-1,v.append(j);let ie=()=>Jr(o.options,o.searchable?g:""),Le=()=>o.searchable?G:j,ae=p=>{k=p,bo(j,Le(),n,p)},ce=()=>{Xe(j);let p=ie();if(p.length===0){let E=y("div","oc-sdk-popup-empty");E.textContent="No matches",j.append(E)}for(let E of p)j.append(Ao(n,"option",{...E,selected:E.id===o.value},{hover:()=>ae(E.id),pick:()=>me(E.id)}));ae(p.some(E=>E.id===k)?k:p[0]?.id??null)},Z=()=>{let p=T;T=null,p?.(),g="",G.value="",l.setAttribute("aria-expanded","false")},Oe=()=>{T||o.disabled||(k=o.value,G.placeholder=o.searchPlaceholder??"Search",o.searchable?v.prepend(F):F.remove(),ce(),T=xo(s,l,v,Z),l.setAttribute("aria-expanded","true"),Le().focus())},me=p=>{Z(),l.focus(),p!==o.value&&o.onChange(p)},he=()=>{T?Z():Oe()},Pe=p=>{!T&&Ie(p)&&(p.preventDefault(),Oe())},le=p=>{let E=Ie(p);E?(p.preventDefault(),ae(Fe(ie(),k,E))):p.key==="Enter"?(p.preventDefault(),k&&me(k)):p.key==="Escape"?(p.preventDefault(),Z(),l.focus()):o.searchable&&p.target!==G&&p.key.length===1&&!p.ctrlKey&&!p.metaKey&&G.focus()},de=()=>{g=G.value,ce()},pe=p=>{T&&!(p.relatedTarget instanceof Node&&s.contains(p.relatedTarget))&&Z()},B=()=>{Y(a,o.label),a.hidden=!o.label;let p=o.options.find(E=>E.id===o.value);Y(u,p?.label??o.placeholder??"Select"),u.dataset.empty=p?"false":"true",l.disabled=!!o.disabled,T&&ce()};return l.addEventListener("click",he),l.addEventListener("keydown",Pe),v.addEventListener("keydown",le),G.addEventListener("input",de),s.addEventListener("focusout",pe),B(),{update:p=>{o={...o,...p},B()},dispose:()=>{Z(),l.removeEventListener("click",he),l.removeEventListener("keydown",Pe),v.removeEventListener("keydown",le),G.removeEventListener("input",de),s.removeEventListener("focusout",pe),s.remove()}}};var ht=["opencode","claude","claude-sync","agents","config"],Ze={opencode:"OpenCode",claude:"Claude","claude-sync":"Claude sync",agents:"Agents",config:"Configured"},Ro=e=>typeof e=="string"&&ht.includes(e),is=/[\\/]\.claude[\\/]skills[\\/]synced[\\/]/,yo=e=>[...e.activePaths,...e.disabledPaths].some(t=>is.test(t)),gt=e=>yo(e)?"claude-sync":e.sourceId.startsWith("opencode-")?"opencode":e.sourceId.startsWith("claude-")?"claude":e.sourceId.startsWith("agents-")?"agents":"config",Oo=(e,t)=>e.name.localeCompare(t.name,void 0,{sensitivity:"base"})||e.id.localeCompare(t.id),Qr=e=>{switch(e.state){case"conflict":return 0;case"mixed":return 1;case"enabled":return 2;default:return 3}},as=e=>e.state==="conflict"||e.state==="mixed"||e.conflicts.length>0||e.warnings.length>0||e.state==="enabled"&&!e.advertised,cs=(e,t)=>{switch(t){case"enabled":return e.state==="enabled";case"disabled":return e.state==="disabled";case"attention":return as(e);case"all":default:return!0}},ls=(e,t)=>{let o=t.trim().toLowerCase();return o?[e.id,e.name,e.description,...e.warnings].join(" ").toLowerCase().includes(o):!0};var Zr=(e,t)=>{let o=t.sourceFilter??"all",n=t.hiddenFamilies,s=e.filter(a=>(o==="all"||a.scope===o)&&!(n&&n.size>0&&n.has(gt(a)))&&cs(a,t.stateFilter)&&ls(a,t.query));switch(t.sortMode){case"tokens":return[...s].sort((a,l)=>l.estimatedTokens-a.estimatedTokens||Oo(a,l));case"name":return[...s].sort(Oo);case"state":return[...s].sort((a,l)=>Qr(a)-Qr(l)||Oo(a,l));case"default":default:return s}};function en(e=document){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",n=>{let s=n.target===e?t:n.target;if(!(s instanceof Element))return;s.hasAttribute("data-oc-scrolling")||s.setAttribute("data-oc-scrolling","");let a=o.get(s);a!==void 0&&clearTimeout(a),o.set(s,setTimeout(()=>{o.delete(s),s.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var tn=`:root {
  --sk-bg: var(--surface-background, var(--oc-bg, transparent));
  --sk-fg: var(--oc-fg);
  --sk-muted: var(--oc-muted);
  --sk-border: var(--oc-border);
  --sk-primary: var(--oc-primary);
  --sk-primary-fg: var(--oc-primary-fg, #fff);
  --sk-warning: var(--oc-warning);
  --sk-error: var(--oc-error);
  --sk-success: var(--oc-success);
  --sk-info: var(--oc-info);
  --ext-bg: var(--sk-bg);
}

.sk {
  height: 100%;
  display: flex;
  flex-direction: column;
  color: var(--sk-fg);
  font-size: 13px;
  line-height: 1.5;
}
.sk-header {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 16px 10px;
  border-bottom: 1px solid var(--sk-border);
}
.sk-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
}
.sk-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}
.sk-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-summary {
  margin: 0;
  color: var(--sk-fg);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-summary-secondary {
  margin-top: -4px;
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-body {
  min-height: 0;
  flex: 1;
  overflow: auto;
  padding: 12px 16px 24px;
  scrollbar-gutter: stable;
}
.sk-notice-root:empty {
  display: none;
}
.sk-notice {
  margin: 0 0 12px;
  padding: 10px 12px;
  border-radius: var(--oc-radius, 6px);
  background: color-mix(in srgb, var(--sk-info) 7%, var(--sk-bg));
  color: var(--oc-info-text);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-notice-dismissible {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0 8px;
  align-items: start;
}
.sk-notice-body {
  min-width: 0;
}
.sk-notice-close {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  padding: 0 2px;
  cursor: pointer;
  opacity: 0.7;
}
.sk-notice-close:hover {
  opacity: 1;
}
.sk-notice-dismissible > .sk-notice-actions,
.sk-notice-dismissible > .sk-preview,
.sk-notice-dismissible > details {
  grid-column: 1 / -1;
}
.sk-notice[data-tone="success"] {
  background: color-mix(in srgb, var(--sk-success) 7%, var(--sk-bg));
  color: var(--oc-success-text);
}
.sk-notice[data-tone="warning"] {
  background: color-mix(in srgb, var(--sk-warning) 8%, var(--sk-bg));
  color: var(--oc-warning-text);
}
.sk-notice[data-tone="error"] {
  background: color-mix(in srgb, var(--sk-error) 7%, var(--sk-bg));
  color: var(--oc-error-text);
}
.sk-notice-actions,
.sk-conflict-actions,
.sk-mini-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-notice-actions {
  margin-top: 8px;
}
.sk-inline-button {
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
  background: transparent;
  color: var(--sk-fg);
  padding: 3px 8px;
  font-size: 11px;
  line-height: 1.5;
  cursor: pointer;
}
.sk-inline-button:hover:not(:disabled) {
  background: color-mix(in srgb, var(--sk-fg) 6%, transparent);
}
.sk-inline-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.sk-inline-primary {
  background: var(--sk-primary);
  border-color: var(--sk-primary);
  color: var(--sk-primary-fg);
}
.sk-inline-primary:hover:not(:disabled) {
  background: var(--sk-primary);
  filter: brightness(1.05);
}
.sk-conflicts {
  margin: 0 0 12px;
  padding: 12px;
  border: 1px solid color-mix(in srgb, var(--sk-warning) 35%, var(--sk-border));
  border-radius: var(--oc-radius, 6px);
  background: color-mix(in srgb, var(--sk-warning) 5%, transparent);
}
.sk-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 12px;
}
.sk-section-title {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
}
.sk-section-count {
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-conflict-list {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: grid;
  gap: 10px;
}
.sk-conflict-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding-left: 10px;
  border-left: 2px solid var(--sk-border);
}
.sk-conflict-item[data-tone="error"] {
  border-left-color: var(--sk-error);
}
.sk-conflict-item[data-tone="warning"] {
  border-left-color: var(--sk-warning);
}
.sk-conflict-copy {
  min-width: 0;
  flex: 1 1 260px;
}
.sk-conflict-copy strong {
  display: block;
  font-size: 12px;
  font-weight: 600;
}
.sk-conflict-message {
  margin: 2px 0 0;
  color: var(--sk-muted);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-conflict-suggestion {
  margin: 2px 0 0;
  color: var(--sk-fg);
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-path {
  display: flex;
  gap: 4px;
  margin: 4px 0 0;
  min-width: 0;
  font-size: 10px;
  line-height: 1.5;
  color: var(--sk-muted);
  overflow-wrap: anywhere;
}
.sk-path-label {
  flex: none;
}
.sk-path code {
  min-width: 0;
  font-family: var(--oc-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  overflow-wrap: anywhere;
}
.sk-warning-details {
  margin-top: 8px;
}
.sk-warning-details summary {
  cursor: pointer;
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-sources {
  margin: 0 0 12px;
  padding: 0 0 6px;
  border-bottom: 1px solid var(--sk-border);
}
.sk-sources summary {
  cursor: pointer;
  color: var(--sk-muted);
  font-size: 11px;
}
.sk-source-list {
  list-style: none;
  margin: 6px 0 0;
  padding: 0;
  display: grid;
  gap: 6px;
}
.sk-source-item {
  padding: 6px 8px;
  border: 1px solid var(--sk-border);
  border-radius: var(--oc-radius, 6px);
  background: color-mix(in srgb, var(--sk-muted) 4%, transparent);
}
.sk-source-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 6px;
}
.sk-source-head strong {
  font-size: 11px;
  font-weight: 600;
}
.sk-source-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
}
.sk-source-actions .sk-inline-button {
  padding: 2px 8px;
  font-size: 10px;
}
.sk-source-path {
  display: block;
  margin-top: 3px;
  color: var(--sk-muted);
  font-family: var(--oc-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10px;
  overflow-wrap: anywhere;
}
.sk-source-error {
  margin: 3px 0 0;
  color: var(--sk-error);
  font-size: 10px;
}
.sk-preview-list {
  max-height: 220px;
  overflow: auto;
  padding-left: 20px;
  overflow-wrap: anywhere;
}
.sk-preview-list li { margin: 6px 0; }

/* Search on its own row; the three selects share the row below in equal columns. */
.sk-toolbar {
  display: grid;
  gap: 6px;
  margin: 0 0 6px;
}
.sk-toolbar-selects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
  gap: 6px;
}
.sk-family-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.sk-family-chips[hidden] {
  display: none;
}
.sk-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  border: 1px solid var(--sk-border);
  border-radius: 999px;
  background: transparent;
  color: var(--sk-muted);
  font: inherit;
  font-size: 11px;
  line-height: 1.5;
  cursor: pointer;
  text-decoration: line-through;
}
.sk-chip[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--sk-primary) 35%, var(--sk-border));
  background: color-mix(in srgb, var(--sk-primary) 10%, transparent);
  color: inherit;
  text-decoration: none;
}
.sk-chip:focus-visible {
  outline: 2px solid var(--sk-primary);
  outline-offset: 1px;
}
.sk-chip-count {
  opacity: 0.7;
  font-variant-numeric: tabular-nums;
}
.sk-filter-slot,
.sk-source-slot,
.sk-sort-slot {
  min-width: 0;
}
.sk-filter-slot .oc-sdk-select,
.sk-source-slot .oc-sdk-select,
.sk-sort-slot .oc-sdk-select {
  gap: 0;
}
.sk-filter-slot .oc-sdk-trigger,
.sk-source-slot .oc-sdk-trigger,
.sk-sort-slot .oc-sdk-trigger {
  width: 100%;
  height: 30px;
  font-size: 11px;
}
.sk-list {
  display: block;
}
.sk-group + .sk-group {
  margin-top: 6px;
}
.sk-group-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid var(--sk-border);
  cursor: pointer;
  font-size: 12px;
  list-style: none;
}
.sk-group-head::-webkit-details-marker {
  display: none;
}
.sk-group-head::before {
  content: '';
  align-self: center;
  width: 5px;
  height: 5px;
  border-right: 1.5px solid var(--sk-muted);
  border-bottom: 1.5px solid var(--sk-muted);
  transform: rotate(-45deg);
  transition: transform 120ms ease;
}
.sk-group[open] > .sk-group-head::before {
  transform: rotate(45deg);
}
.sk-group-head:focus-visible {
  outline: 2px solid var(--sk-primary);
  outline-offset: 1px;
}
.sk-group-title {
  font-weight: 600;
}
.sk-group-meta {
  margin-left: auto;
  color: var(--sk-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
.sk-skill {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  padding: 13px 0;
  border-bottom: 1px solid var(--sk-border);
}
.sk-skill-main {
  min-width: 0;
}
.sk-skill-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-name {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-badge {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 1px 6px;
  border: 1px solid var(--sk-border);
  border-radius: 999px;
  color: var(--sk-muted);
  font-size: 10px;
  line-height: 1.6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sk-badge[data-tone="success"] {
  border-color: color-mix(in srgb, var(--sk-success) 30%, var(--sk-border));
  background: color-mix(in srgb, var(--sk-success) 8%, transparent);
  color: var(--oc-success-text);
}
.sk-badge[data-tone="warning"] {
  border-color: color-mix(in srgb, var(--sk-warning) 35%, var(--sk-border));
  background: color-mix(in srgb, var(--sk-warning) 8%, transparent);
  color: var(--oc-warning-text);
}
.sk-badge[data-tone="error"] {
  border-color: color-mix(in srgb, var(--sk-error) 35%, var(--sk-border));
  background: color-mix(in srgb, var(--sk-error) 8%, transparent);
  color: var(--oc-error-text);
}
.sk-badge[data-tone="info"] {
  border-color: color-mix(in srgb, var(--sk-info) 30%, var(--sk-border));
  color: var(--oc-info-text);
}
.sk-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  margin-top: 4px;
}
.sk-id {
  color: var(--sk-muted);
  font-family: var(--oc-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10px;
  overflow-wrap: anywhere;
}
.sk-source {
  color: var(--sk-muted);
  font-size: 10px;
  cursor: help;
  border-bottom: 1px dotted var(--sk-border);
}
.sk-token {
  color: var(--sk-muted);
  font-family: var(--oc-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sk-desc {
  margin: 6px 0 0;
  color: var(--sk-muted);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.sk-desc.is-expanded {
  display: block;
  -webkit-line-clamp: unset;
  overflow: visible;
  white-space: pre-wrap;
}
.sk-desc-toggle {
  margin-top: 3px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--sk-muted);
  font: inherit;
  font-size: 11px;
  line-height: 1.4;
  cursor: pointer;
}
.sk-desc-toggle:hover {
  color: var(--sk-fg);
  text-decoration: underline;
}
.sk-diagnostics {
  list-style: none;
  margin: 6px 0 0;
  padding: 0;
  display: grid;
  gap: 6px;
}
.sk-diagnostic {
  padding: 6px 8px;
  border-left: 2px solid var(--sk-warning);
  background: color-mix(in srgb, var(--sk-warning) 5%, transparent);
  border-radius: 0 var(--oc-radius, 6px) var(--oc-radius, 6px) 0;
}
.sk-diagnostic-message,
.sk-diagnostic-fix {
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.sk-diagnostic-message { color: var(--oc-warning-text); }
.sk-diagnostic-fix { color: var(--sk-fg); margin-top: 2px; }
.sk-diagnostic-file {
  display: block;
  margin-top: 2px;
  color: var(--sk-muted);
  font-family: var(--oc-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 10px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.sk-skill-action {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}
.sk-action-top {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.sk-action-note {
  color: var(--sk-muted);
  font-size: 10px;
  line-height: 1.4;
  white-space: nowrap;
}
.sk-switch {
  position: relative;
  flex: none;
  width: 34px;
  height: 20px;
  padding: 0;
  border: 1px solid var(--sk-border);
  border-radius: 999px;
  background: color-mix(in srgb, var(--sk-fg) 8%, transparent);
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.sk-switch .sk-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--sk-muted);
  transition: transform 0.15s ease, background 0.15s ease;
}
.sk-switch[aria-checked="true"] {
  background: var(--sk-primary);
  border-color: var(--sk-primary);
}
.sk-switch[aria-checked="true"] .sk-thumb {
  transform: translateX(14px);
  background: var(--sk-primary-fg);
}
.sk-switch:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.sk-empty {
  padding: 28px 2px;
}
.sk-empty h2 {
  margin: 0 0 5px;
  font-size: 13px;
  font-weight: 600;
}
.sk-empty p {
  margin: 0;
  max-width: 42em;
  color: var(--sk-muted);
  font-size: 12px;
}
.sk-empty-actions {
  margin-top: 10px;
}
.sk-footer {
  margin-top: 18px;
  color: var(--sk-muted);
  font-size: 11px;
  line-height: 1.6;
}
.sk-footer p {
  margin: 0 0 4px;
}
.sk-footer p:last-child {
  margin-bottom: 0;
}
.sk-inline-button:focus-visible,
.sk-switch:focus-visible {
  outline: 2px solid var(--oc-focus);
  outline-offset: 2px;
}

/* Default compact layout for narrow panels; progressively enhance via @media and @container */

@media (min-width: 400px) {
  .sk-skill {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px 16px;
  }
  .sk-skill-action {
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    min-width: 82px;
  }
}

@supports (container-type: inline-size) {
  @media (min-width: 400px) {
    .sk-skill {
      grid-template-columns: 1fr;
      gap: 8px;
    }
    .sk-skill-action {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      min-width: 0;
    }
  }

  @container (min-width: 390px) {
    .sk-skill {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 12px 16px;
    }
    .sk-skill-action {
      flex-direction: column;
      align-items: flex-end;
      justify-content: center;
      min-width: 82px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .sk-switch,
  .sk-switch .sk-thumb {
    transition: none;
  }
}
`;var on=`/* Shared foundation for OpenChamber extensions. Colors and fonts belong to the host. */
:root {
  --ext-bg: var(--surface-background, var(--oc-bg, transparent));
  --ext-space-1: 4px;
  --ext-space-2: 8px;
  --ext-space-3: 12px;
  --ext-space-4: 16px;
  --ext-space-6: 24px;
  --ext-text-small: 11px;
  --ext-text-body: 13px;
  --ext-text-title: 14px;
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
}
* {
  box-sizing: border-box;
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
html, body { margin: 0; height: 100%; background: var(--ext-bg); }
body { overflow: hidden; }
#root { height: 100%; }
[hidden] { display: none !important; }
button, input, textarea, select { font: inherit; }
.ext {
  color: var(--oc-fg);
  font-family: var(--oc-font);
  font-size: var(--ext-text-body);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.ext-container { container-type: inline-size; }
.ext :where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--oc-focus, CanvasText);
  outline-offset: 2px;
}
.ext button:not(:disabled) {
  transition: background-color 140ms ease-out, border-color 140ms ease-out, color 140ms ease-out, opacity 140ms ease-out, scale 120ms ease-out;
}
.ext button:not(:disabled):active { scale: 0.985; }
.ext-actions { display: flex; align-items: center; flex-wrap: wrap; gap: var(--ext-space-2); }
.ext-muted { color: var(--oc-muted); font-size: var(--ext-text-small); }
.ext-notice {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--oc-radius, 6px);
  border: 1px solid color-mix(in srgb, var(--oc-info) 20%, transparent);
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
  background: color-mix(in srgb, var(--oc-info) 7%, var(--ext-bg));
  color: var(--oc-info-text);
}
.ext-notice[data-tone="success"] {
  border-color: color-mix(in srgb, var(--oc-success) 22%, transparent);
  background: color-mix(in srgb, var(--oc-success) 7%, var(--ext-bg));
  color: var(--oc-success-text);
}
.ext-notice[data-tone="warning"] {
  border-color: color-mix(in srgb, var(--oc-warning) 24%, transparent);
  background: color-mix(in srgb, var(--oc-warning) 8%, var(--ext-bg));
  color: var(--oc-warning-text);
}
.ext-notice[data-tone="error"] {
  border-color: color-mix(in srgb, var(--oc-error) 22%, transparent);
  background: color-mix(in srgb, var(--oc-error) 7%, var(--ext-bg));
  color: var(--oc-error-text);
}
.ext .oc-sdk-btn[data-size="sm"], .ext .oc-sdk-tab { font-size: 12px; }
.ext .oc-sdk-field-note { font-size: var(--ext-text-small); }
@media (prefers-reduced-motion: reduce) {
  .ext *, .ext *::before, .ext *::after { animation: none !important; transition: none !important; }
  .ext button:not(:disabled):active { scale: none; }
}
`;var Te=lo({requestTimeoutMs:3e4}),En=document.querySelector("#root");if(!En)throw new Error("Missing #root");en(document);var _n=document.createElement("style");_n.textContent=on+tn;document.head.append(_n);var c=(e,t="",o)=>{let n=document.createElement(e);return n.className=t,o!==void 0&&(n.textContent=o),n},Ae=class extends Error{code;conflicts;constructor(t,o,n){super(t),this.name="ServiceError",this.code=o,this.conflicts=n}},us=e=>e==="enabled"||e==="disabled"||e==="mixed"||e==="conflict",Es=e=>e==="both"||e==="duplicate"||e==="invalid"||e==="empty"||e==="read-error"||e==="manual"||e==="no-description",Se=(e,t="")=>typeof e=="string"?e:t,bt=e=>typeof e=="string"&&e.length>0?e:null,xt=e=>e===!0,fn=e=>typeof e=="number"&&Number.isFinite(e)?e:0,rn=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],Lo=e=>{if(!e||typeof e!="object")return null;let t=e;return!Es(t.kind)||typeof t.skillId!="string"?null:{kind:t.kind,skillId:t.skillId,message:Se(t.message,"Conflict"),suggestion:bt(t.suggestion),activePath:bt(t.activePath),disabledPath:bt(t.disabledPath),blocking:xt(t.blocking)}},_s=e=>{if(!e||typeof e!="object")return null;let t=e;return typeof t.id!="string"||!t.id||!us(t.state)?null:{key:Se(t.key,t.id),id:t.id,scope:t.scope==="project"?"project":"global",sourceId:Se(t.sourceId,"opencode-global"),rootPath:Se(t.rootPath),name:Se(t.name,t.id),description:Se(t.description),state:t.state,advertised:xt(t.advertised),autoInvokeOff:xt(t.autoInvokeOff),activePaths:rn(t.activePaths),disabledPaths:rn(t.disabledPaths),conflicts:Array.isArray(t.conflicts)?t.conflicts.map(Lo).filter(o=>o!==null):[],warnings:Array.isArray(t.warnings)?t.warnings.filter(o=>typeof o=="string"):[],estimatedTokens:fn(t.estimatedTokens),...t.duplicateResolution&&typeof t.duplicateResolution=="object"?{duplicateResolution:(()=>{let o=t.duplicateResolution;return{status:o.status==="highest-scanned"||o.status==="shadowed"?o.status:"unknown",winningPath:bt(o.winningPath)}})()}:{}}},nn=e=>{if(!e||typeof e!="object")throw new Ae("The service returned invalid skill directory information.","parse",[]);let t=e;return{sourceId:Se(t.sourceId,"opencode-global"),scope:t.scope==="project"?"project":"global",label:Se(t.label,"Skill directory"),path:Se(t.path),exists:xt(t.exists),error:typeof t.error=="string"?t.error:null}},je=e=>{if(!e||typeof e!="object")throw new Ae("The service returned data in an unexpected format.","parse",[]);let t=e;if(!Array.isArray(t.skills))throw new Ae("The service returned data in an unexpected format.","parse",[]);let o=t.skills.map(_s).filter(u=>u!==null),n=Array.isArray(t.conflicts)?t.conflicts.map(Lo).filter(u=>u!==null):o.flatMap(u=>u.conflicts),s=n.filter(u=>u.blocking).length,a={total:o.length,advertised:o.filter(u=>u.advertised).length,disabled:o.filter(u=>u.state==="disabled").length,blockingConflicts:s,warnings:n.length-s,estimatedTokens:o.reduce((u,g)=>u+g.estimatedTokens,0)},l=Array.isArray(t.roots)?t.roots.map(nn):t.root?[nn(t.root)]:[];return{skills:o,conflicts:n,summary:a,root:l[0]??{sourceId:"opencode-global",scope:"global",label:"Skill directory",path:"",exists:!1,error:null},roots:l,projectDirectory:typeof t.projectDirectory=="string"?t.projectDirectory:null,scannedAt:fn(t.scannedAt)}},fs=async(e,t,o,n)=>{let s=await Te.serviceRequest({method:e,path:t,...n?{query:n}:{},...o===void 0?{}:{body:JSON.stringify(o)}}),a;try{a=JSON.parse(s.body)}catch{throw new Ae("The service returned unrecognized data. Try again.","parse",[])}if(s.status>=400){let l=a&&typeof a=="object"?a:{},u=typeof l.error=="string"?l.error:`Request failed (${s.status})`,g=typeof l.code=="string"?l.code:null,k=Array.isArray(l.conflicts)?l.conflicts.map(Lo).filter(T=>T!==null):[];throw new Ae(u,g,k)}return a},Ue=async(e,t,o)=>{let n=We,s=o===void 0||e==="GET"?void 0:{...o,directory:n??void 0},a=await fs(e,t,s,e==="GET"&&n?{directory:n}:void 0);if(n!==We)throw new Error("The project changed; rescan before making changes.");return a},Ne=e=>e instanceof S?e.code==="NO_SERVICE"?'Allow "Skills" to run its local service in Settings \u2192 Extensions.':e.code==="SERVICE_FAILED"?"The local service is not ready. Reload the extension and try again.":e.code==="DISABLED"?"The Skills extension is disabled. Enable it in extension settings.":e.code==="HOST_TIMEOUT"?"The local service timed out. Try again.":"Cannot connect to the local service. Check extension permissions.":e instanceof Ae||e instanceof Error?e.message:"The operation failed. Try again.",yt=c("main","ext ext-container sk");yt.setAttribute("aria-label","Skills Manager");var Sn=c("header","sk-header"),Tn=c("div","sk-title-row"),Ss=c("h1","sk-title","Skills Manager"),It=c("div","sk-actions"),Ts=ke(It,{label:"Rescan",variant:"outline",size:"sm",onClick:()=>{we(!0)}}),ms=ke(It,{label:"Enable all",variant:"outline",size:"sm",onClick:()=>vn(!0)}),hs=ke(It,{label:"Disable all",variant:"outline",size:"sm",onClick:()=>vn(!1)});Tn.append(Ss,It);var Uo=c("p","sk-summary"),No=c("p","sk-summary sk-summary-secondary");Sn.append(Tn,Uo,No);var mn=c("div","sk-body"),Q=c("div","sk-notice-root");Q.setAttribute("aria-live","polite");var ot=c("div"),Be=c("details","sk-sources"),hn=c("div","sk-toolbar"),Po=c("div","sk-search-slot"),gn=c("div","sk-toolbar-selects"),Do=c("div","sk-filter-slot"),Go=c("div","sk-source-slot"),Ho=c("div","sk-sort-slot");gn.append(Do,Go,Ho);var ve=c("div","sk-family-chips");ve.setAttribute("role","group");ve.setAttribute("aria-label","Show skills from");hn.append(Po,gn,ve);var et=c("div","sk-list"),kn=c("footer","sk-footer");kn.append(c("p","","Disabling renames SKILL.md to SKILL.md.disabled. Choices are saved per project and reapplied when sessions start. Enable all before uninstalling."));mn.append(Q,ot,Be,hn,et,kn);yt.append(Sn,mn);En.append(yt);var m=null,re=!1,kt=0,tt=null,U=null,I=null,X=null,oe=null,vt="",be="all",xe="all",Me="default",se=new Set,Ce=new Set,We=null,Ot=null,At=new Set,sn,an=!1,An=()=>[{id:"all",label:"All states"},{id:"enabled",label:"Enabled"},{id:"disabled",label:"Disabled"},{id:"attention",label:"Needs attention"}],bn=()=>[{id:"all",label:"All sources"},{id:"global",label:"Global"},{id:"project",label:"Project"}],xn=()=>[{id:"default",label:"Default order"},{id:"tokens",label:"Tokens (high to low)"},{id:"name",label:"Name (A\u2013Z)"},{id:"state",label:"Needs attention first"}],gs=ko(Po,{value:"",placeholder:"Search skills\u2026 (press /)",onChange:e=>{vt=e,x()}}),On=()=>Po.querySelector("input"),Rn=()=>{let e=On();e&&e.setAttribute("aria-label","Search skills")};Rn();var $o=Qe(Do,{value:"all",options:An(),onChange:e=>{be=e==="enabled"||e==="disabled"||e==="attention"?e:"all",$o.update({value:be}),ze(),x()}}),Io=Do.querySelector(".oc-sdk-trigger");Io&&(Io.setAttribute("aria-label","Filter by status"),Io.removeAttribute("aria-labelledby"));var Vo=Qe(Go,{value:"all",options:bn(),onChange:e=>{xe=e==="global"||e==="project"?e:"all",Vo.update({value:xe}),ze(),x()}}),vo=Go.querySelector(".oc-sdk-trigger");vo&&(vo.setAttribute("aria-label","Filter by skill source"),vo.removeAttribute("aria-labelledby"));var Xo=Qe(Ho,{value:"default",options:xn(),onChange:e=>{Me=e==="tokens"||e==="name"||e==="state"?e:"default",Xo.update({value:Me}),ze(),x()}}),Co=Ho.querySelector(".oc-sdk-trigger");Co&&(Co.setAttribute("aria-label","Sort order"),Co.removeAttribute("aria-labelledby"));document.addEventListener("keydown",e=>{if(!e.defaultPrevented){if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;let o=On();o&&(e.preventDefault(),o.focus(),o.select());return}if(e.key==="Escape"&&(X!==null||oe!==null)){e.preventDefault(),X=null,oe=null,x();return}}});var Rt=()=>!!(m?.root.error||m?.roots.some(e=>e.error)),ks=()=>{let e=m;return e?Zr(e.skills,{query:vt,stateFilter:be,sourceFilter:xe,sortMode:Me,hiddenFamilies:se}):[]},As=e=>{let t=2166136261;for(let o=0;o<e.length;o+=1)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,"0")},bs=e=>`filters:${e?As(e):"none"}`,ze=()=>{if(!Ot)return;let e={stateFilter:be,sourceFilter:xe,sortMode:Me,hiddenFamilies:[...se],collapsedFamilies:[...Ce]};Te.storage.set(Ot,e).catch(()=>{})},xs=()=>{$o.update({value:be}),Vo.update({value:xe}),Xo.update({value:Me})},cn=async e=>{let t=bs(e);Ot=t;let o;try{o=await Te.storage.get(t)}catch{return}if(Ot!==t)return;let n=o&&typeof o=="object"?o:{};if(be=n.stateFilter==="enabled"||n.stateFilter==="disabled"||n.stateFilter==="attention"?n.stateFilter:"all",xe=n.sourceFilter==="global"||n.sourceFilter==="project"?n.sourceFilter:"all",Me=n.sortMode==="tokens"||n.sortMode==="name"||n.sortMode==="state"?n.sortMode:"default",se.clear(),Array.isArray(n.hiddenFamilies))for(let s of n.hiddenFamilies)Ro(s)&&se.add(s);if(Ce.clear(),Array.isArray(n.collapsedFamilies))for(let s of n.collapsedFamilies)Ro(s)&&Ce.add(s);xs(),x()},Os=()=>{ve.replaceChildren();let e=m?.skills??[],t=new Map;for(let n of e){let s=gt(n);t.set(s,(t.get(s)??0)+1)}let o=ht.filter(n=>t.has(n)||se.has(n));ve.hidden=o.length<2;for(let n of o){let s=!se.has(n),a=c("button","sk-chip");a.type="button",a.setAttribute("aria-pressed",s?"true":"false"),a.title=s?`Hide ${Ze[n]} skills`:`Show ${Ze[n]} skills`,a.append(c("span","",Ze[n]),c("span","sk-chip-count",String(t.get(n)??0))),a.addEventListener("click",()=>{s?se.add(n):se.delete(n),ze(),x(),ve.querySelectorAll(".sk-chip")[o.indexOf(n)]?.focus()}),ve.append(a)}},Ke=(e,t="neutral")=>{let o=c("span","sk-badge",e);return o.dataset.tone=t,o},Rs=e=>{switch(e){case"both":return"Both entry and disabled file exist";case"duplicate":return"Multiple entries for one ID";case"invalid":return"Frontmatter could not be parsed";case"empty":return"Entry file is empty";case"read-error":return"Entry cannot be read";case"manual":return"Manual invocation only";case"no-description":return"No description";default:return"Conflict"}},Mo=(e,t)=>{if(!t)return null;let o=c("p","sk-path");return o.append(c("span","sk-path-label",`${e}:`),c("code","",t)),o},ne=(e,t,o=!1,n=!1)=>{let s=c("button",o?"sk-inline-button sk-inline-primary":"sk-inline-button",e);return s.type="button",s.disabled=!!I||n,s.addEventListener("click",t),s},ln=e=>{let t=c("li","sk-conflict-item");t.dataset.tone=e.blocking?"error":"warning";let o=c("div","sk-conflict-copy");if(o.append(c("strong","",Rs(e.kind)),c("p","sk-conflict-message",e.message)),e.suggestion&&o.append(c("p","sk-conflict-suggestion",`Fix: ${e.suggestion}`)),e.kind==="both"?(o.append(Mo("Active entry",e.activePath)??c("span")),o.append(Mo("Disabled entry",e.disabledPath)??c("span"))):(e.activePath??e.disabledPath)&&o.append(Mo("Entry",e.activePath??e.disabledPath)??c("span")),t.append(o),e.kind==="both"&&e.activePath){let n=c("div","sk-conflict-actions");n.append(ne("Keep enabled",()=>void un(e,"enabled"),!1,Rt()),ne("Keep disabled",()=>void un(e,"disabled"),!1,Rt())),t.append(n)}return t},ys=()=>{if(ot.replaceChildren(),!m)return;let t=[...m.roots.filter(l=>!!l.error).map(l=>({kind:"read-error",skillId:"",message:`Cannot read ${l.label}: ${l.error??""} (${l.path})`,suggestion:"Check that the directory exists and is readable, then rescan.",activePath:l.path||null,disabledPath:null,blocking:!0})),...m.conflicts],o=t.filter(l=>l.blocking),n=t.filter(l=>!l.blocking);if(o.length===0&&n.length===0)return;let s=c("section","sk-conflicts");s.setAttribute("aria-label","Conflict check");let a=c("div","sk-section-head");if(a.append(c("h2","sk-section-title","Conflict check"),c("span","sk-section-count",`To resolve: ${o.length} \xB7 Warnings: ${n.length}`)),s.append(a),o.length>0){let l=c("ul","sk-conflict-list");for(let u of o)l.append(ln(u));s.append(l)}if(n.length>0){let l=c("details","sk-warning-details");l.append(c("summary","",`Warnings (${n.length})`));let u=c("ul","sk-conflict-list");for(let g of n)u.append(ln(g));l.append(u),s.append(l)}ot.append(s)},Is=()=>{let e=Be.open;Be.replaceChildren();let t=m;if(!t)return;let o=t.roots.filter(a=>a.exists).length;Be.append(c("summary","",`Detected skill sources: ${o}/${t.roots.length} available`));let n=new Map;for(let a of t.skills)a.activePaths.length>0&&n.set(a.sourceId,(n.get(a.sourceId)??0)+1);let s=c("ul","sk-source-list");for(let a of t.roots){let l=c("li","sk-source-item"),u=c("div","sk-source-head"),g=a.error?"Error":a.exists?"Available":"Not created";u.append(c("strong","",a.label),Ke(a.scope==="project"?"Project":"Global",a.scope==="project"?"info":"neutral"),Ke(g,a.error?"error":a.exists?"success":"neutral"));let k=c("div","sk-source-actions"),T=ne("Disable all",()=>Ps(a.sourceId),!1,(n.get(a.sourceId)??0)===0);if(k.append(T),a.path){let v=ne("Open folder",()=>{(async()=>{try{await Ue("POST","/sources/open",{path:a.path})}catch(F){U={text:Ne(F),tone:"error"},x()}})()},!1,!a.exists);k.append(v)}u.append(k),l.append(u,c("code","sk-source-path",a.path||"No path")),a.error&&l.append(c("p","sk-source-error",a.error)),s.append(l)}Be.append(s),Be.open=e},yn=()=>{if(Q.replaceChildren(),X!==null){let e=m?m.skills.filter(n=>(X?n.disabledPaths.length:n.activePaths.length)>0).length:0,t=c("div","sk-notice",X?`Skills to enable: ${e}.`:`Skills to disable: ${e}.`);t.dataset.tone="warning",t.setAttribute("role","status"),dn(t,m?.skills??[],()=>X===!0);let o=c("div","sk-notice-actions");o.append(ne(X?"Confirm enable":"Confirm disable",()=>void Ls(),!0),ne("Cancel",()=>{X=null,x()})),t.append(o),Q.append(t);return}if(oe!==null){let e=oe,t=m?.roots.find(a=>a.sourceId===e),o=(m?.skills??[]).filter(a=>a.sourceId===e&&a.activePaths.length>0),n=c("div","sk-notice",`Disable all skills in ${t?.label??e}? ${o.length} skill(s) will be changed.`);n.dataset.tone="warning",n.setAttribute("role","status"),dn(n,o,()=>!1);let s=c("div","sk-notice-actions");s.append(ne("Confirm disable",()=>void Ds(),!0,o.length===0),ne("Cancel",()=>{oe=null,x()})),n.append(s),Q.append(n);return}if(U){let e=c("div","sk-notice sk-notice-dismissible");e.dataset.tone=U.tone,e.setAttribute("role",U.tone==="error"?"alert":"status");let t=c("div","sk-notice-body",U.text),o=c("button","sk-notice-close","\xD7");if(o.type="button",o.setAttribute("aria-label","Dismiss notification"),o.addEventListener("click",()=>{U=null,yn()}),e.append(t,o),U.actions?.length){let n=c("div","sk-notice-actions");for(let s of U.actions)n.append(ne(s.label,s.onClick,s.primary));e.append(n)}Q.append(e);return}if(tt){let e=c("div","sk-notice",tt);e.dataset.tone="error",e.setAttribute("role","alert"),Q.append(e);return}if(re&&!m){let e=c("div","sk-notice","Reading skills\u2026");e.dataset.tone="info",e.setAttribute("role","status"),Q.append(e)}},dn=(e,t,o)=>{let n=c("details","sk-preview");n.open=!0,n.append(c("summary","","Files affected (current scan)"));let s=c("ul","sk-preview-list");for(let a of t){let l=o(a),u=l?a.disabledPaths:a.activePaths;for(let g of u){let k=c("li","");k.append(c("strong","",`${l?"Enable":"Disable"}: ${a.key}`),c("code","sk-source-path",g)),s.append(k)}}n.append(s),e.append(n)},In=async()=>{if(!I){I="undo",x();try{m=je(await Ue("POST","/skills/undo",{})),U={text:"The last bulk operation was undone.",tone:"success"}}catch(e){U={text:Ne(e),tone:"error"}}finally{I=null,x()}}},vs=()=>{if(!m){Uo.textContent=re?"Reading skills\u2026":"Skills not read yet.",No.textContent="After disabling an entry document, OpenCode no longer discovers that skill.";return}Uo.textContent=`${m.summary.advertised} of ${m.summary.total} skills visible to the model \xB7 ~${m.summary.estimatedTokens.toLocaleString("en")} tokens per request`;let e=[`${m.summary.disabled} disabled`],t=m.skills.filter(o=>o.scope==="project").length;if(We&&e.push(`${t} from project`),m.summary.blockingConflicts>0?e.push(`${m.summary.blockingConflicts} blocking conflicts`):e.push("No conflicts"),m.summary.warnings>0&&e.push(`${m.summary.warnings} warnings`),m.roots.some(o=>o.error)&&e.push("A skill directory cannot be read"),m.scannedAt>0){let o=new Date(m.scannedAt);Number.isNaN(o.getTime())||e.push(`Scanned ${o.toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"})}`)}No.textContent=e.join(" \xB7 ")},Cs=e=>{let t=c("div","sk-skill-action"),o=c("span","sk-action-note"),n=c("div","sk-action-top"),s=Rt();if(e.state==="conflict"){o.textContent=s?"Directory cannot be read":"Resolve conflicts first";let u=c("button","sk-inline-button","Resolve conflict");return u.type="button",u.disabled=!!I||s,u.addEventListener("click",()=>{ot.scrollIntoView({block:"nearest"}),ot.querySelector("button")?.focus()}),n.append(u),t.append(o,n),t}if(e.state==="mixed"){o.textContent=s?"Directory cannot be read":"Some entries disabled";let u=c("div","sk-mini-actions"),g=c("button","sk-inline-button","Enable all");g.type="button",g.disabled=!!I||s,g.addEventListener("click",()=>void wo(e,!0));let k=c("button","sk-inline-button","Disable all");return k.type="button",k.disabled=!!I||s,k.addEventListener("click",()=>void wo(e,!1)),u.append(g,k),t.append(o,u),t}let a=e.state==="enabled",l=c("button","sk-switch");return l.type="button",l.setAttribute("role","switch"),l.setAttribute("aria-checked",a?"true":"false"),l.setAttribute("aria-label",`${a?"Disable":"Enable"} ${e.name}`),l.dataset.skillId=e.key,l.disabled=!!I||s,l.append(c("span","sk-thumb")),l.addEventListener("click",()=>{l.disabled||wo(e,!a)}),o.textContent=s?"Directory cannot be read":a?"Enabled":"Disabled",n.append(l),t.append(o,n),t},pn=e=>{let t=c("article","sk-skill");t.dataset.state=e.state,t.setAttribute("role","listitem");let o=c("div","sk-skill-main"),n=c("div","sk-skill-head");if(n.append(c("strong","sk-name",e.name),Ke(e.scope==="project"?"Project":"Global",e.scope==="project"?"info":"neutral")),e.state==="enabled"&&!e.advertised&&n.append(Ke("Not advertised","warning")),yo(e)){let T=Ke("Claude sync","warning");T.title="Claude restores this skill when it syncs your account. Skills Manager reapplies your choice when the panel opens or a session starts or ends a turn.",n.append(T)}if(e.duplicateResolution){let T=e.duplicateResolution.status;n.append(Ke(T==="highest-scanned"?"Highest scanned precedence":T==="shadowed"?"Shadowed in scanned sources":"Duplicate: uncertain","warning"))}let s=c("div","sk-meta");if(e.name!==e.id&&s.append(c("code","sk-id",e.id)),e.rootPath){let T=c("span","sk-source",e.sourceId==="opencode-global"?"OpenCode":e.sourceId==="opencode-project"?"Project OpenCode":e.sourceId.replace(/-/g," "));T.title=e.rootPath,s.append(T)}e.estimatedTokens>0&&s.append(c("span","sk-token",`~${e.estimatedTokens.toLocaleString("en")} tok`));let a=e.description,u=c("p","sk-desc",a||"No description; the model will not select it automatically."),g=At.has(e.key);if(g&&u.classList.add("is-expanded"),o.append(n,s,u),a.length>88||a.includes(`
`)){let T=c("button","sk-desc-toggle",g?"Show less":"Show more");T.type="button",T.setAttribute("aria-expanded",g?"true":"false"),T.addEventListener("click",()=>{let v=!At.has(e.key);v?At.add(e.key):At.delete(e.key),u.classList.toggle("is-expanded",v),T.textContent=v?"Show less":"Show more",T.setAttribute("aria-expanded",v?"true":"false")}),o.append(T)}let k=e.conflicts.filter(T=>T.kind!=="both");if(k.length>0){let T=c("ul","sk-diagnostics");for(let v of k){let F=c("li","sk-diagnostic");F.append(c("p","sk-diagnostic-message",v.message)),v.suggestion&&F.append(c("p","sk-diagnostic-fix",`Fix: ${v.suggestion}`));let G=v.activePath??v.disabledPath;G&&F.append(c("code","sk-diagnostic-file",G)),T.append(F)}o.append(T)}return t.append(o,Cs(e)),t},Ms=()=>{vt="",be="all",xe="all",Me="default",se.clear(),gs.update({value:"",placeholder:"Search skills\u2026 (press /)"}),Rn(),$o.update({value:"all",options:An()}),Vo.update({value:"all",options:bn()}),Xo.update({value:"default",options:xn()}),ze(),x()},ws=()=>{et.replaceChildren();let e=m;if(!e)return;let t=ks();if(t.length===0){let n=vt.trim().length>0||be!=="all"||xe!=="all"||se.size>0,s=c("div","sk-empty");if(s.append(c("h2","",e.skills.length===0?"No skills found":"No matching skills"),c("p","",e.skills.length===0?`Check that a skill directory such as ${e.roots[0]?.path??"the skills directory"} exists, or rescan.`:"Try another search term or change the filters.")),e.skills.length>0&&n){let a=c("div","sk-empty-actions");a.append(ne("Reset filters",Ms)),s.append(a)}et.append(s);return}let o=new Map;for(let n of t){let s=gt(n),a=o.get(s);a?a.push(n):o.set(s,[n])}if(o.size<2){let n=c("div","sk-group-list");n.setAttribute("role","list");for(let s of t)n.append(pn(s));et.append(n);return}for(let n of ht){let s=o.get(n);if(!s)continue;let a=c("details","sk-group");a.open=!Ce.has(n);let l=c("summary","sk-group-head"),u=s.filter(T=>T.state==="enabled").length,g=s.reduce((T,v)=>T+v.estimatedTokens,0);l.append(c("span","sk-group-title",Ze[n]),c("span","sk-group-meta",`${u}/${s.length} on \xB7 ~${g.toLocaleString("en")} tok`)),a.addEventListener("toggle",()=>{a.open!==!Ce.has(n)&&(a.open?Ce.delete(n):Ce.add(n),ze())});let k=c("div","sk-group-list");k.setAttribute("role","list");for(let T of s)k.append(pn(T));a.append(l,k),et.append(a)}},Us=()=>{let e=m?m.roots.some(t=>t.error)?1:m.summary.blockingConflicts>0?m.summary.blockingConflicts:null:null;e!==sn&&(sn=e,Te.setBadge(e).catch(()=>{}))},x=()=>{yt.setAttribute("aria-busy",re?"true":"false"),Us(),vs(),yn(),ys(),Is(),Os(),ws(),Ts.update({label:re?"Reading\u2026":"Rescan",loading:re,disabled:re||!!I});let e=Rt();ms.update({disabled:re||!!I||!m||e}),hs.update({disabled:re||!!I||!m||e})},Ns=e=>{Array.from(document.querySelectorAll("[data-skill-id]")).find(o=>o.dataset.skillId===e)?.focus()},we=async(e=!1,t=!1)=>{let o=++kt;re=!0,t||(tt=null),e&&x();try{let n=je(await Ue("GET","/skills"));if(o!==kt)return;m=n,tt=null}catch(n){o===kt&&!t&&(tt=Ne(n))}finally{o===kt&&(re=!1,x())}},wo=async(e,t)=>{if(!I){I=`toggle:${e.id}`,X=null,U=null,x();try{m=je(await Ue("POST","/skills/toggle",{id:e.key,enabled:t})),U={text:t?`Enabled ${e.name}.`:`Disabled ${e.name}; OpenCode will no longer discover it after the next scan.`,tone:"success"},Te.toast({kind:"success",message:t?`Enabled ${e.name}`:`Disabled ${e.name}`}).catch(()=>{})}catch(o){U={text:Ne(o),tone:"error"},I=null,x(),we(!1,!0);return}I=null,x(),Ns(e.id)}},un=async(e,t)=>{if(I)return;let o=e.activePath??e.disabledPath;if(o){I=`resolve:${o}`,X=null,U=null,x();try{let n=await Ue("POST","/skills/resolve",{path:o,keep:t}),s=n&&typeof n=="object"&&typeof n.backupPath=="string"?n.backupPath:null;m=je(n),U={text:t==="enabled"?`Kept the enabled entry${s?`; the old disabled file was backed up to ${s}`:""}.`:`Kept the disabled entry${s?`; the old disabled file was backed up to ${s}`:""}.`,tone:"success"},Te.toast({kind:"success",message:"Entry conflict resolved"}).catch(()=>{})}catch(n){U={text:Ne(n),tone:"error"},I=null,x(),we(!1,!0);return}I=null,x()}},vn=e=>{!m||I||(X=e,oe=null,U=null,x(),Q.scrollIntoView({block:"nearest"}),Q.querySelector("button")?.focus())},Ls=async()=>{if(X===null||I)return;let e=X;X=null,I="bulk",U=null,x();try{let t=m?.skills.flatMap(s=>e?s.disabledPaths:s.activePaths)??[],o=await Ue("POST","/skills/bulk",{enabled:e,expectedPaths:t}),n=o&&typeof o=="object"&&Array.isArray(o.changed)?o.changed.filter(s=>typeof s=="string"):[];m=je(o),U={text:e?`Skills enabled: ${n.length}.`:`Skills disabled: ${n.length}.`,tone:"success",...o&&typeof o=="object"&&o.undoAvailable?{actions:[{label:"Undo last action",onClick:()=>void In()}]}:{}},Te.toast({kind:"success",message:e?`Skills enabled: ${n.length}.`:`Skills disabled: ${n.length}.`}).catch(()=>{})}catch(t){U={text:Ne(t),tone:"error"},I=null,x(),we(!1,!0);return}I=null,x()},Ps=e=>{!m||I||(oe=e,X=null,U=null,x(),Q.scrollIntoView({block:"nearest"}),Q.querySelector("button")?.focus())},Ds=async()=>{if(!m||I||oe===null)return;let e=oe,t=m.skills.filter(o=>o.sourceId===e&&o.activePaths.length>0);if(oe=null,t.length===0){x();return}I="bulk",U=null,x();try{let o=t.flatMap(a=>a.activePaths),n=await Ue("POST","/skills/bulk",{enabled:!1,sourceId:e,expectedPaths:o});m=je(n);let s=n&&typeof n=="object"&&Array.isArray(n.changed)?n.changed.filter(a=>typeof a=="string"):t.map(a=>a.key);U={text:`Skills disabled in ${m.roots.find(a=>a.sourceId===e)?.label??e}: ${s.length}.`,tone:"success",...n&&typeof n=="object"&&n.undoAvailable?{actions:[{label:"Undo last action",onClick:()=>void In()}]}:{}}}catch(o){U={text:Ne(o),tone:"error"},I=null,x(),we(!1,!0);return}I=null,x()},Cn=e=>{let t=typeof e=="string"&&e?e:null;if(an){t!==We?(We=t,m=null,X=null,oe=null,cn(t),we(!0)):x();return}an=!0,We=t,cn(t),we(!0)};Te.onReady(e=>{po(e,document.documentElement),document.documentElement.lang="en",document.title="Skills Manager",Cn(e.directory)});Te.onDirectory(e=>Cn(e));document.title="Skills Manager";x();})();
