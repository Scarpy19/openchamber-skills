"use strict";(()=>{var k="openchamber.sdk";var nt="data-oc-scrolling",Mt=`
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
:hover, [${nt}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${nt}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${nt}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${nt}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function wt(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",n=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;i.hasAttribute("data-oc-scrolling")||i.setAttribute("data-oc-scrolling","");let a=o.get(i);a!==void 0&&clearTimeout(a),o.set(i,setTimeout(()=>{o.delete(i),i.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Mn=`(${wt.toString()})(document);`;var Zo=e=>{let t=[],o=0,n=0;return{push:i=>{for(t.push(i),n+=i.length;n-o>e&&t.length>1;){let a=t.shift();n-=a?.length??0,o=0}},pull:i=>{let a=0;for(;a<i.length&&t.length>0;){let c=t[0],u=Math.min(i.length-a,c.length-o);i.set(c.subarray(o,o+u),a),a+=u,o+=u,o>=c.length&&(t.shift(),n-=c.length,o=0)}i.fill(0,a)},clear:()=>{t.length=0,o=0,n=0},get size(){return n-o}}};var rr=/^[a-z][a-z0-9-]{0,39}$/;var er=e=>Object(e)===e&&!Array.isArray(e),Ut=(e,t)=>Object.keys(e).every(o=>t.includes(o)),tr=e=>String(e)===e&&e.length>=1&&e.length<=60,or=e=>String(e)===e&&e.length>=1&&e.length<=80,nr=e=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!er(o)||!rr.test(o.id)||!tr(o.label)||o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1||t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!Ut(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!Ut(o,["kind","id","label","value","options","disabled"])||!or(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let i of o.options){if(!er(i)||!Ut(i,["value","label"])||!or(i.value)||!tr(i.label)||n.has(i.value))return!1;n.add(i.value)}if(!n.has(o.value))return!1}return!0};var Un=1024*1024;var sr=["{id}","{segment}","{segments+}"];var js=new Set(sr);var ir=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var qs=new Set(ir);var Nt=e=>"bytes"in e?e.bytes.byteLength:e.content.length,ar=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var cr=/^[A-Za-z0-9_-]{1,80}$/;var lr=["left","right","top","bottom"];var dr=(e,t=0,o={remaining:16e3})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of n)if(!dr(i,t+1,o))return!1;return!0},Lt=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(t=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Lt);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Lt)}return String(e)===e||Number.isFinite(e)},Pt=e=>{try{return String(e.id)!==e.id||!cr.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!lr.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!dr(e.data)||!Lt(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var Gt=2e3;var ur=["file","directory","other","missing"],Ht=e=>!!(e&&"sessionId"in e),$t=e=>!!(e&&"sent"in e&&!("sessionId"in e));var Er=/^[0-9a-f]{7,64}$/i,Xt=e=>Er.test(e),st=500,it=32e3,_r=16e3,fr=128,Sr=200,Tr=2e3,hr=16e3,mr=80,gr=200,Ar=16e3;var kr=2e3;var Vt=2e4,at=1024,ct=2e6;var lt=64e3,dt=8e3,Ft=4e3;var Bt=96e4,Nn=60*6e4;var br=999,xr=1e4,qe=500,Or=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Rr=["stopped","starting","ready","failed"],Ln=new Set(Or),yr=e=>Ln.has(e),Ir=e=>e&&yr(e)?e:"HOST_REJECTED",De=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(De):Object(e)===e?Object.values(e).every(De):!1,vr=e=>De(e)&&JSON.stringify(e).length<=Ar,pr=e=>e?.trim().slice(0,gr)??"",Ge=e=>{let t=e.id.trim().slice(0,fr),o=e.title.trim().slice(0,Sr),n=e.url.trim().slice(0,Tr),i=e.text?.trim().slice(0,hr),a=e.author?.trim().slice(0,mr),c=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:c};if(i&&(u.text=i),a&&(u.author=a),c==="pull"){let g=pr(e.branches?.head),A=pr(e.branches?.base);g&&A&&(u.branches={head:g,base:A})}return vr(e.data)&&(u.data=e.data),u},Kt=e=>{let t=Ge(e);return e.projectId&&(t.projectId=e.projectId),e.navigation&&(t.navigation=e.navigation),e.worktree&&(t.worktree=e.worktree),t},Wt=e=>{let t={text:e.text.trim().slice(0,_r)};return e.send&&(t.send=!0),t},jt=e=>e===null||!Number.isFinite(e)?null:Math.min(br,Math.max(0,Math.round(e))),zt=e=>Number.isFinite(e)?Math.min(xr,Math.max(0,Math.ceil(e))):0;var He=e=>e.length>0&&e.length<=at&&!e.includes("\0")&&!e.includes("\\");var pt=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>kr?!1:!e.split("/").some(o=>o==="."||o===".."),Pn=new Set(Rr),qt=e=>!!(e&&"status"in e&&Pn.has(String(e.status))&&!("body"in e)),ut=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Yt=e=>!!(e&&"content"in e&&String(e.content)===e.content),Jt=e=>!!(e&&"written"in e&&e.written===!0),Qt=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),Dn=new Set(ur),Zt=e=>!!(e&&"kind"in e&&"size"in e&&Dn.has(String(e.kind))&&Number.isFinite(e.size)),eo=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Gn=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Hn=e=>Object(e)===e?e:null,Dt=e=>String(e)===e&&e.length>0,$n=e=>{if(!Dt(e.id))return null;if(e.ok===!0){let t={channel:k,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(t.payload=e.payload),t}return e.ok===!1&&Dt(e.error)?{channel:k,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:Ir(Dt(e.code)?e.code:void 0)}:null},to=e=>{let t=Hn(e);return!t||t.channel!==k||t.v!==1?null:t.type==="result"?$n(t):!Gn.has(String(t.type))||Object(t.payload)!==t.payload?null:t};var Cr=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,Xn=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",S=class extends Error{code;constructor(t,o){super(o),this.name="HostRequestError",this.code=t}},Mr=()=>Promise.reject(new S("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Et=()=>Promise.reject(new S("BAD_PATH",`File path must be 1 to ${at} characters without NUL or backslash.`)),_t=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new S("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},m=e=>(e.value+=1,`oc-${e.value}`),io=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new S("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??(r=>r===t.parent),n=e.requestTimeoutMs??Vt,i=new Set,a=new Set,c=new Set,u=new Set,g=new Set,A=new Set,T=new Set,U=new Set,F=new Set,G=new Set,j=new Set,ie=new Set,Ne=[],ae=null,ce=null,Z=new Set,Oe=new Set,he=null,me=null,Le=!1,le=new Map,de=new Map,pe=new Map,B=!1,p={value:0},E=null,ue=null,je=!1,ze=!1,Xo=null,z=null,Vo=r=>r?{sessionId:r.id,phase:r.busy?"started":"completed"}:null,K=r=>{t.parent.postMessage(r,"*")},Fo=()=>{B||t.parent===t||ie.size===0||E?.features?.lateGenerateResults!==!0||K({channel:k,v:1,type:"generate-late-listen"})},v=(r,s)=>{for(let f of r)try{f(s)}catch(_){console.error(_)}},Bo=r=>{if(!(r instanceof MessageEvent)||!o(r.source))return;let s=to(r.data);if(!s)return;if(s.type==="workspace"){let _=de.get(s.payload.subscriptionId);_&&v([_],s.payload.snapshot);return}if(s.type==="shells"){let _=pe.get(s.payload.subscriptionId);_&&v([_],s.payload.snapshot);return}if(s.type==="microphone-audio"){z?.queue.push(s.payload.samples);return}if(s.type==="microphone-ended"){let _=z;if(!_)return;z=null,_.release(),v(_.endedListeners,s.payload.reason);return}if(s.type==="ready"){E=s.payload,ue=Vo(s.payload.session),v(i,s.payload),v(a,s.payload.directory),v(c,s.payload.session),ue&&v(u,ue),v(g,s.payload.connection),v(A,s.payload.settings),v(T,s.payload.item),s.payload.block&&v(U,s.payload.block),Fo();return}if(s.type==="service-event"){v(F,s.payload);return}if(s.type==="generate-late"){ie.size===0?Ne.push(s.payload):v(ie,s.payload);return}if(s.type==="directory"){E&&(E={...E,directory:s.payload.directory}),v(a,s.payload.directory);return}if(s.type==="session"){E&&(E={...E,session:s.payload.session}),s.payload.session?ue?.sessionId!==s.payload.session.id&&(ue=Vo(s.payload.session)):ue=null,v(c,s.payload.session);return}if(s.type==="session-lifecycle"){ue=s.payload,v(u,s.payload);return}if(s.type==="connection"){E&&(E={...E,connection:s.payload.connection}),v(g,s.payload.connection);return}if(s.type==="settings"){E&&(E={...E,settings:s.payload.settings}),v(A,s.payload.settings);return}if(s.type==="item"){E&&(E={...E,item:s.payload.item}),v(T,s.payload.item);return}if(s.type==="status-control-event"){v(G,s.payload);return}if(s.type==="popover-closed"){v(j,s.payload);return}if(s.type==="action"){let _=R=>{B||K({channel:k,v:1,type:"action-result",id:s.id,payload:R})},O=ce;if(!O){_({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>O(s.payload)).then(()=>_({ok:!0}),R=>{let C=(R instanceof Error?R.message:String(R)).trim();_({ok:!1,error:(C||"Action failed.").slice(0,qe)})});return}if(s.type==="file-open"){let _=s.payload;if(me&&ar(me,_))return;me=_,v(Z,s.payload);return}if(s.type==="file-saved"){v(Oe,s.payload.version);return}if(s.type==="file-snapshot"){let _=C=>{B||K({channel:k,v:1,type:"file-snapshot-result",id:s.id,payload:C})},O=C=>_({error:(C.trim()||"Could not read the edited file.").slice(0,qe)}),R=he;if(!R){O("This extension does not edit files.");return}Promise.resolve().then(()=>R(s.payload.purpose)).then(C=>{if(Nt(C)>2e7){O(`The file is over ${2e7} ${"bytes"in C?"bytes":"characters"}.`);return}if(C.version.length>256){O(`The snapshot version is over ${256} characters.`);return}_({snapshot:"bytes"in C?{bytes:C.bytes,version:C.version}:{content:C.content,version:C.version}})},C=>O(C instanceof Error?C.message:String(C)));return}if(s.type==="resolve"){let _=R=>{K({channel:k,v:1,type:"resolve-result",id:s.id,payload:R})},O=ae;if(!O){_({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>O(s.payload)).then(R=>_({item:R?Ge(R):null}),R=>{let C=(R instanceof Error?R.message:String(R)).trim();_({error:(C||"Command failed.").slice(0,qe)})});return}let f=le.get(s.id);if(f){if(clearTimeout(f.timer),le.delete(s.id),s.ok){f.resolve(s.payload);return}f.reject(new S(s.code,s.error))}};t.addEventListener("message",Bo),K({channel:k,v:1,type:"hello"});let X=(r,s=n)=>B||t.parent===t?Promise.reject(new S("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((f,_)=>{let O=setTimeout(()=>{le.delete(r.id),_(new S("HOST_TIMEOUT","Host did not answer in time."))},s);le.set(r.id,{resolve:f,reject:_,timer:O}),K(r)}),D=r=>X(r).then(()=>{}),N={channel:k,v:1},yt=r=>{!B&&t.parent!==t&&K(r)},Ko=()=>yt({...N,type:"file-save"}),It=()=>{!B&&t.parent!==t&&K({...N,type:"microphone-close",id:m(p)})},vn=async()=>{if(z)throw new S("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new S("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let r=globalThis.AudioContext;if(typeof r!="function")throw new S("UNSUPPORTED","This frame has no Web Audio.");let s=new r;if(s.sampleRate<8e3||s.sampleRate>192e3)throw s.close().catch(()=>{}),new S("UNSUPPORTED",`Audio at ${s.sampleRate} Hz is not supported.`);let f=s.state==="suspended"?s.resume().catch(()=>{}):void 0,_=Zo(Math.round(s.sampleRate/4)),O=s.createScriptProcessor(1024,1,1);O.onaudioprocess=J=>_.pull(J.outputBuffer.getChannelData(0));let R=s.createMediaStreamDestination();O.connect(R);let C=new Set,Pe={queue:_,endedListeners:C,release:()=>{O.onaudioprocess=null,O.disconnect(),_.clear();for(let J of R.stream.getTracks())J.stop();s.close().catch(()=>{})}};z=Pe;try{let J=await X({...N,type:"microphone-open",id:m(p),payload:{sampleRate:s.sampleRate}},12e4);if(!J||!("opened"in J)||J.opened!==!0)throw new S("HOST_REJECTED","Host did not open the microphone.");if(await f,z!==Pe)throw new S("DISCONNECTED","The microphone closed while it was opening.")}catch(J){throw z===Pe&&(z=null),Pe.release(),It(),J}return{stream:R.stream,close:()=>{z===Pe&&(z=null,Pe.release(),It())},onEnded:J=>(C.add(J),()=>{C.delete(J)})}},Wo=r=>{!Cr(r)||!Xn(r)||(r.preventDefault(),Ko())},jo=r=>{!Cr(r)||r.key!=="Escape"||E?.surface!=="popover"||!E.popover||(r.preventDefault(),Jo(E.popover.id,"escape").catch(()=>{}))},tt=()=>{let r=E?.surface==="popover"?E.popover:void 0;if(!r)return;let s=je||ze;Xo!==s&&(Xo=s,Qo(r.id,s).catch(()=>{}))},ot=()=>{E?.surface!=="popover"||je||(je=!0,tt())},zo=r=>{E?.surface!=="popover"||r.relatedTarget!==null||!je||(je=!1,tt())},qo=()=>{E?.surface!=="popover"||ze||(ze=!0,tt())},Yo=()=>{E?.surface!=="popover"||!ze||(ze=!1,tt())},ee=(r,s=1024)=>{if(!r.trim()||r.length>s)throw new S("HOST_REJECTED",`Identity must contain 1 to ${s} characters.`)},vt=async r=>{r.kind!=="projects"&&ee(r.projectId);let s=await X({...N,type:"workspace-read",id:m(p),payload:r});if(!s||!("kind"in s)||!("state"in s)||s.kind!==r.kind)throw new S("HOST_REJECTED","Host did not return workspace data.");return s},Ct=async(r,s)=>{r.kind!=="projects"&&ee(r.projectId);let f=m(p);de.set(f,s);try{await D({...N,type:"workspace-subscribe",id:m(p),payload:{subscriptionId:f,query:r}})}catch(_){throw de.delete(f),B||K({...N,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:f}}),_}return()=>{!de.delete(f)||B||K({...N,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:f}})}},Cn=async(r,s)=>{r.kind==="session"&&ee(r.sessionId),r.kind==="project"&&ee(r.projectId);let f=m(p);pe.set(f,s);try{await D({...N,type:"shells-subscribe",id:m(p),payload:{subscriptionId:f,scope:r}})}catch(_){throw pe.delete(f),B||K({...N,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:f}}),_}return()=>{!pe.delete(f)||B||K({...N,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:f}})}},rt=async r=>{if("key"in r&&(r.key.length===0||r.key.length>128))throw new S("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!De(r.value))throw new S("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>65536)throw new S("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&E?.features?.deviceStorage!==!0)throw new S("UNSUPPORTED","This host does not support device storage.");let s=await X({...N,type:"storage",id:m(p),payload:r});if(!s||!("storage"in s)||s.op!==r.op)throw new S("HOST_REJECTED","Host did not return storage data.");return s},Jo=(r,s)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...N,type:"popover-close",id:m(p),payload:s?{id:r,reason:s}:{id:r}}),Qo=(r,s)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...N,type:"popover-anchor",id:m(p),payload:{id:r,active:s}});return t.addEventListener("keydown",jo,!0),t.addEventListener("pointerover",ot),t.addEventListener("pointermove",ot),t.addEventListener("pointerout",zo),t.addEventListener("focus",qo),t.addEventListener("blur",Yo),{onAction:r=>(ce=r,()=>{ce===r&&(ce=null)}),listProjects:async()=>{let r=await vt({kind:"projects"});if(r.kind!=="projects")throw new S("HOST_REJECTED","Expected projects.");return r},listWorktrees:async r=>{let s=await vt({kind:"worktrees",projectId:r});if(s.kind!=="worktrees")throw new S("HOST_REJECTED","Expected worktrees.");return s},listSessions:async r=>{let s=await vt({kind:"sessions",projectId:r});if(s.kind!=="sessions")throw new S("HOST_REJECTED","Expected sessions.");return s},onProjects:r=>Ct({kind:"projects"},s=>{s.kind==="projects"&&r(s)}),onWorktrees:(r,s)=>Ct({kind:"worktrees",projectId:r},f=>{f.kind==="worktrees"&&s(f)}),onSessions:(r,s)=>Ct({kind:"sessions",projectId:r},f=>{f.kind==="sessions"&&s(f)}),onRunningShells:(r,s)=>Cn(r,s),readShellOutput:async(r,s)=>{ee(r,128);let f=s?.cursor;if(f!==void 0&&(!Number.isInteger(f)||f<0))throw new S("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let _=s?.tailBytes;if(_!==void 0&&(!Number.isInteger(_)||_<1||_>65536))throw new S("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let R=await X({...N,type:"shell-output",id:m(p),payload:{shellId:r,cursor:f,tailBytes:_}});if(!R||typeof R.output!="string"||!Number.isFinite(R.cursor))throw new S("HOST_REJECTED","Host did not return shell output.");return R},stopShell:async r=>{if(ee(r,128),(await X({...N,type:"shell-stop",id:m(p),payload:{shellId:r}}))?.stopped!==!0)throw new S("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async r=>{ee(r),await D({...N,type:"open-session",id:m(p),payload:{sessionId:r}})},storage:{get:async(r,s)=>{let f=_t(s),_={op:"get",key:r};f&&(_.scope=f);let O=await rt(_);return O.op==="get"&&O.found?O.value:void 0},set:async(r,s,f)=>{let _=_t(f),O={op:"set",key:r,value:s};_&&(O.scope=_),await rt(O)},delete:async(r,s)=>{let f=_t(s),_={op:"delete",key:r};f&&(_.scope=f),await rt(_)},keys:async r=>{let s=_t(r),f={op:"keys"};s&&(f.scope=s);let _=await rt(f);if(_.op!=="keys")throw new S("HOST_REJECTED","Expected storage keys.");return _.keys}},onReady:r=>(i.add(r),E&&r(E),()=>{i.delete(r)}),onDirectory:r=>(a.add(r),E&&r(E.directory),()=>{a.delete(r)}),onSession:r=>(c.add(r),E&&r(E.session),()=>{c.delete(r)}),onSessionLifecycle:r=>(u.add(r),ue&&r(ue),()=>{u.delete(r)}),onConnection:r=>(g.add(r),E&&r(E.connection),()=>{g.delete(r)}),onSettings:r=>(A.add(r),E&&r(E.settings),()=>{A.delete(r)}),onItem:r=>(T.add(r),E&&r(E.item),()=>{T.delete(r)}),onBlock:r=>(U.add(r),E?.block&&r(E.block),()=>{U.delete(r)}),onServiceEvent:r=>(F.add(r),()=>{F.delete(r)}),onStatusControl:r=>(G.add(r),()=>{G.delete(r)}),onPopoverClosed:r=>(j.add(r),()=>{j.delete(r)}),setStatusControls:r=>E?.features?.statusControls!==!0?Promise.reject(new S("UNSUPPORTED","This host does not support status controls.")):nr(r)?D({...N,type:"status-controls",id:m(p),payload:{controls:r}}):Promise.reject(new S("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:r=>E?.features?.popovers!==!0?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):Pt(r)?D({...N,type:"popover-open",id:m(p),payload:r}):Promise.reject(new S("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:Jo,setPopoverAnchorActive:Qo,onResolve:r=>(ae=r,()=>{ae===r&&(ae=null)}),toast:r=>{let s=r.message.trim();return!s||s.length>st?Promise.reject(new S("HOST_REJECTED",`Toast message must contain 1 to ${st} characters.`)):r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>it)?Promise.reject(new S("HOST_REJECTED",`Toast copy text must contain 1 to ${it} characters.`)):D({channel:k,v:1,type:"toast",id:m(p),payload:{...r,message:s}})},openUrl:r=>D({channel:k,v:1,type:"open-url",id:m(p),payload:{url:r}}),openCommit:r=>Xt(r)?D({channel:k,v:1,type:"open-commit",id:m(p),payload:{sha:r}}):Promise.reject(new S("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:r=>D({channel:k,v:1,type:"block-answer",id:m(p),payload:{text:r.trim().slice(0,Gt)}}),openSurface:r=>D({channel:k,v:1,type:"open-surface",id:m(p),payload:{surfaceId:r}}),writeClipboard:r=>D({channel:k,v:1,type:"clipboard-write",id:m(p),payload:{text:r}}),compose:r=>D({channel:k,v:1,type:"compose",id:m(p),payload:r}),attach:r=>D({channel:k,v:1,type:"attach",id:m(p),payload:Ge(r)}),startSession:async r=>{r.projectId!==void 0&&ee(r.projectId);let s=r.worktree;s&&s!==!0&&(s.kind==="existing"?ee(s.directory):(s.name!==void 0&&ee(s.name,200),s.baseBranch!==void 0&&ee(s.baseBranch,200)));let f=await X({channel:k,v:1,type:"start-session",id:m(p),payload:Kt(r)},e.requestTimeoutMs??18e4);if(!Ht(f))throw new S("HOST_REJECTED","Host did not return a session.");return f},prompt:r=>X({channel:k,v:1,type:"prompt",id:m(p),payload:Wt(r)}).then(s=>{if(!$t(s))throw new S("HOST_REJECTED","Host did not return a prompt result.");return s}),sessionLink:r=>D({channel:k,v:1,type:"session-link",id:m(p),payload:Ge(r)}),close:()=>D({channel:k,v:1,type:"close",id:m(p)}),oauthStart:()=>D({channel:k,v:1,type:"oauth-start",id:m(p)}),oauthDisconnect:()=>D({channel:k,v:1,type:"oauth-disconnect",id:m(p)}),request:r=>(pt(r.path)?X({channel:k,v:1,type:"request",id:m(p),payload:r}):Mr()).then(s=>{if(!ut(s))throw new S("HOST_REJECTED","Host request result was empty.");return s}),serviceRequest:r=>(pt(r.path)?X({channel:k,v:1,type:"service-request",id:m(p),payload:r}):Mr()).then(s=>{if(!ut(s))throw new S("HOST_REJECTED","Host service request result was empty.");return s}),serviceStatus:()=>X({channel:k,v:1,type:"service-status",id:m(p)}).then(r=>{if(!qt(r))throw new S("HOST_REJECTED","Host did not return service status.");return r}),readFile:r=>(He(r)?X({channel:k,v:1,type:"file-read",id:m(p),payload:{path:r}}):Et()).then(s=>{if(!Yt(s))throw new S("HOST_REJECTED","Host did not return file content.");return s}),writeFile:(r,s)=>He(r)?s.length>ct?Promise.reject(new S("FILE_TOO_LARGE",`Content is over ${ct} characters.`)):X({channel:k,v:1,type:"file-write",id:m(p),payload:{path:r,content:s}}).then(f=>{if(!Jt(f))throw new S("HOST_REJECTED","Host did not confirm the write.");return f}):Et(),listDir:r=>(He(r)?X({channel:k,v:1,type:"file-list",id:m(p),payload:{path:r}}):Et()).then(s=>{if(!Qt(s))throw new S("HOST_REJECTED","Host did not return directory entries.");return s}),stat:r=>(He(r)?X({channel:k,v:1,type:"file-stat",id:m(p),payload:{path:r}}):Et()).then(s=>{if(!Zt(s))throw new S("HOST_REJECTED","Host did not return file status.");return s}),generate:r=>{let s=r.prompt.trim(),f=r.system?.trim();if(s.length===0||s.length>lt)return Promise.reject(new S("HOST_REJECTED",`Prompt must be 1 to ${lt} characters.`));if(f!==void 0&&(f.length===0||f.length>dt))return Promise.reject(new S("HOST_REJECTED",`System prompt must be 1 to ${dt} characters.`));let _=r.maxOutputTokens===void 0?void 0:Math.min(Ft,Math.max(1,Math.floor(r.maxOutputTokens)));if(_!==void 0&&!Number.isFinite(_))return Promise.reject(new S("HOST_REJECTED","maxOutputTokens must be a number."));let O={prompt:s};return f!==void 0&&(O.system=f),_!==void 0&&(O.maxOutputTokens=_),X({channel:k,v:1,type:"generate",id:m(p),payload:O},e.requestTimeoutMs??Bt).then(R=>{if(!eo(R))throw new S("HOST_REJECTED","Host did not return generated text.");return R})},onLateGenerateResult:r=>{ie.add(r);for(let s of Ne.splice(0))v([r],s);return Fo(),()=>{ie.delete(r)}},openMicrophone:vn,setBadge:r=>D({channel:k,v:1,type:"badge",id:m(p),payload:{count:jt(r)}}),setHeight:r=>D({channel:k,v:1,type:"resize",id:m(p),payload:{height:zt(r)}}),onFileOpen:r=>(Z.add(r),Le||(Le=!0,t.addEventListener("keydown",Wo,!0)),me&&r(me),()=>{Z.delete(r)}),onFileSnapshot:r=>(he=r,()=>{he===r&&(he=null)}),onFileSaved:r=>(Oe.add(r),()=>{Oe.delete(r)}),reportFileChange:r=>yt({...N,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:Ko,reportFileUnsupported:()=>yt({...N,type:"file-unsupported"}),dispose:()=>{for(let r of de.keys())K({...N,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:r}});de.clear();for(let r of pe.keys())K({...N,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:r}});pe.clear(),z&&(It(),z.release(),z=null),B=!0,ae=null,ce=null,he=null,Z.clear(),Oe.clear(),Le&&t.removeEventListener("keydown",Wo,!0),t.removeEventListener("message",Bo),t.removeEventListener("keydown",jo,!0),t.removeEventListener("pointerover",ot),t.removeEventListener("pointermove",ot),t.removeEventListener("pointerout",zo),t.removeEventListener("focus",qo),t.removeEventListener("blur",Yo);for(let r of le.values())clearTimeout(r.timer),r.reject(new S("HOST_UNAVAILABLE","Host client was disposed."));le.clear(),i.clear(),a.clear(),c.clear(),u.clear(),g.clear(),A.clear(),T.clear(),U.clear(),F.clear(),G.clear(),j.clear(),ie.clear(),Ne.length=0}}};var Dr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ui=new Set(Dr);var Vn=10*6e4;var Fn=10*6e4;var Bn=10*6e4;var Kn=10*6e4;var Gr=["none","agent","user"];var _i=new Set(Gr);var Wn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],jn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Hr=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of Wn)t.style.setProperty(o,e.tokens[n]);for(let[o,n,i]of jn){let a=e.tokens[i]??"";t.style.setProperty(o,a),t.style.setProperty(n,a)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},ao=(e,t)=>{Hr(e.theme,t),t.dataset&&(t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode)};var zn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},M=(e,t)=>`var(--${e}, var(--oc-${zn[e]}, ${t}))`,_e=M("surface-background","transparent"),St=M("surface-elevated","transparent"),$e=M("surface-elevated-foreground","inherit"),q=M("surface-foreground","inherit"),L=M("surface-muted-foreground","gray"),qn=M("surface-muted","transparent"),Re=M("interactive-border","currentColor"),W=M("interactive-hover","transparent"),ye=M("interactive-active","transparent"),co=M("interactive-selection","transparent"),lo=M("interactive-selection-foreground","inherit"),Ee=M("primary","currentColor"),po=M("primary-text","inherit"),uo=M("error-text","inherit"),Yn=M("font-sans","inherit"),Eo=M("font-mono","monospace"),Fr=M("radius","9px"),_o=`calc(${Fr} - 2px)`,$r=`calc(${Fr} - 4px)`,P=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${o})`,Xr=`background-image: linear-gradient(${W}, ${W});`,fo=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,So="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Vr="box-shadow: var(--oc-sdk-lit);",To=`inset 0 0.5px 0 0 ${P(q,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Jn=`
:root {
  --oc-sdk-edge: ${P(q,16)};
  --oc-sdk-field-bg: ${St};
  --oc-sdk-raised-bg: ${_e};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${P(q,14)};
  --oc-sdk-field-bg: ${P(_e,50,St)};
  --oc-sdk-raised-bg: ${St};
  --oc-sdk-field-lift: ${To};
  --oc-sdk-raised-lift: ${To};
  --oc-sdk-lit: ${To};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,ft=e=>{let t=M(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${M(`${e}-text`,"inherit")}; }`},d=e=>`calc(${e}rem / 14)`,Qn=`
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
`,Br=`${Jn}
.oc-sdk { color: ${q}; font-family: ${Yn}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Xr} }
.oc-sdk-mono { font-family: ${Eo}; }
.oc-sdk-muted { color: ${L}; }
${ft("success")}${ft("warning")}${ft("error")}${ft("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Ee}; --oc-sdk-tone-text: ${po}; }

.oc-sdk-btn { border-radius: ${_o}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${$r}; }
.oc-sdk-btn[data-variant="default"] { color: ${po}; background: ${P(Ee,10,_e)}; border-color: ${P(Ee,12)}; ${Vr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${P(Ee,16,_e)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${P(Ee,22,_e)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${qn}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ye}, ${ye}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${$e}; ${So} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ye}, ${ye}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${W}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ye}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${M("status-error","red")}; color: ${uo}; background: ${P("var(--oc-sdk-tone)",7,_e)}; border-color: ${P("var(--oc-sdk-tone)",12)}; ${Vr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${P("var(--oc-sdk-tone)",9,_e)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${P("var(--oc-sdk-tone)",11,_e)}; box-shadow: none; }

.oc-sdk-field-note { color: ${L}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${uo}; }
.oc-sdk-input { border-radius: ${_o}; background: var(--oc-sdk-field-bg); color: ${$e}; ${fo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${L}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${fo(P(q,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${fo(M("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Eo}; }

.oc-sdk-search-icon { color: ${L}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Ee}; }
.oc-sdk-search-clear { border-radius: ${$r}; color: ${L}; }
.oc-sdk-search-clear:hover { background: ${W}; color: ${q}; }

.oc-sdk-trigger { border-radius: ${_o}; background: var(--oc-sdk-raised-bg); color: ${$e}; ${So} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${W}, ${W}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ye}, ${ye}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${L}; }
.oc-sdk-trigger-chevron { color: ${L}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${$e}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${St}; background-clip: padding-box; color: ${$e}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${W}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${co}; color: ${lo}; }
.oc-sdk-option-check { color: ${q}; }
.oc-sdk-option[data-destructive="true"] { color: ${uo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${P(M("status-error","red"),10)}; }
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
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Xr} }
.oc-sdk-check-desc { color: ${L}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${P(q,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${L}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${q}; }
.oc-sdk-tab[aria-selected="true"] { color: ${lo}; background: ${co}; border-color: ${Re}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${$e}; background: var(--oc-sdk-raised-bg); ${So} }
.oc-sdk-tab-count { color: ${L}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${P(q,6)}; color: ${L}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${P("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${W}; }
.oc-sdk-row[aria-selected="true"] { background: ${co}; color: ${lo}; }
.oc-sdk-row-lead { font-family: ${Eo}; color: ${L}; }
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
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${M("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${M("success-text","inherit")}; }

.oc-sdk-text a { color: ${po}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${P(Re,60)}; }
`,H=`
${Mt}
${Qn}
${Br}`;var Kr="oc-sdk-ui-style",Xe=e=>{for(;e.firstChild;)e.removeChild(e.firstChild)},$=e=>{let t=document.getElementById(Kr);if(t instanceof HTMLStyleElement){t.textContent!==e&&(t.textContent=e);return}wt(document);let o=document.createElement("style");o.id=Kr,o.textContent=e,document.head.appendChild(o)},y=(e,t)=>{let o=document.createElement(e);return t&&(o.className=t),o},te=e=>{let t=y("button",e);return t.type="button",t},Y=(e,t)=>{let o=t??"";e.textContent!==o&&(e.textContent=o)},ge=(e,t,o)=>{o==null||o===""?e.removeAttribute(t):e.getAttribute(t)!==o&&e.setAttribute(t,o)},Wr=(e,t)=>{let o=n=>{n.target instanceof Node&&e.contains(n.target)||t()};return document.addEventListener("pointerdown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0)}};var Zn=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Ae=(e,t)=>{$(H);let o=t,n=te("oc-sdk oc-sdk-btn"),i=Zn(),a=document.createElement("span");n.append(a),e.append(n);let c=()=>{n.dataset.variant=o.variant??"default",n.dataset.size=o.size??"default",n.disabled=!!o.disabled||!!o.loading,n.dataset.loading=o.loading?"true":"false",n.setAttribute("aria-busy",o.loading?"true":"false"),o.loading&&i.parentNode!==n?n.prepend(i):!o.loading&&i.parentNode===n&&i.remove(),Y(a,o.label)},u=()=>{o.disabled||o.loading||o.onClick()};return n.addEventListener("click",u),c(),{update:g=>{o={...o,...g},c()},dispose:()=>{n.removeEventListener("click",u),n.remove()}}};var jr="http://www.w3.org/2000/svg",es={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},fe=(e,t,o)=>{let n=document.createElementNS(jr,"svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("width",String(t)),n.setAttribute("height",String(t)),n.style.width=d(t),n.style.height=d(t),n.setAttribute("aria-hidden","true"),n.setAttribute("fill","currentColor"),o&&n.setAttribute("class",o);let i=document.createElementNS(jr,"path");return i.setAttribute("d",es[e]),n.append(i),n};var ho=(e,t)=>{$(H);let o=t,n=y("div","oc-sdk oc-sdk-search"),i=y("input","oc-sdk-input");i.type="text",i.spellcheck=!1,i.autocomplete="off",i.setAttribute("role","searchbox");let a=te("oc-sdk-search-clear");a.append(fe("close",14)),a.tabIndex=-1,n.append(fe("search",16,"oc-sdk-search-icon"),i,a),e.append(n);let c=()=>{let T=o.placeholder??"Search";ge(i,"placeholder",T),i.setAttribute("aria-label",o.label??T),a.setAttribute("aria-label","Clear search"),i.value!==o.value&&(i.value=o.value),n.dataset.active=o.value.trim()===""?"false":"true"},u=()=>{o.value!==""&&o.onChange(""),i.focus()},g=()=>{o.onChange(i.value)},A=T=>{T.key==="Escape"&&i.value!==""&&(T.preventDefault(),u())};return i.addEventListener("input",g),i.addEventListener("keydown",A),a.addEventListener("click",u),c(),o.autofocus&&i.focus(),{update:T=>{o={...o,...T},c()},dispose:()=>{i.removeEventListener("input",g),i.removeEventListener("keydown",A),a.removeEventListener("click",u),n.remove()}}};var Ie=(e,t="vertical")=>{let[o,n]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];return e.key===o||e.ctrlKey&&e.key.toLowerCase()==="n"?"next":e.key===n||e.ctrlKey&&e.key.toLowerCase()==="p"?"previous":e.key==="Home"?"first":e.key==="End"?"last":null},Ve=(e,t,o)=>{let n=e.filter(g=>!g.disabled);if(n.length===0)return null;let i=n[0],a=n[n.length-1];if(o==="first"||!i||!a)return i?.id??null;if(o==="last")return a.id;let c=n.findIndex(g=>g.id===t);return c===-1?o==="next"?i.id:a.id:n[Math.min(n.length-1,Math.max(0,c+(o==="next"?1:-1)))]?.id??null};var zr=(e,t)=>`${e}-${t??""}`,mo=(e,t,o,n)=>{let i=te("oc-sdk-option");i.id=zr(e,o.id),i.setAttribute("role",t),i.tabIndex=-1,i.disabled=!!o.disabled,t==="option"&&i.setAttribute("aria-selected",o.selected?"true":"false"),i.dataset.destructive=o.destructive?"true":"false";let a=y("span","oc-sdk-option-label");if(a.textContent=o.label,i.append(a),o.hint){let c=y("span","oc-sdk-option-hint");c.textContent=o.hint,i.append(c)}if(t==="option"){i.dataset.mark="check";let c=y("span","oc-sdk-option-check");c.append(fe("check",14)),i.append(c)}return i.addEventListener("pointerenter",n.hover),i.addEventListener("click",n.pick),i},go=(e,t,o,n)=>{let i=zr(o,n);for(let a of Array.from(e.children))a instanceof HTMLElement&&a.classList.contains("oc-sdk-option")&&(a.dataset.active=a.id===i?"true":"false");ge(t,"aria-activedescendant",n?i:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var ts=(e,t)=>{let o=t.getBoundingClientRect();e.style.minWidth=`${Math.round(o.width)}px`,e.style.left=`${Math.round(o.left)}px`,e.style.top=`${Math.round(o.bottom+4)}px`;let n=e.offsetHeight,i=window.innerHeight-o.bottom-8;n>i&&o.top-8>i&&(e.style.top=`${Math.max(8,Math.round(o.top-4-n))}px`);let a=o.left+e.offsetWidth-window.innerWidth+8;a>0&&(e.style.left=`${Math.max(8,Math.round(o.left-a))}px`)},Ao=(e,t,o,n)=>{e.append(o),ts(o,t);let i=Wr(e,n),a=()=>{n()},c=u=>{u.target instanceof Node&&o.contains(u.target)||n()};return window.addEventListener("resize",a),window.addEventListener("scroll",c,!0),()=>{i(),window.removeEventListener("resize",a),window.removeEventListener("scroll",c,!0),o.remove()}};var qr=(e,t)=>{let o=t.trim().toLowerCase();return o?e.filter(n=>n.label.toLowerCase().includes(o)||n.id.toLowerCase().includes(o)):[...e]},os=0,Ye=(e,t)=>{$(H);let o=t,n=`oc-sdk-select-${os+=1}`,i=y("div","oc-sdk oc-sdk-select"),a=y("span","oc-sdk-field-label");a.id=`${n}-label`;let c=te("oc-sdk-trigger");c.setAttribute("aria-haspopup","listbox"),c.setAttribute("aria-labelledby",a.id);let u=y("span","oc-sdk-trigger-value");c.append(u,fe("chevron",14,"oc-sdk-trigger-chevron")),i.append(a,c),e.append(i);let g="",A=null,T=null,U=y("div","oc-sdk oc-sdk-popup"),F=y("div","oc-sdk-popup-search"),G=y("input","oc-sdk-input");G.type="text",G.autocomplete="off",F.append(G);let j=y("div");j.setAttribute("role","listbox"),j.tabIndex=-1,U.append(j);let ie=()=>qr(o.options,o.searchable?g:""),Ne=()=>o.searchable?G:j,ae=p=>{A=p,go(j,Ne(),n,p)},ce=()=>{Xe(j);let p=ie();if(p.length===0){let E=y("div","oc-sdk-popup-empty");E.textContent="No matches",j.append(E)}for(let E of p)j.append(mo(n,"option",{...E,selected:E.id===o.value},{hover:()=>ae(E.id),pick:()=>he(E.id)}));ae(p.some(E=>E.id===A)?A:p[0]?.id??null)},Z=()=>{let p=T;T=null,p?.(),g="",G.value="",c.setAttribute("aria-expanded","false")},Oe=()=>{T||o.disabled||(A=o.value,G.placeholder=o.searchPlaceholder??"Search",o.searchable?U.prepend(F):F.remove(),ce(),T=Ao(i,c,U,Z),c.setAttribute("aria-expanded","true"),Ne().focus())},he=p=>{Z(),c.focus(),p!==o.value&&o.onChange(p)},me=()=>{T?Z():Oe()},Le=p=>{!T&&Ie(p)&&(p.preventDefault(),Oe())},le=p=>{let E=Ie(p);E?(p.preventDefault(),ae(Ve(ie(),A,E))):p.key==="Enter"?(p.preventDefault(),A&&he(A)):p.key==="Escape"?(p.preventDefault(),Z(),c.focus()):o.searchable&&p.target!==G&&p.key.length===1&&!p.ctrlKey&&!p.metaKey&&G.focus()},de=()=>{g=G.value,ce()},pe=p=>{T&&!(p.relatedTarget instanceof Node&&i.contains(p.relatedTarget))&&Z()},B=()=>{Y(a,o.label),a.hidden=!o.label;let p=o.options.find(E=>E.id===o.value);Y(u,p?.label??o.placeholder??"Select"),u.dataset.empty=p?"false":"true",c.disabled=!!o.disabled,T&&ce()};return c.addEventListener("click",me),c.addEventListener("keydown",Le),U.addEventListener("keydown",le),G.addEventListener("input",de),i.addEventListener("focusout",pe),B(),{update:p=>{o={...o,...p},B()},dispose:()=>{Z(),c.removeEventListener("click",me),c.removeEventListener("keydown",Le),U.removeEventListener("keydown",le),G.removeEventListener("input",de),i.removeEventListener("focusout",pe),i.remove()}}};var bo=["opencode","claude","claude-sync","agents","config"],Tt={opencode:"OpenCode",claude:"Claude","claude-sync":"Claude sync",agents:"Agents",config:"Configured"},Jr=e=>typeof e=="string"&&bo.includes(e),ns=/[\\/]\.claude[\\/]skills[\\/]synced[\\/]/,xo=e=>[...e.activePaths,...e.disabledPaths].some(t=>ns.test(t)),Oo=e=>xo(e)?"claude-sync":e.sourceId.startsWith("opencode-")?"opencode":e.sourceId.startsWith("claude-")?"claude":e.sourceId.startsWith("agents-")?"agents":"config",ko=(e,t)=>e.name.localeCompare(t.name,void 0,{sensitivity:"base"})||e.id.localeCompare(t.id),Yr=e=>{switch(e.state){case"conflict":return 0;case"mixed":return 1;case"enabled":return 2;default:return 3}},ss=e=>e.state==="conflict"||e.state==="mixed"||e.conflicts.length>0||e.warnings.length>0||e.state==="enabled"&&!e.advertised,is=(e,t)=>{switch(t){case"enabled":return e.state==="enabled";case"disabled":return e.state==="disabled";case"attention":return ss(e);case"all":default:return!0}},as=(e,t)=>{let o=t.trim().toLowerCase();return o?[e.id,e.name,e.description,...e.warnings].join(" ").toLowerCase().includes(o):!0};var Qr=(e,t)=>{let o=t.sourceFilter??"all",n=t.hiddenFamilies,i=e.filter(a=>(o==="all"||a.scope===o)&&!(n&&n.size>0&&n.has(Oo(a)))&&is(a,t.stateFilter)&&as(a,t.query));switch(t.sortMode){case"tokens":return[...i].sort((a,c)=>c.estimatedTokens-a.estimatedTokens||ko(a,c));case"name":return[...i].sort(ko);case"state":return[...i].sort((a,c)=>Yr(a)-Yr(c)||ko(a,c));case"default":default:return i}};function Zr(e=document){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",n=>{let i=n.target===e?t:n.target;if(!(i instanceof Element))return;i.hasAttribute("data-oc-scrolling")||i.setAttribute("data-oc-scrolling","");let a=o.get(i);a!==void 0&&clearTimeout(a),o.set(i,setTimeout(()=>{o.delete(i),i.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var en=`:root {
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
`;var tn=`/* Shared foundation for OpenChamber extensions. Colors and fonts belong to the host. */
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
`;var Te=io({requestTimeoutMs:3e4}),pn=document.querySelector("#root");if(!pn)throw new Error("Missing #root");Zr(document);var un=document.createElement("style");un.textContent=tn+en;document.head.append(un);var l=(e,t="",o)=>{let n=document.createElement(e);return n.className=t,o!==void 0&&(n.textContent=o),n},ke=class extends Error{code;conflicts;constructor(t,o,n){super(t),this.name="ServiceError",this.code=o,this.conflicts=n}},ds=e=>e==="enabled"||e==="disabled"||e==="mixed"||e==="conflict",ps=e=>e==="both"||e==="duplicate"||e==="invalid"||e==="empty"||e==="read-error"||e==="manual"||e==="no-description",Se=(e,t="")=>typeof e=="string"?e:t,gt=e=>typeof e=="string"&&e.length>0?e:null,At=e=>e===!0,En=e=>typeof e=="number"&&Number.isFinite(e)?e:0,on=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],Uo=e=>{if(!e||typeof e!="object")return null;let t=e;return!ps(t.kind)||typeof t.skillId!="string"?null:{kind:t.kind,skillId:t.skillId,message:Se(t.message,"Conflict"),suggestion:gt(t.suggestion),activePath:gt(t.activePath),disabledPath:gt(t.disabledPath),blocking:At(t.blocking)}},us=e=>{if(!e||typeof e!="object")return null;let t=e;return typeof t.id!="string"||!t.id||!ds(t.state)?null:{key:Se(t.key,t.id),id:t.id,scope:t.scope==="project"?"project":"global",sourceId:Se(t.sourceId,"opencode-global"),rootPath:Se(t.rootPath),name:Se(t.name,t.id),description:Se(t.description),state:t.state,advertised:At(t.advertised),autoInvokeOff:At(t.autoInvokeOff),activePaths:on(t.activePaths),disabledPaths:on(t.disabledPaths),conflicts:Array.isArray(t.conflicts)?t.conflicts.map(Uo).filter(o=>o!==null):[],warnings:Array.isArray(t.warnings)?t.warnings.filter(o=>typeof o=="string"):[],estimatedTokens:En(t.estimatedTokens),...t.duplicateResolution&&typeof t.duplicateResolution=="object"?{duplicateResolution:(()=>{let o=t.duplicateResolution;return{status:o.status==="highest-scanned"||o.status==="shadowed"?o.status:"unknown",winningPath:gt(o.winningPath)}})()}:{}}},rn=e=>{if(!e||typeof e!="object")throw new ke("The service returned invalid skill directory information.","parse",[]);let t=e;return{sourceId:Se(t.sourceId,"opencode-global"),scope:t.scope==="project"?"project":"global",label:Se(t.label,"Skill directory"),path:Se(t.path),exists:At(t.exists),error:typeof t.error=="string"?t.error:null}},We=e=>{if(!e||typeof e!="object")throw new ke("The service returned data in an unexpected format.","parse",[]);let t=e;if(!Array.isArray(t.skills))throw new ke("The service returned data in an unexpected format.","parse",[]);let o=t.skills.map(us).filter(u=>u!==null),n=Array.isArray(t.conflicts)?t.conflicts.map(Uo).filter(u=>u!==null):o.flatMap(u=>u.conflicts),i=n.filter(u=>u.blocking).length,a={total:o.length,advertised:o.filter(u=>u.advertised).length,disabled:o.filter(u=>u.state==="disabled").length,blockingConflicts:i,warnings:n.length-i,estimatedTokens:o.reduce((u,g)=>u+g.estimatedTokens,0)},c=Array.isArray(t.roots)?t.roots.map(rn):t.root?[rn(t.root)]:[];return{skills:o,conflicts:n,summary:a,root:c[0]??{sourceId:"opencode-global",scope:"global",label:"Skill directory",path:"",exists:!1,error:null},roots:c,projectDirectory:typeof t.projectDirectory=="string"?t.projectDirectory:null,scannedAt:En(t.scannedAt)}},Es=async(e,t,o,n)=>{let i=await Te.serviceRequest({method:e,path:t,...n?{query:n}:{},...o===void 0?{}:{body:JSON.stringify(o)}}),a;try{a=JSON.parse(i.body)}catch{throw new ke("The service returned unrecognized data. Try again.","parse",[])}if(i.status>=400){let c=a&&typeof a=="object"?a:{},u=typeof c.error=="string"?c.error:`Request failed (${i.status})`,g=typeof c.code=="string"?c.code:null,A=Array.isArray(c.conflicts)?c.conflicts.map(Uo).filter(T=>T!==null):[];throw new ke(u,g,A)}return a},we=async(e,t,o)=>{let n=Ke,i=o===void 0||e==="GET"?void 0:{...o,directory:n??void 0},a=await Es(e,t,i,e==="GET"&&n?{directory:n}:void 0);if(n!==Ke)throw new Error("The project changed; rescan before making changes.");return a},Ue=e=>e instanceof S?e.code==="NO_SERVICE"?'Allow "Skills" to run its local service in Settings \u2192 Extensions.':e.code==="SERVICE_FAILED"?"The local service is not ready. Reload the extension and try again.":e.code==="DISABLED"?"The Skills extension is disabled. Enable it in extension settings.":e.code==="HOST_TIMEOUT"?"The local service timed out. Try again.":"Cannot connect to the local service. Check extension permissions.":e instanceof ke||e instanceof Error?e.message:"The operation failed. Try again.",xt=l("main","ext ext-container sk");xt.setAttribute("aria-label","Skills Manager");var _n=l("header","sk-header"),fn=l("div","sk-title-row"),_s=l("h1","sk-title","Skills Manager"),Ot=l("div","sk-actions"),fs=Ae(Ot,{label:"Rescan",variant:"outline",size:"sm",onClick:()=>{Me(!0)}}),Ss=Ae(Ot,{label:"Enable all",variant:"outline",size:"sm",onClick:()=>yn(!0)}),Ts=Ae(Ot,{label:"Disable all",variant:"outline",size:"sm",onClick:()=>yn(!1)});fn.append(_s,Ot);var Mo=l("p","sk-summary"),wo=l("p","sk-summary sk-summary-secondary");_n.append(fn,Mo,wo);var Sn=l("div","sk-body"),Q=l("div","sk-notice-root");Q.setAttribute("aria-live","polite");var Ze=l("div"),Fe=l("details","sk-sources"),Tn=l("div","sk-toolbar"),No=l("div","sk-search-slot"),hn=l("div","sk-toolbar-selects"),Lo=l("div","sk-filter-slot"),Po=l("div","sk-source-slot"),Do=l("div","sk-sort-slot");hn.append(Lo,Po,Do);var ve=l("div","sk-family-chips");ve.setAttribute("role","group");ve.setAttribute("aria-label","Show skills from");Tn.append(No,hn,ve);var Je=l("div","sk-list");Je.setAttribute("role","list");var mn=l("footer","sk-footer");mn.append(l("p","","Disabling renames SKILL.md to SKILL.md.disabled. Choices are saved per project and reapplied when sessions start. Enable all before uninstalling."));Sn.append(Q,Ze,Fe,Tn,Je,mn);xt.append(_n,Sn);pn.append(xt);var h=null,re=!1,ht=0,Qe=null,w=null,I=null,V=null,oe=null,Rt="",be="all",xe="all",Ce="default",se=new Set,Ke=null,kt=null,mt=new Set,nn,sn=!1,gn=()=>[{id:"all",label:"All states"},{id:"enabled",label:"Enabled"},{id:"disabled",label:"Disabled"},{id:"attention",label:"Needs attention"}],An=()=>[{id:"all",label:"All sources"},{id:"global",label:"Global"},{id:"project",label:"Project"}],kn=()=>[{id:"default",label:"Default order"},{id:"tokens",label:"Tokens (high to low)"},{id:"name",label:"Name (A\u2013Z)"},{id:"state",label:"Needs attention first"}],hs=ho(No,{value:"",placeholder:"Search skills\u2026 (press /)",onChange:e=>{Rt=e,x()}}),bn=()=>No.querySelector("input"),xn=()=>{let e=bn();e&&e.setAttribute("aria-label","Search skills")};xn();var Go=Ye(Lo,{value:"all",options:gn(),onChange:e=>{be=e==="enabled"||e==="disabled"||e==="attention"?e:"all",Go.update({value:be}),et(),x()}}),Ro=Lo.querySelector(".oc-sdk-trigger");Ro&&(Ro.setAttribute("aria-label","Filter by status"),Ro.removeAttribute("aria-labelledby"));var Ho=Ye(Po,{value:"all",options:An(),onChange:e=>{xe=e==="global"||e==="project"?e:"all",Ho.update({value:xe}),et(),x()}}),yo=Po.querySelector(".oc-sdk-trigger");yo&&(yo.setAttribute("aria-label","Filter by skill source"),yo.removeAttribute("aria-labelledby"));var $o=Ye(Do,{value:"default",options:kn(),onChange:e=>{Ce=e==="tokens"||e==="name"||e==="state"?e:"default",$o.update({value:Ce}),et(),x()}}),Io=Do.querySelector(".oc-sdk-trigger");Io&&(Io.setAttribute("aria-label","Sort order"),Io.removeAttribute("aria-labelledby"));document.addEventListener("keydown",e=>{if(!e.defaultPrevented){if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;let o=bn();o&&(e.preventDefault(),o.focus(),o.select());return}if(e.key==="Escape"&&(V!==null||oe!==null)){e.preventDefault(),V=null,oe=null,x();return}}});var bt=()=>!!(h?.root.error||h?.roots.some(e=>e.error)),ms=()=>{let e=h;return e?Qr(e.skills,{query:Rt,stateFilter:be,sourceFilter:xe,sortMode:Ce,hiddenFamilies:se}):[]},gs=e=>{let t=2166136261;for(let o=0;o<e.length;o+=1)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,"0")},As=e=>`filters:${e?gs(e):"none"}`,et=()=>{if(!kt)return;let e={stateFilter:be,sourceFilter:xe,sortMode:Ce,hiddenFamilies:[...se]};Te.storage.set(kt,e).catch(()=>{})},ks=()=>{Go.update({value:be}),Ho.update({value:xe}),$o.update({value:Ce})},an=async e=>{let t=As(e);kt=t;let o;try{o=await Te.storage.get(t)}catch{return}if(kt!==t)return;let n=o&&typeof o=="object"?o:{};if(be=n.stateFilter==="enabled"||n.stateFilter==="disabled"||n.stateFilter==="attention"?n.stateFilter:"all",xe=n.sourceFilter==="global"||n.sourceFilter==="project"?n.sourceFilter:"all",Ce=n.sortMode==="tokens"||n.sortMode==="name"||n.sortMode==="state"?n.sortMode:"default",se.clear(),Array.isArray(n.hiddenFamilies))for(let i of n.hiddenFamilies)Jr(i)&&se.add(i);ks(),x()},bs=()=>{ve.replaceChildren();let e=h?.skills??[],t=new Map;for(let n of e){let i=Oo(n);t.set(i,(t.get(i)??0)+1)}let o=bo.filter(n=>t.has(n)||se.has(n));ve.hidden=o.length<2;for(let n of o){let i=!se.has(n),a=l("button","sk-chip");a.type="button",a.setAttribute("aria-pressed",i?"true":"false"),a.title=i?`Hide ${Tt[n]} skills`:`Show ${Tt[n]} skills`,a.append(l("span","",Tt[n]),l("span","sk-chip-count",String(t.get(n)??0))),a.addEventListener("click",()=>{i?se.add(n):se.delete(n),et(),x(),ve.querySelectorAll(".sk-chip")[o.indexOf(n)]?.focus()}),ve.append(a)}},Be=(e,t="neutral")=>{let o=l("span","sk-badge",e);return o.dataset.tone=t,o},xs=e=>{switch(e){case"both":return"Both entry and disabled file exist";case"duplicate":return"Multiple entries for one ID";case"invalid":return"Frontmatter could not be parsed";case"empty":return"Entry file is empty";case"read-error":return"Entry cannot be read";case"manual":return"Manual invocation only";case"no-description":return"No description";default:return"Conflict"}},vo=(e,t)=>{if(!t)return null;let o=l("p","sk-path");return o.append(l("span","sk-path-label",`${e}:`),l("code","",t)),o},ne=(e,t,o=!1,n=!1)=>{let i=l("button",o?"sk-inline-button sk-inline-primary":"sk-inline-button",e);return i.type="button",i.disabled=!!I||n,i.addEventListener("click",t),i},cn=e=>{let t=l("li","sk-conflict-item");t.dataset.tone=e.blocking?"error":"warning";let o=l("div","sk-conflict-copy");if(o.append(l("strong","",xs(e.kind)),l("p","sk-conflict-message",e.message)),e.suggestion&&o.append(l("p","sk-conflict-suggestion",`Fix: ${e.suggestion}`)),e.kind==="both"?(o.append(vo("Active entry",e.activePath)??l("span")),o.append(vo("Disabled entry",e.disabledPath)??l("span"))):(e.activePath??e.disabledPath)&&o.append(vo("Entry",e.activePath??e.disabledPath)??l("span")),t.append(o),e.kind==="both"&&e.activePath){let n=l("div","sk-conflict-actions");n.append(ne("Keep enabled",()=>void dn(e,"enabled"),!1,bt()),ne("Keep disabled",()=>void dn(e,"disabled"),!1,bt())),t.append(n)}return t},Os=()=>{if(Ze.replaceChildren(),!h)return;let t=[...h.roots.filter(c=>!!c.error).map(c=>({kind:"read-error",skillId:"",message:`Cannot read ${c.label}: ${c.error??""} (${c.path})`,suggestion:"Check that the directory exists and is readable, then rescan.",activePath:c.path||null,disabledPath:null,blocking:!0})),...h.conflicts],o=t.filter(c=>c.blocking),n=t.filter(c=>!c.blocking);if(o.length===0&&n.length===0)return;let i=l("section","sk-conflicts");i.setAttribute("aria-label","Conflict check");let a=l("div","sk-section-head");if(a.append(l("h2","sk-section-title","Conflict check"),l("span","sk-section-count",`To resolve: ${o.length} \xB7 Warnings: ${n.length}`)),i.append(a),o.length>0){let c=l("ul","sk-conflict-list");for(let u of o)c.append(cn(u));i.append(c)}if(n.length>0){let c=l("details","sk-warning-details");c.append(l("summary","",`Warnings (${n.length})`));let u=l("ul","sk-conflict-list");for(let g of n)u.append(cn(g));c.append(u),i.append(c)}Ze.append(i)},Rs=()=>{let e=Fe.open;Fe.replaceChildren();let t=h;if(!t)return;let o=t.roots.filter(a=>a.exists).length;Fe.append(l("summary","",`Detected skill sources: ${o}/${t.roots.length} available`));let n=new Map;for(let a of t.skills)a.activePaths.length>0&&n.set(a.sourceId,(n.get(a.sourceId)??0)+1);let i=l("ul","sk-source-list");for(let a of t.roots){let c=l("li","sk-source-item"),u=l("div","sk-source-head"),g=a.error?"Error":a.exists?"Available":"Not created";u.append(l("strong","",a.label),Be(a.scope==="project"?"Project":"Global",a.scope==="project"?"info":"neutral"),Be(g,a.error?"error":a.exists?"success":"neutral"));let A=l("div","sk-source-actions"),T=ne("Disable all",()=>Ls(a.sourceId),!1,(n.get(a.sourceId)??0)===0);if(A.append(T),a.path){let U=ne("Open folder",()=>{(async()=>{try{await we("POST","/sources/open",{path:a.path})}catch(F){w={text:Ue(F),tone:"error"},x()}})()},!1,!a.exists);A.append(U)}u.append(A),c.append(u,l("code","sk-source-path",a.path||"No path")),a.error&&c.append(l("p","sk-source-error",a.error)),i.append(c)}Fe.append(i),Fe.open=e},On=()=>{if(Q.replaceChildren(),V!==null){let e=h?h.skills.filter(n=>(V?n.disabledPaths.length:n.activePaths.length)>0).length:0,t=l("div","sk-notice",V?`Skills to enable: ${e}.`:`Skills to disable: ${e}.`);t.dataset.tone="warning",t.setAttribute("role","status"),ln(t,h?.skills??[],()=>V===!0);let o=l("div","sk-notice-actions");o.append(ne(V?"Confirm enable":"Confirm disable",()=>void Ns(),!0),ne("Cancel",()=>{V=null,x()})),t.append(o),Q.append(t);return}if(oe!==null){let e=oe,t=h?.roots.find(a=>a.sourceId===e),o=(h?.skills??[]).filter(a=>a.sourceId===e&&a.activePaths.length>0),n=l("div","sk-notice",`Disable all skills in ${t?.label??e}? ${o.length} skill(s) will be changed.`);n.dataset.tone="warning",n.setAttribute("role","status"),ln(n,o,()=>!1);let i=l("div","sk-notice-actions");i.append(ne("Confirm disable",()=>void Ps(),!0,o.length===0),ne("Cancel",()=>{oe=null,x()})),n.append(i),Q.append(n);return}if(w){let e=l("div","sk-notice sk-notice-dismissible");e.dataset.tone=w.tone,e.setAttribute("role",w.tone==="error"?"alert":"status");let t=l("div","sk-notice-body",w.text),o=l("button","sk-notice-close","\xD7");if(o.type="button",o.setAttribute("aria-label","Dismiss notification"),o.addEventListener("click",()=>{w=null,On()}),e.append(t,o),w.actions?.length){let n=l("div","sk-notice-actions");for(let i of w.actions)n.append(ne(i.label,i.onClick,i.primary));e.append(n)}Q.append(e);return}if(Qe){let e=l("div","sk-notice",Qe);e.dataset.tone="error",e.setAttribute("role","alert"),Q.append(e);return}if(re&&!h){let e=l("div","sk-notice","Reading skills\u2026");e.dataset.tone="info",e.setAttribute("role","status"),Q.append(e)}},ln=(e,t,o)=>{let n=l("details","sk-preview");n.open=!0,n.append(l("summary","","Files affected (current scan)"));let i=l("ul","sk-preview-list");for(let a of t){let c=o(a),u=c?a.disabledPaths:a.activePaths;for(let g of u){let A=l("li","");A.append(l("strong","",`${c?"Enable":"Disable"}: ${a.key}`),l("code","sk-source-path",g)),i.append(A)}}n.append(i),e.append(n)},Rn=async()=>{if(!I){I="undo",x();try{h=We(await we("POST","/skills/undo",{})),w={text:"The last bulk operation was undone.",tone:"success"}}catch(e){w={text:Ue(e),tone:"error"}}finally{I=null,x()}}},ys=()=>{if(!h){Mo.textContent=re?"Reading skills\u2026":"Skills not read yet.",wo.textContent="After disabling an entry document, OpenCode no longer discovers that skill.";return}Mo.textContent=`${h.summary.advertised} of ${h.summary.total} skills visible to the model \xB7 ~${h.summary.estimatedTokens.toLocaleString("en")} tokens per request`;let e=[`${h.summary.disabled} disabled`],t=h.skills.filter(o=>o.scope==="project").length;if(Ke&&e.push(`${t} from project`),h.summary.blockingConflicts>0?e.push(`${h.summary.blockingConflicts} blocking conflicts`):e.push("No conflicts"),h.summary.warnings>0&&e.push(`${h.summary.warnings} warnings`),h.roots.some(o=>o.error)&&e.push("A skill directory cannot be read"),h.scannedAt>0){let o=new Date(h.scannedAt);Number.isNaN(o.getTime())||e.push(`Scanned ${o.toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"})}`)}wo.textContent=e.join(" \xB7 ")},Is=e=>{let t=l("div","sk-skill-action"),o=l("span","sk-action-note"),n=l("div","sk-action-top"),i=bt();if(e.state==="conflict"){o.textContent=i?"Directory cannot be read":"Resolve conflicts first";let u=l("button","sk-inline-button","Resolve conflict");return u.type="button",u.disabled=!!I||i,u.addEventListener("click",()=>{Ze.scrollIntoView({block:"nearest"}),Ze.querySelector("button")?.focus()}),n.append(u),t.append(o,n),t}if(e.state==="mixed"){o.textContent=i?"Directory cannot be read":"Some entries disabled";let u=l("div","sk-mini-actions"),g=l("button","sk-inline-button","Enable all");g.type="button",g.disabled=!!I||i,g.addEventListener("click",()=>void Co(e,!0));let A=l("button","sk-inline-button","Disable all");return A.type="button",A.disabled=!!I||i,A.addEventListener("click",()=>void Co(e,!1)),u.append(g,A),t.append(o,u),t}let a=e.state==="enabled",c=l("button","sk-switch");return c.type="button",c.setAttribute("role","switch"),c.setAttribute("aria-checked",a?"true":"false"),c.setAttribute("aria-label",`${a?"Disable":"Enable"} ${e.name}`),c.dataset.skillId=e.key,c.disabled=!!I||i,c.append(l("span","sk-thumb")),c.addEventListener("click",()=>{c.disabled||Co(e,!a)}),o.textContent=i?"Directory cannot be read":a?"Enabled":"Disabled",n.append(c),t.append(o,n),t},vs=e=>{let t=l("article","sk-skill");t.dataset.state=e.state,t.setAttribute("role","listitem");let o=l("div","sk-skill-main"),n=l("div","sk-skill-head");if(n.append(l("strong","sk-name",e.name),Be(e.scope==="project"?"Project":"Global",e.scope==="project"?"info":"neutral")),e.state==="enabled"&&!e.advertised&&n.append(Be("Not advertised","warning")),xo(e)){let T=Be("Claude sync","warning");T.title="Claude restores this skill when it syncs your account. Skills Manager reapplies your choice when the panel opens or a session starts or ends a turn.",n.append(T)}if(e.duplicateResolution){let T=e.duplicateResolution.status;n.append(Be(T==="highest-scanned"?"Highest scanned precedence":T==="shadowed"?"Shadowed in scanned sources":"Duplicate: uncertain","warning"))}let i=l("div","sk-meta");if(e.name!==e.id&&i.append(l("code","sk-id",e.id)),e.rootPath){let T=l("span","sk-source",e.sourceId==="opencode-global"?"OpenCode":e.sourceId==="opencode-project"?"Project OpenCode":e.sourceId.replace(/-/g," "));T.title=e.rootPath,i.append(T)}e.estimatedTokens>0&&i.append(l("span","sk-token",`~${e.estimatedTokens.toLocaleString("en")} tok`));let a=e.description,u=l("p","sk-desc",a||"No description; the model will not select it automatically."),g=mt.has(e.key);if(g&&u.classList.add("is-expanded"),o.append(n,i,u),a.length>88||a.includes(`
`)){let T=l("button","sk-desc-toggle",g?"Show less":"Show more");T.type="button",T.setAttribute("aria-expanded",g?"true":"false"),T.addEventListener("click",()=>{let U=!mt.has(e.key);U?mt.add(e.key):mt.delete(e.key),u.classList.toggle("is-expanded",U),T.textContent=U?"Show less":"Show more",T.setAttribute("aria-expanded",U?"true":"false")}),o.append(T)}let A=e.conflicts.filter(T=>T.kind!=="both");if(A.length>0){let T=l("ul","sk-diagnostics");for(let U of A){let F=l("li","sk-diagnostic");F.append(l("p","sk-diagnostic-message",U.message)),U.suggestion&&F.append(l("p","sk-diagnostic-fix",`Fix: ${U.suggestion}`));let G=U.activePath??U.disabledPath;G&&F.append(l("code","sk-diagnostic-file",G)),T.append(F)}o.append(T)}return t.append(o,Is(e)),t},Cs=()=>{Rt="",be="all",xe="all",Ce="default",se.clear(),hs.update({value:"",placeholder:"Search skills\u2026 (press /)"}),xn(),Go.update({value:"all",options:gn()}),Ho.update({value:"all",options:An()}),$o.update({value:"default",options:kn()}),et(),x()},Ms=()=>{Je.replaceChildren();let e=h;if(!e)return;let t=ms();if(t.length===0){let o=Rt.trim().length>0||be!=="all"||xe!=="all"||se.size>0,n=l("div","sk-empty");if(n.append(l("h2","",e.skills.length===0?"No skills found":"No matching skills"),l("p","",e.skills.length===0?`Check that a skill directory such as ${e.roots[0]?.path??"the skills directory"} exists, or rescan.`:"Try another search term or change the filters.")),e.skills.length>0&&o){let i=l("div","sk-empty-actions");i.append(ne("Reset filters",Cs)),n.append(i)}Je.append(n);return}for(let o of t)Je.append(vs(o))},ws=()=>{let e=h?h.roots.some(t=>t.error)?1:h.summary.blockingConflicts>0?h.summary.blockingConflicts:null:null;e!==nn&&(nn=e,Te.setBadge(e).catch(()=>{}))},x=()=>{xt.setAttribute("aria-busy",re?"true":"false"),ws(),ys(),On(),Os(),Rs(),bs(),Ms(),fs.update({label:re?"Reading\u2026":"Rescan",loading:re,disabled:re||!!I});let e=bt();Ss.update({disabled:re||!!I||!h||e}),Ts.update({disabled:re||!!I||!h||e})},Us=e=>{Array.from(document.querySelectorAll("[data-skill-id]")).find(o=>o.dataset.skillId===e)?.focus()},Me=async(e=!1,t=!1)=>{let o=++ht;re=!0,t||(Qe=null),e&&x();try{let n=We(await we("GET","/skills"));if(o!==ht)return;h=n,Qe=null}catch(n){o===ht&&!t&&(Qe=Ue(n))}finally{o===ht&&(re=!1,x())}},Co=async(e,t)=>{if(!I){I=`toggle:${e.id}`,V=null,w=null,x();try{h=We(await we("POST","/skills/toggle",{id:e.key,enabled:t})),w={text:t?`Enabled ${e.name}.`:`Disabled ${e.name}; OpenCode will no longer discover it after the next scan.`,tone:"success"},Te.toast({kind:"success",message:t?`Enabled ${e.name}`:`Disabled ${e.name}`}).catch(()=>{})}catch(o){w={text:Ue(o),tone:"error"},I=null,x(),Me(!1,!0);return}I=null,x(),Us(e.id)}},dn=async(e,t)=>{if(I)return;let o=e.activePath??e.disabledPath;if(o){I=`resolve:${o}`,V=null,w=null,x();try{let n=await we("POST","/skills/resolve",{path:o,keep:t}),i=n&&typeof n=="object"&&typeof n.backupPath=="string"?n.backupPath:null;h=We(n),w={text:t==="enabled"?`Kept the enabled entry${i?`; the old disabled file was backed up to ${i}`:""}.`:`Kept the disabled entry${i?`; the old disabled file was backed up to ${i}`:""}.`,tone:"success"},Te.toast({kind:"success",message:"Entry conflict resolved"}).catch(()=>{})}catch(n){w={text:Ue(n),tone:"error"},I=null,x(),Me(!1,!0);return}I=null,x()}},yn=e=>{!h||I||(V=e,oe=null,w=null,x(),Q.scrollIntoView({block:"nearest"}),Q.querySelector("button")?.focus())},Ns=async()=>{if(V===null||I)return;let e=V;V=null,I="bulk",w=null,x();try{let t=h?.skills.flatMap(i=>e?i.disabledPaths:i.activePaths)??[],o=await we("POST","/skills/bulk",{enabled:e,expectedPaths:t}),n=o&&typeof o=="object"&&Array.isArray(o.changed)?o.changed.filter(i=>typeof i=="string"):[];h=We(o),w={text:e?`Skills enabled: ${n.length}.`:`Skills disabled: ${n.length}.`,tone:"success",...o&&typeof o=="object"&&o.undoAvailable?{actions:[{label:"Undo last action",onClick:()=>void Rn()}]}:{}},Te.toast({kind:"success",message:e?`Skills enabled: ${n.length}.`:`Skills disabled: ${n.length}.`}).catch(()=>{})}catch(t){w={text:Ue(t),tone:"error"},I=null,x(),Me(!1,!0);return}I=null,x()},Ls=e=>{!h||I||(oe=e,V=null,w=null,x(),Q.scrollIntoView({block:"nearest"}),Q.querySelector("button")?.focus())},Ps=async()=>{if(!h||I||oe===null)return;let e=oe,t=h.skills.filter(o=>o.sourceId===e&&o.activePaths.length>0);if(oe=null,t.length===0){x();return}I="bulk",w=null,x();try{let o=t.flatMap(a=>a.activePaths),n=await we("POST","/skills/bulk",{enabled:!1,sourceId:e,expectedPaths:o});h=We(n);let i=n&&typeof n=="object"&&Array.isArray(n.changed)?n.changed.filter(a=>typeof a=="string"):t.map(a=>a.key);w={text:`Skills disabled in ${h.roots.find(a=>a.sourceId===e)?.label??e}: ${i.length}.`,tone:"success",...n&&typeof n=="object"&&n.undoAvailable?{actions:[{label:"Undo last action",onClick:()=>void Rn()}]}:{}}}catch(o){w={text:Ue(o),tone:"error"},I=null,x(),Me(!1,!0);return}I=null,x()},In=e=>{let t=typeof e=="string"&&e?e:null;if(sn){t!==Ke?(Ke=t,h=null,V=null,oe=null,an(t),Me(!0)):x();return}sn=!0,Ke=t,an(t),Me(!0)};Te.onReady(e=>{ao(e,document.documentElement),document.documentElement.lang="en",document.title="Skills Manager",In(e.directory)});Te.onDirectory(e=>In(e));document.title="Skills Manager";x();})();
