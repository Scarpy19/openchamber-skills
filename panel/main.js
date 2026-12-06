"use strict";(()=>{var k="openchamber.sdk";var et="data-oc-scrolling",Rt=`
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
:hover, [${et}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${et}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${et}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${et}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function yt(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",n=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;i.hasAttribute("data-oc-scrolling")||i.setAttribute("data-oc-scrolling","");let a=o.get(i);a!==void 0&&clearTimeout(a),o.set(i,setTimeout(()=>{o.delete(i),i.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var An=`(${yt.toString()})(document);`;var Vo=e=>{let t=[],o=0,n=0;return{push:i=>{for(t.push(i),n+=i.length;n-o>e&&t.length>1;){let a=t.shift();n-=a?.length??0,o=0}},pull:i=>{let a=0;for(;a<i.length&&t.length>0;){let d=t[0],u=Math.min(i.length-a,d.length-o);i.set(d.subarray(o,o+u),a),a+=u,o+=u,o>=d.length&&(t.shift(),n-=d.length,o=0)}i.fill(0,a)},clear:()=>{t.length=0,o=0,n=0},get size(){return n-o}}};var Wo=/^[a-z][a-z0-9-]{0,39}$/;var Fo=e=>Object(e)===e&&!Array.isArray(e),It=(e,t)=>Object.keys(e).every(o=>t.includes(o)),Bo=e=>String(e)===e&&e.length>=1&&e.length<=60,Ko=e=>String(e)===e&&e.length>=1&&e.length<=80,jo=e=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!Fo(o)||!Wo.test(o.id)||!Bo(o.label)||o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1||t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!It(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!It(o,["kind","id","label","value","options","disabled"])||!Ko(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let i of o.options){if(!Fo(i)||!It(i,["value","label"])||!Ko(i.value)||!Bo(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(o.value))return!1}return!0};var bn=1024*1024;var zo=["{id}","{segment}","{segments+}"];var Ns=new Set(zo);var qo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Ps=new Set(qo);var vt=e=>"bytes"in e?e.bytes.byteLength:e.content.length,Jo=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var Yo=/^[A-Za-z0-9_-]{1,80}$/;var Qo=["left","right","top","bottom"];var Zo=(e,t=0,o={remaining:16e3})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!Zo(i,t+1,o))return!1;return!0},Ct=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(t=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Ct);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Ct)}return String(e)===e||Number.isFinite(e)},wt=e=>{try{return String(e.id)!==e.id||!Yo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Qo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Zo(e.data)||!Ct(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var Ut=2e3;var tr=["file","directory","other","missing"],Nt=e=>!!(e&&"sessionId"in e),Lt=e=>!!(e&&"sent"in e&&!("sessionId"in e));var or=/^[0-9a-f]{7,64}$/i,Pt=e=>or.test(e),tt=500,ot=32e3,rr=16e3,nr=128,sr=200,ir=2e3,ar=16e3,cr=80,lr=200,dr=16e3;var pr=2e3;var Dt=2e4,rt=1024,nt=2e6;var st=64e3,it=8e3,Gt=4e3;var Ht=96e4,xn=60*6e4;var ur=999,Er=1e4,Be=500,_r=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],fr=["stopped","starting","ready","failed"],On=new Set(_r),Sr=e=>On.has(e),Tr=e=>e&&Sr(e)?e:"HOST_REJECTED",Me=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(Me):Object(e)===e?Object.values(e).every(Me):!1,mr=e=>Me(e)&&JSON.stringify(e).length<=dr,er=e=>e?.trim().slice(0,lr)??"",Ue=e=>{let t=e.id.trim().slice(0,nr),o=e.title.trim().slice(0,sr),n=e.url.trim().slice(0,ir),i=e.text?.trim().slice(0,ar),a=e.author?.trim().slice(0,cr),d=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:d};if(i&&(u.text=i),a&&(u.author=a),d==="pull"){let g=er(e.branches?.head),A=er(e.branches?.base);g&&A&&(u.branches={head:g,base:A})}return mr(e.data)&&(u.data=e.data),u},$t=e=>{let t=Ue(e);return e.projectId&&(t.projectId=e.projectId),e.navigation&&(t.navigation=e.navigation),e.worktree&&(t.worktree=e.worktree),t},Xt=e=>{let t={text:e.text.trim().slice(0,rr)};return e.send&&(t.send=!0),t},Vt=e=>e===null||!Number.isFinite(e)?null:Math.min(ur,Math.max(0,Math.round(e))),Ft=e=>Number.isFinite(e)?Math.min(Er,Math.max(0,Math.ceil(e))):0;var Ne=e=>e.length>0&&e.length<=rt&&!e.includes("\0")&&!e.includes("\\");var at=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>pr?!1:!e.split("/").some(o=>o==="."||o===".."),Rn=new Set(fr),Bt=e=>!!(e&&"status"in e&&Rn.has(String(e.status))&&!("body"in e)),ct=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Kt=e=>!!(e&&"content"in e&&String(e.content)===e.content),Wt=e=>!!(e&&"written"in e&&e.written===!0),jt=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),yn=new Set(tr),zt=e=>!!(e&&"kind"in e&&"size"in e&&yn.has(String(e.kind))&&Number.isFinite(e.size)),qt=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),In=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),vn=e=>Object(e)===e?e:null,Mt=e=>String(e)===e&&e.length>0,Cn=e=>{if(!Mt(e.id))return null;if(e.ok===!0){let t={channel:k,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(t.payload=e.payload),t}return e.ok===!1&&Mt(e.error)?{channel:k,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:Tr(Mt(e.code)?e.code:void 0)}:null},Jt=e=>{let t=vn(e);return!t||t.channel!==k||t.v!==1?null:t.type==="result"?Cn(t):!In.has(String(t.type))||Object(t.payload)!==t.payload?null:t};var hr=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,wn=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",S=class extends Error{code;constructor(t,o){super(o),this.name="HostRequestError",this.code=t}},gr=()=>Promise.reject(new S("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),lt=()=>Promise.reject(new S("BAD_PATH",`File path must be 1 to ${rt} characters without NUL or backslash.`)),dt=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new S("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},h=e=>(e.value+=1,`oc-${e.value}`),to=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new S("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??(r=>r===t.parent),n=e.requestTimeoutMs??Dt,i=new Set,a=new Set,d=new Set,u=new Set,g=new Set,A=new Set,T=new Set,U=new Set,F=new Set,G=new Set,j=new Set,se=new Set,ve=[],ie=null,ae=null,Z=new Set,Ae=new Set,Se=null,Te=null,Ce=!1,ce=new Map,le=new Map,de=new Map,B=!1,p={value:0},E=null,pe=null,Ve=!1,Fe=!1,Co=null,z=null,wo=r=>r?{sessionId:r.id,phase:r.busy?"started":"completed"}:null,K=r=>{t.parent.postMessage(r,"*")},Mo=()=>{B||t.parent===t||se.size===0||E?.features?.lateGenerateResults!==!0||K({channel:k,v:1,type:"generate-late-listen"})},v=(r,s)=>{for(let f of r)try{f(s)}catch(_){console.error(_)}},Uo=r=>{if(!(r instanceof MessageEvent)||!o(r.source))return;let s=Jt(r.data);if(!s)return;if(s.type==="workspace"){let _=le.get(s.payload.subscriptionId);_&&v([_],s.payload.snapshot);return}if(s.type==="shells"){let _=de.get(s.payload.subscriptionId);_&&v([_],s.payload.snapshot);return}if(s.type==="microphone-audio"){z?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let _=z;if(!_)return;z=null,_.release(),v(_.endedListeners,s.payload.reason);return}if(s.type==="ready"){E=s.payload,pe=wo(s.payload.session),v(i,s.payload),v(a,s.payload.directory),v(d,s.payload.session),pe&&v(u,pe),v(g,s.payload.connection),v(A,s.payload.settings),v(T,s.payload.item),s.payload.block&&v(U,s.payload.block),Mo();return}if(s.type==="service-event"){v(F,s.payload);return}if(s.type==="generate-late"){se.size===0?ve.push(s.payload):v(se,s.payload);return}if(s.type==="directory"){E&&(E={...E,directory:s.payload.directory}),v(a,s.payload.directory);return}if(s.type==="session"){E&&(E={...E,session:s.payload.session}),s.payload.session?pe?.sessionId!==s.payload.session.id&&(pe=wo(s.payload.session)):pe=null,v(d,s.payload.session);return}if(s.type==="session-lifecycle"){pe=s.payload,v(u,s.payload);return}if(s.type==="connection"){E&&(E={...E,connection:s.payload.connection}),v(g,s.payload.connection);return}if(s.type==="settings"){E&&(E={...E,settings:s.payload.settings}),v(A,s.payload.settings);return}if(s.type==="item"){E&&(E={...E,item:s.payload.item}),v(T,s.payload.item);return}if(s.type==="status-control-event"){v(G,s.payload);return}if(s.type==="popover-closed"){v(j,s.payload);return}if(s.type==="action"){let _=R=>{B||K({channel:k,v:1,type:"action-result",id:s.id,payload:R})},O=ae;if(!O){_({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>O(s.payload)).then(()=>_({ok:!0}),R=>{let C=(R instanceof Error?R.message:String(R)).trim();_({ok:!1,error:(C||"Action failed.").slice(0,Be)})});return}if(s.type==="file-open"){let _=s.payload;if(Te&&Jo(Te,_))return;Te=_,v(Z,s.payload);return}if(s.type==="file-saved"){v(Ae,s.payload.version);return}if(s.type==="file-snapshot"){let _=C=>{B||K({channel:k,v:1,type:"file-snapshot-result",id:s.id,payload:C})},O=C=>_({error:(C.trim()||"Could not read the edited file.").slice(0,Be)}),R=Se;if(!R){O("This extension does not edit files.");return}Promise.resolve().then(()=>R(s.payload.purpose)).then(C=>{if(vt(C)>2e7){O(`The file is over ${2e7} ${"bytes"in C?"bytes":"characters"}.`);return}if(C.version.length>256){O(`The snapshot version is over ${256} characters.`);return}_({snapshot:"bytes"in C?{bytes:C.bytes,version:C.version}:{content:C.content,version:C.version}})},C=>O(C instanceof Error?C.message:String(C)));return}if(s.type==="resolve"){let _=R=>{K({channel:k,v:1,type:"resolve-result",id:s.id,payload:R})},O=ie;if(!O){_({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>O(s.payload)).then(R=>_({item:R?Ue(R):null}),R=>{let C=(R instanceof Error?R.message:String(R)).trim();_({error:(C||"Command failed.").slice(0,Be)})});return}let f=ce.get(s.id);if(f){if(clearTimeout(f.timer),ce.delete(s.id),s.ok){f.resolve(s.payload);return}f.reject(new S(s.code,s.error))}};t.addEventListener("message",Uo),K({channel:k,v:1,type:"hello"});let X=(r,s=n)=>B||t.parent===t?Promise.reject(new S("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((f,_)=>{let O=setTimeout(()=>{ce.delete(r.id),_(new S("HOST_TIMEOUT","Host did not answer in time."))},s);ce.set(r.id,{resolve:f,reject:_,timer:O}),K(r)}),D=r=>X(r).then(()=>{}),N={channel:k,v:1},kt=r=>{!B&&t.parent!==t&&K(r)},No=()=>kt({...N,type:"file-save"}),bt=()=>{!B&&t.parent!==t&&K({...N,type:"microphone-close",id:h(p)})},hn=async()=>{if(z)throw new S("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new S("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let r=globalThis.AudioContext;if(typeof r!="function")throw new S("UNSUPPORTED","This frame has no Web Audio.");let s=new r;if(s.sampleRate<8e3||s.sampleRate>192e3)throw s.close().catch(()=>{}),new S("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let f=s.state==="suspended"?s.resume().catch(()=>{}):void 0,_=Vo(Math.round(s.sampleRate/4)),O=s.createScriptProcessor(1024,1,1);O.onaudioprocess=Y=>_.pull(Y.outputBuffer.getChannelData(0));let R=s.createMediaStreamDestination();O.connect(R);let C=new Set,we={queue:_,endedListeners:C,release:()=>{O.onaudioprocess=null,O.disconnect(),_.clear();for(let Y of R.stream.getTracks())Y.stop();s.close().catch(()=>{})}};z=we;try{let Y=await X({...N,type:"microphone-open",id:h(p),payload:{sampleRate:s.sampleRate}},12e4);if(!Y||!("opened"in Y)||Y.opened!==!0)throw new S("HOST_REJECTED","Host did not open the microphone.");if(await f,z!==we)throw new S("DISCONNECTED","The microphone closed while it was opening.")}catch(Y){throw z===we&&(z=null),we.release(),bt(),Y}return{stream:R.stream,close:()=>{z===we&&(z=null,we.release(),bt())},onEnded:Y=>(C.add(Y),()=>{C.delete(Y)})}},Lo=r=>{!hr(r)||!wn(r)||(r.preventDefault(),No())},Po=r=>{!hr(r)||r.key!=="Escape"||E?.surface!=="popover"||!E.popover||(r.preventDefault(),$o(E.popover.id,"escape").catch(()=>{}))},Ye=()=>{let r=E?.surface==="popover"?E.popover:void 0;if(!r)return;let s=Ve||Fe;Co!==s&&(Co=s,Xo(r.id,s).catch(()=>{}))},Qe=()=>{E?.surface!=="popover"||Ve||(Ve=!0,Ye())},Do=r=>{E?.surface!=="popover"||r.relatedTarget!==null||!Ve||(Ve=!1,Ye())},Go=()=>{E?.surface!=="popover"||Fe||(Fe=!0,Ye())},Ho=()=>{E?.surface!=="popover"||!Fe||(Fe=!1,Ye())},ee=(r,s=1024)=>{if(!r.trim()||r.length>s)throw new S("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},xt=async r=>{r.kind!=="projects"&&ee(r.projectId);let s=await X({...N,type:"workspace-read",id:h(p),payload:r});if(!s||!("kind"in s)||!("state"in s)||s.kind!==r.kind)throw new S("HOST_REJECTED","Host did not return workspace data.");return s},Ot=async(r,s)=>{r.kind!=="projects"&&ee(r.projectId);let f=h(p);le.set(f,s);try{await D({...N,type:"workspace-subscribe",id:h(p),payload:{subscriptionId:f,query:r}})}catch(_){throw le.delete(f),B||K({...N,type:"workspace-unsubscribe",id:h(p),payload:{subscriptionId:f}}),_}return()=>{!le.delete(f)||B||K({...N,type:"workspace-unsubscribe",id:h(p),payload:{subscriptionId:f}})}},gn=async(r,s)=>{r.kind==="session"&&ee(r.sessionId),r.kind==="project"&&ee(r.projectId);let f=h(p);de.set(f,s);try{await D({...N,type:"shells-subscribe",id:h(p),payload:{subscriptionId:f,scope:r}})}catch(_){throw de.delete(f),B||K({...N,type:"shells-unsubscribe",id:h(p),payload:{subscriptionId:f}}),_}return()=>{!de.delete(f)||B||K({...N,type:"shells-unsubscribe",id:h(p),payload:{subscriptionId:f}})}},Ze=async r=>{if("key"in r&&(r.key.length===0||r.key.length>128))throw new S("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!Me(r.value))throw new S("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>65536)throw new S("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&E?.features?.deviceStorage!==!0)throw new S("UNSUPPORTED","This host does not support device storage.");let s=await X({...N,type:"storage",id:h(p),payload:r});if(!s||!("storage"in s)||s.op!==r.op)throw new S("HOST_REJECTED","Host did not return storage data.");return s},$o=(r,s)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...N,type:"popover-close",id:h(p),payload:s?{id:r,reason:s}:{id:r}}),Xo=(r,s)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...N,type:"popover-anchor",id:h(p),payload:{id:r,active:s}});return t.addEventListener("keydown",Po,!0),t.addEventListener("pointerover",Qe),t.addEventListener("pointermove",Qe),t.addEventListener("pointerout",Do),t.addEventListener("focus",Go),t.addEventListener("blur",Ho),{onAction:r=>(ae=r,()=>{ae===r&&(ae=null)}),listProjects:async()=>{let r=await xt({kind:"projects"});if(r.kind!=="projects")throw new S("HOST_REJECTED","Expected projects.");return r},listWorktrees:async r=>{let s=await xt({kind:"worktrees",projectId:r});if(s.kind!=="worktrees")throw new S("HOST_REJECTED","Expected worktrees.");return s},listSessions:async r=>{let s=await xt({kind:"sessions",projectId:r});if(s.kind!=="sessions")throw new S("HOST_REJECTED","Expected sessions.");return s},onProjects:r=>Ot({kind:"projects"},s=>{s.kind==="projects"&&r(s)}),onWorktrees:(r,s)=>Ot({kind:"worktrees",projectId:r},f=>{f.kind==="worktrees"&&s(f)}),onSessions:(r,s)=>Ot({kind:"sessions",projectId:r},f=>{f.kind==="sessions"&&s(f)}),onRunningShells:(r,s)=>gn(r,s),readShellOutput:async(r,s)=>{ee(r,128);let f=s?.cursor;if(f!==void 0&&(!Number.isInteger(f)||f<0))throw new S("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let _=s?.tailBytes;if(_!==void 0&&(!Number.isInteger(_)||_<1||_>65536))throw new S("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let R=await X({...N,type:"shell-output",id:h(p),payload:{shellId:r,cursor:f,tailBytes:_}});if(!R||typeof R.output!="string"||!Number.isFinite(R.cursor))throw new S("HOST_REJECTED","Host did not return shell output.");return R},stopShell:async r=>{if(ee(r,128),(await X({...N,type:"shell-stop",id:h(p),payload:{shellId:r}}))?.stopped!==!0)throw new S("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async r=>{ee(r),await D({...N,type:"open-session",id:h(p),payload:{sessionId:r}})},storage:{get:async(r,s)=>{let f=dt(s),_={op:"get",key:r};f&&(_.scope=f);let O=await Ze(_);return O.op==="get"&&O.found?O.value:void 0},set:async(r,s,f)=>{let _=dt(f),O={op:"set",key:r,value:s};_&&(O.scope=_),await Ze(O)},delete:async(r,s)=>{let f=dt(s),_={op:"delete",key:r};f&&(_.scope=f),await Ze(_)},keys:async r=>{let s=dt(r),f={op:"keys"};s&&(f.scope=s);let _=await Ze(f);if(_.op!=="keys")throw new S("HOST_REJECTED","Expected storage keys.");return _.keys}},onReady:r=>(i.add(r),E&&r(E),()=>{i.delete(r)}),onDirectory:r=>(a.add(r),E&&r(E.directory),()=>{a.delete(r)}),onSession:r=>(d.add(r),E&&r(E.session),()=>{d.delete(r)}),onSessionLifecycle:r=>(u.add(r),pe&&r(pe),()=>{u.delete(r)}),onConnection:r=>(g.add(r),E&&r(E.connection),()=>{g.delete(r)}),onSettings:r=>(A.add(r),E&&r(E.settings),()=>{A.delete(r)}),onItem:r=>(T.add(r),E&&r(E.item),()=>{T.delete(r)}),onBlock:r=>(U.add(r),E?.block&&r(E.block),()=>{U.delete(r)}),onServiceEvent:r=>(F.add(r),()=>{F.delete(r)}),onStatusControl:r=>(G.add(r),()=>{G.delete(r)}),onPopoverClosed:r=>(j.add(r),()=>{j.delete(r)}),setStatusControls:r=>E?.features?.statusControls!==!0?Promise.reject(new S("UNSUPPORTED","This host does not support status controls.")):jo(r)?D({...N,type:"status-controls",id:h(p),payload:{controls:r}}):Promise.reject(new S("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:r=>E?.features?.popovers!==!0?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):wt(r)?D({...N,type:"popover-open",id:h(p),payload:r}):Promise.reject(new S("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:$o,setPopoverAnchorActive:Xo,onResolve:r=>(ie=r,()=>{ie===r&&(ie=null)}),toast:r=>{let s=r.message.trim();return!s||s.length>tt?Promise.reject(new S("HOST_REJECTED",`Toast message must contain 1 to ${tt} characters.`)):r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>ot)?Promise.reject(new S("HOST_REJECTED",`Toast copy text must contain 1 to ${ot} characters.`)):D({channel:k,v:1,type:"toast",id:h(p),payload:{...r,message:s}})},openUrl:r=>D({channel:k,v:1,type:"open-url",id:h(p),payload:{url:r}}),openCommit:r=>Pt(r)?D({channel:k,v:1,type:"open-commit",id:h(p),payload:{sha:r}}):Promise.reject(new S("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:r=>D({channel:k,v:1,type:"block-answer",id:h(p),payload:{text:r.trim().slice(0,Ut)}}),openSurface:r=>D({channel:k,v:1,type:"open-surface",id:h(p),payload:{surfaceId:r}}),writeClipboard:r=>D({channel:k,v:1,type:"clipboard-write",id:h(p),payload:{text:r}}),compose:r=>D({channel:k,v:1,type:"compose",id:h(p),payload:r}),attach:r=>D({channel:k,v:1,type:"attach",id:h(p),payload:Ue(r)}),startSession:async r=>{r.projectId!==void 0&&ee(r.projectId);let s=r.worktree;s&&s!==!0&&(s.kind==="existing"?ee(s.directory):(s.name!==void 0&&ee(s.name,200),s.baseBranch!==void 0&&ee(s.baseBranch,200)));let f=await X({channel:k,v:1,type:"start-session",id:h(p),payload:$t(r)},e.requestTimeoutMs??18e4);if(!Nt(f))throw new S("HOST_REJECTED","Host did not return a session.");return f},prompt:r=>X({channel:k,v:1,type:"prompt",id:h(p),payload:Xt(r)}).then(s=>{if(!Lt(s))throw new S("HOST_REJECTED","Host did not return a prompt result.");return s}),sessionLink:r=>D({channel:k,v:1,type:"session-link",id:h(p),payload:Ue(r)}),close:()=>D({channel:k,v:1,type:"close",id:h(p)}),oauthStart:()=>D({channel:k,v:1,type:"oauth-start",id:h(p)}),oauthDisconnect:()=>D({channel:k,v:1,type:"oauth-disconnect",id:h(p)}),request:r=>(at(r.path)?X({channel:k,v:1,type:"request",id:h(p),payload:r}):gr()).then(s=>{if(!ct(s))throw new S("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:r=>(at(r.path)?X({channel:k,v:1,type:"service-request",id:h(p),payload:r}):gr()).then(s=>{if(!ct(s))throw new S("HOST_REJECTED","Host service request result was empty.");return s}),serviceStatus:()=>X({channel:k,v:1,type:"service-status",id:h(p)}).then(r=>{if(!Bt(r))throw new S("HOST_REJECTED","Host did not return service status.");return r}),readFile:r=>(Ne(r)?X({channel:k,v:1,type:"file-read",id:h(p),payload:{path:r}}):lt()).then(s=>{if(!Kt(s))throw new S("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(r,s)=>Ne(r)?s.length>nt?Promise.reject(new S("FILE_TOO_LARGE",`Content is over ${nt} characters.`)):X({channel:k,v:1,type:"file-write",id:h(p),payload:{path:r,content:s}}).then(f=>{if(!Wt(f))throw new S("HOST_REJECTED","Host did not confirm the write.");return f}):lt(),listDir:r=>(Ne(r)?X({channel:k,v:1,type:"file-list",id:h(p),payload:{path:r}}):lt()).then(s=>{if(!jt(s))throw new S("HOST_REJECTED","Host did not return directory entries.");return s}),stat:r=>(Ne(r)?X({channel:k,v:1,type:"file-stat",id:h(p),payload:{path:r}}):lt()).then(s=>{if(!zt(s))throw new S("HOST_REJECTED","Host did not return file status.");return s}),generate:r=>{let s=r.prompt.trim(),f=r.system?.trim();if(s.length===0||s.length>st)return Promise.reject(new S("HOST_REJECTED",`Prompt must be 1 to ${st} characters.`));if(f!==void 0&&(f.length===0||f.length>it))return Promise.reject(new S("HOST_REJECTED",`System prompt must be 1 to ${it} characters.`));let _=r.maxOutputTokens===void 0?void 0:Math.min(Gt,Math.max(1,Math.floor(r.maxOutputTokens)));if(_!==void 0&&!Number.isFinite(_))return Promise.reject(new S("HOST_REJECTED","maxOutputTokens must be a number."));let O={prompt:s};return f!==void 0&&(O.system=f),_!==void 0&&(O.maxOutputTokens=_),X({channel:k,v:1,type:"generate",id:h(p),payload:O},e.requestTimeoutMs??Ht).then(R=>{if(!qt(R))throw new S("HOST_REJECTED","Host did not return generated text.");return R})},onLateGenerateResult:r=>{se.add(r);for(let s of ve.splice(0))v([r],s);return Mo(),()=>{se.delete(r)}},openMicrophone:hn,setBadge:r=>D({channel:k,v:1,type:"badge",id:h(p),payload:{count:Vt(r)}}),setHeight:r=>D({channel:k,v:1,type:"resize",id:h(p),payload:{height:Ft(r)}}),onFileOpen:r=>(Z.add(r),Ce||(Ce=!0,t.addEventListener("keydown",Lo,!0)),Te&&r(Te),()=>{Z.delete(r)}),onFileSnapshot:r=>(Se=r,()=>{Se===r&&(Se=null)}),onFileSaved:r=>(Ae.add(r),()=>{Ae.delete(r)}),reportFileChange:r=>kt({...N,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:No,reportFileUnsupported:()=>kt({...N,type:"file-unsupported"}),dispose:()=>{for(let r of le.keys())K({...N,type:"workspace-unsubscribe",id:h(p),payload:{subscriptionId:r}});le.clear();for(let r of de.keys())K({...N,type:"shells-unsubscribe",id:h(p),payload:{subscriptionId:r}});de.clear(),z&&(bt(),z.release(),z=null),B=!0,ie=null,ae=null,Se=null,Z.clear(),Ae.clear(),Ce&&t.removeEventListener("keydown",Lo,!0),t.removeEventListener("message",Uo),t.removeEventListener("keydown",Po,!0),t.removeEventListener("pointerover",Qe),t.removeEventListener("pointermove",Qe),t.removeEventListener("pointerout",Do),t.removeEventListener("focus",Go),t.removeEventListener("blur",Ho);for(let r of ce.values())clearTimeout(r.timer),r.reject(new S("HOST_UNAVAILABLE","Host client was disposed."));ce.clear(),i.clear(),a.clear(),d.clear(),u.clear(),g.clear(),A.clear(),T.clear(),U.clear(),F.clear(),G.clear(),j.clear(),se.clear(),ve.length=0}}};var Rr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Zs=new Set(Rr);var Mn=10*6e4;var Un=10*6e4;var Nn=10*6e4;var Ln=10*6e4;var yr=["none","agent","user"];var ti=new Set(yr);var Pn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Dn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Ir=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of Pn)t.style.setProperty(o,e.tokens[n]);for(let[o,n,i]of Dn){let a=e.tokens[i]??"";t.style.setProperty(o,a),t.style.setProperty(n,a)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},oo=(e,t)=>{Ir(e.theme,t),t.dataset&&(t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode)};var Gn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},w=(e,t)=>`var(--${e}, var(--oc-${Gn[e]}, ${t}))`,Ee=w("surface-background","transparent"),ut=w("surface-elevated","transparent"),Le=w("surface-elevated-foreground","inherit"),q=w("surface-foreground","inherit"),L=w("surface-muted-foreground","gray"),Hn=w("surface-muted","transparent"),ke=w("interactive-border","currentColor"),W=w("interactive-hover","transparent"),be=w("interactive-active","transparent"),ro=w("interactive-selection","transparent"),no=w("interactive-selection-foreground","inherit"),ue=w("primary","currentColor"),so=w("primary-text","inherit"),io=w("error-text","inherit"),$n=w("font-sans","inherit"),ao=w("font-mono","monospace"),Mr=w("radius","9px"),co=`calc(${Mr} - 2px)`,vr=`calc(${Mr} - 4px)`,P=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${o})`,Cr=`background-image: linear-gradient(${W}, ${W});`,lo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,po="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",wr="box-shadow: var(--oc-sdk-lit);",uo=`inset 0 0.5px 0 0 ${P(q,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Xn=`
:root {
  --oc-sdk-edge: ${P(q,16)};
  --oc-sdk-field-bg: ${ut};
  --oc-sdk-raised-bg: ${Ee};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${P(q,14)};
  --oc-sdk-field-bg: ${P(Ee,50,ut)};
  --oc-sdk-raised-bg: ${ut};
  --oc-sdk-field-lift: ${uo};
  --oc-sdk-raised-lift: ${uo};
  --oc-sdk-lit: ${uo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,pt=e=>{let t=w(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${w(`${e}-text`,"inherit")}; }`},c=e=>`calc(${e}rem / 14)`,Vn=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${c(8)}; height: ${c(32)}; padding: 0 ${c(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${c(6)}; height: ${c(28)}; padding: 0 ${c(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${c(4)}; height: ${c(24)}; padding: 0 ${c(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${c(14)}; height: ${c(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${c(32)}; padding: 0 ${c(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${c(8)} ${c(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${c(34)}; padding-right: ${c(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${c(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${c(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${c(24)}; height: ${c(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${c(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${c(28)}; padding: 0 ${c(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${c(2)}; min-width: ${c(160)}; max-width: calc(100vw - ${c(16)}); max-height: min(${c(320)}, calc(100vh - ${c(16)})); overflow: auto; padding: ${c(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${c(2)} ${c(2)} ${c(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${c(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${c(8)}; width: 100%; padding: ${c(6)} ${c(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${c(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${c(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${c(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${c(14)}; height: ${c(14)}; margin-top: ${c(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${c(36)}; height: ${c(20)}; --oc-sdk-thumb-travel: ${c(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${c(2)}; left: ${c(2)}; width: ${c(16)}; height: ${c(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${c(2)}; padding: ${c(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${c(6)}; height: ${c(28)}; padding: 0 ${c(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${c(1)} ${c(6)}; font-size: ${c(11)}; font-weight: 500; line-height: ${c(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${c(8)}; width: 100%; padding: ${c(6)} ${c(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${c(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${c(16)} ${c(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${c(4)}; padding: ${c(40)} ${c(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${c(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${c(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${c(16)}; height: ${c(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${c(12)}; height: ${c(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${c(12)}; padding: ${c(8)} ${c(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${c(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${c(8)}; width: 100%; margin: ${c(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${c(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${c(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${c(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${c(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${c(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${c(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${c(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${c(36)}; height: ${c(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${c(44)}; }
  .oc-sdk-check { min-height: ${c(36)}; padding: ${c(8)} 0; }
}
`,Ur=`${Xn}
.oc-sdk { color: ${q}; font-family: ${$n}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Cr} }
.oc-sdk-mono { font-family: ${ao}; }
.oc-sdk-muted { color: ${L}; }
${pt("success")}${pt("warning")}${pt("error")}${pt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ue}; --oc-sdk-tone-text: ${so}; }

.oc-sdk-btn { border-radius: ${co}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${vr}; }
.oc-sdk-btn[data-variant="default"] { color: ${so}; background: ${P(ue,10,Ee)}; border-color: ${P(ue,12)}; ${wr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${P(ue,16,Ee)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${P(ue,22,Ee)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Hn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${be}, ${be}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Le}; ${po} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${be}, ${be}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${W}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${be}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${w("status-error","red")}; color: ${io}; background: ${P("var(--oc-sdk-tone)",7,Ee)}; border-color: ${P("var(--oc-sdk-tone)",12)}; ${wr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${P("var(--oc-sdk-tone)",9,Ee)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${P("var(--oc-sdk-tone)",11,Ee)}; box-shadow: none; }

.oc-sdk-field-note { color: ${L}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${io}; }
.oc-sdk-input { border-radius: ${co}; background: var(--oc-sdk-field-bg); color: ${Le}; ${lo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${L}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${lo(P(q,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${lo(w("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${ao}; }

.oc-sdk-search-icon { color: ${L}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ue}; }
.oc-sdk-search-clear { border-radius: ${vr}; color: ${L}; }
.oc-sdk-search-clear:hover { background: ${W}; color: ${q}; }

.oc-sdk-trigger { border-radius: ${co}; background: var(--oc-sdk-raised-bg); color: ${Le}; ${po} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${be}, ${be}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${L}; }
.oc-sdk-trigger-chevron { color: ${L}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Le}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${ut}; background-clip: padding-box; color: ${Le}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${W}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${ro}; color: ${no}; }
.oc-sdk-option-check { color: ${q}; }
.oc-sdk-option[data-destructive="true"] { color: ${io}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${P(w("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${L}; }
.oc-sdk-popup-empty { color: ${L}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${ke}; border-radius: 4px; color: ${q}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${P(q,60,ke)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${ke}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ee}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ue}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Cr} }
.oc-sdk-check-desc { color: ${L}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${P(q,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${L}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${q}; }
.oc-sdk-tab[aria-selected="true"] { color: ${no}; background: ${ro}; border-color: ${ke}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Le}; background: var(--oc-sdk-raised-bg); ${po} }
.oc-sdk-tab-count { color: ${L}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${P(q,6)}; color: ${L}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${P("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${W}; }
.oc-sdk-row[aria-selected="true"] { background: ${ro}; color: ${no}; }
.oc-sdk-row-lead { font-family: ${ao}; color: ${L}; }
.oc-sdk-row-sub { color: ${L}; }
.oc-sdk-row-meta { color: ${L}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${L}; }

.oc-sdk-empty-body { color: ${L}; }

.oc-sdk-spinner { color: ${L}; }
.oc-sdk-spinner-ring { border-color: ${ke}; border-top-color: ${ue}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${P("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${L}; }

.oc-sdk-separator { color: ${L}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${P(ke,40)}; }

.oc-sdk-progress-label { color: ${L}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${P(q,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ue}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${w("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${w("success-text","inherit")}; }

.oc-sdk-text a { color: ${so}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${P(ke,60)}; }
`,H=`
${Rt}
${Vn}
${Ur}`;var Nr="oc-sdk-ui-style",Pe=e=>{for(;e.firstChild;)e.removeChild(e.firstChild)},$=e=>{let t=document.getElementById(Nr);if(t instanceof HTMLStyleElement){t.textContent!==e&&(t.textContent=e);return}yt(document);let o=document.createElement("style");o.id=Nr,o.textContent=e,document.head.appendChild(o)},y=(e,t)=>{let o=document.createElement(e);return t&&(o.className=t),o},te=e=>{let t=y("button",e);return t.type="button",t},J=(e,t)=>{let o=t??"";e.textContent!==o&&(e.textContent=o)},me=(e,t,o)=>{o==null||o===""?e.removeAttribute(t):e.getAttribute(t)!==o&&e.setAttribute(t,o)},Lr=(e,t)=>{let o=n=>{n.target instanceof Node&&e.contains(n.target)||t()};return document.addEventListener("pointerdown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0)}};var Fn=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},he=(e,t)=>{$(H);let o=t,n=te("oc-sdk oc-sdk-btn"),i=Fn(),a=document.createElement("span");n.append(a),e.append(n);let d=()=>{n.dataset.variant=o.variant??"default",n.dataset.size=o.size??"default",n.disabled=!!o.disabled||!!o.loading,n.dataset.loading=o.loading?"true":"false",n.setAttribute("aria-busy",o.loading?"true":"false"),o.loading&&i.parentNode!==n?n.prepend(i):!o.loading&&i.parentNode===n&&i.remove(),J(a,o.label)},u=()=>{o.disabled||o.loading||o.onClick()};return n.addEventListener("click",u),d(),{update:g=>{o={...o,...g},d()},dispose:()=>{n.removeEventListener("click",u),n.remove()}}};var Pr="http://www.w3.org/2000/svg",Bn={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},_e=(e,t,o)=>{let n=document.createElementNS(Pr,"svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("width",String(t)),n.setAttribute("height",String(t)),n.style.width=c(t),n.style.height=c(t),n.setAttribute("aria-hidden","true"),n.setAttribute("fill","currentColor"),o&&n.setAttribute("class",o);let i=document.createElementNS(Pr,"path");return i.setAttribute("d",Bn[e]),n.append(i),n};var Eo=(e,t)=>{$(H);let o=t,n=y("div","oc-sdk oc-sdk-search"),i=y("input","oc-sdk-input");i.type="text",i.spellcheck=!1,i.autocomplete="off",i.setAttribute("role","searchbox");let a=te("oc-sdk-search-clear");a.append(_e("close",14)),a.tabIndex=-1,n.append(_e("search",16,"oc-sdk-search-icon"),i,a),e.append(n);let d=()=>{let T=o.placeholder??"Search";me(i,"placeholder",T),i.setAttribute("aria-label",o.label??T),a.setAttribute("aria-label","Clear search"),i.value!==o.value&&(i.value=o.value),n.dataset.active=o.value.trim()===""?"false":"true"},u=()=>{o.value!==""&&o.onChange(""),i.focus()},g=()=>{o.onChange(i.value)},A=T=>{T.key==="Escape"&&i.value!==""&&(T.preventDefault(),u())};return i.addEventListener("input",g),i.addEventListener("keydown",A),a.addEventListener("click",u),d(),o.autofocus&&i.focus(),{update:T=>{o={...o,...T},d()},dispose:()=>{i.removeEventListener("input",g),i.removeEventListener("keydown",A),a.removeEventListener("click",u),n.remove()}}};var xe=(e,t="vertical")=>{let[o,n]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];return e.key===o||e.ctrlKey&&e.key.toLowerCase()==="n"?"next":e.key===n||e.ctrlKey&&e.key.toLowerCase()==="p"?"previous":e.key==="Home"?"first":e.key==="End"?"last":null},De=(e,t,o)=>{let n=e.filter(g=>!g.disabled);if(n.length===0)return null;let i=n[0],a=n[n.length-1];if(o==="first"||!i||!a)return i?.id??null;if(o==="last")return a.id;let d=n.findIndex(g=>g.id===t);return d===-1?o==="next"?i.id:a.id:n[Math.min(n.length-1,Math.max(0,d+(o==="next"?1:-1)))]?.id??null};var Dr=(e,t)=>`${e}-${t??""}`,_o=(e,t,o,n)=>{let i=te("oc-sdk-option");i.id=Dr(e,o.id),i.setAttribute("role",t),i.tabIndex=-1,i.disabled=!!o.disabled,t==="option"&&i.setAttribute("aria-selected",o.selected?"true":"false"),i.dataset.destructive=o.destructive?"true":"false";let a=y("span","oc-sdk-option-label");if(a.textContent=o.label,i.append(a),o.hint){let d=y("span","oc-sdk-option-hint");d.textContent=o.hint,i.append(d)}if(t==="option"){i.dataset.mark="check";let d=y("span","oc-sdk-option-check");d.append(_e("check",14)),i.append(d)}return i.addEventListener("pointerenter",n.hover),i.addEventListener("click",n.pick),i},fo=(e,t,o,n)=>{let i=Dr(o,n);for(let a of Array.from(e.children))a instanceof HTMLElement&&a.classList.contains("oc-sdk-option")&&(a.dataset.active=a.id===i?"true":"false");me(t,"aria-activedescendant",n?i:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var Kn=(e,t)=>{let o=t.getBoundingClientRect();e.style.minWidth=`${Math.round(o.width)}px`,e.style.left=`${Math.round(o.left)}px`,e.style.top=`${Math.round(o.bottom+4)}px`;let n=e.offsetHeight,i=window.innerHeight-o.bottom-8;n>i&&o.top-8>i&&(e.style.top=`${Math.max(8,Math.round(o.top-4-n))}px`);let a=o.left+e.offsetWidth-window.innerWidth+8;a>0&&(e.style.left=`${Math.max(8,Math.round(o.left-a))}px`)},So=(e,t,o,n)=>{e.append(o),Kn(o,t);let i=Lr(e,n),a=()=>{n()},d=u=>{u.target instanceof Node&&o.contains(u.target)||n()};return window.addEventListener("resize",a),window.addEventListener("scroll",d,!0),()=>{i(),window.removeEventListener("resize",a),window.removeEventListener("scroll",d,!0),o.remove()}};var Gr=(e,t)=>{let o=t.trim().toLowerCase();return o?e.filter(n=>n.label.toLowerCase().includes(o)||n.id.toLowerCase().includes(o)):[...e]},Wn=0,Ke=(e,t)=>{$(H);let o=t,n=`oc-sdk-select-${Wn+=1}`,i=y("div","oc-sdk oc-sdk-select"),a=y("span","oc-sdk-field-label");a.id=`${n}-label`;let d=te("oc-sdk-trigger");d.setAttribute("aria-haspopup","listbox"),d.setAttribute("aria-labelledby",a.id);let u=y("span","oc-sdk-trigger-value");d.append(u,_e("chevron",14,"oc-sdk-trigger-chevron")),i.append(a,d),e.append(i);let g="",A=null,T=null,U=y("div","oc-sdk oc-sdk-popup"),F=y("div","oc-sdk-popup-search"),G=y("input","oc-sdk-input");G.type="text",G.autocomplete="off",F.append(G);let j=y("div");j.setAttribute("role","listbox"),j.tabIndex=-1,U.append(j);let se=()=>Gr(o.options,o.searchable?g:""),ve=()=>o.searchable?G:j,ie=p=>{A=p,fo(j,ve(),n,p)},ae=()=>{Pe(j);let p=se();if(p.length===0){let E=y("div","oc-sdk-popup-empty");E.textContent="No matches",j.append(E)}for(let E of p)j.append(_o(n,"option",{...E,selected:E.id===o.value},{hover:()=>ie(E.id),pick:()=>Se(E.id)}));ie(p.some(E=>E.id===A)?A:p[0]?.id??null)},Z=()=>{let p=T;T=null,p?.(),g="",G.value="",d.setAttribute("aria-expanded","false")},Ae=()=>{T||o.disabled||(A=o.value,G.placeholder=o.searchPlaceholder??"Search",o.searchable?U.prepend(F):F.remove(),ae(),T=So(i,d,U,Z),d.setAttribute("aria-expanded","true"),ve().focus())},Se=p=>{Z(),d.focus(),p!==o.value&&o.onChange(p)},Te=()=>{T?Z():Ae()},Ce=p=>{!T&&xe(p)&&(p.preventDefault(),Ae())},ce=p=>{let E=xe(p);E?(p.preventDefault(),ie(De(se(),A,E))):p.key==="Enter"?(p.preventDefault(),A&&Se(A)):p.key==="Escape"?(p.preventDefault(),Z(),d.focus()):o.searchable&&p.target!==G&&p.key.length===1&&!p.ctrlKey&&!p.metaKey&&G.focus()},le=()=>{g=G.value,ae()},de=p=>{T&&!(p.relatedTarget instanceof Node&&i.contains(p.relatedTarget))&&Z()},B=()=>{J(a,o.label),a.hidden=!o.label;let p=o.options.find(E=>E.id===o.value);J(u,p?.label??o.placeholder??"Select"),u.dataset.empty=p?"false":"true",d.disabled=!!o.disabled,T&&ae()};return d.addEventListener("click",Te),d.addEventListener("keydown",Ce),U.addEventListener("keydown",ce),G.addEventListener("input",le),i.addEventListener("focusout",de),B(),{update:p=>{o={...o,...p},B()},dispose:()=>{Z(),d.removeEventListener("click",Te),d.removeEventListener("keydown",Ce),U.removeEventListener("keydown",ce),G.removeEventListener("input",le),i.removeEventListener("focusout",de),i.remove()}}};var To=(e,t)=>e.name.localeCompare(t.name,void 0,{sensitivity:"base"})||e.id.localeCompare(t.id),Hr=e=>{switch(e.state){case"conflict":return 0;case"mixed":return 1;case"enabled":return 2;default:return 3}},zn=e=>e.state==="conflict"||e.state==="mixed"||e.conflicts.length>0||e.warnings.length>0||e.state==="enabled"&&!e.advertised,qn=(e,t)=>{switch(t){case"enabled":return e.state==="enabled";case"disabled":return e.state==="disabled";case"attention":return zn(e);case"all":default:return!0}},Jn=(e,t)=>{let o=t.trim().toLowerCase();return o?[e.id,e.name,e.description,...e.warnings].join(" ").toLowerCase().includes(o):!0};var $r=(e,t)=>{let o=t.sourceFilter??"all",n=e.filter(i=>(o==="all"||i.scope===o)&&qn(i,t.stateFilter)&&Jn(i,t.query));switch(t.sortMode){case"tokens":return[...n].sort((i,a)=>a.estimatedTokens-i.estimatedTokens||To(i,a));case"name":return[...n].sort(To);case"state":return[...n].sort((i,a)=>Hr(i)-Hr(a)||To(i,a));case"default":default:return n}};function Xr(e=document){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",n=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;i.hasAttribute("data-oc-scrolling")||i.setAttribute("data-oc-scrolling","");let a=o.get(i);a!==void 0&&clearTimeout(a),o.set(i,setTimeout(()=>{o.delete(i),i.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Vr=`:root {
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

/* Intrinsic layout: search takes a full row when narrow, shares the row when wide;
   selects grow evenly and wrap one by one instead of jumping between fixed breakpoints. */
.sk-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 0 0 6px;
}
.sk-search-slot {
  flex: 999 1 220px;
  min-width: 0;
}
.sk-toolbar-selects {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.sk-filter-slot,
.sk-source-slot,
.sk-sort-slot {
  flex: 1 1 110px;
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
  padding-top: 12px;
  border-top: 1px solid var(--sk-border);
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
`;var Fr=`/* Shared foundation for OpenChamber extensions. Colors and fonts belong to the host. */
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
`;var Re=to({requestTimeoutMs:3e4}),Yr=document.querySelector("#root");if(!Yr)throw new Error("Missing #root");Xr(document);var Qr=document.createElement("style");Qr.textContent=Fr+Vr;document.head.append(Qr);var l=(e,t="",o)=>{let n=document.createElement(e);return n.className=t,o!==void 0&&(n.textContent=o),n},ge=class extends Error{code;conflicts;constructor(t,o,n){super(t),this.name="ServiceError",this.code=o,this.conflicts=n}},Zn=e=>e==="enabled"||e==="disabled"||e==="mixed"||e==="conflict",es=e=>e==="both"||e==="duplicate"||e==="invalid"||e==="empty"||e==="read-error"||e==="manual"||e==="no-description",fe=(e,t="")=>typeof e=="string"?e:t,ft=e=>typeof e=="string"&&e.length>0?e:null,St=e=>e===!0,Zr=e=>typeof e=="number"&&Number.isFinite(e)?e:0,Br=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],Oo=e=>{if(!e||typeof e!="object")return null;let t=e;return!es(t.kind)||typeof t.skillId!="string"?null:{kind:t.kind,skillId:t.skillId,message:fe(t.message,"Conflict"),suggestion:ft(t.suggestion),activePath:ft(t.activePath),disabledPath:ft(t.disabledPath),blocking:St(t.blocking)}},ts=e=>{if(!e||typeof e!="object")return null;let t=e;return typeof t.id!="string"||!t.id||!Zn(t.state)?null:{key:fe(t.key,t.id),id:t.id,scope:t.scope==="project"?"project":"global",sourceId:fe(t.sourceId,"opencode-global"),rootPath:fe(t.rootPath),name:fe(t.name,t.id),description:fe(t.description),state:t.state,advertised:St(t.advertised),autoInvokeOff:St(t.autoInvokeOff),activePaths:Br(t.activePaths),disabledPaths:Br(t.disabledPaths),conflicts:Array.isArray(t.conflicts)?t.conflicts.map(Oo).filter(o=>o!==null):[],warnings:Array.isArray(t.warnings)?t.warnings.filter(o=>typeof o=="string"):[],estimatedTokens:Zr(t.estimatedTokens),...t.duplicateResolution&&typeof t.duplicateResolution=="object"?{duplicateResolution:(()=>{let o=t.duplicateResolution;return{status:o.status==="highest-scanned"||o.status==="shadowed"?o.status:"unknown",winningPath:ft(o.winningPath)}})()}:{}}},Kr=e=>{if(!e||typeof e!="object")throw new ge("The service returned invalid skill directory information.","parse",[]);let t=e;return{sourceId:fe(t.sourceId,"opencode-global"),scope:t.scope==="project"?"project":"global",label:fe(t.label,"Skill directory"),path:fe(t.path),exists:St(t.exists),error:typeof t.error=="string"?t.error:null}},Xe=e=>{if(!e||typeof e!="object")throw new ge("The service returned data in an unexpected format.","parse",[]);let t=e;if(!Array.isArray(t.skills))throw new ge("The service returned data in an unexpected format.","parse",[]);let o=t.skills.map(ts).filter(u=>u!==null),n=Array.isArray(t.conflicts)?t.conflicts.map(Oo).filter(u=>u!==null):o.flatMap(u=>u.conflicts),i=n.filter(u=>u.blocking).length,a={total:o.length,advertised:o.filter(u=>u.advertised).length,disabled:o.filter(u=>u.state==="disabled").length,blockingConflicts:i,warnings:n.length-i,estimatedTokens:o.reduce((u,g)=>u+g.estimatedTokens,0)},d=Array.isArray(t.roots)?t.roots.map(Kr):t.root?[Kr(t.root)]:[];return{skills:o,conflicts:n,summary:a,root:d[0]??{sourceId:"opencode-global",scope:"global",label:"Skill directory",path:"",exists:!1,error:null},roots:d,projectDirectory:typeof t.projectDirectory=="string"?t.projectDirectory:null,scannedAt:Zr(t.scannedAt)}},os=async(e,t,o,n)=>{let i=await Re.serviceRequest({method:e,path:t,...n?{query:n}:{},...o===void 0?{}:{body:JSON.stringify(o)}}),a;try{a=JSON.parse(i.body)}catch{throw new ge("The service returned unrecognized data. Try again.","parse",[])}if(i.status>=400){let d=a&&typeof a=="object"?a:{},u=typeof d.error=="string"?d.error:`Request failed (${i.status})`,g=typeof d.code=="string"?d.code:null,A=Array.isArray(d.conflicts)?d.conflicts.map(Oo).filter(T=>T!==null):[];throw new ge(u,g,A)}return a},ye=async(e,t,o)=>{let n=$e,i=o===void 0||e==="GET"?void 0:{...o,directory:n??void 0},a=await os(e,t,i,e==="GET"&&n?{directory:n}:void 0);if(n!==$e)throw new Error("The project changed; rescan before making changes.");return a},Ie=e=>e instanceof S?e.code==="NO_SERVICE"?'Allow "Skills" to run its local service in Settings \u2192 Extensions.':e.code==="SERVICE_FAILED"?"The local service is not ready. Reload the extension and try again.":e.code==="DISABLED"?"The Skills extension is disabled. Enable it in extension settings.":e.code==="HOST_TIMEOUT"?"The local service timed out. Try again.":"Cannot connect to the local service. Check extension permissions.":e instanceof ge||e instanceof Error?e.message:"The operation failed. Try again.",ht=l("main","ext ext-container sk");ht.setAttribute("aria-label","Skills Manager");var en=l("header","sk-header"),tn=l("div","sk-title-row"),rs=l("h1","sk-title","Skills Manager"),gt=l("div","sk-actions"),ns=he(gt,{label:"Rescan",variant:"outline",size:"sm",onClick:()=>{Oe(!0)}}),ss=he(gt,{label:"Enable all",variant:"outline",size:"sm",onClick:()=>Tn(!0)}),is=he(gt,{label:"Disable all",variant:"outline",size:"sm",onClick:()=>Tn(!1)});tn.append(rs,gt);var bo=l("p","sk-summary"),xo=l("p","sk-summary sk-summary-secondary");en.append(tn,bo,xo);var on=l("div","sk-body"),Q=l("div","sk-notice-root");Q.setAttribute("aria-live","polite");var ze=l("div"),Ge=l("details","sk-sources"),rn=l("div","sk-toolbar"),Ro=l("div","sk-search-slot"),nn=l("div","sk-toolbar-selects"),yo=l("div","sk-filter-slot"),Io=l("div","sk-source-slot"),vo=l("div","sk-sort-slot");nn.append(yo,Io,vo);rn.append(Ro,nn);var We=l("div","sk-list");We.setAttribute("role","list");var sn=l("footer","sk-footer");sn.append(l("p","","Disabling renames SKILL.md to SKILL.md.disabled. Choices are saved per project and reapplied when sessions start. Enable all before uninstalling."));on.append(Q,ze,Ge,rn,We,sn);ht.append(en,on);Yr.append(ht);var m=null,re=!1,Et=0,je=null,M=null,I=null,V=null,oe=null,At="",qe="all",Je="all",Tt="default",$e=null,_t=new Set,Wr,jr=!1,an=()=>[{id:"all",label:"All states"},{id:"enabled",label:"Enabled"},{id:"disabled",label:"Disabled"},{id:"attention",label:"Needs attention"}],cn=()=>[{id:"all",label:"All sources"},{id:"global",label:"Global"},{id:"project",label:"Project"}],ln=()=>[{id:"default",label:"Default order"},{id:"tokens",label:"Tokens (high to low)"},{id:"name",label:"Name (A\u2013Z)"},{id:"state",label:"Needs attention first"}],as=Eo(Ro,{value:"",placeholder:"Search skills\u2026 (press /)",onChange:e=>{At=e,x()}}),dn=()=>Ro.querySelector("input"),pn=()=>{let e=dn();e&&e.setAttribute("aria-label","Search skills")};pn();var un=Ke(yo,{value:"all",options:an(),onChange:e=>{qe=e==="enabled"||e==="disabled"||e==="attention"?e:"all",un.update({value:qe}),x()}}),mo=yo.querySelector(".oc-sdk-trigger");mo&&(mo.setAttribute("aria-label","Filter by status"),mo.removeAttribute("aria-labelledby"));var En=Ke(Io,{value:"all",options:cn(),onChange:e=>{Je=e==="global"||e==="project"?e:"all",En.update({value:Je}),x()}}),ho=Io.querySelector(".oc-sdk-trigger");ho&&(ho.setAttribute("aria-label","Filter by skill source"),ho.removeAttribute("aria-labelledby"));var _n=Ke(vo,{value:"default",options:ln(),onChange:e=>{Tt=e==="tokens"||e==="name"||e==="state"?e:"default",_n.update({value:Tt}),x()}}),go=vo.querySelector(".oc-sdk-trigger");go&&(go.setAttribute("aria-label","Sort order"),go.removeAttribute("aria-labelledby"));document.addEventListener("keydown",e=>{if(!e.defaultPrevented){if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;let o=dn();o&&(e.preventDefault(),o.focus(),o.select());return}if(e.key==="Escape"&&(V!==null||oe!==null)){e.preventDefault(),V=null,oe=null,x();return}}});var mt=()=>!!(m?.root.error||m?.roots.some(e=>e.error)),cs=()=>{let e=m;return e?$r(e.skills,{query:At,stateFilter:qe,sourceFilter:Je,sortMode:Tt}):[]},ls=e=>e.state==="conflict"?"error":e.state==="mixed"?"warning":e.state==="disabled"?"info":e.advertised?"success":"warning",ds=e=>e.state==="conflict"?"Conflict":e.state==="mixed"?"Mixed":e.state==="disabled"?"Disabled":"Enabled",He=(e,t="neutral")=>{let o=l("span","sk-badge",e);return o.dataset.tone=t,o},ps=e=>{switch(e){case"both":return"Both entry and disabled file exist";case"duplicate":return"Multiple entries for one ID";case"invalid":return"Frontmatter could not be parsed";case"empty":return"Entry file is empty";case"read-error":return"Entry cannot be read";case"manual":return"Manual invocation only";case"no-description":return"No description";default:return"Conflict"}},Ao=(e,t)=>{if(!t)return null;let o=l("p","sk-path");return o.append(l("span","sk-path-label",`${e}:`),l("code","",t)),o},ne=(e,t,o=!1,n=!1)=>{let i=l("button",o?"sk-inline-button sk-inline-primary":"sk-inline-button",e);return i.type="button",i.disabled=!!I||n,i.addEventListener("click",t),i},zr=e=>{let t=l("li","sk-conflict-item");t.dataset.tone=e.blocking?"error":"warning";let o=l("div","sk-conflict-copy");if(o.append(l("strong","",ps(e.kind)),l("p","sk-conflict-message",e.message)),e.suggestion&&o.append(l("p","sk-conflict-suggestion",`Fix: ${e.suggestion}`)),e.kind==="both"?(o.append(Ao("Active entry",e.activePath)??l("span")),o.append(Ao("Disabled entry",e.disabledPath)??l("span"))):(e.activePath??e.disabledPath)&&o.append(Ao("Entry",e.activePath??e.disabledPath)??l("span")),t.append(o),e.kind==="both"&&e.activePath){let n=l("div","sk-conflict-actions");n.append(ne("Keep enabled",()=>void Jr(e,"enabled"),!1,mt()),ne("Keep disabled",()=>void Jr(e,"disabled"),!1,mt())),t.append(n)}return t},us=()=>{if(ze.replaceChildren(),!m)return;let t=[...m.roots.filter(d=>!!d.error).map(d=>({kind:"read-error",skillId:"",message:`Cannot read ${d.label}: ${d.error??""} (${d.path})`,suggestion:"Check that the directory exists and is readable, then rescan.",activePath:d.path||null,disabledPath:null,blocking:!0})),...m.conflicts],o=t.filter(d=>d.blocking),n=t.filter(d=>!d.blocking);if(o.length===0&&n.length===0)return;let i=l("section","sk-conflicts");i.setAttribute("aria-label","Conflict check");let a=l("div","sk-section-head");if(a.append(l("h2","sk-section-title","Conflict check"),l("span","sk-section-count",`To resolve: ${o.length} \xB7 Warnings: ${n.length}`)),i.append(a),o.length>0){let d=l("ul","sk-conflict-list");for(let u of o)d.append(zr(u));i.append(d)}if(n.length>0){let d=l("details","sk-warning-details");d.append(l("summary","",`Warnings (${n.length})`));let u=l("ul","sk-conflict-list");for(let g of n)u.append(zr(g));d.append(u),i.append(d)}ze.append(i)},Es=()=>{let e=Ge.open;Ge.replaceChildren();let t=m;if(!t)return;let o=t.roots.filter(a=>a.exists).length;Ge.append(l("summary","",`Detected skill sources: ${o}/${t.roots.length} available`));let n=new Map;for(let a of t.skills)a.activePaths.length>0&&n.set(a.sourceId,(n.get(a.sourceId)??0)+1);let i=l("ul","sk-source-list");for(let a of t.roots){let d=l("li","sk-source-item"),u=l("div","sk-source-head"),g=a.error?"Error":a.exists?"Available":"Not created";u.append(l("strong","",a.label),He(a.scope==="project"?"Project":"Global",a.scope==="project"?"info":"neutral"),He(g,a.error?"error":a.exists?"success":"neutral"));let A=l("div","sk-source-actions"),T=ne("Disable all",()=>ks(a.sourceId),!1,(n.get(a.sourceId)??0)===0);if(A.append(T),a.path){let U=ne("Open folder",()=>{(async()=>{try{await ye("POST","/sources/open",{path:a.path})}catch(F){M={text:Ie(F),tone:"error"},x()}})()},!1,!a.exists);A.append(U)}u.append(A),d.append(u,l("code","sk-source-path",a.path||"No path")),a.error&&d.append(l("p","sk-source-error",a.error)),i.append(d)}Ge.append(i),Ge.open=e},fn=()=>{if(Q.replaceChildren(),V!==null){let e=m?m.skills.filter(n=>(V?n.disabledPaths.length:n.activePaths.length)>0).length:0,t=l("div","sk-notice",V?`Skills to enable: ${e}.`:`Skills to disable: ${e}.`);t.dataset.tone="warning",t.setAttribute("role","status"),qr(t,m?.skills??[],()=>V===!0);let o=l("div","sk-notice-actions");o.append(ne(V?"Confirm enable":"Confirm disable",()=>void As(),!0),ne("Cancel",()=>{V=null,x()})),t.append(o),Q.append(t);return}if(oe!==null){let e=oe,t=m?.roots.find(a=>a.sourceId===e),o=(m?.skills??[]).filter(a=>a.sourceId===e&&a.activePaths.length>0),n=l("div","sk-notice",`Disable all skills in ${t?.label??e}? ${o.length} skill(s) will be changed.`);n.dataset.tone="warning",n.setAttribute("role","status"),qr(n,o,()=>!1);let i=l("div","sk-notice-actions");i.append(ne("Confirm disable",()=>void bs(),!0,o.length===0),ne("Cancel",()=>{oe=null,x()})),n.append(i),Q.append(n);return}if(M){let e=l("div","sk-notice sk-notice-dismissible");e.dataset.tone=M.tone,e.setAttribute("role",M.tone==="error"?"alert":"status");let t=l("div","sk-notice-body",M.text),o=l("button","sk-notice-close","\xD7");if(o.type="button",o.setAttribute("aria-label","Dismiss notification"),o.addEventListener("click",()=>{M=null,fn()}),e.append(t,o),M.actions?.length){let n=l("div","sk-notice-actions");for(let i of M.actions)n.append(ne(i.label,i.onClick,i.primary));e.append(n)}Q.append(e);return}if(je){let e=l("div","sk-notice",je);e.dataset.tone="error",e.setAttribute("role","alert"),Q.append(e);return}if(re&&!m){let e=l("div","sk-notice","Reading skills\u2026");e.dataset.tone="info",e.setAttribute("role","status"),Q.append(e)}},qr=(e,t,o)=>{let n=l("details","sk-preview");n.open=!0,n.append(l("summary","","Files affected (current scan)"));let i=l("ul","sk-preview-list");for(let a of t){let d=o(a),u=d?a.disabledPaths:a.activePaths;for(let g of u){let A=l("li","");A.append(l("strong","",`${d?"Enable":"Disable"}: ${a.key}`),l("code","sk-source-path",g)),i.append(A)}}n.append(i),e.append(n)},Sn=async()=>{if(!I){I="undo",x();try{m=Xe(await ye("POST","/skills/undo",{})),M={text:"The last bulk operation was undone.",tone:"success"}}catch(e){M={text:Ie(e),tone:"error"}}finally{I=null,x()}}},_s=()=>{if(!m){bo.textContent=re?"Reading skills\u2026":"Skills not read yet.",xo.textContent="After disabling an entry document, OpenCode no longer discovers that skill.";return}bo.textContent=`${m.summary.advertised} of ${m.summary.total} skills visible to the model \xB7 ~${m.summary.estimatedTokens.toLocaleString("en")} tokens per request`;let e=[`${m.summary.disabled} disabled`],t=m.skills.filter(o=>o.scope==="project").length;if($e&&e.push(`${t} from project`),m.summary.blockingConflicts>0?e.push(`${m.summary.blockingConflicts} blocking conflicts`):e.push("No conflicts"),m.summary.warnings>0&&e.push(`${m.summary.warnings} warnings`),m.roots.some(o=>o.error)&&e.push("A skill directory cannot be read"),m.scannedAt>0){let o=new Date(m.scannedAt);Number.isNaN(o.getTime())||e.push(`Scanned ${o.toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"})}`)}xo.textContent=e.join(" \xB7 ")},fs=e=>{let t=l("div","sk-skill-action"),o=l("span","sk-action-note"),n=l("div","sk-action-top"),i=mt();if(e.state==="conflict"){o.textContent=i?"Directory cannot be read":"Resolve conflicts first";let u=l("button","sk-inline-button","Resolve conflict");return u.type="button",u.disabled=!!I||i,u.addEventListener("click",()=>{ze.scrollIntoView({block:"nearest"}),ze.querySelector("button")?.focus()}),n.append(u),t.append(o,n),t}if(e.state==="mixed"){o.textContent=i?"Directory cannot be read":"Some entries disabled";let u=l("div","sk-mini-actions"),g=l("button","sk-inline-button","Enable all");g.type="button",g.disabled=!!I||i,g.addEventListener("click",()=>void ko(e,!0));let A=l("button","sk-inline-button","Disable all");return A.type="button",A.disabled=!!I||i,A.addEventListener("click",()=>void ko(e,!1)),u.append(g,A),t.append(o,u),t}let a=e.state==="enabled",d=l("button","sk-switch");return d.type="button",d.setAttribute("role","switch"),d.setAttribute("aria-checked",a?"true":"false"),d.setAttribute("aria-label",`${a?"Disable":"Enable"} ${e.name}`),d.dataset.skillId=e.key,d.disabled=!!I||i,d.append(l("span","sk-thumb")),d.addEventListener("click",()=>{d.disabled||ko(e,!a)}),a?o.textContent=i?"Directory cannot be read":e.advertised?"Eligible for advertisement (estimate)":"Not advertised (estimate)":o.textContent=i?"Directory cannot be read":"Entry disabled",n.append(d),t.append(o,n),t},Ss=e=>{let t=l("article","sk-skill");t.dataset.state=e.state,t.setAttribute("role","listitem");let o=l("div","sk-skill-main"),n=l("div","sk-skill-head");if(n.append(l("strong","sk-name",e.name),He(ds(e),ls(e)),He(e.scope==="project"?"Project":"Global",e.scope==="project"?"info":"neutral")),[...e.activePaths,...e.disabledPaths].some(T=>/[\\/]\.claude[\\/]skills[\\/]synced[\\/]/.test(T))){let T=He("Claude sync","warning");T.title="Claude restores this skill when it syncs your account. Skills Manager reapplies your choice when the panel opens or a session starts or ends a turn.",n.append(T)}if(e.duplicateResolution){let T=e.duplicateResolution.status;n.append(He(T==="highest-scanned"?"Highest scanned precedence":T==="shadowed"?"Shadowed in scanned sources":"Duplicate: uncertain","warning"))}let i=l("div","sk-meta");if(e.name!==e.id&&i.append(l("code","sk-id",e.id)),e.rootPath){let T=l("span","sk-source",e.sourceId==="opencode-global"?"OpenCode":e.sourceId==="opencode-project"?"Project OpenCode":e.sourceId.replace(/-/g," "));T.title=e.rootPath,i.append(T)}e.estimatedTokens>0&&i.append(l("span","sk-token",`~${e.estimatedTokens.toLocaleString("en")} tok`));let a=e.description,u=l("p","sk-desc",a||"No description; the model will not select it automatically."),g=_t.has(e.key);if(g&&u.classList.add("is-expanded"),o.append(n,i,u),a.length>88||a.includes(`
`)){let T=l("button","sk-desc-toggle",g?"Show less":"Show more");T.type="button",T.setAttribute("aria-expanded",g?"true":"false"),T.addEventListener("click",()=>{let U=!_t.has(e.key);U?_t.add(e.key):_t.delete(e.key),u.classList.toggle("is-expanded",U),T.textContent=U?"Show less":"Show more",T.setAttribute("aria-expanded",U?"true":"false")}),o.append(T)}let A=e.conflicts.filter(T=>T.kind!=="both");if(A.length>0){let T=l("ul","sk-diagnostics");for(let U of A){let F=l("li","sk-diagnostic");F.append(l("p","sk-diagnostic-message",U.message)),U.suggestion&&F.append(l("p","sk-diagnostic-fix",`Fix: ${U.suggestion}`));let G=U.activePath??U.disabledPath;G&&F.append(l("code","sk-diagnostic-file",G)),T.append(F)}o.append(T)}return t.append(o,fs(e)),t},Ts=()=>{At="",qe="all",Je="all",Tt="default",as.update({value:"",placeholder:"Search skills\u2026 (press /)"}),pn(),un.update({value:"all",options:an()}),En.update({value:"all",options:cn()}),_n.update({value:"default",options:ln()}),x()},ms=()=>{We.replaceChildren();let e=m;if(!e)return;let t=cs();if(t.length===0){let o=At.trim().length>0||qe!=="all"||Je!=="all",n=l("div","sk-empty");if(n.append(l("h2","",e.skills.length===0?"No skills found":"No matching skills"),l("p","",e.skills.length===0?`Check that a skill directory such as ${e.roots[0]?.path??"the skills directory"} exists, or rescan.`:"Try another search term or change the filters.")),e.skills.length>0&&o){let i=l("div","sk-empty-actions");i.append(ne("Reset filters",Ts)),n.append(i)}We.append(n);return}for(let o of t)We.append(Ss(o))},hs=()=>{let e=m?m.roots.some(t=>t.error)?1:m.summary.blockingConflicts>0?m.summary.blockingConflicts:null:null;e!==Wr&&(Wr=e,Re.setBadge(e).catch(()=>{}))},x=()=>{ht.setAttribute("aria-busy",re?"true":"false"),hs(),_s(),fn(),us(),Es(),ms(),ns.update({label:re?"Reading\u2026":"Rescan",loading:re,disabled:re||!!I});let e=mt();ss.update({disabled:re||!!I||!m||e}),is.update({disabled:re||!!I||!m||e})},gs=e=>{Array.from(document.querySelectorAll("[data-skill-id]")).find(o=>o.dataset.skillId===e)?.focus()},Oe=async(e=!1,t=!1)=>{let o=++Et;re=!0,t||(je=null),e&&x();try{let n=Xe(await ye("GET","/skills"));if(o!==Et)return;m=n,je=null}catch(n){o===Et&&!t&&(je=Ie(n))}finally{o===Et&&(re=!1,x())}},ko=async(e,t)=>{if(!I){I=`toggle:${e.id}`,V=null,M=null,x();try{m=Xe(await ye("POST","/skills/toggle",{id:e.key,enabled:t})),M={text:t?`Enabled ${e.name}.`:`Disabled ${e.name}; OpenCode will no longer discover it after the next scan.`,tone:"success"},Re.toast({kind:"success",message:t?`Enabled ${e.name}`:`Disabled ${e.name}`}).catch(()=>{})}catch(o){M={text:Ie(o),tone:"error"},I=null,x(),Oe(!1,!0);return}I=null,x(),gs(e.id)}},Jr=async(e,t)=>{if(I)return;let o=e.activePath??e.disabledPath;if(o){I=`resolve:${o}`,V=null,M=null,x();try{let n=await ye("POST","/skills/resolve",{path:o,keep:t}),i=n&&typeof n=="object"&&typeof n.backupPath=="string"?n.backupPath:null;m=Xe(n),M={text:t==="enabled"?`Kept the enabled entry${i?`; the old disabled file was backed up to ${i}`:""}.`:`Kept the disabled entry${i?`; the old disabled file was backed up to ${i}`:""}.`,tone:"success"},Re.toast({kind:"success",message:"Entry conflict resolved"}).catch(()=>{})}catch(n){M={text:Ie(n),tone:"error"},I=null,x(),Oe(!1,!0);return}I=null,x()}},Tn=e=>{!m||I||(V=e,oe=null,M=null,x(),Q.scrollIntoView({block:"nearest"}),Q.querySelector("button")?.focus())},As=async()=>{if(V===null||I)return;let e=V;V=null,I="bulk",M=null,x();try{let t=m?.skills.flatMap(i=>e?i.disabledPaths:i.activePaths)??[],o=await ye("POST","/skills/bulk",{enabled:e,expectedPaths:t}),n=o&&typeof o=="object"&&Array.isArray(o.changed)?o.changed.filter(i=>typeof i=="string"):[];m=Xe(o),M={text:e?`Skills enabled: ${n.length}.`:`Skills disabled: ${n.length}.`,tone:"success",...o&&typeof o=="object"&&o.undoAvailable?{actions:[{label:"Undo last action",onClick:()=>void Sn()}]}:{}},Re.toast({kind:"success",message:e?`Skills enabled: ${n.length}.`:`Skills disabled: ${n.length}.`}).catch(()=>{})}catch(t){M={text:Ie(t),tone:"error"},I=null,x(),Oe(!1,!0);return}I=null,x()},ks=e=>{!m||I||(oe=e,V=null,M=null,x(),Q.scrollIntoView({block:"nearest"}),Q.querySelector("button")?.focus())},bs=async()=>{if(!m||I||oe===null)return;let e=oe,t=m.skills.filter(o=>o.sourceId===e&&o.activePaths.length>0);if(oe=null,t.length===0){x();return}I="bulk",M=null,x();try{let o=t.flatMap(a=>a.activePaths),n=await ye("POST","/skills/bulk",{enabled:!1,sourceId:e,expectedPaths:o});m=Xe(n);let i=n&&typeof n=="object"&&Array.isArray(n.changed)?n.changed.filter(a=>typeof a=="string"):t.map(a=>a.key);M={text:`Skills disabled in ${m.roots.find(a=>a.sourceId===e)?.label??e}: ${i.length}.`,tone:"success",...n&&typeof n=="object"&&n.undoAvailable?{actions:[{label:"Undo last action",onClick:()=>void Sn()}]}:{}}}catch(o){M={text:Ie(o),tone:"error"},I=null,x(),Oe(!1,!0);return}I=null,x()},mn=e=>{let t=typeof e=="string"&&e?e:null;if(jr){t!==$e?($e=t,m=null,V=null,oe=null,Oe(!0)):x();return}jr=!0,$e=t,Oe(!0)};Re.onReady(e=>{oo(e,document.documentElement),document.documentElement.lang="en",document.title="Skills Manager",mn(e.directory)});Re.onDirectory(e=>mn(e));document.title="Skills Manager";x();})();
