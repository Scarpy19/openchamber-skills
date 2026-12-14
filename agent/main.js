"use strict";(()=>{var A="openchamber.sdk";var Ce="data-oc-scrolling",tt=`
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
:hover, [${Ce}] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [${Ce}] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [${Ce}]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [${Ce}] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function ot(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",i=>{let a=i.target===e?o:i.target;if(!(a instanceof Element))return;a.hasAttribute("data-oc-scrolling")||a.setAttribute("data-oc-scrolling","");let T=n.get(a);T!==void 0&&clearTimeout(T),n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1e3))},{capture:!0,passive:!0})}var Er=`(${ot.toString()})(document);`;var no=e=>{let o=[],n=0,i=0;return{push:a=>{for(o.push(a),i+=a.length;i-n>e&&o.length>1;){let T=o.shift();i-=T?.length??0,n=0}},pull:a=>{let T=0;for(;T<a.length&&o.length>0;){let h=o[0],_=Math.min(a.length-T,h.length-n);a.set(h.subarray(n,n+_),T),T+=_,n+=_,n>=h.length&&(o.shift(),i-=h.length,n=0)}a.fill(0,T)},clear:()=>{o.length=0,n=0,i=0},get size(){return i-n}}};var co=/^[a-z][a-z0-9-]{0,39}$/;var so=e=>Object(e)===e&&!Array.isArray(e),rt=(e,o)=>Object.keys(e).every(n=>o.includes(n)),io=e=>String(e)===e&&e.length>=1&&e.length<=60,ao=e=>String(e)===e&&e.length>=1&&e.length<=80,lo=e=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!so(n)||!co.test(n.id)||!io(n.label)||n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1||o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!rt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!rt(n,["kind","id","label","value","options","disabled"])||!ao(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let i=new Set;for(let a of n.options){if(!so(a)||!rt(a,["value","label"])||!ao(a.value)||!io(a.label)||i.has(a.value))return!1;i.add(a.value)}if(!i.has(n.value))return!1}return!0};var Tr=1024*1024;var po=["{id}","{segment}","{segments+}"];var an=new Set(po);var uo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var ln=new Set(uo);var nt=e=>"bytes"in e?e.bytes.byteLength:e.content.length,_o=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var Eo=/^[A-Za-z0-9_-]{1,80}$/;var So=["left","right","top","bottom"];var To=(e,o=0,n={remaining:16e3})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let i=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of i)if(!To(a,o+1,n))return!1;return!0},st=e=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every(o=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(st);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(st)}return String(e)===e||Number.isFinite(e)},it=e=>{try{return String(e.id)!==e.id||!Eo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!So.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!To(e.data)||!st(e.data)?!1:JSON.stringify(e.data).length<=16e3}catch{return!1}};var ct=2e3;var Ao=["file","directory","other","missing"],lt=e=>!!(e&&"sessionId"in e),dt=e=>!!(e&&"sent"in e&&!("sessionId"in e));var ho=/^[0-9a-f]{7,64}$/i,pt=e=>ho.test(e),Me=500,Ue=32e3,Oo=16e3,Ro=128,mo=200,go=2e3,xo=16e3,bo=80,ko=200,Io=16e3;var yo=2e3;var ut=2e4,Ne=1024,ve=2e6;var we=64e3,Pe=8e3,_t=4e3;var Et=96e4,fr=60*6e4;var Co=999,Mo=1e4,xe=500,Uo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],No=["stopped","starting","ready","failed"],Ar=new Set(Uo),vo=e=>Ar.has(e),wo=e=>e&&vo(e)?e:"HOST_REJECTED",Ae=e=>e===void 0?!1:e===null||e===!0||e===!1||String(e)===e?!0:Number(e)===e?Number.isFinite(e):Array.isArray(e)?e.every(Ae):Object(e)===e?Object.values(e).every(Ae):!1,Po=e=>Ae(e)&&JSON.stringify(e).length<=Io,fo=e=>e?.trim().slice(0,ko)??"",he=e=>{let o=e.id.trim().slice(0,Ro),n=e.title.trim().slice(0,mo),i=e.url.trim().slice(0,go),a=e.text?.trim().slice(0,xo),T=e.author?.trim().slice(0,bo),h=e.kind==="pull"?"pull":"issue",_={providerId:e.providerId.trim(),id:o,title:n||o,url:i,kind:h};if(a&&(_.text=a),T&&(_.author=T),h==="pull"){let u=fo(e.branches?.head),g=fo(e.branches?.base);u&&g&&(_.branches={head:u,base:g})}return Po(e.data)&&(_.data=e.data),_},St=e=>{let o=he(e);return e.projectId&&(o.projectId=e.projectId),e.navigation&&(o.navigation=e.navigation),e.worktree&&(o.worktree=e.worktree),o},Tt=e=>{let o={text:e.text.trim().slice(0,Oo)};return e.send&&(o.send=!0),o},ft=e=>e===null||!Number.isFinite(e)?null:Math.min(Co,Math.max(0,Math.round(e))),At=e=>Number.isFinite(e)?Math.min(Mo,Math.max(0,Math.ceil(e))):0;var Oe=e=>e.length>0&&e.length<=Ne&&!e.includes("\0")&&!e.includes("\\");var Le=e=>!e.startsWith("/")||e.includes("\0")||e.includes("\\")||e.includes("://")||e.length>yo?!1:!e.split("/").some(n=>n==="."||n===".."),hr=new Set(No),ht=e=>!!(e&&"status"in e&&hr.has(String(e.status))&&!("body"in e)),Ge=e=>!!(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Ot=e=>!!(e&&"content"in e&&String(e.content)===e.content),Rt=e=>!!(e&&"written"in e&&e.written===!0),mt=e=>!!(e&&"entries"in e&&Array.isArray(e.entries)),Or=new Set(Ao),gt=e=>!!(e&&"kind"in e&&"size"in e&&Or.has(String(e.kind))&&Number.isFinite(e.size)),xt=e=>!!(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Rr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),mr=e=>Object(e)===e?e:null,at=e=>String(e)===e&&e.length>0,gr=e=>{if(!at(e.id))return null;if(e.ok===!0){let o={channel:A,v:1,type:"result",id:e.id,ok:!0};return Object(e.payload)===e.payload&&(o.payload=e.payload),o}return e.ok===!1&&at(e.error)?{channel:A,v:1,type:"result",id:e.id,ok:!1,error:e.error,code:wo(at(e.code)?e.code:void 0)}:null},bt=e=>{let o=mr(e);return!o||o.channel!==A||o.v!==1?null:o.type==="result"?gr(o):!Rr.has(String(o.type))||Object(o.payload)!==o.payload?null:o};var Lo=e=>"key"in e&&"metaKey"in e&&"ctrlKey"in e,xr=e=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s",d=class extends Error{code;constructor(o,n){super(n),this.name="HostRequestError",this.code=o}},Go=()=>Promise.reject(new d("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),De=()=>Promise.reject(new d("BAD_PATH",`File path must be 1 to ${Ne} characters without NUL or backslash.`)),He=e=>{if(e!==void 0){if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new d("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0}},S=e=>(e.value+=1,`oc-${e.value}`),Mt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new d("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??(t=>t===o.parent),i=e.requestTimeoutMs??ut,a=new Set,T=new Set,h=new Set,_=new Set,u=new Set,g=new Set,ee=new Set,te=new Set,L=new Set,oe=new Set,$=new Set,J=new Set,W=[],de=null,pe=null,Se=new Set,Te=new Set,j=null,f=null,y=!1,w=new Map,P=new Map,C=new Map,Y=!1,E={value:0},p=null,re=null,me=!1,ge=!1,Wt=null,B=null,jt=t=>t?{sessionId:t.id,phase:t.busy?"started":"completed"}:null,V=t=>{o.parent.postMessage(t,"*")},zt=()=>{Y||o.parent===o||J.size===0||p?.features?.lateGenerateResults!==!0||V({channel:A,v:1,type:"generate-late-listen"})},x=(t,r)=>{for(let l of t)try{l(r)}catch(c){console.error(c)}},qt=t=>{if(!(t instanceof MessageEvent)||!n(t.source))return;let r=bt(t.data);if(!r)return;if(r.type==="workspace"){let c=P.get(r.payload.subscriptionId);c&&x([c],r.payload.snapshot);return}if(r.type==="shells"){let c=C.get(r.payload.subscriptionId);c&&x([c],r.payload.snapshot);return}if(r.type==="microphone-audio"){B?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let c=B;if(!c)return;B=null,c.release(),x(c.endedListeners,r.payload.reason);return}if(r.type==="ready"){p=r.payload,re=jt(r.payload.session),x(a,r.payload),x(T,r.payload.directory),x(h,r.payload.session),re&&x(_,re),x(u,r.payload.connection),x(g,r.payload.settings),x(ee,r.payload.item),r.payload.block&&x(te,r.payload.block),zt();return}if(r.type==="service-event"){x(L,r.payload);return}if(r.type==="generate-late"){J.size===0?W.push(r.payload):x(J,r.payload);return}if(r.type==="directory"){p&&(p={...p,directory:r.payload.directory}),x(T,r.payload.directory);return}if(r.type==="session"){p&&(p={...p,session:r.payload.session}),r.payload.session?re?.sessionId!==r.payload.session.id&&(re=jt(r.payload.session)):re=null,x(h,r.payload.session);return}if(r.type==="session-lifecycle"){re=r.payload,x(_,r.payload);return}if(r.type==="connection"){p&&(p={...p,connection:r.payload.connection}),x(u,r.payload.connection);return}if(r.type==="settings"){p&&(p={...p,settings:r.payload.settings}),x(g,r.payload.settings);return}if(r.type==="item"){p&&(p={...p,item:r.payload.item}),x(ee,r.payload.item);return}if(r.type==="status-control-event"){x(oe,r.payload);return}if(r.type==="popover-closed"){x($,r.payload);return}if(r.type==="action"){let c=m=>{Y||V({channel:A,v:1,type:"action-result",id:r.id,payload:m})},R=pe;if(!R){c({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>R(r.payload)).then(()=>c({ok:!0}),m=>{let b=(m instanceof Error?m.message:String(m)).trim();c({ok:!1,error:(b||"Action failed.").slice(0,xe)})});return}if(r.type==="file-open"){let c=r.payload;if(f&&_o(f,c))return;f=c,x(Se,r.payload);return}if(r.type==="file-saved"){x(Te,r.payload.version);return}if(r.type==="file-snapshot"){let c=b=>{Y||V({channel:A,v:1,type:"file-snapshot-result",id:r.id,payload:b})},R=b=>c({error:(b.trim()||"Could not read the edited file.").slice(0,xe)}),m=j;if(!m){R("This extension does not edit files.");return}Promise.resolve().then(()=>m(r.payload.purpose)).then(b=>{if(nt(b)>2e7){R(`The file is over ${2e7} ${"bytes"in b?"bytes":"characters"}.`);return}if(b.version.length>256){R(`The snapshot version is over ${256} characters.`);return}c({snapshot:"bytes"in b?{bytes:b.bytes,version:b.version}:{content:b.content,version:b.version}})},b=>R(b instanceof Error?b.message:String(b)));return}if(r.type==="resolve"){let c=m=>{V({channel:A,v:1,type:"resolve-result",id:r.id,payload:m})},R=de;if(!R){c({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>R(r.payload)).then(m=>c({item:m?he(m):null}),m=>{let b=(m instanceof Error?m.message:String(m)).trim();c({error:(b||"Command failed.").slice(0,xe)})});return}let l=w.get(r.id);if(l){if(clearTimeout(l.timer),w.delete(r.id),r.ok){l.resolve(r.payload);return}l.reject(new d(r.code,r.error))}};o.addEventListener("message",qt),V({channel:A,v:1,type:"hello"});let G=(t,r=i)=>Y||o.parent===o?Promise.reject(new d("HOST_UNAVAILABLE","No host frame. This page is not in an iframe.")):new Promise((l,c)=>{let R=setTimeout(()=>{w.delete(t.id),c(new d("HOST_TIMEOUT","Host did not answer in time."))},r);w.set(t.id,{resolve:l,reject:c,timer:R}),V(t)}),v=t=>G(t).then(()=>{}),M={channel:A,v:1},Ye=t=>{!Y&&o.parent!==o&&V(t)},Jt=()=>Ye({...M,type:"file-save"}),Qe=()=>{!Y&&o.parent!==o&&V({...M,type:"microphone-close",id:S(E)})},ur=async()=>{if(B)throw new d("HOST_REJECTED","The microphone is already open in this frame.");if(p?.features?.microphone!==!0)throw new d("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!="function")throw new d("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<8e3||r.sampleRate>192e3)throw r.close().catch(()=>{}),new d("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let l=r.state==="suspended"?r.resume().catch(()=>{}):void 0,c=no(Math.round(r.sampleRate/4)),R=r.createScriptProcessor(1024,1,1);R.onaudioprocess=z=>c.pull(z.outputBuffer.getChannelData(0));let m=r.createMediaStreamDestination();R.connect(m);let b=new Set,fe={queue:c,endedListeners:b,release:()=>{R.onaudioprocess=null,R.disconnect(),c.clear();for(let z of m.stream.getTracks())z.stop();r.close().catch(()=>{})}};B=fe;try{let z=await G({...M,type:"microphone-open",id:S(E),payload:{sampleRate:r.sampleRate}},12e4);if(!z||!("opened"in z)||z.opened!==!0)throw new d("HOST_REJECTED","Host did not open the microphone.");if(await l,B!==fe)throw new d("DISCONNECTED","The microphone closed while it was opening.")}catch(z){throw B===fe&&(B=null),fe.release(),Qe(),z}return{stream:m.stream,close:()=>{B===fe&&(B=null,fe.release(),Qe())},onEnded:z=>(b.add(z),()=>{b.delete(z)})}},Yt=t=>{!Lo(t)||!xr(t)||(t.preventDefault(),Jt())},Qt=t=>{!Lo(t)||t.key!=="Escape"||p?.surface!=="popover"||!p.popover||(t.preventDefault(),oo(p.popover.id,"escape").catch(()=>{}))},ke=()=>{let t=p?.surface==="popover"?p.popover:void 0;if(!t)return;let r=me||ge;Wt!==r&&(Wt=r,ro(t.id,r).catch(()=>{}))},Ie=()=>{p?.surface!=="popover"||me||(me=!0,ke())},Zt=t=>{p?.surface!=="popover"||t.relatedTarget!==null||!me||(me=!1,ke())},eo=()=>{p?.surface!=="popover"||ge||(ge=!0,ke())},to=()=>{p?.surface!=="popover"||!ge||(ge=!1,ke())},Q=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new d("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},Ze=async t=>{t.kind!=="projects"&&Q(t.projectId);let r=await G({...M,type:"workspace-read",id:S(E),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new d("HOST_REJECTED","Host did not return workspace data.");return r},et=async(t,r)=>{t.kind!=="projects"&&Q(t.projectId);let l=S(E);P.set(l,r);try{await v({...M,type:"workspace-subscribe",id:S(E),payload:{subscriptionId:l,query:t}})}catch(c){throw P.delete(l),Y||V({...M,type:"workspace-unsubscribe",id:S(E),payload:{subscriptionId:l}}),c}return()=>{!P.delete(l)||Y||V({...M,type:"workspace-unsubscribe",id:S(E),payload:{subscriptionId:l}})}},_r=async(t,r)=>{t.kind==="session"&&Q(t.sessionId),t.kind==="project"&&Q(t.projectId);let l=S(E);C.set(l,r);try{await v({...M,type:"shells-subscribe",id:S(E),payload:{subscriptionId:l,scope:t}})}catch(c){throw C.delete(l),Y||V({...M,type:"shells-unsubscribe",id:S(E),payload:{subscriptionId:l}}),c}return()=>{!C.delete(l)||Y||V({...M,type:"shells-unsubscribe",id:S(E),payload:{subscriptionId:l}})}},ye=async t=>{if("key"in t&&(t.key.length===0||t.key.length>128))throw new d("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!Ae(t.value))throw new d("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>65536)throw new d("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&p?.features?.deviceStorage!==!0)throw new d("UNSUPPORTED","This host does not support device storage.");let r=await G({...M,type:"storage",id:S(E),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new d("HOST_REJECTED","Host did not return storage data.");return r},oo=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):v({...M,type:"popover-close",id:S(E),payload:r?{id:t,reason:r}:{id:t}}),ro=(t,r)=>p?.features?.popovers!==!0&&!(p?.surface==="popover"&&p.popover?.id===t)?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):v({...M,type:"popover-anchor",id:S(E),payload:{id:t,active:r}});return o.addEventListener("keydown",Qt,!0),o.addEventListener("pointerover",Ie),o.addEventListener("pointermove",Ie),o.addEventListener("pointerout",Zt),o.addEventListener("focus",eo),o.addEventListener("blur",to),{onAction:t=>(pe=t,()=>{pe===t&&(pe=null)}),listProjects:async()=>{let t=await Ze({kind:"projects"});if(t.kind!=="projects")throw new d("HOST_REJECTED","Expected projects.");return t},listWorktrees:async t=>{let r=await Ze({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new d("HOST_REJECTED","Expected worktrees.");return r},listSessions:async t=>{let r=await Ze({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new d("HOST_REJECTED","Expected sessions.");return r},onProjects:t=>et({kind:"projects"},r=>{r.kind==="projects"&&t(r)}),onWorktrees:(t,r)=>et({kind:"worktrees",projectId:t},l=>{l.kind==="worktrees"&&r(l)}),onSessions:(t,r)=>et({kind:"sessions",projectId:t},l=>{l.kind==="sessions"&&r(l)}),onRunningShells:(t,r)=>_r(t,r),readShellOutput:async(t,r)=>{Q(t,128);let l=r?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new d("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let c=r?.tailBytes;if(c!==void 0&&(!Number.isInteger(c)||c<1||c>65536))throw new d("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${65536}.`);let m=await G({...M,type:"shell-output",id:S(E),payload:{shellId:t,cursor:l,tailBytes:c}});if(!m||typeof m.output!="string"||!Number.isFinite(m.cursor))throw new d("HOST_REJECTED","Host did not return shell output.");return m},stopShell:async t=>{if(Q(t,128),(await G({...M,type:"shell-stop",id:S(E),payload:{shellId:t}}))?.stopped!==!0)throw new d("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async t=>{Q(t),await v({...M,type:"open-session",id:S(E),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let l=He(r),c={op:"get",key:t};l&&(c.scope=l);let R=await ye(c);return R.op==="get"&&R.found?R.value:void 0},set:async(t,r,l)=>{let c=He(l),R={op:"set",key:t,value:r};c&&(R.scope=c),await ye(R)},delete:async(t,r)=>{let l=He(r),c={op:"delete",key:t};l&&(c.scope=l),await ye(c)},keys:async t=>{let r=He(t),l={op:"keys"};r&&(l.scope=r);let c=await ye(l);if(c.op!=="keys")throw new d("HOST_REJECTED","Expected storage keys.");return c.keys}},onReady:t=>(a.add(t),p&&t(p),()=>{a.delete(t)}),onDirectory:t=>(T.add(t),p&&t(p.directory),()=>{T.delete(t)}),onSession:t=>(h.add(t),p&&t(p.session),()=>{h.delete(t)}),onSessionLifecycle:t=>(_.add(t),re&&t(re),()=>{_.delete(t)}),onConnection:t=>(u.add(t),p&&t(p.connection),()=>{u.delete(t)}),onSettings:t=>(g.add(t),p&&t(p.settings),()=>{g.delete(t)}),onItem:t=>(ee.add(t),p&&t(p.item),()=>{ee.delete(t)}),onBlock:t=>(te.add(t),p?.block&&t(p.block),()=>{te.delete(t)}),onServiceEvent:t=>(L.add(t),()=>{L.delete(t)}),onStatusControl:t=>(oe.add(t),()=>{oe.delete(t)}),onPopoverClosed:t=>($.add(t),()=>{$.delete(t)}),setStatusControls:t=>p?.features?.statusControls!==!0?Promise.reject(new d("UNSUPPORTED","This host does not support status controls.")):lo(t)?v({...M,type:"status-controls",id:S(E),payload:{controls:t}}):Promise.reject(new d("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options.")),openPopover:t=>p?.features?.popovers!==!0?Promise.reject(new d("UNSUPPORTED","This host does not support popovers.")):it(t)?v({...M,type:"popover-open",id:S(E),payload:t}):Promise.reject(new d("HOST_REJECTED","Popover requests need bounded geometry and JSON data.")),closePopover:oo,setPopoverAnchorActive:ro,onResolve:t=>(de=t,()=>{de===t&&(de=null)}),toast:t=>{let r=t.message.trim();return!r||r.length>Me?Promise.reject(new d("HOST_REJECTED",`Toast message must contain 1 to ${Me} characters.`)):t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Ue)?Promise.reject(new d("HOST_REJECTED",`Toast copy text must contain 1 to ${Ue} characters.`)):v({channel:A,v:1,type:"toast",id:S(E),payload:{...t,message:r}})},openUrl:t=>v({channel:A,v:1,type:"open-url",id:S(E),payload:{url:t}}),openCommit:t=>pt(t)?v({channel:A,v:1,type:"open-commit",id:S(E),payload:{sha:t}}):Promise.reject(new d("HOST_REJECTED","Commit id must be 7 to 64 hex characters.")),answerBlock:t=>v({channel:A,v:1,type:"block-answer",id:S(E),payload:{text:t.trim().slice(0,ct)}}),openSurface:t=>v({channel:A,v:1,type:"open-surface",id:S(E),payload:{surfaceId:t}}),writeClipboard:t=>v({channel:A,v:1,type:"clipboard-write",id:S(E),payload:{text:t}}),compose:t=>v({channel:A,v:1,type:"compose",id:S(E),payload:t}),attach:t=>v({channel:A,v:1,type:"attach",id:S(E),payload:he(t)}),startSession:async t=>{t.projectId!==void 0&&Q(t.projectId);let r=t.worktree;r&&r!==!0&&(r.kind==="existing"?Q(r.directory):(r.name!==void 0&&Q(r.name,200),r.baseBranch!==void 0&&Q(r.baseBranch,200)));let l=await G({channel:A,v:1,type:"start-session",id:S(E),payload:St(t)},e.requestTimeoutMs??18e4);if(!lt(l))throw new d("HOST_REJECTED","Host did not return a session.");return l},prompt:t=>G({channel:A,v:1,type:"prompt",id:S(E),payload:Tt(t)}).then(r=>{if(!dt(r))throw new d("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:t=>v({channel:A,v:1,type:"session-link",id:S(E),payload:he(t)}),close:()=>v({channel:A,v:1,type:"close",id:S(E)}),oauthStart:()=>v({channel:A,v:1,type:"oauth-start",id:S(E)}),oauthDisconnect:()=>v({channel:A,v:1,type:"oauth-disconnect",id:S(E)}),request:t=>(Le(t.path)?G({channel:A,v:1,type:"request",id:S(E),payload:t}):Go()).then(r=>{if(!Ge(r))throw new d("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:t=>(Le(t.path)?G({channel:A,v:1,type:"service-request",id:S(E),payload:t}):Go()).then(r=>{if(!Ge(r))throw new d("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>G({channel:A,v:1,type:"service-status",id:S(E)}).then(t=>{if(!ht(t))throw new d("HOST_REJECTED","Host did not return service status.");return t}),readFile:t=>(Oe(t)?G({channel:A,v:1,type:"file-read",id:S(E),payload:{path:t}}):De()).then(r=>{if(!Ot(r))throw new d("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>Oe(t)?r.length>ve?Promise.reject(new d("FILE_TOO_LARGE",`Content is over ${ve} characters.`)):G({channel:A,v:1,type:"file-write",id:S(E),payload:{path:t,content:r}}).then(l=>{if(!Rt(l))throw new d("HOST_REJECTED","Host did not confirm the write.");return l}):De(),listDir:t=>(Oe(t)?G({channel:A,v:1,type:"file-list",id:S(E),payload:{path:t}}):De()).then(r=>{if(!mt(r))throw new d("HOST_REJECTED","Host did not return directory entries.");return r}),stat:t=>(Oe(t)?G({channel:A,v:1,type:"file-stat",id:S(E),payload:{path:t}}):De()).then(r=>{if(!gt(r))throw new d("HOST_REJECTED","Host did not return file status.");return r}),generate:t=>{let r=t.prompt.trim(),l=t.system?.trim();if(r.length===0||r.length>we)return Promise.reject(new d("HOST_REJECTED",`Prompt must be 1 to ${we} characters.`));if(l!==void 0&&(l.length===0||l.length>Pe))return Promise.reject(new d("HOST_REJECTED",`System prompt must be 1 to ${Pe} characters.`));let c=t.maxOutputTokens===void 0?void 0:Math.min(_t,Math.max(1,Math.floor(t.maxOutputTokens)));if(c!==void 0&&!Number.isFinite(c))return Promise.reject(new d("HOST_REJECTED","maxOutputTokens must be a number."));let R={prompt:r};return l!==void 0&&(R.system=l),c!==void 0&&(R.maxOutputTokens=c),G({channel:A,v:1,type:"generate",id:S(E),payload:R},e.requestTimeoutMs??Et).then(m=>{if(!xt(m))throw new d("HOST_REJECTED","Host did not return generated text.");return m})},onLateGenerateResult:t=>{J.add(t);for(let r of W.splice(0))x([t],r);return zt(),()=>{J.delete(t)}},openMicrophone:ur,setBadge:t=>v({channel:A,v:1,type:"badge",id:S(E),payload:{count:ft(t)}}),setHeight:t=>v({channel:A,v:1,type:"resize",id:S(E),payload:{height:At(t)}}),onFileOpen:t=>(Se.add(t),y||(y=!0,o.addEventListener("keydown",Yt,!0)),f&&t(f),()=>{Se.delete(t)}),onFileSnapshot:t=>(j=t,()=>{j===t&&(j=null)}),onFileSaved:t=>(Te.add(t),()=>{Te.delete(t)}),reportFileChange:t=>Ye({...M,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Jt,reportFileUnsupported:()=>Ye({...M,type:"file-unsupported"}),dispose:()=>{for(let t of P.keys())V({...M,type:"workspace-unsubscribe",id:S(E),payload:{subscriptionId:t}});P.clear();for(let t of C.keys())V({...M,type:"shells-unsubscribe",id:S(E),payload:{subscriptionId:t}});C.clear(),B&&(Qe(),B.release(),B=null),Y=!0,de=null,pe=null,j=null,Se.clear(),Te.clear(),y&&o.removeEventListener("keydown",Yt,!0),o.removeEventListener("message",qt),o.removeEventListener("keydown",Qt,!0),o.removeEventListener("pointerover",Ie),o.removeEventListener("pointermove",Ie),o.removeEventListener("pointerout",Zt),o.removeEventListener("focus",eo),o.removeEventListener("blur",to);for(let t of w.values())clearTimeout(t.timer),t.reject(new d("HOST_UNAVAILABLE","Host client was disposed."));w.clear(),a.clear(),T.clear(),h.clear(),_.clear(),u.clear(),g.clear(),ee.clear(),te.clear(),L.clear(),oe.clear(),$.clear(),J.clear(),W.length=0}}};var Fo=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var kn=new Set(Fo);var br=10*6e4;var kr=10*6e4;var Ir=10*6e4;var yr=10*6e4;var Bo=["none","agent","user"];var yn=new Set(Bo);var Cr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Mr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Ko=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,i]of Cr)o.style.setProperty(n,e.tokens[i]);for(let[n,i,a]of Mr){let T=e.tokens[a]??"";o.style.setProperty(n,T),o.style.setProperty(i,T)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Ut=(e,o)=>{Ko(e.theme,o),o.dataset&&(o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode)};var Ur={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},k=(e,o)=>`var(--${e}, var(--oc-${Ur[e]}, ${o}))`,se=k("surface-background","transparent"),$e=k("surface-elevated","transparent"),Re=k("surface-elevated-foreground","inherit"),K=k("surface-foreground","inherit"),U=k("surface-muted-foreground","gray"),Nr=k("surface-muted","transparent"),ue=k("interactive-border","currentColor"),F=k("interactive-hover","transparent"),_e=k("interactive-active","transparent"),Nt=k("interactive-selection","transparent"),vt=k("interactive-selection-foreground","inherit"),ne=k("primary","currentColor"),wt=k("primary-text","inherit"),Pt=k("error-text","inherit"),vr=k("font-sans","inherit"),Lt=k("font-mono","monospace"),qo=k("radius","9px"),Gt=`calc(${qo} - 2px)`,Wo=`calc(${qo} - 4px)`,N=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,jo=`background-image: linear-gradient(${F}, ${F});`,Dt=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,Ht="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",zo="box-shadow: var(--oc-sdk-lit);",Xt=`inset 0 0.5px 0 0 ${N(K,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,wr=`
:root {
  --oc-sdk-edge: ${N(K,16)};
  --oc-sdk-field-bg: ${$e};
  --oc-sdk-raised-bg: ${se};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${N(K,14)};
  --oc-sdk-field-bg: ${N(se,50,$e)};
  --oc-sdk-raised-bg: ${$e};
  --oc-sdk-field-lift: ${Xt};
  --oc-sdk-raised-lift: ${Xt};
  --oc-sdk-lit: ${Xt};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Xe=e=>{let o=k(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${k(`${e}-text`,"inherit")}; }`},s=e=>`calc(${e}rem / 14)`,Pr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${s(8)}; height: ${s(32)}; padding: 0 ${s(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${s(4)}; height: ${s(24)}; padding: 0 ${s(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${s(14)}; height: ${s(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${s(32)}; padding: 0 ${s(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${s(8)} ${s(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${s(34)}; padding-right: ${s(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${s(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${s(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${s(24)}; height: ${s(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${s(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${s(2)}; min-width: ${s(160)}; max-width: calc(100vw - ${s(16)}); max-height: min(${s(320)}, calc(100vh - ${s(16)})); overflow: auto; padding: ${s(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${s(2)} ${s(2)} ${s(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${s(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${s(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${s(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${s(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${s(14)}; height: ${s(14)}; margin-top: ${s(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${s(36)}; height: ${s(20)}; --oc-sdk-thumb-travel: ${s(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${s(2)}; left: ${s(2)}; width: ${s(16)}; height: ${s(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${s(2)}; padding: ${s(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${s(1)} ${s(6)}; font-size: ${s(11)}; font-weight: 500; line-height: ${s(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${s(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${s(16)} ${s(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${s(4)}; padding: ${s(40)} ${s(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${s(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${s(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${s(16)}; height: ${s(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${s(12)}; height: ${s(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${s(12)}; padding: ${s(8)} ${s(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${s(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${s(8)}; width: 100%; margin: ${s(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${s(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${s(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${s(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${s(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${s(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${s(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${s(36)}; height: ${s(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${s(44)}; }
  .oc-sdk-check { min-height: ${s(36)}; padding: ${s(8)} 0; }
}
`,Jo=`${wr}
.oc-sdk { color: ${K}; font-family: ${vr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${jo} }
.oc-sdk-mono { font-family: ${Lt}; }
.oc-sdk-muted { color: ${U}; }
${Xe("success")}${Xe("warning")}${Xe("error")}${Xe("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ne}; --oc-sdk-tone-text: ${wt}; }

.oc-sdk-btn { border-radius: ${Gt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Wo}; }
.oc-sdk-btn[data-variant="default"] { color: ${wt}; background: ${N(ne,10,se)}; border-color: ${N(ne,12)}; ${zo} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${N(ne,16,se)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${N(ne,22,se)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${Nr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${_e}, ${_e}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Re}; ${Ht} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${_e}, ${_e}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${F}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${_e}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${k("status-error","red")}; color: ${Pt}; background: ${N("var(--oc-sdk-tone)",7,se)}; border-color: ${N("var(--oc-sdk-tone)",12)}; ${zo} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${N("var(--oc-sdk-tone)",9,se)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${N("var(--oc-sdk-tone)",11,se)}; box-shadow: none; }

.oc-sdk-field-note { color: ${U}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Pt}; }
.oc-sdk-input { border-radius: ${Gt}; background: var(--oc-sdk-field-bg); color: ${Re}; ${Dt("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${U}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Dt(N(K,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Dt(k("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Lt}; }

.oc-sdk-search-icon { color: ${U}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ne}; }
.oc-sdk-search-clear { border-radius: ${Wo}; color: ${U}; }
.oc-sdk-search-clear:hover { background: ${F}; color: ${K}; }

.oc-sdk-trigger { border-radius: ${Gt}; background: var(--oc-sdk-raised-bg); color: ${Re}; ${Ht} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${_e}, ${_e}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${U}; }
.oc-sdk-trigger-chevron { color: ${U}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Re}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${$e}; background-clip: padding-box; color: ${Re}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${F}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Nt}; color: ${vt}; }
.oc-sdk-option-check { color: ${K}; }
.oc-sdk-option[data-destructive="true"] { color: ${Pt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${N(k("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${U}; }
.oc-sdk-popup-empty { color: ${U}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${ue}; border-radius: 4px; color: ${K}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${N(K,60,ue)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${ue}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${se}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ne}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${jo} }
.oc-sdk-check-desc { color: ${U}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${N(K,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${U}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${K}; }
.oc-sdk-tab[aria-selected="true"] { color: ${vt}; background: ${Nt}; border-color: ${ue}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Re}; background: var(--oc-sdk-raised-bg); ${Ht} }
.oc-sdk-tab-count { color: ${U}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${N(K,6)}; color: ${U}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${N("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${F}; }
.oc-sdk-row[aria-selected="true"] { background: ${Nt}; color: ${vt}; }
.oc-sdk-row-lead { font-family: ${Lt}; color: ${U}; }
.oc-sdk-row-sub { color: ${U}; }
.oc-sdk-row-meta { color: ${U}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${U}; }

.oc-sdk-empty-body { color: ${U}; }

.oc-sdk-spinner { color: ${U}; }
.oc-sdk-spinner-ring { border-color: ${ue}; border-top-color: ${ne}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${N("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${U}; }

.oc-sdk-separator { color: ${U}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${N(ue,40)}; }

.oc-sdk-progress-label { color: ${U}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${N(K,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ne}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${k("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${k("success-text","inherit")}; }

.oc-sdk-text a { color: ${wt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${N(ue,60)}; }
`,D=`
${tt}
${Pr}
${Jo}`;var Yo="oc-sdk-ui-style";var H=e=>{let o=document.getElementById(Yo);if(o instanceof HTMLStyleElement){o.textContent!==e&&(o.textContent=e);return}ot(document);let n=document.createElement("style");n.id=Yo,n.textContent=e,document.head.appendChild(n)},X=(e,o)=>{let n=document.createElement(e);return o&&(n.className=o),n},ae=e=>{let o=X("button",e);return o.type="button",o},Z=(e,o)=>{let n=o??"";e.textContent!==n&&(e.textContent=n)};var Lr=()=>{let e=document.createElement("span");return e.className="oc-sdk-spinner-ring",e.setAttribute("aria-hidden","true"),e},Ee=(e,o)=>{H(D);let n=o,i=ae("oc-sdk oc-sdk-btn"),a=Lr(),T=document.createElement("span");i.append(T),e.append(i);let h=()=>{i.dataset.variant=n.variant??"default",i.dataset.size=n.size??"default",i.disabled=!!n.disabled||!!n.loading,i.dataset.loading=n.loading?"true":"false",i.setAttribute("aria-busy",n.loading?"true":"false"),n.loading&&a.parentNode!==i?i.prepend(a):!n.loading&&a.parentNode===i&&a.remove(),Z(T,n.label)},_=()=>{n.disabled||n.loading||n.onClick()};return i.addEventListener("click",_),h(),{update:u=>{n={...n,...u},h()},dispose:()=>{i.removeEventListener("click",_),i.remove()}}};var ce=class extends Error{code;conflicts;constructor(o,n,i){super(o),this.name="ServiceError",this.code=n,this.conflicts=i}},$r=e=>e==="enabled"||e==="disabled"||e==="mixed"||e==="conflict",Vr=e=>e==="both"||e==="duplicate"||e==="invalid"||e==="empty"||e==="read-error"||e==="manual"||e==="no-description",ie=(e,o="")=>typeof e=="string"?e:o,We=e=>typeof e=="string"&&e.length>0?e:null,je=e=>e===!0,er=e=>typeof e=="number"&&Number.isFinite(e)?e:0,Qo=e=>Array.isArray(e)?e.filter(o=>typeof o=="string"):[],$t=e=>{if(!e||typeof e!="object")return null;let o=e;return!Vr(o.kind)||typeof o.skillId!="string"?null:{kind:o.kind,skillId:o.skillId,message:ie(o.message,"Conflict"),suggestion:We(o.suggestion),activePath:We(o.activePath),disabledPath:We(o.disabledPath),blocking:je(o.blocking)}},Fr=e=>{if(!e||typeof e!="object")return null;let o=e;return typeof o.id!="string"||!o.id||!$r(o.state)?null:{key:ie(o.key,o.id),id:o.id,scope:o.scope==="project"?"project":"global",sourceId:ie(o.sourceId,"opencode-global"),rootPath:ie(o.rootPath),name:ie(o.name,o.id),description:ie(o.description),state:o.state,advertised:je(o.advertised),autoInvokeOff:je(o.autoInvokeOff),activePaths:Qo(o.activePaths),disabledPaths:Qo(o.disabledPaths),conflicts:Array.isArray(o.conflicts)?o.conflicts.map($t).filter(n=>n!==null):[],warnings:Array.isArray(o.warnings)?o.warnings.filter(n=>typeof n=="string"):[],estimatedTokens:er(o.estimatedTokens),...o.duplicateResolution&&typeof o.duplicateResolution=="object"?{duplicateResolution:(()=>{let n=o.duplicateResolution;return{status:n.status==="highest-scanned"||n.status==="shadowed"?n.status:"unknown",winningPath:We(n.winningPath)}})()}:{}}},Zo=e=>{if(!e||typeof e!="object")throw new ce("The service returned invalid skill directory information.","parse",[]);let o=e;return{sourceId:ie(o.sourceId,"opencode-global"),scope:o.scope==="project"?"project":"global",label:ie(o.label,"Skill directory"),path:ie(o.path),exists:je(o.exists),error:typeof o.error=="string"?o.error:null}},Vt=e=>{if(!e||typeof e!="object")throw new ce("The service returned data in an unexpected format.","parse",[]);let o=e;if(!Array.isArray(o.skills))throw new ce("The service returned data in an unexpected format.","parse",[]);let n=o.skills.map(Fr).filter(_=>_!==null),i=Array.isArray(o.conflicts)?o.conflicts.map($t).filter(_=>_!==null):n.flatMap(_=>_.conflicts),a=i.filter(_=>_.blocking).length,T={total:n.length,advertised:n.filter(_=>_.advertised).length,disabled:n.filter(_=>_.state==="disabled").length,blockingConflicts:a,warnings:i.length-a,estimatedTokens:n.reduce((_,u)=>_+u.estimatedTokens,0)},h=Array.isArray(o.roots)?o.roots.map(Zo):o.root?[Zo(o.root)]:[];return{skills:n,conflicts:i,summary:T,root:h[0]??{sourceId:"opencode-global",scope:"global",label:"Skill directory",path:"",exists:!1,error:null},roots:h,projectDirectory:typeof o.projectDirectory=="string"?o.projectDirectory:null,scannedAt:er(o.scannedAt)}},ze=async(e,o,n,i,a)=>{let T=await e.serviceRequest({method:o,path:n,...a?{query:a}:{},...i===void 0?{}:{body:JSON.stringify(i)}}),h;try{h=JSON.parse(T.body)}catch{throw new ce("The service returned unrecognized data. Try again.","parse",[])}if(T.status>=400){let _=h&&typeof h=="object"?h:{},u=typeof _.error=="string"?_.error:`Request failed (${T.status})`,g=typeof _.code=="string"?_.code:null,ee=Array.isArray(_.conflicts)?_.conflicts.map($t).filter(te=>te!==null):[];throw new ce(u,g,ee)}return h},qe=e=>e instanceof d?e.code==="NO_SERVICE"?'Allow "Skills" to run its local service in Settings \u2192 Extensions.':e.code==="SERVICE_FAILED"?"The local service is not ready. Reload the extension and try again.":e.code==="DISABLED"?"The Skills extension is disabled. Enable it in extension settings.":e.code==="HOST_TIMEOUT"?"The local service timed out. Try again.":"Cannot connect to the local service. Check extension permissions.":e instanceof ce||e instanceof Error?e.message:"The operation failed. Try again.",tr=e=>{let o=e&&typeof e=="object"?e.changed:void 0;return Array.isArray(o)?o.filter(n=>typeof n=="string"):null},Br=e=>{let o=2166136261;for(let n=0;n<e.length;n+=1)o^=e.charCodeAt(n),o=Math.imul(o,16777619);return(o>>>0).toString(16).padStart(8,"0")},Ft=(e,o)=>`${e}:${o?Br(o):"none"}`,Bt=async(e,o)=>{try{let n=await e.storage.get(Ft("pins",o));return new Set(Array.isArray(n)?n.filter(i=>typeof i=="string"):[])}catch{return new Set}};var Kr=(e,o,n)=>Math.max(1,Math.ceil((e.length+o.length+n.length)/4)+8),rr=e=>e.autoInvokeOff?0:e.estimatedTokens||Kr(e.name,e.id,e.description),or=e=>e.split(/[;\n]/).map(o=>o.trim()).filter(Boolean).map(o=>{let n=/^(\S+)\s*(?:\((.*)\)|[-–—]\s*(.*))?$/.exec(o);return n?{ref:n[1]??o,reason:(n[2]??n[3]??"").trim()}:{ref:o,reason:""}}),Wr=(e,o)=>{let n=e.find(a=>a.key===o);if(n)return n;let i=e.filter(a=>a.id===o);return i.length===1?i[0]??null:null},nr=(e,o,n,i)=>{let a=[],T=[],h=new Set,_=[...or(o).map(u=>({...u,enable:!0})),...or(n).map(u=>({...u,enable:!1}))];for(let u of _){let g=Wr(e,u.ref);if(!g){T.push({ref:u.ref,why:"unknown or ambiguous skill"});continue}if(h.has(g.key)){T.push({ref:u.ref,why:"listed twice"});continue}if(h.add(g.key),g.state==="mixed"||g.state==="conflict"){T.push({ref:u.ref,why:"needs attention in Skills Manager"});continue}if(g.state!==(u.enable?"enabled":"disabled")){if(!u.enable&&i.has(g.key)){T.push({ref:u.ref,why:"pinned"});continue}a.push({skill:g,enable:u.enable,reason:u.reason,tokens:rr(g)})}}return{changes:a,skipped:T}};var sr=(e,o,n)=>{let i=["Skills Manager catalog. Decide which skills the task below needs and reply with a SkillPlan block:",'SkillPlan("<enable>", "<disable>", "<one-line summary>") where each list is "key (short reason); key (reason)".',"List only changes. Never disable pinned skills. Prefer disabling skills unrelated to the task to save tokens.","Changes take effect in the next session.",`Task: ${n.trim()||"(not given: judge from this conversation and project)"}`,"","key | state | tokens | pinned | description"].join(`
`),a=e.map(u=>({prefix:`${u.key} | ${u.state} | ${rr(u)} | ${o.has(u.key)?"yes":"no"} | `,description:u.description.replace(/\s+/g," ").trim()})),T=i.length+a.reduce((u,g)=>u+g.prefix.length+1,1),h=a.length?Math.max(0,Math.floor((15500-T)/a.length)):0,_=a.map(u=>u.prefix+(u.description.length>h?`${u.description.slice(0,Math.max(0,h-1))}\u2026`:u.description));return`${i}
${_.join(`
`)}`};var ir=`:root {
  --ext-bg: transparent;
}
html, body {
  margin: 0;
  background: transparent;
}
.sp {
  display: grid;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid var(--oc-border);
  border-radius: var(--oc-radius, 8px);
  color: var(--oc-fg);
  font-size: 13px;
  line-height: 1.5;
}
.sp p { margin: 0; }
.sp-head {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.sp-total {
  margin-left: auto;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.sp-total[data-tone="success"] { color: var(--oc-success-text, var(--oc-success)); }
.sp-total[data-tone="warning"] { color: var(--oc-warning-text, var(--oc-warning)); }
.sp-muted { color: var(--oc-muted); font-size: 12px; }
.sp-error { color: var(--oc-error); font-size: 12px; }
.sp-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 2px;
}
.sp-label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 3px 0;
  cursor: pointer;
}
.sp-label input { margin-top: 3px; accent-color: var(--oc-primary); }
.sp-text {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 6px;
  min-width: 0;
}
.sp-action {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
}
.sp-item[data-action="disable"] .sp-action { color: var(--oc-muted); }
.sp-item[data-action="enable"] .sp-action { color: var(--oc-primary); }
.sp-name { font-weight: 600; }
.sp-tok { color: var(--oc-muted); font-size: 11px; font-variant-numeric: tabular-nums; }
.sp-reason { flex-basis: 100%; color: var(--oc-muted); font-size: 12px; }
.sp-skipped { color: var(--oc-muted); font-size: 12px; }
.sp-skipped summary { cursor: pointer; }
.sp-skipped ul { margin: 4px 0 0; padding-left: 18px; }
.sp-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.sp-actions {
  margin-left: auto;
  display: flex;
  gap: 6px;
}
`;var ar=`/* Shared foundation for OpenChamber extensions. Colors and fonts belong to the host. */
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
`;var q=Mt({requestTimeoutMs:3e4}),le=null,dr=new Promise(e=>{q.onReady(o=>{Ut(o,document.documentElement),le=o.directory??null,e()})}),pr=async()=>Vt(await ze(q,"GET","/skills",void 0,le?{directory:le}:void 0));q.onResolve(async({command:e,args:o})=>{if(e!=="skill-plan")return null;await dr;let[n,i]=await Promise.all([pr(),Bt(q,le)]);return{providerId:"skills-manager",id:`catalog-${n.scannedAt||Date.now()}`,title:`Skill catalog \xB7 ${n.skills.length} skills`,url:"",text:sr(n.skills,i,o)}});var I=(e,o="",n)=>{let i=document.createElement(e);return i.className=o,n!==void 0&&(i.textContent=n),i},cr=document.querySelector("#root"),Je=()=>void q.setHeight(Math.ceil(document.documentElement.scrollHeight)).catch(()=>{}),Kt=e=>Ft("plan",`${le??""}
${e.args.enable??""}
${e.args.disable??""}`),lr=!1,qr=async e=>{if(!cr||lr)return;lr=!0,await dr;let o=document.createElement("style");o.textContent=ar+ir,document.head.append(o);let n=I("section","sp");cr.replaceChildren(n),n.append(I("p","sp-muted","Reading skills\u2026")),Je();let i,a;try{let[f,y]=await Promise.all([pr(),Bt(q,le)]);a=f,i=nr(a.skills,e.args.enable??"",e.args.disable??"",y)}catch(f){n.replaceChildren(I("p","sp-error",qe(f))),Je();return}let T=await q.storage.get(Kt(e)).catch(()=>{});n.replaceChildren();let h=I("div","sp-head");h.append(I("strong","","Skill plan"));let _=I("span","sp-total");h.append(_),n.append(h),e.args.why?.trim()&&n.append(I("p","sp-muted",e.args.why.trim()));let u=new Set(i.changes.map(f=>f.skill.key)),g=I("ul","sp-list"),ee=()=>{let f=i.changes.reduce((y,w)=>y+(u.has(w.skill.key)?w.enable?w.tokens:-w.tokens:0),0);_.textContent=`${f<=0?"\u2212":"+"}${Math.abs(f).toLocaleString("en")} tok per request`,_.dataset.tone=f<=0?"success":"warning"};for(let f of i.changes){let y=I("li","sp-item"),w=I("label","sp-label"),P=I("input");P.type="checkbox",P.checked=!0,P.disabled=!!T,P.addEventListener("change",()=>{P.checked?u.add(f.skill.key):u.delete(f.skill.key),ee(),j()});let C=I("span","sp-text");C.append(I("span","sp-action",f.enable?"Enable":"Disable"),I("span","sp-name",f.skill.name),I("span","sp-tok",`${f.enable?"+":"\u2212"}${f.tokens} tok`)),f.reason&&C.append(I("span","sp-reason",f.reason)),C.title=f.skill.key,w.append(P,C),y.dataset.action=f.enable?"enable":"disable",y.append(w),g.append(y)}if(i.changes.length?n.append(g):n.append(I("p","sp-muted","Nothing to change: the skills are already as proposed.")),i.skipped.length){let f=I("details","sp-skipped");f.append(I("summary","",`Skipped ${i.skipped.length}`));let y=I("ul","");for(let w of i.skipped)y.append(I("li","",`${w.ref}: ${w.why}`));f.append(y),f.addEventListener("toggle",Je),n.append(f)}let te=I("div","sp-footer"),L=I("span","sp-muted"),oe=I("div","sp-actions");te.append(L,oe),n.append(te);let $=!1,J=!1,W=typeof T=="string"?T:null,de=async()=>{let f=i.changes.filter(y=>u.has(y.skill.key));if(!($||W||!f.length)){$=!0,L.className="sp-muted",j();try{let y=f.filter(C=>C.enable),w=f.filter(C=>!C.enable),P=await ze(q,"POST","/skills/batch",{directory:le??void 0,enable:y.map(C=>C.skill.key),disable:w.map(C=>C.skill.key),expectedPaths:[...y.flatMap(C=>C.skill.disabledPaths),...w.flatMap(C=>C.skill.activePaths)]});a=Vt(P),W=`Applied ${(tr(P)??[]).length} change(s). They take effect in the next session.`,q.storage.set(Kt(e),W).catch(()=>{}),J=!!P.undoAvailable}catch(y){L.textContent=qe(y),L.className="sp-error"}finally{$=!1,j()}}},pe=async()=>{if(!$){$=!0,L.className="sp-muted",j();try{await ze(q,"POST","/skills/undo",{directory:le??void 0}),W=null,J=!1,q.storage.delete(Kt(e)).catch(()=>{});for(let f of g.querySelectorAll("input"))f.disabled=!1}catch(f){L.textContent=qe(f),L.className="sp-error"}finally{$=!1,j()}}},Se=Ee(oe,{label:"Apply",size:"sm",onClick:()=>void de()}),Te=Ee(oe,{label:"Undo",variant:"outline",size:"sm",onClick:()=>void pe()});function j(){if(W){L.textContent=W,L.className="sp-muted";for(let y of g.querySelectorAll("input"))y.disabled=!0}else L.className!=="sp-error"&&(L.textContent=`${u.size} of ${i.changes.length} selected`);Se.update({disabled:$||!!W||u.size===0,loading:$&&!W}),Te.update({disabled:$||!J});let f=oe.lastElementChild;f&&(f.hidden=!J),Je()}ee(),j()};q.onBlock(e=>{e.name==="SkillPlan"&&qr(e)});})();
