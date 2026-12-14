"use strict";(()=>{var A="openchamber.sdk";var at="data-oc-scrolling",Dt=`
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
:hover, [${at}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${at}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${at}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${at}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function Gt(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",n=>{let s=n.target===e?t:n.target;if(!(s instanceof Element))return;s.hasAttribute("data-oc-scrolling")||s.setAttribute("data-oc-scrolling","");let a=o.get(s);a!==void 0&&clearTimeout(a),o.set(s,setTimeout(()=>{o.delete(s),s.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Hn=`(${Gt.toString()})(document);`;var rr=e=>{let t=[],o=0,n=0;return{push:s=>{for(t.push(s),n+=s.length;n-o>e&&t.length>1;){let a=t.shift();n-=a?.length??0,o=0}},pull:s=>{let a=0;for(;a<s.length&&t.length>0;){let c=t[0],u=Math.min(s.length-a,c.length-o);s.set(c.subarray(o,o+u),a),a+=u,o+=u,o>=c.length&&(t.shift(),n-=c.length,o=0)}s.fill(0,a)},clear:()=>{t.length=0,o=0,n=0},get size(){return n-o}}};var ar=/^[a-z][a-z0-9-]{0,39}$/;var nr=e=>Object(e)===e&&!Array.isArray(e),Ht=(e,t)=>Object.keys(e).every(o=>t.includes(o)),sr=e=>String(e)===e&&e.length>=1&&e.length<=60,ir=e=>String(e)===e&&e.length>=1&&e.length<=80,cr=e=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let o of e){if(!nr(o)||!ar.test(o.id)||!sr(o.label)||o.disabled!==void 0&&o.disabled!==!0&&o.disabled!==!1||t.has(o.id))return!1;if(t.add(o.id),o.kind==="button"){if(!Ht(o,["kind","id","label","disabled"]))return!1;continue}if(o.kind!=="select"||!Ht(o,["kind","id","label","value","options","disabled"])||!ir(o.value)||!Array.isArray(o.options)||o.options.length<1||o.options.length>16)return!1;let n=new Set;for(let s of o.options){if(!nr(s)||!Ht(s,["value","label"])||!ir(s.value)||!sr(s.label)||n.has(s.value))return!1;n.add(s.value)}if(!n.has(o.value))return!1}return!0};var Vn=1024*1024;var lr=["{id}","{segment}","{segments+}"];var Qs=new Set(lr);var dr=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ei=new Set(dr);var $t=e=>"bytes"in e?e.bytes.byteLength:e.content.length,pr=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let o=0;o<e.bytes.byteLength;o+=1)if(e.bytes[o]!==t.bytes[o])return!1;return!0};var ur=/^[A-Za-z0-9_-]{1,80}$/;var Er=["left","right","top","bottom"];var _r=(e,t=0,o={remaining:16e3})=>{if(--o.remaining<0||t>=32)return!1;if(e===null)return!0;let n=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let s of n)if(!_r(s,t+1,o))return!1;return!0},Vt=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(t=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Vt);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Vt)}return String(e)===e||Number.isFinite(e)},Xt=e=>{try{return String(e.id)!==e.id||!ur.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Er.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!_r(e.data)||!Vt(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var Bt=2e3;var Sr=["file","directory","other","missing"],Kt=e=>!!(e&&"sessionId"in e),Wt=e=>!!(e&&"sent"in e&&!("sessionId"in e));var Tr=/^[0-9a-f]{7,64}$/i,jt=e=>Tr.test(e),ct=500,lt=32e3,mr=16e3,hr=128,gr=200,kr=2e3,Ar=16e3,br=80,xr=200,Or=16e3;var Rr=2e3;var zt=2e4,dt=1024,pt=2e6;var ut=64e3,Et=8e3,qt=4e3;var Yt=96e4,Xn=60*6e4;var yr=999,Ir=1e4,qe=500,vr=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Cr=["stopped","starting","ready","failed"],Fn=new Set(vr),wr=e=>Fn.has(e),Mr=e=>e&&wr(e)?e:"HOST_REJECTED",Ge=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(Ge):Object(e)===e?Object.values(e).every(Ge):!1,Ur=e=>Ge(e)&&JSON.stringify(e).length<=Or,fr=e=>e?.trim().slice(0,xr)??"",He=e=>{let t=e.id.trim().slice(0,hr),o=e.title.trim().slice(0,gr),n=e.url.trim().slice(0,kr),s=e.text?.trim().slice(0,Ar),a=e.author?.trim().slice(0,br),c=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:o||t,url:n,kind:c};if(s&&(u.text=s),a&&(u.author=a),c==="pull"){let g=fr(e.branches?.head),h=fr(e.branches?.base);g&&h&&(u.branches={head:g,base:h})}return Ur(e.data)&&(u.data=e.data),u},Jt=e=>{let t=He(e);return e.projectId&&(t.projectId=e.projectId),e.navigation&&(t.navigation=e.navigation),e.worktree&&(t.worktree=e.worktree),t},Qt=e=>{let t={text:e.text.trim().slice(0,mr)};return e.send&&(t.send=!0),t},Zt=e=>e===null||!Number.isFinite(e)?null:Math.min(yr,Math.max(0,Math.round(e))),eo=e=>Number.isFinite(e)?Math.min(Ir,Math.max(0,Math.ceil(e))):0;var $e=e=>e.length>0&&e.length<=dt&&!e.includes("\0")&&!e.includes("\\");var _t=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>Rr?!1:!e.split("/").some(o=>o==="."||o===".."),Bn=new Set(Cr),to=e=>!!(e&&"status"in e&&Bn.has(String(e.status))&&!("body"in e)),ft=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),oo=e=>!!(e&&"content"in e&&String(e.content)===e.content),ro=e=>!!(e&&"written"in e&&e.written===!0),no=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),Kn=new Set(Sr),so=e=>!!(e&&"kind"in e&&"size"in e&&Kn.has(String(e.kind))&&Number.isFinite(e.size)),io=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Wn=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),jn=e=>Object(e)===e?e:null,Ft=e=>String(e)===e&&e.length>0,zn=e=>{if(!Ft(e.id))return null;if(e.ok===!0){let t={channel:A,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(t.payload=e.payload),t}return e.ok===!1&&Ft(e.error)?{channel:A,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:Mr(Ft(e.code)?e.code:void 0)}:null},ao=e=>{let t=jn(e);return!t||t.channel!==A||t.v!==1?null:t.type==="result"?zn(t):!Wn.has(String(t.type))||Object(t.payload)!==t.payload?null:t};var Nr=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,qn=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",S=class extends Error{code;constructor(t,o){super(o),this.name="HostRequestError",this.code=t}},Lr=()=>Promise.reject(new S("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),St=()=>Promise.reject(new S("BAD_PATH",`File path must be 1 to ${dt} characters without NUL or backslash.`)),Tt=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new S("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},m=e=>(e.value+=1,`oc-${e.value}`),Eo=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new S("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let o=e.acceptSource??(r=>r===t.parent),n=e.requestTimeoutMs??zt,s=new Set,a=new Set,c=new Set,u=new Set,g=new Set,h=new Set,k=new Set,H=new Set,x=new Set,v=new Set,$=new Set,J=new Set,Le=[],ce=null,le=null,ee=new Set,Oe=new Set,me=null,he=null,Pe=!1,de=new Map,pe=new Map,ue=new Map,K=!1,p={value:0},E=null,Ee=null,je=!1,ze=!1,Ko=null,z=null,Wo=r=>r?{sessionId:r.id,phase:r.busy?"started":"completed"}:null,W=r=>{t.parent.postMessage(r,"*")},jo=()=>{K||t.parent===t||J.size===0||E?.features?.lateGenerateResults!==!0||W({channel:A,v:1,type:"generate-late-listen"})},w=(r,i)=>{for(let f of r)try{f(i)}catch(_){console.error(_)}},zo=r=>{if(!(r instanceof MessageEvent)||!o(r.source))return;let i=ao(r.data);if(!i)return;if(i.type==="workspace"){let _=pe.get(i.payload.subscriptionId);_&&w([_],i.payload.snapshot);return}if(i.type==="shells"){let _=ue.get(i.payload.subscriptionId);_&&w([_],i.payload.snapshot);return}if(i.type==="microphone-audio"){z?.queue.push(i.payload.samples);return}if(i.type==="microphone-ended"){let _=z;if(!_)return;z=null,_.release(),w(_.endedListeners,i.payload.reason);return}if(i.type==="ready"){E=i.payload,Ee=Wo(i.payload.session),w(s,i.payload),w(a,i.payload.directory),w(c,i.payload.session),Ee&&w(u,Ee),w(g,i.payload.connection),w(h,i.payload.settings),w(k,i.payload.item),i.payload.block&&w(H,i.payload.block),jo();return}if(i.type==="service-event"){w(x,i.payload);return}if(i.type==="generate-late"){J.size===0?Le.push(i.payload):w(J,i.payload);return}if(i.type==="directory"){E&&(E={...E,directory:i.payload.directory}),w(a,i.payload.directory);return}if(i.type==="session"){E&&(E={...E,session:i.payload.session}),i.payload.session?Ee?.sessionId!==i.payload.session.id&&(Ee=Wo(i.payload.session)):Ee=null,w(c,i.payload.session);return}if(i.type==="session-lifecycle"){Ee=i.payload,w(u,i.payload);return}if(i.type==="connection"){E&&(E={...E,connection:i.payload.connection}),w(g,i.payload.connection);return}if(i.type==="settings"){E&&(E={...E,settings:i.payload.settings}),w(h,i.payload.settings);return}if(i.type==="item"){E&&(E={...E,item:i.payload.item}),w(k,i.payload.item);return}if(i.type==="status-control-event"){w(v,i.payload);return}if(i.type==="popover-closed"){w($,i.payload);return}if(i.type==="action"){let _=y=>{K||W({channel:A,v:1,type:"action-result",id:i.id,payload:y})},R=le;if(!R){_({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>R(i.payload)).then(()=>_({ok:!0}),y=>{let M=(y instanceof Error?y.message:String(y)).trim();_({ok:!1,error:(M||"Action failed.").slice(0,qe)})});return}if(i.type==="file-open"){let _=i.payload;if(he&&pr(he,_))return;he=_,w(ee,i.payload);return}if(i.type==="file-saved"){w(Oe,i.payload.version);return}if(i.type==="file-snapshot"){let _=M=>{K||W({channel:A,v:1,type:"file-snapshot-result",id:i.id,payload:M})},R=M=>_({error:(M.trim()||"Could not read the edited file.").slice(0,qe)}),y=me;if(!y){R("This extension does not edit files.");return}Promise.resolve().then(()=>y(i.payload.purpose)).then(M=>{if($t(M)>2e7){R(`The file is over ${2e7} ${"bytes"in M?"bytes":"characters"}.`);return}if(M.version.length>256){R(`The snapshot version is over ${256} characters.`);return}_({snapshot:"bytes"in M?{bytes:M.bytes,version:M.version}:{content:M.content,version:M.version}})},M=>R(M instanceof Error?M.message:String(M)));return}if(i.type==="resolve"){let _=y=>{W({channel:A,v:1,type:"resolve-result",id:i.id,payload:y})},R=ce;if(!R){_({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>R(i.payload)).then(y=>_({item:y?He(y):null}),y=>{let M=(y instanceof Error?y.message:String(y)).trim();_({error:(M||"Command failed.").slice(0,qe)})});return}let f=de.get(i.id);if(f){if(clearTimeout(f.timer),de.delete(i.id),i.ok){f.resolve(i.payload);return}f.reject(new S(i.code,i.error))}};t.addEventListener("message",zo),W({channel:A,v:1,type:"hello"});let F=(r,i=n)=>K||t.parent===t?Promise.reject(new S("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((f,_)=>{let R=setTimeout(()=>{de.delete(r.id),_(new S("HOST_TIMEOUT","Host did not answer in time."))},i);de.set(r.id,{resolve:f,reject:_,timer:R}),W(r)}),D=r=>F(r).then(()=>{}),N={channel:A,v:1},Ut=r=>{!K&&t.parent!==t&&W(r)},qo=()=>Ut({...N,type:"file-save"}),Nt=()=>{!K&&t.parent!==t&&W({...N,type:"microphone-close",id:m(p)})},Dn=async()=>{if(z)throw new S("HOST_REJECTED","The microphone is already open in this frame.");if(E?.features?.microphone!==!0)throw new S("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let r=globalThis.AudioContext;if(typeof r!="function")throw new S("UNSUPPORTED","This frame has no Web Audio.");let i=new r;if(i.sampleRate<8e3||i.sampleRate>192e3)throw i.close().catch(()=>{}),new S("UNSUPPORTED",`Audio at ${i.sampleRate} Hz is not supported.`);let f=i.state==="suspended"?i.resume().catch(()=>{}):void 0,_=rr(Math.round(i.sampleRate/4)),R=i.createScriptProcessor(1024,1,1);R.onaudioprocess=Q=>_.pull(Q.outputBuffer.getChannelData(0));let y=i.createMediaStreamDestination();R.connect(y);let M=new Set,De={queue:_,endedListeners:M,release:()=>{R.onaudioprocess=null,R.disconnect(),_.clear();for(let Q of y.stream.getTracks())Q.stop();i.close().catch(()=>{})}};z=De;try{let Q=await F({...N,type:"microphone-open",id:m(p),payload:{sampleRate:i.sampleRate}},12e4);if(!Q||!("opened"in Q)||Q.opened!==!0)throw new S("HOST_REJECTED","Host did not open the microphone.");if(await f,z!==De)throw new S("DISCONNECTED","The microphone closed while it was opening.")}catch(Q){throw z===De&&(z=null),De.release(),Nt(),Q}return{stream:y.stream,close:()=>{z===De&&(z=null,De.release(),Nt())},onEnded:Q=>(M.add(Q),()=>{M.delete(Q)})}},Yo=r=>{!Nr(r)||!qn(r)||(r.preventDefault(),qo())},Jo=r=>{!Nr(r)||r.key!=="Escape"||E?.surface!=="popover"||!E.popover||(r.preventDefault(),tr(E.popover.id,"escape").catch(()=>{}))},nt=()=>{let r=E?.surface==="popover"?E.popover:void 0;if(!r)return;let i=je||ze;Ko!==i&&(Ko=i,or(r.id,i).catch(()=>{}))},st=()=>{E?.surface!=="popover"||je||(je=!0,nt())},Qo=r=>{E?.surface!=="popover"||r.relatedTarget!==null||!je||(je=!1,nt())},Zo=()=>{E?.surface!=="popover"||ze||(ze=!0,nt())},er=()=>{E?.surface!=="popover"||!ze||(ze=!1,nt())},te=(r,i=1024)=>{if(!r.trim()||r.length>i)throw new S("HOST_REJECTED",`Identity must contain 1 to ${i} characters.`)},Lt=async r=>{r.kind!=="projects"&&te(r.projectId);let i=await F({...N,type:"workspace-read",id:m(p),payload:r});if(!i||!("kind"in i)||!("state"in i)||i.kind!==r.kind)throw new S("HOST_REJECTED","Host did not return workspace data.");return i},Pt=async(r,i)=>{r.kind!=="projects"&&te(r.projectId);let f=m(p);pe.set(f,i);try{await D({...N,type:"workspace-subscribe",id:m(p),payload:{subscriptionId:f,query:r}})}catch(_){throw pe.delete(f),K||W({...N,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:f}}),_}return()=>{!pe.delete(f)||K||W({...N,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:f}})}},Gn=async(r,i)=>{r.kind==="session"&&te(r.sessionId),r.kind==="project"&&te(r.projectId);let f=m(p);ue.set(f,i);try{await D({...N,type:"shells-subscribe",id:m(p),payload:{subscriptionId:f,scope:r}})}catch(_){throw ue.delete(f),K||W({...N,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:f}}),_}return()=>{!ue.delete(f)||K||W({...N,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:f}})}},it=async r=>{if("key"in r&&(r.key.length===0||r.key.length>128))throw new S("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(r.op==="set"&&!Ge(r.value))throw new S("HOST_REJECTED","Storage values must be JSON.");if(r.op==="set"&&new TextEncoder().encode(JSON.stringify(r.value)).length>65536)throw new S("HOST_REJECTED","Storage value exceeds 64 KiB.");if(r.scope==="device"&&E?.features?.deviceStorage!==!0)throw new S("UNSUPPORTED","This host does not support device storage.");let i=await F({...N,type:"storage",id:m(p),payload:r});if(!i||!("storage"in i)||i.op!==r.op)throw new S("HOST_REJECTED","Host did not return storage data.");return i},tr=(r,i)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...N,type:"popover-close",id:m(p),payload:i?{id:r,reason:i}:{id:r}}),or=(r,i)=>E?.features?.popovers!==!0&&!(E?.surface==="popover"&&E.popover?.id===r)?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):D({...N,type:"popover-anchor",id:m(p),payload:{id:r,active:i}});return t.addEventListener("keydown",Jo,!0),t.addEventListener("pointerover",st),t.addEventListener("pointermove",st),t.addEventListener("pointerout",Qo),t.addEventListener("focus",Zo),t.addEventListener("blur",er),{onAction:r=>(le=r,()=>{le===r&&(le=null)}),listProjects:async()=>{let r=await Lt({kind:"projects"});if(r.kind!=="projects")throw new S("HOST_REJECTED","Expected projects.");return r},listWorktrees:async r=>{let i=await Lt({kind:"worktrees",projectId:r});if(i.kind!=="worktrees")throw new S("HOST_REJECTED","Expected worktrees.");return i},listSessions:async r=>{let i=await Lt({kind:"sessions",projectId:r});if(i.kind!=="sessions")throw new S("HOST_REJECTED","Expected sessions.");return i},onProjects:r=>Pt({kind:"projects"},i=>{i.kind==="projects"&&r(i)}),onWorktrees:(r,i)=>Pt({kind:"worktrees",projectId:r},f=>{f.kind==="worktrees"&&i(f)}),onSessions:(r,i)=>Pt({kind:"sessions",projectId:r},f=>{f.kind==="sessions"&&i(f)}),onRunningShells:(r,i)=>Gn(r,i),readShellOutput:async(r,i)=>{te(r,128);let f=i?.cursor;if(f!==void 0&&(!Number.isInteger(f)||f<0))throw new S("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let _=i?.tailBytes;if(_!==void 0&&(!Number.isInteger(_)||_<1||_>65536))throw new S("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let y=await F({...N,type:"shell-output",id:m(p),payload:{shellId:r,cursor:f,tailBytes:_}});if(!y||typeof y.output!="string"||!Number.isFinite(y.cursor))throw new S("HOST_REJECTED","Host did not return shell output.");return y},stopShell:async r=>{if(te(r,128),(await F({...N,type:"shell-stop",id:m(p),payload:{shellId:r}}))?.stopped!==!0)throw new S("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async r=>{te(r),await D({...N,type:"open-session",id:m(p),payload:{sessionId:r}})},storage:{get:async(r,i)=>{let f=Tt(i),_={op:"get",key:r};f&&(_.scope=f);let R=await it(_);return R.op==="get"&&R.found?R.value:void 0},set:async(r,i,f)=>{let _=Tt(f),R={op:"set",key:r,value:i};_&&(R.scope=_),await it(R)},delete:async(r,i)=>{let f=Tt(i),_={op:"delete",key:r};f&&(_.scope=f),await it(_)},keys:async r=>{let i=Tt(r),f={op:"keys"};i&&(f.scope=i);let _=await it(f);if(_.op!=="keys")throw new S("HOST_REJECTED","Expected storage keys.");return _.keys}},onReady:r=>(s.add(r),E&&r(E),()=>{s.delete(r)}),onDirectory:r=>(a.add(r),E&&r(E.directory),()=>{a.delete(r)}),onSession:r=>(c.add(r),E&&r(E.session),()=>{c.delete(r)}),onSessionLifecycle:r=>(u.add(r),Ee&&r(Ee),()=>{u.delete(r)}),onConnection:r=>(g.add(r),E&&r(E.connection),()=>{g.delete(r)}),onSettings:r=>(h.add(r),E&&r(E.settings),()=>{h.delete(r)}),onItem:r=>(k.add(r),E&&r(E.item),()=>{k.delete(r)}),onBlock:r=>(H.add(r),E?.block&&r(E.block),()=>{H.delete(r)}),onServiceEvent:r=>(x.add(r),()=>{x.delete(r)}),onStatusControl:r=>(v.add(r),()=>{v.delete(r)}),onPopoverClosed:r=>($.add(r),()=>{$.delete(r)}),setStatusControls:r=>E?.features?.statusControls!==!0?Promise.reject(new S("UNSUPPORTED","This host does not support status controls.")):cr(r)?D({...N,type:"status-controls",id:m(p),payload:{controls:r}}):Promise.reject(new S("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:r=>E?.features?.popovers!==!0?Promise.reject(new S("UNSUPPORTED","This host does not support popovers.")):Xt(r)?D({...N,type:"popover-open",id:m(p),payload:r}):Promise.reject(new S("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:tr,setPopoverAnchorActive:or,onResolve:r=>(ce=r,()=>{ce===r&&(ce=null)}),toast:r=>{let i=r.message.trim();return!i||i.length>ct?Promise.reject(new S("HOST_REJECTED",`Toast message must contain 1 to ${ct} characters.`)):r.copy&&r.copy!==!0&&(!r.copy.text.length||r.copy.text.length>lt)?Promise.reject(new S("HOST_REJECTED",`Toast copy text must contain 1 to ${lt} characters.`)):D({channel:A,v:1,type:"toast",id:m(p),payload:{...r,message:i}})},openUrl:r=>D({channel:A,v:1,type:"open-url",id:m(p),payload:{url:r}}),openCommit:r=>jt(r)?D({channel:A,v:1,type:"open-commit",id:m(p),payload:{sha:r}}):Promise.reject(new S("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:r=>D({channel:A,v:1,type:"block-answer",id:m(p),payload:{text:r.trim().slice(0,Bt)}}),openSurface:r=>D({channel:A,v:1,type:"open-surface",id:m(p),payload:{surfaceId:r}}),writeClipboard:r=>D({channel:A,v:1,type:"clipboard-write",id:m(p),payload:{text:r}}),compose:r=>D({channel:A,v:1,type:"compose",id:m(p),payload:r}),attach:r=>D({channel:A,v:1,type:"attach",id:m(p),payload:He(r)}),startSession:async r=>{r.projectId!==void 0&&te(r.projectId);let i=r.worktree;i&&i!==!0&&(i.kind==="existing"?te(i.directory):(i.name!==void 0&&te(i.name,200),i.baseBranch!==void 0&&te(i.baseBranch,200)));let f=await F({channel:A,v:1,type:"start-session",id:m(p),payload:Jt(r)},e.requestTimeoutMs??18e4);if(!Kt(f))throw new S("HOST_REJECTED","Host did not return a session.");return f},prompt:r=>F({channel:A,v:1,type:"prompt",id:m(p),payload:Qt(r)}).then(i=>{if(!Wt(i))throw new S("HOST_REJECTED","Host did not return a prompt result.");return i}),sessionLink:r=>D({channel:A,v:1,type:"session-link",id:m(p),payload:He(r)}),close:()=>D({channel:A,v:1,type:"close",id:m(p)}),oauthStart:()=>D({channel:A,v:1,type:"oauth-start",id:m(p)}),oauthDisconnect:()=>D({channel:A,v:1,type:"oauth-disconnect",id:m(p)}),request:r=>(_t(r.path)?F({channel:A,v:1,type:"request",id:m(p),payload:r}):Lr()).then(i=>{if(!ft(i))throw new S("HOST_REJECTED","Host request result was empty.");return i}),serviceRequest:r=>(_t(r.path)?F({channel:A,v:1,type:"service-request",id:m(p),payload:r}):Lr()).then(i=>{if(!ft(i))throw new S("HOST_REJECTED","Host service request result was empty.");return i}),serviceStatus:()=>F({channel:A,v:1,type:"service-status",id:m(p)}).then(r=>{if(!to(r))throw new S("HOST_REJECTED","Host did not return service status.");return r}),readFile:r=>($e(r)?F({channel:A,v:1,type:"file-read",id:m(p),payload:{path:r}}):St()).then(i=>{if(!oo(i))throw new S("HOST_REJECTED","Host did not return file content.");return i}),writeFile:(r,i)=>$e(r)?i.length>pt?Promise.reject(new S("FILE_TOO_LARGE",`Content is over ${pt} characters.`)):F({channel:A,v:1,type:"file-write",id:m(p),payload:{path:r,content:i}}).then(f=>{if(!ro(f))throw new S("HOST_REJECTED","Host did not confirm the write.");return f}):St(),listDir:r=>($e(r)?F({channel:A,v:1,type:"file-list",id:m(p),payload:{path:r}}):St()).then(i=>{if(!no(i))throw new S("HOST_REJECTED","Host did not return directory entries.");return i}),stat:r=>($e(r)?F({channel:A,v:1,type:"file-stat",id:m(p),payload:{path:r}}):St()).then(i=>{if(!so(i))throw new S("HOST_REJECTED","Host did not return file status.");return i}),generate:r=>{let i=r.prompt.trim(),f=r.system?.trim();if(i.length===0||i.length>ut)return Promise.reject(new S("HOST_REJECTED",`Prompt must be 1 to ${ut} characters.`));if(f!==void 0&&(f.length===0||f.length>Et))return Promise.reject(new S("HOST_REJECTED",`System prompt must be 1 to ${Et} characters.`));let _=r.maxOutputTokens===void 0?void 0:Math.min(qt,Math.max(1,Math.floor(r.maxOutputTokens)));if(_!==void 0&&!Number.isFinite(_))return Promise.reject(new S("HOST_REJECTED","maxOutputTokens must be a number."));let R={prompt:i};return f!==void 0&&(R.system=f),_!==void 0&&(R.maxOutputTokens=_),F({channel:A,v:1,type:"generate",id:m(p),payload:R},e.requestTimeoutMs??Yt).then(y=>{if(!io(y))throw new S("HOST_REJECTED","Host did not return generated text.");return y})},onLateGenerateResult:r=>{J.add(r);for(let i of Le.splice(0))w([r],i);return jo(),()=>{J.delete(r)}},openMicrophone:Dn,setBadge:r=>D({channel:A,v:1,type:"badge",id:m(p),payload:{count:Zt(r)}}),setHeight:r=>D({channel:A,v:1,type:"resize",id:m(p),payload:{height:eo(r)}}),onFileOpen:r=>(ee.add(r),Pe||(Pe=!0,t.addEventListener("keydown",Yo,!0)),he&&r(he),()=>{ee.delete(r)}),onFileSnapshot:r=>(me=r,()=>{me===r&&(me=null)}),onFileSaved:r=>(Oe.add(r),()=>{Oe.delete(r)}),reportFileChange:r=>Ut({...N,type:"file-change",payload:{dirty:r.dirty,edited:r.edited}}),requestFileSave:qo,reportFileUnsupported:()=>Ut({...N,type:"file-unsupported"}),dispose:()=>{for(let r of pe.keys())W({...N,type:"workspace-unsubscribe",id:m(p),payload:{subscriptionId:r}});pe.clear();for(let r of ue.keys())W({...N,type:"shells-unsubscribe",id:m(p),payload:{subscriptionId:r}});ue.clear(),z&&(Nt(),z.release(),z=null),K=!0,ce=null,le=null,me=null,ee.clear(),Oe.clear(),Pe&&t.removeEventListener("keydown",Yo,!0),t.removeEventListener("message",zo),t.removeEventListener("keydown",Jo,!0),t.removeEventListener("pointerover",st),t.removeEventListener("pointermove",st),t.removeEventListener("pointerout",Qo),t.removeEventListener("focus",Zo),t.removeEventListener("blur",er);for(let r of de.values())clearTimeout(r.timer),r.reject(new S("HOST_UNAVAILABLE","Host client was disposed."));de.clear(),s.clear(),a.clear(),c.clear(),u.clear(),g.clear(),h.clear(),k.clear(),H.clear(),x.clear(),v.clear(),$.clear(),J.clear(),Le.length=0}}};var Vr=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Ti=new Set(Vr);var Yn=10*6e4;var Jn=10*6e4;var Qn=10*6e4;var Zn=10*6e4;var Xr=["none","agent","user"];var hi=new Set(Xr);var es=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],ts=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Fr=(e,t)=>{t.style.colorScheme=e.mode;for(let[o,n]of es)t.style.setProperty(o,e.tokens[n]);for(let[o,n,s]of ts){let a=e.tokens[s]??"";t.style.setProperty(o,a),t.style.setProperty(n,a)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},_o=(e,t)=>{Fr(e.theme,t),t.dataset&&(t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode)};var os={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},U=(e,t)=>`var(--${e}, var(--oc-${os[e]}, ${t}))`,fe=U("surface-background","transparent"),ht=U("surface-elevated","transparent"),Ve=U("surface-elevated-foreground","inherit"),q=U("surface-foreground","inherit"),L=U("surface-muted-foreground","gray"),rs=U("surface-muted","transparent"),Re=U("interactive-border","currentColor"),j=U("interactive-hover","transparent"),ye=U("interactive-active","transparent"),fo=U("interactive-selection","transparent"),So=U("interactive-selection-foreground","inherit"),_e=U("primary","currentColor"),To=U("primary-text","inherit"),mo=U("error-text","inherit"),ns=U("font-sans","inherit"),ho=U("font-mono","monospace"),jr=U("radius","9px"),go=`calc(${jr} - 2px)`,Br=`calc(${jr} - 4px)`,P=(e,t,o="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${o})`,Kr=`background-image: linear-gradient(${j}, ${j});`,ko=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,Ao="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Wr="box-shadow: var(--oc-sdk-lit);",bo=`inset 0 0.5px 0 0 ${P(q,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,ss=`
:root {
  --oc-sdk-edge: ${P(q,16)};
  --oc-sdk-field-bg: ${ht};
  --oc-sdk-raised-bg: ${fe};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${P(q,14)};
  --oc-sdk-field-bg: ${P(fe,50,ht)};
  --oc-sdk-raised-bg: ${ht};
  --oc-sdk-field-lift: ${bo};
  --oc-sdk-raised-lift: ${bo};
  --oc-sdk-lit: ${bo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,mt=e=>{let t=U(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${U(`${e}-text`,"inherit")}; }`},d=e=>`calc(${e}rem / 14)`,is=`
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
`,zr=`${ss}
.oc-sdk { color: ${q}; font-family: ${ns}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Kr} }
.oc-sdk-mono { font-family: ${ho}; }
.oc-sdk-muted { color: ${L}; }
${mt("success")}${mt("warning")}${mt("error")}${mt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${_e}; --oc-sdk-tone-text: ${To}; }

.oc-sdk-btn { border-radius: ${go}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Br}; }
.oc-sdk-btn[data-variant="default"] { color: ${To}; background: ${P(_e,10,fe)}; border-color: ${P(_e,12)}; ${Wr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${P(_e,16,fe)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${P(_e,22,fe)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${rs}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ye}, ${ye}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ve}; ${Ao} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ye}, ${ye}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${j}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ye}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${U("status-error","red")}; color: ${mo}; background: ${P("var(--oc-sdk-tone)",7,fe)}; border-color: ${P("var(--oc-sdk-tone)",12)}; ${Wr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${P("var(--oc-sdk-tone)",9,fe)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${P("var(--oc-sdk-tone)",11,fe)}; box-shadow: none; }

.oc-sdk-field-note { color: ${L}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${mo}; }
.oc-sdk-input { border-radius: ${go}; background: var(--oc-sdk-field-bg); color: ${Ve}; ${ko("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${L}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${ko(P(q,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${ko(U("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${ho}; }

.oc-sdk-search-icon { color: ${L}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${_e}; }
.oc-sdk-search-clear { border-radius: ${Br}; color: ${L}; }
.oc-sdk-search-clear:hover { background: ${j}; color: ${q}; }

.oc-sdk-trigger { border-radius: ${go}; background: var(--oc-sdk-raised-bg); color: ${Ve}; ${Ao} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${j}, ${j}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ye}, ${ye}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${L}; }
.oc-sdk-trigger-chevron { color: ${L}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ve}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${ht}; background-clip: padding-box; color: ${Ve}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${j}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${fo}; color: ${So}; }
.oc-sdk-option-check { color: ${q}; }
.oc-sdk-option[data-destructive="true"] { color: ${mo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${P(U("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${L}; }
.oc-sdk-popup-empty { color: ${L}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Re}; border-radius: 4px; color: ${q}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${P(q,60,Re)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Re}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${fe}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${_e}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Kr} }
.oc-sdk-check-desc { color: ${L}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${P(q,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${L}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${q}; }
.oc-sdk-tab[aria-selected="true"] { color: ${So}; background: ${fo}; border-color: ${Re}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ve}; background: var(--oc-sdk-raised-bg); ${Ao} }
.oc-sdk-tab-count { color: ${L}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${P(q,6)}; color: ${L}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${P("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${j}; }
.oc-sdk-row[aria-selected="true"] { background: ${fo}; color: ${So}; }
.oc-sdk-row-lead { font-family: ${ho}; color: ${L}; }
.oc-sdk-row-sub { color: ${L}; }
.oc-sdk-row-meta { color: ${L}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${L}; }

.oc-sdk-empty-body { color: ${L}; }

.oc-sdk-spinner { color: ${L}; }
.oc-sdk-spinner-ring { border-color: ${Re}; border-top-color: ${_e}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${P("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${L}; }

.oc-sdk-separator { color: ${L}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${P(Re,40)}; }

.oc-sdk-progress-label { color: ${L}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${P(q,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${_e}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${U("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${U("success-text","inherit")}; }

.oc-sdk-text a { color: ${To}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${P(Re,60)}; }
`,V=`
${Dt}
${is}
${zr}`;var qr="oc-sdk-ui-style",Xe=e=>{for(;e.firstChild;)e.removeChild(e.firstChild)},X=e=>{let t=document.getElementById(qr);if(t instanceof HTMLStyleElement){t.textContent!==e&&(t.textContent=e);return}Gt(document);let o=document.createElement("style");o.id=qr,o.textContent=e,document.head.appendChild(o)},I=(e,t)=>{let o=document.createElement(e);return t&&(o.className=t),o},oe=e=>{let t=I("button",e);return t.type="button",t},Y=(e,t)=>{let o=t??"";e.textContent!==o&&(e.textContent=o)},ge=(e,t,o)=>{o==null||o===""?e.removeAttribute(t):e.getAttribute(t)!==o&&e.setAttribute(t,o)},Yr=(e,t)=>{let o=n=>{n.target instanceof Node&&e.contains(n.target)||t()};return document.addEventListener("pointerdown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0)}};var as=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},ke=(e,t)=>{X(V);let o=t,n=oe("oc-sdk oc-sdk-btn"),s=as(),a=document.createElement("span");n.append(a),e.append(n);let c=()=>{n.dataset.variant=o.variant??"default",n.dataset.size=o.size??"default",n.disabled=!!o.disabled||!!o.loading,n.dataset.loading=o.loading?"true":"false",n.setAttribute("aria-busy",o.loading?"true":"false"),o.loading&&s.parentNode!==n?n.prepend(s):!o.loading&&s.parentNode===n&&s.remove(),Y(a,o.label)},u=()=>{o.disabled||o.loading||o.onClick()};return n.addEventListener("click",u),c(),{update:g=>{o={...o,...g},c()},dispose:()=>{n.removeEventListener("click",u),n.remove()}}};var Jr="http://www.w3.org/2000/svg",cs={search:"M18.031 16.617l4.283 4.282-1.415 1.415-4.282-4.283A8.96 8.96 0 0 1 11 20c-4.968 0-9-4.032-9-9s4.032-9 9-9 9 4.032 9 9a8.96 8.96 0 0 1-1.969 5.617zm-2.006-.742A6.977 6.977 0 0 0 18 11c0-3.868-3.133-7-7-7-3.868 0-7 3.132-7 7 0 3.867 3.132 7 7 7a6.977 6.977 0 0 0 4.875-1.975l.15-.15z",chevron:"M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z",check:"M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z",close:"M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z"},Se=(e,t,o)=>{let n=document.createElementNS(Jr,"svg");n.setAttribute("viewBox","0 0 24 24"),n.setAttribute("width",String(t)),n.setAttribute("height",String(t)),n.style.width=d(t),n.style.height=d(t),n.setAttribute("aria-hidden","true"),n.setAttribute("fill","currentColor"),o&&n.setAttribute("class",o);let s=document.createElementNS(Jr,"path");return s.setAttribute("d",cs[e]),n.append(s),n};var xo=(e,t)=>{X(V);let o=t,n=I("div","oc-sdk oc-sdk-search"),s=I("input","oc-sdk-input");s.type="text",s.spellcheck=!1,s.autocomplete="off",s.setAttribute("role","searchbox");let a=oe("oc-sdk-search-clear");a.append(Se("close",14)),a.tabIndex=-1,n.append(Se("search",16,"oc-sdk-search-icon"),s,a),e.append(n);let c=()=>{let k=o.placeholder??"Search";ge(s,"placeholder",k),s.setAttribute("aria-label",o.label??k),a.setAttribute("aria-label","Clear search"),s.value!==o.value&&(s.value=o.value),n.dataset.active=o.value.trim()===""?"false":"true"},u=()=>{o.value!==""&&o.onChange(""),s.focus()},g=()=>{o.onChange(s.value)},h=k=>{k.key==="Escape"&&s.value!==""&&(k.preventDefault(),u())};return s.addEventListener("input",g),s.addEventListener("keydown",h),a.addEventListener("click",u),c(),o.autofocus&&s.focus(),{update:k=>{o={...o,...k},c()},dispose:()=>{s.removeEventListener("input",g),s.removeEventListener("keydown",h),a.removeEventListener("click",u),n.remove()}}};var Ie=(e,t="vertical")=>{let[o,n]=t==="vertical"?["ArrowDown","ArrowUp"]:["ArrowRight","ArrowLeft"];return e.key===o||e.ctrlKey&&e.key.toLowerCase()==="n"?"next":e.key===n||e.ctrlKey&&e.key.toLowerCase()==="p"?"previous":e.key==="Home"?"first":e.key==="End"?"last":null},Fe=(e,t,o)=>{let n=e.filter(g=>!g.disabled);if(n.length===0)return null;let s=n[0],a=n[n.length-1];if(o==="first"||!s||!a)return s?.id??null;if(o==="last")return a.id;let c=n.findIndex(g=>g.id===t);return c===-1?o==="next"?s.id:a.id:n[Math.min(n.length-1,Math.max(0,c+(o==="next"?1:-1)))]?.id??null};var Qr=(e,t)=>`${e}-${t??""}`,Oo=(e,t,o,n)=>{let s=oe("oc-sdk-option");s.id=Qr(e,o.id),s.setAttribute("role",t),s.tabIndex=-1,s.disabled=!!o.disabled,t==="option"&&s.setAttribute("aria-selected",o.selected?"true":"false"),s.dataset.destructive=o.destructive?"true":"false";let a=I("span","oc-sdk-option-label");if(a.textContent=o.label,s.append(a),o.hint){let c=I("span","oc-sdk-option-hint");c.textContent=o.hint,s.append(c)}if(t==="option"){s.dataset.mark="check";let c=I("span","oc-sdk-option-check");c.append(Se("check",14)),s.append(c)}return s.addEventListener("pointerenter",n.hover),s.addEventListener("click",n.pick),s},Ro=(e,t,o,n)=>{let s=Qr(o,n);for(let a of Array.from(e.children))a instanceof HTMLElement&&a.classList.contains("oc-sdk-option")&&(a.dataset.active=a.id===s?"true":"false");ge(t,"aria-activedescendant",n?s:null),e.querySelector('[data-active="true"]')?.scrollIntoView({block:"nearest"})};var ls=(e,t)=>{let o=t.getBoundingClientRect();e.style.minWidth=`${Math.round(o.width)}px`,e.style.left=`${Math.round(o.left)}px`,e.style.top=`${Math.round(o.bottom+4)}px`;let n=e.offsetHeight,s=window.innerHeight-o.bottom-8;n>s&&o.top-8>s&&(e.style.top=`${Math.max(8,Math.round(o.top-4-n))}px`);let a=o.left+e.offsetWidth-window.innerWidth+8;a>0&&(e.style.left=`${Math.max(8,Math.round(o.left-a))}px`)},yo=(e,t,o,n)=>{e.append(o),ls(o,t);let s=Yr(e,n),a=()=>{n()},c=u=>{u.target instanceof Node&&o.contains(u.target)||n()};return window.addEventListener("resize",a),window.addEventListener("scroll",c,!0),()=>{s(),window.removeEventListener("resize",a),window.removeEventListener("scroll",c,!0),o.remove()}};var Zr=(e,t)=>{let o=t.trim().toLowerCase();return o?e.filter(n=>n.label.toLowerCase().includes(o)||n.id.toLowerCase().includes(o)):[...e]},ds=0,Ye=(e,t)=>{X(V);let o=t,n=`oc-sdk-select-${ds+=1}`,s=I("div","oc-sdk oc-sdk-select"),a=I("span","oc-sdk-field-label");a.id=`${n}-label`;let c=oe("oc-sdk-trigger");c.setAttribute("aria-haspopup","listbox"),c.setAttribute("aria-labelledby",a.id);let u=I("span","oc-sdk-trigger-value");c.append(u,Se("chevron",14,"oc-sdk-trigger-chevron")),s.append(a,c),e.append(s);let g="",h=null,k=null,H=I("div","oc-sdk oc-sdk-popup"),x=I("div","oc-sdk-popup-search"),v=I("input","oc-sdk-input");v.type="text",v.autocomplete="off",x.append(v);let $=I("div");$.setAttribute("role","listbox"),$.tabIndex=-1,H.append($);let J=()=>Zr(o.options,o.searchable?g:""),Le=()=>o.searchable?v:$,ce=p=>{h=p,Ro($,Le(),n,p)},le=()=>{Xe($);let p=J();if(p.length===0){let E=I("div","oc-sdk-popup-empty");E.textContent="No matches",$.append(E)}for(let E of p)$.append(Oo(n,"option",{...E,selected:E.id===o.value},{hover:()=>ce(E.id),pick:()=>me(E.id)}));ce(p.some(E=>E.id===h)?h:p[0]?.id??null)},ee=()=>{let p=k;k=null,p?.(),g="",v.value="",c.setAttribute("aria-expanded","false")},Oe=()=>{k||o.disabled||(h=o.value,v.placeholder=o.searchPlaceholder??"Search",o.searchable?H.prepend(x):x.remove(),le(),k=yo(s,c,H,ee),c.setAttribute("aria-expanded","true"),Le().focus())},me=p=>{ee(),c.focus(),p!==o.value&&o.onChange(p)},he=()=>{k?ee():Oe()},Pe=p=>{!k&&Ie(p)&&(p.preventDefault(),Oe())},de=p=>{let E=Ie(p);E?(p.preventDefault(),ce(Fe(J(),h,E))):p.key==="Enter"?(p.preventDefault(),h&&me(h)):p.key==="Escape"?(p.preventDefault(),ee(),c.focus()):o.searchable&&p.target!==v&&p.key.length===1&&!p.ctrlKey&&!p.metaKey&&v.focus()},pe=()=>{g=v.value,le()},ue=p=>{k&&!(p.relatedTarget instanceof Node&&s.contains(p.relatedTarget))&&ee()},K=()=>{Y(a,o.label),a.hidden=!o.label;let p=o.options.find(E=>E.id===o.value);Y(u,p?.label??o.placeholder??"Select"),u.dataset.empty=p?"false":"true",c.disabled=!!o.disabled,k&&le()};return c.addEventListener("click",he),c.addEventListener("keydown",Pe),H.addEventListener("keydown",de),v.addEventListener("input",pe),s.addEventListener("focusout",ue),K(),{update:p=>{o={...o,...p},K()},dispose:()=>{ee(),c.removeEventListener("click",he),c.removeEventListener("keydown",Pe),H.removeEventListener("keydown",de),v.removeEventListener("input",pe),s.removeEventListener("focusout",ue),s.remove()}}};var Ae=class extends Error{code;conflicts;constructor(t,o,n){super(t),this.name="ServiceError",this.code=o,this.conflicts=n}},us=e=>e==="enabled"||e==="disabled"||e==="mixed"||e==="conflict",Es=e=>e==="both"||e==="duplicate"||e==="invalid"||e==="empty"||e==="read-error"||e==="manual"||e==="no-description",Te=(e,t="")=>typeof e=="string"?e:t,gt=e=>typeof e=="string"&&e.length>0?e:null,kt=e=>e===!0,on=e=>typeof e=="number"&&Number.isFinite(e)?e:0,en=e=>Array.isArray(e)?e.filter(t=>typeof t=="string"):[],Io=e=>{if(!e||typeof e!="object")return null;let t=e;return!Es(t.kind)||typeof t.skillId!="string"?null:{kind:t.kind,skillId:t.skillId,message:Te(t.message,"Conflict"),suggestion:gt(t.suggestion),activePath:gt(t.activePath),disabledPath:gt(t.disabledPath),blocking:kt(t.blocking)}},_s=e=>{if(!e||typeof e!="object")return null;let t=e;return typeof t.id!="string"||!t.id||!us(t.state)?null:{key:Te(t.key,t.id),id:t.id,scope:t.scope==="project"?"project":"global",sourceId:Te(t.sourceId,"opencode-global"),rootPath:Te(t.rootPath),name:Te(t.name,t.id),description:Te(t.description),state:t.state,advertised:kt(t.advertised),autoInvokeOff:kt(t.autoInvokeOff),activePaths:en(t.activePaths),disabledPaths:en(t.disabledPaths),conflicts:Array.isArray(t.conflicts)?t.conflicts.map(Io).filter(o=>o!==null):[],warnings:Array.isArray(t.warnings)?t.warnings.filter(o=>typeof o=="string"):[],estimatedTokens:on(t.estimatedTokens),...t.duplicateResolution&&typeof t.duplicateResolution=="object"?{duplicateResolution:(()=>{let o=t.duplicateResolution;return{status:o.status==="highest-scanned"||o.status==="shadowed"?o.status:"unknown",winningPath:gt(o.winningPath)}})()}:{}}},tn=e=>{if(!e||typeof e!="object")throw new Ae("The service returned invalid skill directory information.","parse",[]);let t=e;return{sourceId:Te(t.sourceId,"opencode-global"),scope:t.scope==="project"?"project":"global",label:Te(t.label,"Skill directory"),path:Te(t.path),exists:kt(t.exists),error:typeof t.error=="string"?t.error:null}},ve=e=>{if(!e||typeof e!="object")throw new Ae("The service returned data in an unexpected format.","parse",[]);let t=e;if(!Array.isArray(t.skills))throw new Ae("The service returned data in an unexpected format.","parse",[]);let o=t.skills.map(_s).filter(u=>u!==null),n=Array.isArray(t.conflicts)?t.conflicts.map(Io).filter(u=>u!==null):o.flatMap(u=>u.conflicts),s=n.filter(u=>u.blocking).length,a={total:o.length,advertised:o.filter(u=>u.advertised).length,disabled:o.filter(u=>u.state==="disabled").length,blockingConflicts:s,warnings:n.length-s,estimatedTokens:o.reduce((u,g)=>u+g.estimatedTokens,0)},c=Array.isArray(t.roots)?t.roots.map(tn):t.root?[tn(t.root)]:[];return{skills:o,conflicts:n,summary:a,root:c[0]??{sourceId:"opencode-global",scope:"global",label:"Skill directory",path:"",exists:!1,error:null},roots:c,projectDirectory:typeof t.projectDirectory=="string"?t.projectDirectory:null,scannedAt:on(t.scannedAt)}},rn=async(e,t,o,n,s)=>{let a=await e.serviceRequest({method:t,path:o,...s?{query:s}:{},...n===void 0?{}:{body:JSON.stringify(n)}}),c;try{c=JSON.parse(a.body)}catch{throw new Ae("The service returned unrecognized data. Try again.","parse",[])}if(a.status>=400){let u=c&&typeof c=="object"?c:{},g=typeof u.error=="string"?u.error:`Request failed (${a.status})`,h=typeof u.code=="string"?u.code:null,k=Array.isArray(u.conflicts)?u.conflicts.map(Io).filter(H=>H!==null):[];throw new Ae(g,h,k)}return c},Je=e=>e instanceof S?e.code==="NO_SERVICE"?'Allow "Skills" to run its local service in Settings \u2192 Extensions.':e.code==="SERVICE_FAILED"?"The local service is not ready. Reload the extension and try again.":e.code==="DISABLED"?"The Skills extension is disabled. Enable it in extension settings.":e.code==="HOST_TIMEOUT"?"The local service timed out. Try again.":"Cannot connect to the local service. Check extension permissions.":e instanceof Ae||e instanceof Error?e.message:"The operation failed. Try again.",vo=e=>{let t=e&&typeof e=="object"?e.changed:void 0;return Array.isArray(t)?t.filter(o=>typeof o=="string"):null},fs=e=>{let t=2166136261;for(let o=0;o<e.length;o+=1)t^=e.charCodeAt(o),t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,"0")},At=(e,t)=>`${e}:${t?fs(t):"none"}`,nn=async(e,t)=>{try{let o=await e.storage.get(At("pins",t));return new Set(Array.isArray(o)?o.filter(n=>typeof n=="string"):[])}catch{return new Set}},sn=(e,t,o)=>e.storage.set(At("pins",t),[...o]);var bt=["opencode","claude","claude-sync","agents","config"],Qe={opencode:"OpenCode",claude:"Claude","claude-sync":"Claude sync",agents:"Agents",config:"Configured"},wo=e=>typeof e=="string"&&bt.includes(e),an=/[\\/]\.claude[\\/]skills[\\/]synced[\\/]/,Mo=e=>e.activePaths.some(t=>an.test(t))||e.disabledPaths.some(t=>an.test(t)),xt=e=>Mo(e)?"claude-sync":e.sourceId.startsWith("opencode-")?"opencode":e.sourceId.startsWith("claude-")?"claude":e.sourceId.startsWith("agents-")?"agents":"config",Co=(e,t)=>e.name.localeCompare(t.name,void 0,{sensitivity:"base"})||e.id.localeCompare(t.id),cn=e=>{switch(e.state){case"conflict":return 0;case"mixed":return 1;case"enabled":return 2;default:return 3}},Ss=e=>e.state==="conflict"||e.state==="mixed"||e.conflicts.length>0||e.warnings.length>0||e.state==="enabled"&&!e.advertised,Ts=(e,t)=>{switch(t){case"enabled":return e.state==="enabled";case"disabled":return e.state==="disabled";case"attention":return Ss(e);case"all":default:return!0}},ms=(e,t)=>{let o=t.trim().toLowerCase();return o?[e.id,e.name,e.description,...e.warnings].join(" ").toLowerCase().includes(o):!0},ln=(e,t)=>{let o=t.sourceFilter??"all",n=t.hiddenFamilies,s=e.filter(a=>(o==="all"||a.scope===o)&&!(n&&n.size>0&&n.has(xt(a)))&&Ts(a,t.stateFilter)&&ms(a,t.query));switch(t.sortMode){case"tokens":return[...s].sort((a,c)=>c.estimatedTokens-a.estimatedTokens||Co(a,c));case"name":return[...s].sort(Co);case"state":return[...s].sort((a,c)=>cn(a)-cn(c)||Co(a,c));case"default":default:return s}};function dn(e=document){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let o=new WeakMap;e.addEventListener("scroll",n=>{let s=n.target===e?t:n.target;if(!(s instanceof Element))return;s.hasAttribute("data-oc-scrolling")||s.setAttribute("data-oc-scrolling","");let a=o.get(s);a!==void 0&&clearTimeout(a),o.set(s,setTimeout(()=>{o.delete(s),s.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var pn=`:root {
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
.sk-pin {
  padding: 0 6px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: var(--sk-muted);
  font: inherit;
  font-size: 10px;
  line-height: 1.6;
  cursor: pointer;
}
.sk-pin:hover {
  border-color: var(--sk-border);
}
.sk-pin[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--sk-primary) 35%, var(--sk-border));
  background: color-mix(in srgb, var(--sk-primary) 10%, transparent);
  color: inherit;
}
.sk-pin:focus-visible {
  outline: 2px solid var(--sk-primary);
  outline-offset: 1px;
}
`;var un=`/* Shared foundation for OpenChamber extensions. Colors and fonts belong to the host. */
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
`;var ne=Eo({requestTimeoutMs:3e4}),gn=document.querySelector("#root");if(!gn)throw new Error("Missing #root");dn(document);var kn=document.createElement("style");kn.textContent=un+pn;document.head.append(kn);var l=(e,t="",o)=>{let n=document.createElement(e);return n.className=t,o!==void 0&&(n.textContent=o),n},Ne=async(e,t,o)=>{let n=Me,s=o===void 0||e==="GET"?void 0:{...o,directory:n??void 0},a=await rn(ne,e,t,s,e==="GET"&&n?{directory:n}:void 0);if(n!==Me)throw new Error("The project changed; rescan before making changes.");return a},vt=l("main","ext ext-container sk");vt.setAttribute("aria-label","Skills Manager");var An=l("header","sk-header"),bn=l("div","sk-title-row"),ks=l("h1","sk-title","Skills Manager"),Ct=l("div","sk-actions"),As=ke(Ct,{label:"Rescan",variant:"outline",size:"sm",onClick:()=>{It(!0)}}),bs=ke(Ct,{label:"Enable all",variant:"outline",size:"sm",onClick:()=>Ln(!0)}),xs=ke(Ct,{label:"Disable all",variant:"outline",size:"sm",onClick:()=>Ln(!1)});bn.append(ks,Ct);var Lo=l("p","sk-summary"),Po=l("p","sk-summary sk-summary-secondary");An.append(bn,Lo,Po);var xn=l("div","sk-body"),Z=l("div","sk-notice-root");Z.setAttribute("aria-live","polite");var rt=l("div"),Be=l("details","sk-sources"),On=l("div","sk-toolbar"),Do=l("div","sk-search-slot"),Rn=l("div","sk-toolbar-selects"),Go=l("div","sk-filter-slot"),Ho=l("div","sk-source-slot"),$o=l("div","sk-sort-slot");Rn.append(Go,Ho,$o);var Ce=l("div","sk-family-chips");Ce.setAttribute("role","group");Ce.setAttribute("aria-label","Show skills from");On.append(Do,Rn,Ce);var Ze=l("div","sk-list"),yn=l("footer","sk-footer");yn.append(l("p","","Disabling renames SKILL.md to SKILL.md.disabled. Choices are saved per project and reapplied when sessions start. Enable all before uninstalling."));xn.append(Z,rt,Be,On,Ze,yn);vt.append(An,xn);gn.append(vt);var T=null,se=!1,Ot=0,tt=null,G=null,C=null,B=null,re=null,wt="",be="all",xe="all",Ue="default",ae=new Set,we=new Set,et=new Set,Me=null,ot=null,Rt=new Set,En,_n=!1,In=()=>[{id:"all",label:"All states"},{id:"enabled",label:"Enabled"},{id:"disabled",label:"Disabled"},{id:"attention",label:"Needs attention"}],vn=()=>[{id:"all",label:"All sources"},{id:"global",label:"Global"},{id:"project",label:"Project"}],Cn=()=>[{id:"default",label:"Default order"},{id:"tokens",label:"Tokens (high to low)"},{id:"name",label:"Name (A\u2013Z)"},{id:"state",label:"Needs attention first"}],Vo=(e,t)=>{let o=e.querySelector(".oc-sdk-trigger");o?.setAttribute("aria-label",t),o?.removeAttribute("aria-labelledby")},Os=xo(Do,{value:"",placeholder:"Search skills\u2026 (press /)",onChange:e=>{wt=e,O()}}),wn=()=>Do.querySelector("input"),Mn=()=>{let e=wn();e&&e.setAttribute("aria-label","Search skills")};Mn();var Xo=Ye(Go,{value:"all",options:In(),onChange:e=>{be=e==="enabled"||e==="disabled"||e==="attention"?e:"all",Xo.update({value:be}),We(),O()}});Vo(Go,"Filter by status");var Fo=Ye(Ho,{value:"all",options:vn(),onChange:e=>{xe=e==="global"||e==="project"?e:"all",Fo.update({value:xe}),We(),O()}});Vo(Ho,"Filter by skill source");var Bo=Ye($o,{value:"default",options:Cn(),onChange:e=>{Ue=e==="tokens"||e==="name"||e==="state"?e:"default",Bo.update({value:Ue}),We(),O()}});Vo($o,"Sort order");document.addEventListener("keydown",e=>{if(!e.defaultPrevented){if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey){let t=e.target;if(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable))return;let o=wn();o&&(e.preventDefault(),o.focus(),o.select());return}if(e.key==="Escape"&&(B!==null||re!==null)){e.preventDefault(),B=null,re=null,O();return}}});var yt=()=>!!(T?.root.error||T?.roots.some(e=>e.error)),Rs=()=>{let e=T;return e?ln(e.skills,{query:wt,stateFilter:be,sourceFilter:xe,sortMode:Ue,hiddenFamilies:ae}):[]},ys=e=>At("filters",e),We=()=>{if(!ot)return;let e={stateFilter:be,sourceFilter:xe,sortMode:Ue,hiddenFamilies:[...ae],collapsedFamilies:[...we]};ne.storage.set(ot,e).catch(()=>{})},Is=()=>{Xo.update({value:be}),Fo.update({value:xe}),Bo.update({value:Ue})},fn=async e=>{let t=ys(e);ot=t;let o=await nn(ne,e);if(ot!==t)return;et=o;let n;try{n=await ne.storage.get(t)}catch{return}if(ot!==t)return;let s=n&&typeof n=="object"?n:{};if(be=s.stateFilter==="enabled"||s.stateFilter==="disabled"||s.stateFilter==="attention"?s.stateFilter:"all",xe=s.sourceFilter==="global"||s.sourceFilter==="project"?s.sourceFilter:"all",Ue=s.sortMode==="tokens"||s.sortMode==="name"||s.sortMode==="state"?s.sortMode:"default",ae.clear(),Array.isArray(s.hiddenFamilies))for(let a of s.hiddenFamilies)wo(a)&&ae.add(a);if(we.clear(),Array.isArray(s.collapsedFamilies))for(let a of s.collapsedFamilies)wo(a)&&we.add(a);Is(),O()},vs=()=>{Ce.replaceChildren();let e=T?.skills??[],t=new Map;for(let n of e){let s=xt(n);t.set(s,(t.get(s)??0)+1)}let o=bt.filter(n=>t.has(n)||ae.has(n));Ce.hidden=o.length<2;for(let n of o){let s=!ae.has(n),a=l("button","sk-chip");a.type="button",a.setAttribute("aria-pressed",s?"true":"false"),a.title=s?`Hide ${Qe[n]} skills`:`Show ${Qe[n]} skills`,a.append(l("span","",Qe[n]),l("span","sk-chip-count",String(t.get(n)??0))),a.addEventListener("click",()=>{s?ae.add(n):ae.delete(n),We(),O(),Ce.querySelectorAll(".sk-chip")[o.indexOf(n)]?.focus()}),Ce.append(a)}},Ke=(e,t="neutral")=>{let o=l("span","sk-badge",e);return o.dataset.tone=t,o},Cs=e=>{switch(e){case"both":return"Both entry and disabled file exist";case"duplicate":return"Multiple entries for one ID";case"invalid":return"Frontmatter could not be parsed";case"empty":return"Entry file is empty";case"read-error":return"Entry cannot be read";case"manual":return"Manual invocation only";case"no-description":return"No description";default:return"Conflict"}},Uo=(e,t)=>{if(!t)return null;let o=l("p","sk-path");return o.append(l("span","sk-path-label",`${e}:`),l("code","",t)),o},ie=(e,t,o=!1,n=!1)=>{let s=l("button",o?"sk-inline-button sk-inline-primary":"sk-inline-button",e);return s.type="button",s.disabled=!!C||n,s.addEventListener("click",t),s},Sn=e=>{let t=l("li","sk-conflict-item");t.dataset.tone=e.blocking?"error":"warning";let o=l("div","sk-conflict-copy");if(o.append(l("strong","",Cs(e.kind)),l("p","sk-conflict-message",e.message)),e.suggestion&&o.append(l("p","sk-conflict-suggestion",`Fix: ${e.suggestion}`)),e.kind==="both"?(o.append(Uo("Active entry",e.activePath)??l("span")),o.append(Uo("Disabled entry",e.disabledPath)??l("span"))):(e.activePath??e.disabledPath)&&o.append(Uo("Entry",e.activePath??e.disabledPath)??l("span")),t.append(o),e.kind==="both"&&e.activePath){let n=l("div","sk-conflict-actions");n.append(ie("Keep enabled",()=>void hn(e,"enabled"),!1,yt()),ie("Keep disabled",()=>void hn(e,"disabled"),!1,yt())),t.append(n)}return t},ws=()=>{if(rt.replaceChildren(),!T)return;let t=[...T.roots.filter(c=>!!c.error).map(c=>({kind:"read-error",skillId:"",message:`Cannot read ${c.label}: ${c.error??""} (${c.path})`,suggestion:"Check that the directory exists and is readable, then rescan.",activePath:c.path||null,disabledPath:null,blocking:!0})),...T.conflicts],o=t.filter(c=>c.blocking),n=t.filter(c=>!c.blocking);if(o.length===0&&n.length===0)return;let s=l("section","sk-conflicts");s.setAttribute("aria-label","Conflict check");let a=l("div","sk-section-head");if(a.append(l("h2","sk-section-title","Conflict check"),l("span","sk-section-count",`To resolve: ${o.length} \xB7 Warnings: ${n.length}`)),s.append(a),o.length>0){let c=l("ul","sk-conflict-list");for(let u of o)c.append(Sn(u));s.append(c)}if(n.length>0){let c=l("details","sk-warning-details");c.append(l("summary","",`Warnings (${n.length})`));let u=l("ul","sk-conflict-list");for(let g of n)u.append(Sn(g));c.append(u),s.append(c)}rt.append(s)},Ms=()=>{let e=Be.open;Be.replaceChildren();let t=T;if(!t)return;let o=t.roots.filter(a=>a.exists).length;Be.append(l("summary","",`Detected skill sources: ${o}/${t.roots.length} available`));let n=new Map;for(let a of t.skills)a.activePaths.length>0&&n.set(a.sourceId,(n.get(a.sourceId)??0)+1);let s=l("ul","sk-source-list");for(let a of t.roots){let c=l("li","sk-source-item"),u=l("div","sk-source-head"),g=a.error?"Error":a.exists?"Available":"Not created";u.append(l("strong","",a.label),Ke(a.scope==="project"?"Project":"Global",a.scope==="project"?"info":"neutral"),Ke(g,a.error?"error":a.exists?"success":"neutral"));let h=l("div","sk-source-actions"),k=ie("Disable all",()=>$s(a.sourceId),!1,(n.get(a.sourceId)??0)===0);if(h.append(k),a.path){let H=ie("Open folder",()=>{(async()=>{try{await Ne("POST","/sources/open",{path:a.path})}catch(x){G={text:Je(x),tone:"error"},O()}})()},!1,!a.exists);h.append(H)}u.append(h),c.append(u,l("code","sk-source-path",a.path||"No path")),a.error&&c.append(l("p","sk-source-error",a.error)),s.append(c)}Be.append(s),Be.open=e},Un=()=>{if(Z.replaceChildren(),B!==null){let e=T?T.skills.filter(n=>(B?n.disabledPaths.length:n.activePaths.length)>0).length:0,t=l("div","sk-notice",B?`Skills to enable: ${e}.`:`Skills to disable: ${e}.`);t.dataset.tone="warning",t.setAttribute("role","status"),Tn(t,T?.skills??[],()=>B===!0);let o=l("div","sk-notice-actions");o.append(ie(B?"Confirm enable":"Confirm disable",()=>void Hs(),!0),ie("Cancel",()=>{B=null,O()})),t.append(o),Z.append(t);return}if(re!==null){let e=re,t=T?.roots.find(a=>a.sourceId===e),o=(T?.skills??[]).filter(a=>a.sourceId===e&&a.activePaths.length>0),n=l("div","sk-notice",`Disable all skills in ${t?.label??e}? ${o.length} skill(s) will be changed.`);n.dataset.tone="warning",n.setAttribute("role","status"),Tn(n,o,()=>!1);let s=l("div","sk-notice-actions");s.append(ie("Confirm disable",()=>void Vs(),!0,o.length===0),ie("Cancel",()=>{re=null,O()})),n.append(s),Z.append(n);return}if(G){let e=l("div","sk-notice sk-notice-dismissible");e.dataset.tone=G.tone,e.setAttribute("role",G.tone==="error"?"alert":"status");let t=l("div","sk-notice-body",G.text),o=l("button","sk-notice-close","\xD7");if(o.type="button",o.setAttribute("aria-label","Dismiss notification"),o.addEventListener("click",()=>{G=null,Un()}),e.append(t,o),G.actions?.length){let n=l("div","sk-notice-actions");for(let s of G.actions)n.append(ie(s.label,s.onClick,s.primary));e.append(n)}Z.append(e);return}if(tt){let e=l("div","sk-notice",tt);e.dataset.tone="error",e.setAttribute("role","alert"),Z.append(e);return}if(se&&!T){let e=l("div","sk-notice","Reading skills\u2026");e.dataset.tone="info",e.setAttribute("role","status"),Z.append(e)}},Tn=(e,t,o)=>{let n=l("details","sk-preview");n.open=!0,n.append(l("summary","","Files affected (current scan)"));let s=l("ul","sk-preview-list");for(let a of t){let c=o(a),u=c?a.disabledPaths:a.activePaths;for(let g of u){let h=l("li","");h.append(l("strong","",`${c?"Enable":"Disable"}: ${a.key}`),l("code","sk-source-path",g)),s.append(h)}}n.append(s),e.append(n)},Nn=async()=>{if(!C){C="undo",O();try{T=ve(await Ne("POST","/skills/undo",{})),G={text:"The last bulk operation was undone.",tone:"success"}}catch(e){G={text:Je(e),tone:"error"}}finally{C=null,O()}}},Us=()=>{if(!T){Lo.textContent=se?"Reading skills\u2026":"Skills not read yet.",Po.textContent="After disabling an entry document, OpenCode no longer discovers that skill.";return}Lo.textContent=`${T.summary.advertised} of ${T.summary.total} skills visible to the model \xB7 ~${T.summary.estimatedTokens.toLocaleString("en")} tokens per request`;let e=[`${T.summary.disabled} disabled`],t=T.skills.filter(o=>o.scope==="project").length;if(Me&&e.push(`${t} from project`),T.summary.blockingConflicts>0?e.push(`${T.summary.blockingConflicts} blocking conflicts`):e.push("No conflicts"),T.summary.warnings>0&&e.push(`${T.summary.warnings} warnings`),T.roots.some(o=>o.error)&&e.push("A skill directory cannot be read"),T.scannedAt>0){let o=new Date(T.scannedAt);Number.isNaN(o.getTime())||e.push(`Scanned ${o.toLocaleTimeString("en",{hour:"2-digit",minute:"2-digit"})}`)}Po.textContent=e.join(" \xB7 ")},Ns=e=>{let t=l("div","sk-skill-action"),o=l("span","sk-action-note"),n=l("div","sk-action-top"),s=yt();if(e.state==="conflict"){o.textContent=s?"Directory cannot be read":"Resolve conflicts first";let u=l("button","sk-inline-button","Resolve conflict");return u.type="button",u.disabled=!!C||s,u.addEventListener("click",()=>{rt.scrollIntoView({block:"nearest"}),rt.querySelector("button")?.focus()}),n.append(u),t.append(o,n),t}if(e.state==="mixed"){o.textContent=s?"Directory cannot be read":"Some entries disabled";let u=l("div","sk-mini-actions"),g=l("button","sk-inline-button","Enable all");g.type="button",g.disabled=!!C||s,g.addEventListener("click",()=>void No(e,!0));let h=l("button","sk-inline-button","Disable all");return h.type="button",h.disabled=!!C||s,h.addEventListener("click",()=>void No(e,!1)),u.append(g,h),t.append(o,u),t}let a=e.state==="enabled",c=l("button","sk-switch");return c.type="button",c.setAttribute("role","switch"),c.setAttribute("aria-checked",a?"true":"false"),c.setAttribute("aria-label",`${a?"Disable":"Enable"} ${e.name}`),c.dataset.skillId=e.key,c.disabled=!!C||s,c.append(l("span","sk-thumb")),c.addEventListener("click",()=>{c.disabled||No(e,!a)}),o.textContent=s?"Directory cannot be read":a?"Enabled":"Disabled",n.append(c),t.append(o,n),t},mn=e=>{let t=l("article","sk-skill");t.dataset.state=e.state,t.setAttribute("role","listitem");let o=l("div","sk-skill-main"),n=l("div","sk-skill-head");if(n.append(l("strong","sk-name",e.name),Ke(e.scope==="project"?"Project":"Global",e.scope==="project"?"info":"neutral")),e.state==="enabled"&&!e.advertised&&n.append(Ke("Not advertised","warning")),Mo(e)){let x=Ke("Claude sync","warning");x.title="Claude restores this skill when it syncs your account. Skills Manager reapplies your choice when the panel opens or a session starts or ends a turn.",n.append(x)}if(e.duplicateResolution){let x=e.duplicateResolution.status;n.append(Ke(x==="highest-scanned"?"Highest scanned precedence":x==="shadowed"?"Shadowed in scanned sources":"Duplicate: uncertain","warning"))}let s=l("div","sk-meta");if(e.name!==e.id&&s.append(l("code","sk-id",e.id)),e.rootPath){let x=l("span","sk-source",e.sourceId==="opencode-global"?"OpenCode":e.sourceId==="opencode-project"?"Project OpenCode":e.sourceId.replace(/-/g," "));x.title=e.rootPath,s.append(x)}let a=et.has(e.key),c=l("button","sk-pin",a?"Pinned":"Pin");c.type="button",c.setAttribute("aria-pressed",a?"true":"false"),c.title=a?"Agents' skill plans will not disable this skill. Click to unpin.":"Keep this skill enabled when an agent proposes a skill plan.",c.addEventListener("click",()=>{a?et.delete(e.key):et.add(e.key),sn(ne,Me,et).catch(()=>{}),O()}),s.append(c),e.estimatedTokens>0&&s.append(l("span","sk-token",`~${e.estimatedTokens.toLocaleString("en")} tok`));let u=e.description,h=l("p","sk-desc",u||"No description; the model will not select it automatically."),k=Rt.has(e.key);if(k&&h.classList.add("is-expanded"),o.append(n,s,h),u.length>88||u.includes(`
`)){let x=l("button","sk-desc-toggle",k?"Show less":"Show more");x.type="button",x.setAttribute("aria-expanded",k?"true":"false"),x.addEventListener("click",()=>{let v=!Rt.has(e.key);v?Rt.add(e.key):Rt.delete(e.key),h.classList.toggle("is-expanded",v),x.textContent=v?"Show less":"Show more",x.setAttribute("aria-expanded",v?"true":"false")}),o.append(x)}let H=e.conflicts.filter(x=>x.kind!=="both");if(H.length>0){let x=l("ul","sk-diagnostics");for(let v of H){let $=l("li","sk-diagnostic");$.append(l("p","sk-diagnostic-message",v.message)),v.suggestion&&$.append(l("p","sk-diagnostic-fix",`Fix: ${v.suggestion}`));let J=v.activePath??v.disabledPath;J&&$.append(l("code","sk-diagnostic-file",J)),x.append($)}o.append(x)}return t.append(o,Ns(e)),t},Ls=()=>{wt="",be="all",xe="all",Ue="default",ae.clear(),Os.update({value:"",placeholder:"Search skills\u2026 (press /)"}),Mn(),Xo.update({value:"all",options:In()}),Fo.update({value:"all",options:vn()}),Bo.update({value:"default",options:Cn()}),We(),O()},Ps=()=>{Ze.replaceChildren();let e=T;if(!e)return;let t=Rs();if(t.length===0){let n=wt.trim().length>0||be!=="all"||xe!=="all"||ae.size>0,s=l("div","sk-empty");if(s.append(l("h2","",e.skills.length===0?"No skills found":"No matching skills"),l("p","",e.skills.length===0?`Check that a skill directory such as ${e.roots[0]?.path??"the skills directory"} exists, or rescan.`:"Try another search term or change the filters.")),e.skills.length>0&&n){let a=l("div","sk-empty-actions");a.append(ie("Reset filters",Ls)),s.append(a)}Ze.append(s);return}let o=new Map;for(let n of t){let s=xt(n),a=o.get(s);a?a.push(n):o.set(s,[n])}if(o.size<2){let n=l("div","sk-group-list");n.setAttribute("role","list");for(let s of t)n.append(mn(s));Ze.append(n);return}for(let n of bt){let s=o.get(n);if(!s)continue;let a=l("details","sk-group");a.open=!we.has(n);let c=l("summary","sk-group-head"),u=s.filter(k=>k.state==="enabled").length,g=s.reduce((k,H)=>k+H.estimatedTokens,0);c.append(l("span","sk-group-title",Qe[n]),l("span","sk-group-meta",`${u}/${s.length} on \xB7 ~${g.toLocaleString("en")} tok`)),a.addEventListener("toggle",()=>{a.open!==!we.has(n)&&(a.open?we.delete(n):we.add(n),We())});let h=l("div","sk-group-list");h.setAttribute("role","list");for(let k of s)h.append(mn(k));a.append(c,h),Ze.append(a)}},Ds=()=>{let e=T?T.roots.some(t=>t.error)?1:T.summary.blockingConflicts>0?T.summary.blockingConflicts:null:null;e!==En&&(En=e,ne.setBadge(e).catch(()=>{}))},O=()=>{vt.setAttribute("aria-busy",se?"true":"false"),Ds(),Us(),Un(),ws(),Ms(),vs(),Ps(),As.update({label:se?"Reading\u2026":"Rescan",loading:se,disabled:se||!!C});let e=yt();bs.update({disabled:se||!!C||!T||e}),xs.update({disabled:se||!!C||!T||e})},Gs=e=>{Array.from(document.querySelectorAll("[data-skill-id]")).find(o=>o.dataset.skillId===e)?.focus()},It=async(e=!1,t=!1)=>{let o=++Ot;se=!0,t||(tt=null),e&&O();try{let n=ve(await Ne("GET","/skills"));if(o!==Ot)return;T=n,tt=null}catch(n){o===Ot&&!t&&(tt=Je(n))}finally{o===Ot&&(se=!1,O())}},Mt=e=>{G={text:Je(e),tone:"error"},C=null,O(),It(!1,!0)},No=async(e,t)=>{if(!C){C=`toggle:${e.id}`,B=null,G=null,O();try{T=ve(await Ne("POST","/skills/toggle",{id:e.key,enabled:t})),G={text:t?`Enabled ${e.name}.`:`Disabled ${e.name}; OpenCode will no longer discover it after the next scan.`,tone:"success"},ne.toast({kind:"success",message:t?`Enabled ${e.name}`:`Disabled ${e.name}`}).catch(()=>{})}catch(o){Mt(o);return}C=null,O(),Gs(e.id)}},hn=async(e,t)=>{if(C)return;let o=e.activePath??e.disabledPath;if(o){C=`resolve:${o}`,B=null,G=null,O();try{let n=await Ne("POST","/skills/resolve",{path:o,keep:t}),s=n&&typeof n=="object"&&typeof n.backupPath=="string"?n.backupPath:null;T=ve(n),G={text:t==="enabled"?`Kept the enabled entry${s?`; the old disabled file was backed up to ${s}`:""}.`:`Kept the disabled entry${s?`; the old disabled file was backed up to ${s}`:""}.`,tone:"success"},ne.toast({kind:"success",message:"Entry conflict resolved"}).catch(()=>{})}catch(n){Mt(n);return}C=null,O()}},Ln=e=>{!T||C||(B=e,re=null,G=null,O(),Z.scrollIntoView({block:"nearest"}),Z.querySelector("button")?.focus())},Hs=async()=>{if(B===null||C)return;let e=B;B=null,C="bulk",G=null,O();try{let t=T?.skills.flatMap(s=>e?s.disabledPaths:s.activePaths)??[],o=await Ne("POST","/skills/bulk",{enabled:e,expectedPaths:t}),n=vo(o)??[];T=ve(o),G={text:e?`Skills enabled: ${n.length}.`:`Skills disabled: ${n.length}.`,tone:"success",...o&&typeof o=="object"&&o.undoAvailable?{actions:[{label:"Undo last action",onClick:()=>void Nn()}]}:{}},ne.toast({kind:"success",message:e?`Skills enabled: ${n.length}.`:`Skills disabled: ${n.length}.`}).catch(()=>{})}catch(t){Mt(t);return}C=null,O()},$s=e=>{!T||C||(re=e,B=null,G=null,O(),Z.scrollIntoView({block:"nearest"}),Z.querySelector("button")?.focus())},Vs=async()=>{if(!T||C||re===null)return;let e=re,t=T.skills.filter(o=>o.sourceId===e&&o.activePaths.length>0);if(re=null,t.length===0){O();return}C="bulk",G=null,O();try{let o=t.flatMap(a=>a.activePaths),n=await Ne("POST","/skills/bulk",{enabled:!1,sourceId:e,expectedPaths:o});T=ve(n);let s=vo(n)??t.map(a=>a.key);G={text:`Skills disabled in ${T.roots.find(a=>a.sourceId===e)?.label??e}: ${s.length}.`,tone:"success",...n&&typeof n=="object"&&n.undoAvailable?{actions:[{label:"Undo last action",onClick:()=>void Nn()}]}:{}}}catch(o){Mt(o);return}C=null,O()},Pn=e=>{let t=typeof e=="string"&&e?e:null;if(_n){t!==Me?(Me=t,T=null,B=null,re=null,fn(t),It(!0)):O();return}_n=!0,Me=t,fn(t),It(!0)};ne.onReady(e=>{_o(e,document.documentElement),document.documentElement.lang="en",document.title="Skills Manager",Pn(e.directory)});ne.onDirectory(e=>Pn(e));document.title="Skills Manager";O();})();
