"use strict";(()=>{var Ih={leg:40,web:5,width:30,reach:26,railBore:5.5,postBore:8.5,railAcross:10,postAcross:20};function Mc(i,t){return{rail:i,post:t,slots:[i===20?"6":"8\u201310",t===20?"6":"8\u201310"],provisional:!0,connects:"square end to side; one slot on each member",consumes:["corner","rail-nut","post-nut","rail-screw","post-screw"],loose:["nut translates along slot","corner pivots about loose screw"],tight:[],entry:{slide:"feed from open end",hammer:"drop in locally; turn not verified"},tighten:"square frame; hex key on both legs",cut:"butt to face; net length, no deduction",keyReach:60}}var _e="mixed.seat.U38.v1",qn="geometry: nominal; hardware: verify on stock; load: unrated",be={[_e]:{rail:20,post:40,provisional:!0,status:qn,slots:["rail-s underside (6.4 mm mouth)","rail-l vertical face (10.2 mm mouth)"],connects:"Horizontal flush 20 end on a vertical 40 post; support from below",material:"EN AW-6082 T6 aluminium",angle:{width:38,down:60,out:40,web:5,root:5,postBore:9,postDrops:[24,48],railBore:5.5,reach:26,ledge:[-10,10]},interfaces:["2 \xD7 M8\xD716 through \xD89 to M8 sliders","1 \xD7 M5\xD710 through covered \xD85.5 to M5 hammer"],consumes:["corner","rail-nut","post-nut","rail-screw","post-screw","post-nut-low","post-screw-low"],parts:["U38-v1","hammer-s","slider","bolt-s","bolt-l","slider","bolt-l"],preload:[{role:"post-nut-low",part:"slider",host:"post",from:"top",orientation:"rib out"},{role:"post-nut",part:"slider",host:"post",from:"top",orientation:"rib out"},{role:"rail-nut",part:"hammer-s",host:"rail",from:"positive end",orientation:"crossways, boss down"}],verify:"Fit unverified: check end margins, threads, lift, tools, hands, surrounding hardware and clamp schedule on stock. No physical release.",loose:["Each free nut slides along its slot","M8 pair: vertical travel, spin limited by spacing","Supported rail: slide and yaw until restrained"],tight:[],tighten:"Brace and square; alternate M8s then M5. Placement by friction, no slip or moment rating.",cut:"Square butt to post face; no deduction",entry:{slide:"End-feed two M8 sliders from above, lower first. Feed M5 hammer crossways from rail end; no turn.",hammer:"Forbidden"},keyReach:170},large:Mc(40,40),mixed:{...Mc(20,40),angle:Ih,material:"aluminium",interfaces:["M5 through 5.5 into slot-6 hammer nut","M8 through 8.5 into large-slot hammer nut"],budget:["Al 40x40x5 offset","M5 hammer?","M8 hammer?","M5 screw?","M8 screw?"],verify:"Test both hands; end-feed hammer nuts unless face turn confirmed; check reach and clamp."},small:Mc(20,20)},Yr={attach:{connects:"11.7 plain bore to M12 centre",consumes:["castor","M12 through bolt; length unknown"],loose:["rotate about bolt"],tight:["swivel","wheel roll unless braked"],entry:"bolt through kingpin; verify head access",cut:"none",provisional:!0},support:{connects:"lower end to floor datum; receiver unknown",consumes:["unresolved foot assembly"],loose:["height allowance"],tight:["retention unknown"],entry:"before standing post; verify mount",cut:"subtract support from overall height",provisional:!0}};var Zt=class extends Error{code;ids;actions;constructor(t,e,n=[],s=[]){super(e),this.code=t,this.ids=n,this.actions=s}};var Gt=[0,1,2];function te(i,t,e="INVALID_COMMAND",n=[]){if(!i)throw new Zt(e,t,n)}function An(i){return Gt.map(t=>i.axis===t?i.length:i.width)}function se(i,t){return i.at[t]+An(i)[t]}function Fn(i,t,e){let n=Gt.map(C=>t.at[C]+An(t)[C]/2),s=t.axis,r=e.axis,o=i.start?1:-1,a=i.side;n[s]=i.start?t.at[s]:se(t,s),n[r]=a>0?se(t,r):t.at[r];let l=(C,v)=>{let E=[...n];return E[s]+=o*C,E[r]+=a*v,E},c=be[i.recipe].keyReach,d=Gt.find(C=>C!==s&&C!==r),h=e.at[d]+e.width/2-n[d],u=(s+1)%3===r?1:-1,f=h*u*o*a>0?"A":"B",m=i.recipe===_e;m&&(n[s]=i.start?se(e,s):e.at[s],n[d]=e.at[d]+20-Math.sign(h)*10);let x=m?be[_e].angle.reach:i.recipe==="mixed"?be.mixed.angle.reach:15,A=(C,v)=>{let E=l(C,v);return E[d]=e.at[d]+e.width/2,E},p=(C=0)=>l(x,C),_=(C=0,v=0)=>A(C,m?be[_e].angle.postDrops[v]:x),b=[0,0,0];b[s]=o;let y=m?{heel:A(0,0),n:b,sign:Math.sign(-h*o*(s===0?1:-1)),M5:p(),M8:[_(),_(0,1)]}:void 0;function w(C){function v(E,B,R){return Gt.every(I=>I===B?Math.max(E[I],E[I]+R)>C.at[I]+1e-7&&Math.min(E[I],E[I]+R)<se(C,I)-1e-7:E[I]>=C.at[I]&&E[I]<=se(C,I))}return v(p(),r,a*c)||v(_(),s,o*c)}let M=[];if(i.recipe==="mixed"){let{leg:C,web:v,width:E,railAcross:B}=be.mixed.angle,R=Math.sign(h);for(let[I,z]of[[C,v],[v,C]]){let L=l(0,0),F=l(I,z);L[d]-=R*B,F[d]=L[d]+R*E,M.push([L,F])}}return{shift:l,blocked:w,railFix:p,postFix:_,hand:f,webs:M,seat:y}}function Sc(i,t,e,n,s,r=1e-7){let o=Gt.every(a=>{if(a===t.axis)return e[a]>t.at[a]+1e-7&&e[a]<se(t,a)-1e-7;let l=a===n?s>0?t.width:0:t.width/2;return Math.abs(e[a]-t.at[a]-l)<r});te(o,`${i}: fixing outside slot on ${t.id}`,"OUTSIDE_SLOT",[i,t.id])}var Vi={"rail-s":{name:"20 mm square rail",dim:{width:20,height:20,slot_width:6,slot_opening:6.4,core_bore:5,throat_depth:1.6,undercut_width:13.6,slot_depth:6}},"rail-l":{name:"40 mm square rail",dim:{width:40,height:40,slot_width:10,slot_opening:10.2,core_bore:9,throat_depth:4.5,undercut_width:21.6,slot_depth:13.2}},angle:{name:"Slotted corner bracket",dim:{width:17,leg:20,slot_width:5.5,slot_length:11.5,wall:3.5,slot_centre:11.3,tab_width:5.5,tab_height:1.1}},shield:{name:"Curved bracket cover",dim:{width:17,installed_leg_envelope:24,chord:33.9,rise:5.2,wall:1.4,clip_outer_span:13.7}},washer:{name:"Flat washer",dim:{OD:10,ID:5.3,thickness:1}},"bolt-s":{name:"M5 socket screw",dim:{major:5,under_head:10,head_diameter:8.5,head_height:5,hex_AF:4}},"bolt-l":{name:"M8 socket screw",dim:{major:8,under_head:16,head_diameter:13,head_height:8,hex_AF:6}},"hammer-s":{name:"K6 serrated nut",dim:{length:11.4,width:5.7,height:4.1,boss_height:1.1,boss_width:5.8,minor_bore:4.2}},"hammer-l":{name:"K10 serrated nut",dim:{length:19,width:10,height:8.5,boss_height:2.5,boss_width:9.8,minor_bore:6.8}},slider:{name:"K10 sliding nut",dim:{width:19.4,length:20,height:10.5,rib:9.7,rib_height:4,minor_bore:6.8}},shoe:{name:"Foot or caster plate",dim:{width:40,length:80,thickness:15,pitch:40,counterbore:16,through:9,counterbore_depth:9,centre_minor:10}},"pad-s":{name:"Metal levelling foot",dim:{base_diameter:40,total_height:80,nominal_stem:50,major:6,neck_height:24,stud_major:5.8}},"pad-l":{name:"Flared levelling foot",dim:{base_diameter:60,major:10,total_height:98,neck_height:34,stud_major:9.8}},castor:{name:"Braked twin caster",dim:{wheel_diameter:75,mount_height:100,mount_hole:11.7,tread_width:22,trail:28,tread_gap:3,bearing_ring:26.7,top_plate:57,swivel_offset:30,wheel_dia:75,overall_width:75,swing_radius:100}}};var Ff={"rail-s":[{kind:"slot",width:"6"},{kind:"end",width:20,core:Vi["rail-s"].dim.core_bore,tapped:!1}],"rail-l":[{kind:"slot",width:"8\u201310"},{kind:"end",width:40,core:Vi["rail-l"].dim.core_bore,tapped:!1}],angle:[{kind:"slotted leg",verified:!1}],shield:[{kind:"clip",verified:!1}],washer:[{kind:"plain",diameter:Vi.washer.dim.ID}],"bolt-s":[{kind:"male",thread:"M5"}],"bolt-l":[{kind:"male",thread:"M8"}],"hammer-s":[{kind:"nut",width:"6"},{kind:"female",thread:"M5",nominalOnly:!0}],"hammer-l":[{kind:"nut",width:"8\u201310"},{kind:"female",thread:"M8",nominalOnly:!0}],slider:[{kind:"nut",width:"8\u201310"},{kind:"female",thread:"M8",nominalOnly:!0}],shoe:[{kind:"female",thread:"M12"},{kind:"plain",diameter:Vi.shoe.dim.through}],"pad-s":[{kind:"male",thread:"M6"}],"pad-l":[{kind:"male",thread:"M10"}],castor:[{kind:"plain",diameter:11.7,accepts:"M12"}]},Ce=Object.fromEntries(Object.keys(Vi).map(i=>[i,{...Vi[i],ports:Ff[i],provisional:!0,...i==="castor"?{brake:"wheels only"}:{}}]));function Lh(i){let t=Ce.shoe.ports[0],e=Ce.castor.ports[0];return i==="shoe"&&t.kind==="female"&&e.kind==="plain"&&e.accepts===t.thread?[{part:"castor",provisional:Ce.castor.provisional}]:[]}var Ec={version:1,provisional:!0,history:[]};function Zs(i){te(Array.isArray(i)&&i.length===3&&Gt.every(t=>Number.isFinite(i[t])),"invalid position")}function qr(i){te(Number.isFinite(i)&&i>0,"invalid length")}function On(i){let t=i*10;return te(Number.isSafeInteger(t)&&t/10===i,"length and kerf require 0.1 mm increments"),t}function Un(i,t){let e=["op",...t.split(" ")];["bar","board","plate","attach"].includes(i.op)&&"provisional"in i&&(te(i.provisional===!0,"provisional only"),e.push("provisional")),te(Object.keys(i).length===e.length&&e.every(n=>Object.hasOwn(i,n)),"invalid command fields")}function on(i){te(i?.version===1&&Array.isArray(i.history)&&Object.keys(i).length===("provisional"in i?3:2)&&(!("provisional"in i)||i.provisional===!0),"invalid design");let t=[],e=[],n=[],s=[],r=[],o=[];function a(h){let u=t.find(C=>C.id===h.rail),f=t.find(C=>C.id===h.post);te(u&&f,"missing joint member "+h.id,"MISSING_MEMBER",[h.id,h.rail,h.post]),te(typeof h.recipe=="string"&&Object.hasOwn(be,h.recipe),"invalid recipe");let m=be[h.recipe];te(m&&m.rail===u.width&&m.post===f.width&&u.axis!==f.axis,"wrong interfaces "+h.id,"WRONG_INTERFACE",[h.id,h.rail,h.post]);let x=h.recipe===_e,A=`U38 ${h.id} (${u.id} / ${f.id})`,p=x?.010000001:1e-7;x&&(te(f.axis===2&&u.axis!==2,A+": vertical post and horizontal rail required","WRONG_INTERFACE",[h.id,h.rail,h.post]),te(u.at[2]-60>=f.at[2]-1e-7&&se(u,2)<=se(f,2)+1e-7,A+": post must cover the full 60 mm seat and rail","WRONG_INTERFACE",[h.id,h.rail,h.post]),te(u.length>=28.85,A+": M5 footprint outside rail","OUTSIDE_SLOT",[h.id,h.rail,h.post]));let _=u.axis,b=Math.abs(u.at[_]-se(f,_))<p;te((b||Math.abs(se(u,_)-f.at[_])<p)&&Gt.every(C=>C===_||u.at[C]>=f.at[C]-p&&se(u,C)<=se(f,C)+p),"no full butt contact "+(x?A:h.id),"NO_CONTACT",[h.id,h.rail,h.post]);let y=Gt.find(C=>C!==_&&C!==f.axis),w=Math.abs(u.at[y]+u.width/2-f.at[y]-f.width/2);(h.recipe==="mixed"||h.recipe===_e)&&te(Math.abs(w-10)<p,(x?A+": ":"")+"flush offset must be 10 mm","WRONG_OFFSET",[h.id,h.rail,h.post]);let M=Fn({...h,start:b},u,f);Sc(h.id,u,M.railFix(),f.axis,h.side,p);for(let C of M.seat?.M8??[M.postFix()])Sc(h.id,f,C,u.axis,b?1:-1);return{start:b,offset:w,...M.seat?{seat:M.seat}:{}}}let l=3;for(let h of structuredClone(i.history).flat()){if(te(h&&typeof h=="object","invalid command"),h.op==="kerf"){Un(h,"mm"),te(Number.isFinite(h.mm)&&h.mm>=0,"invalid kerf"),On(h.mm),l=h.mm;continue}te(typeof h.op=="string"&&["bar","move","resize","delete","joint","plate","attach","board","support"].includes(h.op),"unknown command"),te(typeof h.id=="string"&&/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(h.id),"invalid id");let u=t.find(f=>f.id===h.id);if(["move","resize","delete"].includes(h.op)||te(![...t,...o,...n,...e,...r,...s].some(f=>f.id===h.id),"duplicate id"),h.op==="plate"){Un(h,"id at"),Zs(h.at),n.push(h);continue}if(h.op==="board"){Un(h,"id at size"),Zs(h.at),Zs(h.size),h.size.forEach(qr),e.push(h);continue}if(h.op==="attach"){Un(h,"id host part"),te(n.some(f=>f.id===h.host)&&Lh("shoe").some(f=>f.part===h.part),"part not offered"),te(!s.some(f=>f.host===h.host),"centre occupied"),s.push(h);continue}if(h.op==="support"){Un(h,"id host height provisional"),te(h.provisional===!0,"provisional only"),qr(h.height),te(t.some(f=>f.id===h.host&&f.axis===2),"missing vertical host"),te(!r.some(f=>f.host===h.host),"foot occupied"),r.push(h);continue}if(h.op==="joint"){h.recipe===_e&&(te(h.entry==="slide"&&h.side===-1,`U38 ${h.id}: underside and end feed only`,"WRONG_INTERFACE",[h.id,h.rail,h.post]),te(!("status"in h)||h.status===qn,"invalid provisional status")),Un(h,"id rail post recipe entry side provisional"+(h.recipe===_e&&"status"in h?" status":"")),te(h.provisional===!0,"provisional only"),te(h.entry==="slide"||h.entry==="hammer","invalid entry"),te(h.side===1||h.side===-1,"invalid side"),te(t.some(f=>f.id===h.rail)&&t.some(f=>f.id===h.post),"missing joint member "+h.id,"MISSING_MEMBER",[h.id,h.rail,h.post]),o.push(h);continue}h.op==="bar"?(Un(h,"id axis at length width"),te(!u,"duplicate id"),Zs(h.at),qr(h.length),On(h.length),te(Gt.includes(h.axis),"invalid axis"),te([20,40].includes(h.width),"invalid width"),t.push(h)):(te(u,"unknown bar "+h.id),h.op==="delete"&&(Un(h,"id"),t.splice(t.indexOf(u),1)),h.op==="resize"&&(Un(h,"id length"),qr(h.length),On(h.length),u.length=h.length),h.op==="move"&&(Un(h,"id at"),Zs(h.at),u.at=h.at))}let c=o.map(h=>({...h,...a(h)})),d=new Map;for(let h of c){let u=`${h.rail}:${h.start}`,f=d.get(u);f&&te(!1,"end occupied","END_OCCUPIED",[f,h.id,h.rail]),d.set(u,h.id)}for(let h of r)te(t.some(u=>u.id===h.host&&u.axis===2),"missing support host");for(let[h,u]of t.entries())for(let f of t.slice(0,h))te(!Gt.every(m=>Math.min(se(f,m),se(u,m))-Math.max(f.at[m],u.at[m])>1e-7),`overlap: ${f.id} / ${u.id}`,"MEMBER_OVERLAP",[f.id,u.id]);return{bars:t,kerf:l,boards:e,plates:n,attachments:s,supports:r,joints:c}}function cs(i,t,e="legacy"){let n=[...i.history],s=[];for(let a of Array.isArray(t)?t:[t])te(a&&typeof a=="object"&&!Array.isArray(a),"invalid command"),a.op==="undo"?(te(Object.keys(a).length===1&&s.length===0&&n.length>0,"invalid undo: undo before adding commands"),n.pop()):s.push(a);s.length>1&&(e==="transaction"||s.some(a=>["move","resize","delete"].includes(a.op)))?n.push(s):n.push(...s);let r={version:i.version,history:n};on(r);let o=structuredClone(r);o.provisional=!0;for(let a of o.history.flat())a.op==="joint"&&a.recipe===_e?a.status=qn:(a.op==="bar"||a.op==="board"||a.op==="plate"||a.op==="attach")&&(a.provisional=!0);return o}var Cc={"order.pin":"from to","order.unpin":"from to",occurrence:"id parent",bar:"id axis at length width [direction occurrence]",board:"id at size [occurrence]",plate:"id at [occurrence]",attach:"id host part",support:"id host height provisional",joint:"id rail post recipe entry side provisional [end]",move:"id at",resize:"id length",delete:"id",kerf:"mm"},Zr={"commands.list":"","bom export":"baseRevision",inspect:"",transaction:"baseRevision commands",preview:"requestId transaction",undo:"baseRevision",redo:"baseRevision"};function mi(i){if(!i)throw new Zt("INVALID_REQUEST","invalid command envelope")}function gi(i,t){let e=t.split(" ");mi(e.length===Object.keys(i).length&&e.every(n=>Object.hasOwn(i,n)))}function ls(i){mi(Number.isSafeInteger(i)&&i>=0)}function Tc(i,t){if(mi(i&&typeof i=="object"&&!Array.isArray(i)&&typeof i.op=="string"),!Object.hasOwn(t,i.op))throw new Zt("UNKNOWN_COMMAND","unknown command: "+i.op)}function Jr(i){mi(i?.op==="transaction"),gi(i,"op "+Zr.transaction),ls(i.baseRevision),mi(Array.isArray(i.commands)&&i.commands.length);for(let t of i.commands)if(Tc(t,Cc),t.op==="joint"&&t.recipe==="mixed")throw new Zt("LEGACY_RECIPE","A/B is replay-only; choose an available recipe")}function Fh(i){if(Tc(i,Zr),i.op==="inspect"||i.op==="commands.list")return gi(i,"op");gi(i,"op "+Zr[i.op]),i.op==="preview"?(mi(typeof i.requestId=="string"&&i.requestId.length),Jr(i.transaction)):i.op==="transaction"?Jr(i):ls(i.baseRevision)}var Js=Object.freeze({...Zr,...Cc});function Uh(i,t){let e=i.trim();try{if(e.startsWith("{"))return JSON.parse(e);let n=/^(bom\s+export|\S+)(?:\s+([\s\S]*))?$/.exec(e);mi(n);let[,s,r]=n,o=s.replace(/\s+/g," ");Tc({op:o},Js);let a=r?JSON.parse(r):{};return mi(a&&typeof a=="object"&&!Array.isArray(a)&&!Object.hasOwn(a,"op")),Object.hasOwn(Cc,o)?{op:"transaction",baseRevision:t,commands:[{op:o,...a}]}:(o==="undo"||o==="redo"||o==="bom export")&&!r?{op:o,baseRevision:t}:{op:o,...a}}catch(n){throw n instanceof Zt?n:new Zt("INVALID_REQUEST","expected a command and JSON arguments")}}function Kr(i,t=[]){let e=[];for(let n of i)for(let s of new Set(n.after)){let r=t.some(o=>o.from===s&&o.to===n.id);e.push({from:s,to:n.id,kind:r?"pin":"hard"})}return e}function Oh(i){let t=new Map;for(let n of i){let s=t.get(n.from)??[];s.push(n),t.set(n.from,s)}let e=[];for(let n of t.keys()){let s=new Map,r=[n];t:for(let o of r)for(let a of t.get(o)??[]){if(a.to===n){let l=[a],c=o;for(;c!==n;){let d=s.get(c);l.push(d),c=d.from}(!e.length||l.length<e.length)&&(e=l.reverse());break t}s.has(a.to)||(s.set(a.to,a),r.push(a.to))}}return e}function $r(i,t){let e=Oh(i);if(e.length||!t.size)return e;let n=new Map;for(let[o,a]of t)for(let l of a)n.set(l+":mount",o+":lower"),n.set(l+":loose",o+":lower");let s=new Map;for(let o of i){let a=n.get(o.from)??o.from,l=n.get(o.to)??o.to;a!==l&&s.set({...o,from:a,to:l},o)}let r=Oh([...s.keys()]).map(o=>s.get(o));for(let[o,a]of r.entries()){e.push(a);let l=r[(o+1)%r.length];a.to!==l.from&&e.push({from:a.to,to:l.from,kind:"lift"})}return e}var Nh=["U38-v1","M5 hammer","M8 slider","M5\xD710","M8\xD716"];function to(i,t){let{heel:e,n,M5:s,M8:r}=t,{width:o,down:a,out:l,web:c}=be[_e].angle,d=Ce.slider.dim,h=Ce["hammer-s"].dim,u=Ce["bolt-l"].dim,f=Ce["bolt-s"].dim;function m(x,A,p,_,b,[y,w,M]){let C=[p[0]+_*n[0],p[1]+_*n[1],p[2]+b],v=n[0]?[y,w,M]:[w,y,M];return{id:i+":"+x,kind:A,centre:C,size:v}}return[m("corner","U38-v1",e,l/2,-a/2,[l,o,a]),m("rail-nut","M5 hammer",s,0,.5+h.height/2,[h.width,h.length,h.height]),m("rail-screw","M5\xD710",s,0,-c-f.head_height/2,[f.head_diameter,f.head_diameter,f.head_height]),...r.flatMap((x,A)=>{let p=A?"-low":"";return[m("post-nut"+p,"M8 slider",x,-.5-d.height/2,0,[d.height,d.width,d.length]),m("post-screw"+p,"M8\xD716",x,c+u.head_height/2,0,[u.head_height,u.head_diameter,u.head_diameter])]})]}var Pc=1e-7,kh=(i,t)=>Gt.every(e=>Math.min(i.hi[e],t.hi[e])-Math.max(i.lo[e],t.lo[e])>Pc);function Ks(i,t,e){return{id:i,lo:t,hi:Gt.map(n=>t[n]+e[n])}}function Uf(i,t,e,n,s,r){if(Math.min(i[t]+Math.max(e,n),r.hi[t])-Math.max(i[t]+Math.min(e,n),r.lo[t])<=Pc)return!1;let o=Gt.map(a=>a===t?0:Math.max(r.lo[a]-i[a],0,i[a]-r.hi[a]));return Math.hypot(...o)<s-Pc}function zh(i,t){let{bars:e,joints:n,boards:s,supports:r,attachments:o,plates:a}=i,l=n.filter(m=>m.seat);if(!l.length)return;let c=m=>e.find(x=>x.id===m),d=s.map(m=>Ks(m.id,m.at,m.size)),h=[...t,...e.map(m=>Ks(m.id,m.at,An(m)))];for(let m of r){let{at:[x,A,p],width:_}=c(m.host);h.push(Ks(m.id,[x,A,p-m.height],[_,_,m.height]))}for(let m of o){let[x,A,p]=a.find(b=>b.id===m.host).at,_=Ce.castor.dim.mount_height;h.push(Ks(m.id,[x+20-37.5,A+40-37.5,p-_],[75,75,_]))}let u=l.map(m=>{let[x,...A]=to(m.id,m.seat);function p(_){let b=Gt.map(y=>_.centre[y]-_.size[y]/2);return Ks(_.id,b,_.size)}for(let _ of A.filter(b=>b.id.includes("-nut"))){let b=p(_),y=_.kind==="M8 slider"?m.post:m.rail;for(let w of[...h,...d])if(w.id!==y&&kh(b,w))throw new Zt("HARDWARE_OVERLAP",`hardware overlap: ${_.id} / ${w.id}`,[_.id,w.id])}return{...p(x),id:m.id}});for(let[m,x]of u.entries())for(let A of[...u.slice(m+1),...h,...d])if(kh(x,A))throw new Zt("HARDWARE_OVERLAP",`hardware overlap: ${x.id} / ${A.id}`,[x.id,A.id]);for(let m of l){let y=function(w,M,C,v,E,B,R){for(let I of b){let z=(L,F,X)=>Uf(w,M,L*C,F*C,X,I);if(z(5,B,R)||z(E,E+100,5)||z(E+100,E+170,16))throw new Zt("ACCESS_BLOCKED",`U38 ${m.id}: ${v} access blocked by ${I.id}`,[m.id,I.id])}};var f=y;let x=c(m.rail);if(x.length===80&&l.some(w=>w!==m&&w.rail===m.rail))throw new Zt("ACCESS_BLOCKED",`U38 ${m.id}: zero gap on ${x.id}; check fit and tool access`,[m.id,x.id]);let{M5:A,M8:p,n:_}=m.seat,b=[...h,...u.filter(w=>w.id!==m.id)];for(let w of p)y(w,x.axis,_[x.axis],"M8",13,29,6.5);y(A,2,-1,"M5",10,20,4.25)}}function Bc(i,t=[]){let e=on(i),{bars:n,joints:s,boards:r,plates:o,supports:a,attachments:l}=e,c=[];function d(_,b,y){let w=Gt.map(C=>Math.min(b[C],y[C])),M=Gt.map(C=>Math.max(b[C],y[C]));c.push({id:_,lo:w,hi:M})}let h=new Map;function u(_,b,y,w){let M=h.get(b)??[];M.push({id:_.id,mm:y,half:w,slide:_.entry==="slide"}),h.set(b,M)}let f=new Map;function m(_,b,y,...w){f.set(_,{id:_,text:b,add:y,after:w,provisional:!0})}for(let _ of n)m(_.id+":seat",`${s.some(b=>b.seat&&b.rail===_.id)?"Stage on bench":"Place"} ${_.id} (${_.width} square \xD7 ${_.length} mm)`,[_.id]);let x=(_,b)=>f.get(b).after.push(_);for(let _ of s){let b=n.find(F=>F.id===_.rail),y=n.find(F=>F.id===_.post),w=be[_.recipe],M=w.consumes.map(F=>_.id+":"+F),C=[b.id+":seat",y.id+":seat"],v=_.id+":insert",E=_.id+":lock",B=_.entry==="slide",R=Fn(_,b,y);u(_,`${b.id}:${y.axis}:${_.side}`,R.railFix()[b.axis],_.seat?2.85:0);for(let F of _.seat?.M8??[R.postFix()])u(_,`${y.id}:${b.axis}:${_.start?1:-1}`,F[y.axis],_.seat?10:0);let I=F=>Number(F.toFixed(5)),z=_.seat;if(m(v,z?`${_.id} \xB7 U38: ${y.id} from top, slide M8s rib out to ${I(z.M8[1][2]-y.at[2])} then ${I(z.M8[0][2]-y.at[2])} mm from bottom. Hold with stops. End-feed M5 hammer crossways, boss down, from high end of ${b.id} to ${I(z.M5[b.axis]-b.at[b.axis])} mm from low end.`:`${_.id}: ${w.entry[_.entry]} on ${b.id} and ${y.id}`,z?be[_e].preload.map(F=>_.id+":"+F.role):M.slice(1,3),...B?[]:C),B)for(let F of[b,y]){x(v,F.id+":seat");for(let X of n){let W=F.axis;X!==F&&(Math.abs(se(X,W)-F.at[W])<1e-7||Math.abs(X.at[W]-se(F,W))<1e-7)&&Gt.every(tt=>tt===W||se(X,tt)>F.at[tt]&&X.at[tt]<se(F,tt))&&x(v,X.id+":seat")}}if(z){m(_.id+":mount",`${_.id}: brace ${y.id}; start both M8s loose on U38, remove stops`,[M[0],M[6],M[4]],v,...C);let F=b.id+":lower";f.has(F)||m(F,`Lower preloaded ${b.id} onto its seats without force; keep supported`,[],b.id+":seat"),x(_.id+":mount",F),m(_.id+":loose",`${_.id}: start M5 from below in the covered hole only; allow slide and yaw`,[M[3]],F),m(E,`${_.id}: alternate M8s then tighten M5 to approved schedule only; recheck and mark. ${qn}`,[],"square");continue}for(let[F,X]of R.webs)d(_.id,F,X);let L=_.recipe==="mixed"?`Al offset ${R.hand}: M5 into rail, M8 into post`:`${_.recipe} corner`;m(_.id+":loose",`${_.id}: loosely fit ${L} on ${b.id} / ${y.id}`,[M[0],...M.slice(3)],v,...C),m(E,`${_.id}: tighten with hex key; verify both approaches`,[],"square");for(let F of n.filter(R.blocked))x(E,F.id+":seat")}for(let[_,b]of h){if(!b.some(w=>w.half))continue;b.sort((w,M)=>w.mm-M.mm);let y;for(let[w,M]of b.entries()){let C=b[w-1];if(C&&C.mm+C.half>M.mm-M.half+1e-7)throw new Zt("HARDWARE_OVERLAP",`U38 ${C.id} / ${M.id}: nuts overlap in ${_}`,[C.id,M.id,_.split(":")[0]]);M.slide&&(y&&y!==M.id&&x(y+":insert",M.id+":insert"),y=M.id)}}if(s.some(_=>_.seat)){let _=w=>n.find(M=>M.id===w.rail).at[2],b=s.filter(w=>n.some(M=>M.id===w.post&&M.axis===2)),y=[...new Set(b.map(_))].sort((w,M)=>w-M);for(let[w,M]of y.entries())if(w){let C=b.filter(v=>_(v)===y[w-1]);for(let v of b.filter(E=>_(E)===M))for(let E of C)x(E.id+":loose",v.id+(v.seat?":mount":":loose"))}}s.length&&m("square","Square the loose frame; compare diagonals",[],...s.map(_=>_.id+":loose"));for(let _ of o){let{width:b,length:y,thickness:w}=Ce.shoe.dim,[M,C,v]=_.at;d(_.id,_.at,[M+b,C+y,v+w]),m(_.id+":plate",`Stage plate ${_.id}`,[_.id])}for(let _ of l)m(_.id+":attach",`${_.id}: ${Yr.attach.entry} on ${_.host}`,[_.id,_.id+":bolt"],_.host+":plate");for(let _ of a)m(_.id+":support",`${_.host}: ${Yr.support.entry} (${_.height} mm)`,[_.id],...s.filter(b=>b.entry==="slide"&&[b.post,b.rail].includes(_.host)).map(b=>b.id+":insert")),x(_.id+":support",_.host+":seat");for(let _ of r)m(_.id+":panel",`Lay ${_.id}, ${_.size.join(" \xD7 ")} mm`,[_.id],...n.map(b=>b.id+":seat"),...s.map(b=>b.id+":lock"));zh(e,c);let A=new Map;for(let _ of s)if(_.seat){let b=A.get(_.rail)??[];b.push(_.id),A.set(_.rail,b)}function p(){for(let[_,b]of c.entries())for(let y of c.slice(_+1))if(b.id!==y.id&&Gt.every(w=>Math.min(b.hi[w],y.hi[w])-Math.max(b.lo[w],y.lo[w])>1e-7))throw new Zt("HARDWARE_OVERLAP",`hardware overlap: ${b.id} / ${y.id}`,[b.id,y.id])}for(let{from:_,to:b}of t){let y=f.get(b);if(!y||!f.has(_)||_===b||y.after.includes(_))throw new Zt("INVALID_COMMAND","Choose two distinct actions without an existing edge");y.after.push(_)}return{pending:f,lifts:A,checkHardware:p}}function $s(i,t="legacy",e=[]){let{pending:n,lifts:s,checkHardware:r}=Bc(i,e),o=[];for(;n.size;){let a=[...n.values()].filter(d=>d.after.every(h=>!n.has(h))),l=a.find(d=>d.id.endsWith(":insert")&&!d.after.some(h=>h.endsWith(":seat"))),c=l?[l]:a.filter(d=>!d.id.endsWith(":mount"));if(!l)for(let[d,h]of s){let u=[...h.map(m=>m+":mount"),d+":lower",...h.map(m=>m+":loose")].map(m=>n.get(m)),f=[];for(;u.length;){let m=u.findIndex(x=>x.after.every(A=>!n.has(A)||f.some(p=>p.id===A)));if(m===-1)break;f.push(...u.splice(m,1))}u.length||(c.push(...f),s.delete(d))}if(!c.length){t==="transaction"&&r();let d=[...n.values()].flatMap(m=>m.after.filter(x=>n.has(x)&&x.endsWith(":lock")&&m.id.endsWith(":seat")).map(x=>[x,m.id])),h=e.length?$r(Kr([...n.values()],e),s):[],u=h.length?h.map(m=>m.from):d.length?d.flat():[...n.keys()],f=[...new Set(u.filter(m=>m!=="square").map(m=>m.split(":")[0]))];throw new Zt("ORDER_BLOCKED","no assembly order: "+(h.length?h.map(m=>`${m.from} ${m.kind==="lift"?"\u2194":"\u2192"} ${m.to}`).join("; "):d.length?d.map(([m,x])=>`${m} requires key access before ${x}`).join("; "):u.join(", ")),f,u)}for(let d of c){if(d.after.some(h=>n.has(h)))throw Error("missing prerequisite for "+d.id);n.delete(d.id),o.push(d)}}return r(),o}var Dc=2e3;function Rc(i){let{bars:t,kerf:e}=on(i),n=[],s=On(Dc),r=On(e),o=[],a=t.map(c=>({...c,ticks:On(c.length)}));a.sort((c,d)=>d.width-c.width||d.ticks-c.ticks);for(let{width:c,length:d,id:h,axis:u,ticks:f}of a){if(f>s)throw new Zt("STOCK_LENGTH",`${u===2?"post":"bar"} longer than stock: ${h}, ${d} > ${Dc} mm`,a.filter(p=>p.ticks>s).map(p=>p.id));let m=o.find(p=>p.width===c&&p.length===d);m?m.count++:o.push({width:c,length:d,count:1,provisional:!0});let x=n.find(p=>p.width===c&&p.offcut>=f);x||(x={width:c,pieces:[],offcut:s,sawdust:0,provisional:!0},n.push(x)),x.pieces.push({id:h,length:d}),x.offcut-=f;let A=Math.min(r,x.offcut);x.sawdust+=A,x.offcut-=A}let l=n.map(c=>({...c,offcut:c.offcut/10,sawdust:c.sawdust/10}));return{cuts:o,stock:l,stockLength:Dc,kerf:e,provisional:!0}}var k_=new Set(Nh);function Vh(i){let t=[],e=l=>i.bars.find(c=>c.id===l);function n(l,c,d,h,u="hardware"){t.push({id:l,kind:c,centre:d,size:h,group:u,provisional:!0})}let s=(l,c)=>Gt.map(d=>l[d]+c[d]/2);for(let l of i.bars)n(l.id,`${l.width}x${l.width}`,s(l.at,An(l)),An(l),"bar");for(let l of i.boards)n(l.id,"birch ply "+l.size.join("x"),s(l.at,l.size),l.size,"board");for(let l of i.supports){let c=e(l.host),[d,h,u]=c.at;n(l.id,"foot assembly?",[d+c.width/2,h+c.width/2,u-l.height/2],[c.width,c.width,l.height])}for(let l of i.joints){if(l.seat){for(let _ of to(l.id,l.seat))n(_.id,_.kind,_.centre,_.size);continue}let{shift:c,railFix:d,postFix:h,hand:u}=Fn(l,e(l.rail),e(l.post)),[f,m,x,A,p]=be[l.recipe].consumes.map(_=>l.id+":"+_);if(l.recipe==="mixed"){let[_,b,y,w,M]=be.mixed.budget,{web:C}=be.mixed.angle;n(f,`${_} ${u}?`,c(5,5),[10,10,10]),n(m,b,d(-3),[4,4,4]),n(x,y,h(-7),[6,6,6]),n(A,w,d(C+Ce["bolt-s"].dim.head_height/2),[5,5,5]),n(p,M,h(C+Ce["bolt-l"].dim.head_height/2),[8,8,8]);continue}n(f,l.recipe+" corner?",c(6,6),[10,10,10]),n(m,"nut?",d(-2),[4,4,4]),n(x,"nut?",h(-2),[4,4,4]),n(A,"screw?",d(4),[5,5,5]),n(p,"screw?",h(4),[5,5,5])}let{width:r,length:o,thickness:a}=Ce.shoe.dim;for(let l of i.plates)n(l.id,"shoe",s(l.at,[r,o,a]),[r,o,a]);for(let l of i.attachments){let[c,d,h]=i.plates.find(f=>f.id===l.host).at,u=Ce.castor.dim.mount_height;n(l.id,"castor",[c+r/2,d+o/2,h-u/2],[75,75,u]),n(l.id+":bolt","M12 bolt?",[c+r/2,d+o/2,h],[12,12,12])}return t}var an="occ:root";function Gi(i,t){return i+(t===0?":start":":end")}function hs(i,t,e){return i+":face:"+(e===1?"+":"-")+"XYZ"[t]}function Gh(i){return{design:i,pins:[],groups:new Map([[an,void 0]]),membership:new Map,backwards:new Set,reserved:new Set(i.history.flat().flatMap(t=>"id"in t?[t.id]:[]))}}function eo(i,t,e){return Gi(t,e!==i.backwards.has(t)?0:1)}function Ic(i,t){let e=structuredClone(i),n=[],s=new Map;for(let r of t.commands){if(r.op==="order.pin"||r.op==="order.unpin"){gi(r,"op from to");let{from:o,to:a}=r,l=e.pins.findIndex(c=>c.from===o&&c.to===a);if(r.op==="order.pin")e.pins.push({from:o,to:a});else if(l>=0)e.pins.splice(l,1);else throw new Zt("INVALID_COMMAND","Only a user pin can be removed");continue}if(r.op==="occurrence"){if(gi(r,"op id parent"),typeof r.id!="string"||!/^occ:[A-Za-z][A-Za-z0-9_-]*$/.test(r.id))throw new Zt("INVALID_COMMAND","invalid occurrence ID");if(e.groups.has(r.id))throw new Zt("ID_REUSED","duplicate occurrence",[r.id]);if(!e.groups.has(r.parent))throw new Zt("UNKNOWN_OCCURRENCE","missing parent occurrence");e.groups.set(r.id,r.parent);continue}if("id"in r&&!["move","resize","delete"].includes(r.op)){if(e.reserved.has(r.id))throw new Zt("ID_REUSED","duplicate id: "+r.id,[r.id]);e.reserved.add(r.id)}if(r.op==="bar"||r.op==="plate"||r.op==="board"){let{occurrence:o=an,...a}=r;if(!e.groups.has(o))throw new Zt("UNKNOWN_OCCURRENCE","missing occurrence",[r.id]);if(e.membership.set(r.id,o),a.op==="bar"){let{direction:l=1,...c}=a;if(l!==1&&l!==-1)throw new Zt("INVALID_COMMAND","invalid direction",[c.id]);l===-1&&e.backwards.add(c.id),n.push(c)}else n.push(a)}else if(r.op==="joint"){let{end:o,...a}=r;if(o!==void 0){if(o!==0&&o!==1)throw new Zt("INVALID_COMMAND","invalid authored end",[r.id]);s.set(r.id,Gi(r.rail,o))}n.push(a)}else n.push(r)}for(let r of on(i.design).joints)s.set(r.id,eo(i,r.rail,r.start));e.design=cs(i.design,n,"transaction");for(let r of on(e.design).joints){let o=s.get(r.id),a=eo(e,r.rail,r.start);if(o&&o!==a)throw new Zt("END_MISMATCH","wrong rail end",[r.id,o,a])}return e}function no(i){let{design:t,membership:e,groups:n}=i,s=on(t),r=[];for(let[c,d]of n)r.push({id:c,kind:"occurrence",occurrence:c,...d?{owner:d}:{}});let o=c=>e.get(c)??an;for(let c of s.bars){let d={owner:c.id,occurrence:o(c.id)};for(let h of Gt)for(let u of[-1,1]){let f=Gt.map(m=>m===h?u>0?se(c,m):c.at[m]:(c.at[m]+se(c,m))/2);r.push({...d,kind:"face",id:hs(c.id,h,u),at:f}),h===c.axis&&r.push({...d,kind:"end",id:eo(i,c.id,u<0),at:f})}}let a=new Map;for(let c of s.joints){let d=s.bars.find(h=>h.id===c.rail);r.push({id:c.id,kind:"joint",owner:eo(i,c.rail,c.start),occurrence:o(c.rail),hostPort:hs(c.post,d.axis,c.start?1:-1)}),a.set(c.id,c.rail)}for(let c of[...s.attachments,...s.supports])a.set(c.id,c.host);for(let c of Vh(s)){let{id:d,group:h}=c,[u]=d.split(":"),f=a.get(u),m=o(f??u);r.push({id:d,kind:h,occurrence:m,owner:u!==d?u:f??m,body:c})}let l=new Set;for(let{id:c}of r){if(l.has(c))throw new Zt("ID_REUSED","ambiguous entity ID: "+c,[c]);l.add(c)}return{design:t,state:s,entities:r,...i.pins.length?{pins:i.pins}:{}}}function Hh(i,t){let e=new Map(i.map(l=>[l.id,l])),n=new Map(t.map(l=>[l.id,l])),s=[...n.keys()].filter(l=>!e.has(l)),r=[...e.keys()].filter(l=>!n.has(l)),o=[...n.keys()].filter(l=>e.has(l)&&JSON.stringify(n.get(l))!==JSON.stringify(e.get(l))),a=new Set([...s,...r,...o]);for(let l of a){let c=n.get(l)??e.get(l);c.owner&&a.add(c.owner),c.hostPort&&a.add(c.hostPort)}return{delta:{added:s,removed:r,changed:o},affected:[...a]}}function io(i,t=!1){let{design:e,entities:n,state:s}=i,r=[],o=new Map(n.map(u=>[u.id,u]));function a(u){let f=new Set(u);for(let m of u){let x=o.get(m);if(!x)throw Error("unresolved issue target: "+m);x.kind==="joint"&&(f.add(x.owner),f.add(x.hostPort))}if(!f.size)throw Error("missing issue target");return[...f]}function l(u){if(!(u instanceof Zt))throw u;r.push({severity:"blocker",code:u.code,message:u.message,ids:a(u.ids),...u.actions.length?{actions:u.actions}:{}})}let c,d;try{c=Rc(e)}catch(u){l(u)}try{d=$s(e,"transaction",i.pins)}catch(u){if(t&&(!(u instanceof Zt)||u.code!=="ORDER_BLOCKED"))throw u;l(u)}n.length>1&&r.push({severity:"warning",code:"PROVISIONAL",message:"Layout only; physical fit and load unverified.",ids:[an]});for(let u of s.joints)r.push({severity:"warning",code:"PROVISIONAL",message:u.seat?qn:"Verify fitting and tool access on stock.",ids:a([u.id])});let h=!!c&&!!d?.length;return{issues:r,...c&&{plan:c},...d&&{steps:d},outputEligibility:{save:!0,cuts:!!c,instructions:h,package:h}}}function Wh(i){if(!i.outputEligibility.package)return i.issues.find(t=>t.severity==="blocker")??{severity:"blocker",code:"EMPTY_DRAWING",ids:[an],message:"empty drawing"}}function Xh(i){let t=Wh(i);if(t)throw new Zt(t.code,t.message,t.ids);let{stock:e,stockLength:n,kerf:s}=i.plan,r=e.flatMap((d,h)=>d.pieces.map(u=>({...u,width:d.width,stick:h+1,catalogueItem:d.width===20?"rail-s":"rail-l"}))),o=new Map;for(let d of i.state.plates)o.set(d.id,"shoe");for(let d of i.state.attachments)o.set(d.id,d.part);let a=be[_e];for(let d of i.state.joints)d.recipe===_e&&a.consumes.forEach((h,u)=>o.set(`${d.id}:${h}`,a.parts[u]));let l=[],c=[];for(let{body:d}of i.entities){if(d?.group==="board"&&c.push(d),d?.group!=="hardware")continue;let h=o.get(d.id)??null,u=l.find(f=>f.catalogueItem===h&&f.kind===d.kind);u?u.ids.push(d.id):l.push({catalogueItem:h,kind:d.kind,ids:[d.id]})}return{formats:["csv","print"],provisional:!0,revision:i.revision,profiles:r,stock:e,stockLength:n,kerf:s,hardware:l,panels:c}}function so(i,t=!1){let e=i.base.history.length,n=i.revision===0?i.base:cs({...i.base,history:i.base.history.slice(0,i.cursor)},[]),s=Gh(n);for(let r of i.history.slice(0,Math.max(0,i.cursor-e)))s=Ic(s,r),t&&io(no(s),!0);return s}function tr(i){return i.base.history.length+i.history.length}function Of(i){try{let t=structuredClone(i);if(t.version!==2)return on(t),{version:2,revision:0,base:t,history:[],cursor:t.history.length};if(gi(t,"version revision base history cursor"),ls(t.revision),ls(t.cursor),on(t.base),!Array.isArray(t.history)||t.cursor>tr(t)||t.revision<t.history.length+tr(t)-t.cursor)throw Error("invalid history cursor or revision");let e=-1;for(let n of t.history){if(Jr(n),n.baseRevision<=e||n.baseRevision>=t.revision)throw Error("invalid history revision");e=n.baseRevision}return so({...t,cursor:tr(t)},!0),t.cursor<t.base.history.length&&so(t),t}catch(t){throw new Zt("INVALID_DOCUMENT",t instanceof Error?t.message:"invalid document")}}function Qh(i){let t=Of(i),e=so(t),n=no(e),s;function r(){return s??=io(n),{revision:t.revision,...structuredClone({...n,...s})}}function o(a){let l,{revision:c,cursor:d}=t,h=(u,f,m=[])=>({ok:!1,revision:c,code:u,message:f,ids:m,...l?.op==="preview"&&typeof l.requestId=="string"?{requestId:l.requestId}:{}});try{if(l=typeof a=="string"?Uh(a,c):a,Fh(l),l.op==="commands.list")return{ok:!0,effect:"read",revision:c,commands:Js};if(l.op==="inspect")return{ok:!0,effect:"read",...r()};let u=l.op==="preview"?l.transaction:l;if(u.baseRevision!==c)return h("STALE_REVISION","drawing changed; preview again");if(u.op==="bom export")return{ok:!0,effect:"read",revision:c,bom:Xh(r())};let f={...t,revision:c+1};if(ls(f.revision),u.op==="transaction"){let _=t.base;f.base={..._,history:_.history.slice(0,d)},f.history=t.history.slice(0,Math.max(0,d-_.history.length)),f.history.push(structuredClone(u)),f.cursor++}else if(u.op==="undo"){if(!d)return h("NOTHING_TO_UNDO","nothing to undo");f.cursor--}else{if(d===tr(t))return h("NOTHING_TO_REDO","nothing to redo");f.cursor++}let m=u.op==="transaction"?Ic(e,u):so(f),x=no(m),A=io(x,u.op==="transaction"),p={ok:!0,...structuredClone({request:l,...x,...A}),...Hh(n.entities,x.entities)};return l.op==="preview"?{...p,effect:"preview",revision:c,requestId:l.requestId}:(t=f,e=m,n=x,s=A,{...p,effect:"commit",revision:f.revision})}catch(u){return u instanceof Zt?h(u.code,u.message,u.ids):h("INTERNAL_ERROR",String(u))}}return{run:o,inspect:r,get project(){return structuredClone(t)},get design(){return structuredClone(e.design)},get revision(){return t.revision},get canUndo(){return t.cursor>0},get canRedo(){return t.cursor<tr(t)}}}function Nf(i){let t=Qh(i),e=i.version===2;function n(s){let r=t.run(s);if(!r.ok)throw Error(r.message)}return{inspect:t.inspect,get design(){return t.design},get document(){return e?t.project:t.design},get revision(){return t.revision},get canUndo(){return t.canUndo},get canRedo(){return t.canRedo},run(s){let r=t.run(s);return r.ok&&r.effect==="commit"&&(e=!0),r},apply(...s){s.length&&n({op:"transaction",baseRevision:t.revision,commands:s})},undo(){n({op:"undo",baseRevision:t.revision})},redo(){n({op:"redo",baseRevision:t.revision})}}}function Lc(i){let t=Nf(i),e=t.inspect(),n=[],s=new Set,r=()=>s.forEach(o=>o());return{get document(){return t.document},get canUndo(){return t.canUndo},get canRedo(){return t.canRedo},inspect:()=>e,selection:()=>n,select(o,a){let l=new Set(a==="set"?[]:n);for(let c of o)a==="toggle"&&l.has(c)?l.delete(c):l.add(c);n=[...l],r()},run(o){let a=t.run(o);if(a.ok&&a.effect==="commit"){e=t.inspect();let l=new Set(e.entities.map(c=>c.id));n=n.filter(c=>l.has(c)),r()}return a},subscribe(o){return s.add(o),()=>s.delete(o)},publish:r}}function jh({entities:i}){let t=new Map(i.map(c=>[c.id,c])),e=new Map,n=new Map;for(let c of i)if(c.owner&&(e.has(c.owner)||e.set(c.owner,[]),e.get(c.owner).push(c)),c.hostPort){let d=t.get(t.get(c.hostPort).owner);c.occurrence!==d.occurrence&&(n.has(c.occurrence)||n.set(c.occurrence,new Set),n.get(c.occurrence).add(d))}let s=c=>e.get(c.id)??[],r=c=>[...n].filter(([,d])=>d.has(c)).map(([d])=>d);function o(c,d=!0){let h=new Set;function u(f){if(f.body){h.add(f.id);return}if(f.at){h.add(f.owner);return}if(f.kind==="occurrence"){if(d)for(let m of n.get(f.id)??[]){u(m);for(let x of s(m))x.body&&u(x)}for(let m of i)m.occurrence===f.id&&m.body&&u(m);for(let m of s(f))m.kind==="occurrence"&&u(m)}else for(let m of s(f))u(m)}for(let f of c){let m=t.get(f);m&&u(m)}return[...h]}let a=c=>({label:c.id,entity:c,link:!0,children:[]});function l(c){let d=[];function h(m,x,A=l){x.length&&d.push({label:m,children:x.map(A)})}let u=s(c);if(c.kind==="occurrence"){d.push(...u.filter(x=>x.kind==="occurrence").map(l));let m=i.filter(x=>x.occurrence===c.id);h("Bars",m.filter(x=>x.kind==="bar")),h("Boards",m.filter(x=>x.kind==="board")),h("Joints",m.filter(x=>x.kind==="joint")),h("Hardware",m.filter(x=>x.kind==="hardware"&&t.get(x.owner)?.kind!=="joint")),h("Shared posts",[...n.get(c.id)??[]],a)}else c.kind==="bar"?(d.push(...u.filter(m=>m.kind==="end").map(l)),h("Faces",u.filter(m=>m.kind==="face")),d.push(...u.filter(m=>m.body).map(a))):c.kind==="joint"?d.push(...u.map(l)):c.kind==="end"&&d.push(...u.map(a));let f=c.id===an?"Assembly":c.kind==="occurrence"?c.id.slice(4):c.id;return{entity:c,label:f,children:d}}return{byId:t,bodies:o,users:r,tree:l(t.get(an))}}var Tn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mu=0,fl=1,Su=2;var Rr=1,Eu=2,Ns=3,Ri=0,Je=1,gn=2,Xn=0,ks=1,pl=2,Al=3,ml=4,Cu=5;var qi=100,Tu=101,Pu=102,Bu=103,Du=104,Ru=200,Iu=201,Lu=202,Fu=203,gl=204,xl=205,Uu=206,Ou=207,Nu=208,ku=209,zu=210,Vu=211,Gu=212,Hu=213,Wu=214,Lo=0,Fo=1,Uo=2,Es=3,Oo=4,No=5,Cs=6,ko=7,fa=0,Xu=1,Qu=2,Pn=0,_l=1,yl=2,vl=3,bl=4,wl=5,Ml=6,Sl=7;var El=300,Ii=301,Zi=302,pa=303,Aa=304,Ir=306,zo=1e3,kn=1001,Vo=1002,Fe=1003,ju=1004;var Lr=1005;var Ue=1006,ma=1007;var Li=1008;var sn=1009,Cl=1010,Tl=1011,zs=1012,ga=1013,Bn=1014,Dn=1015,Rn=1016,xa=1017,_a=1018,Vs=1020,Pl=35902,Bl=35899,Dl=1021,Rl=1022,xn=1023,Vn=1026,Fi=1027,Il=1028,ya=1029,Ui=1030,va=1031;var ba=1033,Fr=33776,Ur=33777,Or=33778,Nr=33779,wa=35840,Ma=35841,Sa=35842,Ea=35843,Ca=36196,Ta=37492,Pa=37496,Ba=37488,Da=37489,kr=37490,Ra=37491,Ia=37808,La=37809,Fa=37810,Ua=37811,Oa=37812,Na=37813,ka=37814,za=37815,Va=37816,Ga=37817,Ha=37818,Wa=37819,Xa=37820,Qa=37821,ja=36492,Ya=36494,qa=36495,Za=36283,Ja=36284,zr=36285,Ka=36286;var ar=2300,Go=2301,Ro=2302,sl=2303,rl=2400,ol=2401,al=2402;var Yu=3200;var $a=0,qu=1,ai="",hn="srgb",cr="srgb-linear",lr="linear",ue="srgb";var Io=7680;var Zu=519,Ju=512,Ku=513,$u=514,tc=515,td=516,ed=517,ec=518,nd=519,Ll=35044;var Fl="300 es",En=2e3,Ts=2001;function kf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=hr("canvas");return i.style.display="block",i}var Yh={},Ps=null;function ur(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function sd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=sd(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=sd(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ji(...i){let t=i.join(" ");t in Yh||(Yh[t]=!0,Qt(...i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var od={[Lo]:Fo,[Uo]:Cs,[Oo]:ko,[Es]:No,[Fo]:Lo,[Cs]:Uo,[ko]:Oo,[No]:Es},Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,Ms=Math.PI/180,Bs=180/Math.PI;function ni(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Ul(i,t){return(i%t+t)%t}function Vf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gf(i,t,e){return i!==t?(e-i)/(t-i):0}function or(i,t,e){return(1-e)*i+e*t}function Hf(i,t,e,n){return or(i,t,1-Math.exp(-e*n))}function Wf(i,t=1){return t-Math.abs(Ul(i,t*2)-t)}function Xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yf(i,t){return i+Math.random()*(t-i)}function qf(i){return i*(.5-Math.random())}function Zf(i){i!==void 0&&(qh=i);let t=qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jf(i){return i*Ms}function Kf(i){return i*Bs}function $f(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ep(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function np(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),d=o((t+n)/2),h=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*d,l*h,l*u,a*c);break;case"YZY":i.set(l*u,a*d,l*h,a*c);break;case"ZXZ":i.set(l*h,l*u,a*d,a*c);break;case"XZX":i.set(a*d,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*d,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*d,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ol={DEG2RAD:Ms,RAD2DEG:Bs,generateUUID:ni,clamp:re,euclideanModulo:Ul,mapLinear:Vf,inverseLerp:Gf,lerp:or,damp:Hf,pingpong:Wf,smoothstep:Xf,smootherstep:Qf,randInt:jf,randFloat:Yf,randFloatSpread:qf,seededRandom:Zf,degToRad:Jf,radToDeg:Kf,isPowerOfTwo:$f,ceilPowerOfTwo:tp,floorPowerOfTwo:ep,setQuaternionFromProperEuler:np,normalize:de,denormalize:Sn},jt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(h!==x||l!==u||c!==f||d!==m){let A=l*u+c*f+d*m+h*x;A<0&&(u=-u,f=-f,m=-m,x=-x,A=-A);let p=1-a;if(A<.9995){let _=Math.acos(A),b=Math.sin(_);p=Math.sin(p*_)/b,a=Math.sin(a*_)/b,l=l*p+u*a,c=c*p+f*a,d=d*p+m*a,h=h*p+x*a}else{l=l*p+u*a,c=c*p+f*a,d=d*p+m*a,h=h*p+x*a;let _=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=_,c*=_,d*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+d*h+l*f-c*u,t[e+1]=l*m+d*u+c*h-a*f,t[e+2]=c*m+d*f+a*u-l*h,t[e+3]=d*m-a*h-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),h=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"YZX":this._x=u*d*h+c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h-u*f*m;break;case"XZY":this._x=u*d*h-c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h+u*f*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=s+l*h+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new k,Zh=new dn,$t=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],m=n[8],x=s[0],A=s[3],p=s[6],_=s[1],b=s[4],y=s[7],w=s[2],M=s[5],C=s[8];return r[0]=o*x+a*_+l*w,r[3]=o*A+a*b+l*M,r[6]=o*p+a*y+l*C,r[1]=c*x+d*_+h*w,r[4]=c*A+d*b+h*M,r[7]=c*p+d*y+h*C,r[2]=u*x+f*_+m*w,r[5]=u*A+f*b+m*M,r[8]=u*p+f*y+m*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,u=a*l-d*r,f=c*r-o*l,m=e*h+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=h*x,t[1]=(s*c-d*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(d*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new $t,Jh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ji("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ji("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Jh,fromXYZ:Kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var ae=ip();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=hr("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sp=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var rp=0,Nc=new k,tn=class i extends Cn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=kn,s=kn,r=Ue,o=Li,a=xn,l=sn,c=i.DEFAULT_ANISOTROPY,d=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ni(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==El)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zo:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zo:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=El;tn.DEFAULT_ANISOTROPY=1;var Ee=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],m=l[9],x=l[2],A=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(m-A)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(m+A)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,w=(p+1)/2,M=(d+u)/4,C=(h+x)/4,v=(m+A)/4;return b>y&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=C/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=v/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=v/r),this.set(n,s,r,e),this}let _=Math.sqrt((A-m)*(A-m)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(A-m)/_,this.y=(h-x)/_,this.z=(u-d)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends Cn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new tn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Wo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},dr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,d,h,u,f,m,x,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,h,u,f,m,x,A)}set(t,e,n,s,r,o,a,l,c,d,h,u,f,m,x,A){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*d,f=o*h,m=a*d,x=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*d,f=l*h,m=c*d,x=c*h;e[0]=u+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=f*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*d,f=l*h,m=c*d,x=c*h;e[0]=u-x*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*d,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*d,f=o*h,m=a*d,x=a*h;e[0]=l*d,e[4]=m*c-f,e[8]=u*c+x,e[1]=l*h,e[5]=x*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*d,e[4]=x-u*h,e[8]=m*h+f,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*h+m,e[10]=u-x*h}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=u*h+x,e[5]=o*d,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*d,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,ap)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),xi.crossVectors(n,cn),xi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),xi.crossVectors(n,cn)),xi.normalize(),ro.crossVectors(cn,xi),s[0]=xi.x,s[4]=ro.x,s[8]=cn.x,s[1]=xi.y,s[5]=ro.y,s[9]=cn.y,s[2]=xi.z,s[6]=ro.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],m=n[2],x=n[6],A=n[10],p=n[14],_=n[3],b=n[7],y=n[11],w=n[15],M=s[0],C=s[4],v=s[8],E=s[12],B=s[1],R=s[5],I=s[9],z=s[13],L=s[2],F=s[6],X=s[10],W=s[14],tt=s[3],Y=s[7],V=s[11],J=s[15];return r[0]=o*M+a*B+l*L+c*tt,r[4]=o*C+a*R+l*F+c*Y,r[8]=o*v+a*I+l*X+c*V,r[12]=o*E+a*z+l*W+c*J,r[1]=d*M+h*B+u*L+f*tt,r[5]=d*C+h*R+u*F+f*Y,r[9]=d*v+h*I+u*X+f*V,r[13]=d*E+h*z+u*W+f*J,r[2]=m*M+x*B+A*L+p*tt,r[6]=m*C+x*R+A*F+p*Y,r[10]=m*v+x*I+A*X+p*V,r[14]=m*E+x*z+A*W+p*J,r[3]=_*M+b*B+y*L+w*tt,r[7]=_*C+b*R+y*F+w*Y,r[11]=_*v+b*I+y*X+w*V,r[15]=_*E+b*z+y*W+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],u=t[10],f=t[14],m=t[3],x=t[7],A=t[11],p=t[15],_=l*f-c*u,b=a*f-c*h,y=a*u-l*h,w=o*f-c*d,M=o*u-l*d,C=o*h-a*d;return e*(x*_-A*b+p*y)-n*(m*_-A*w+p*M)+s*(m*b-x*w+p*C)-r*(m*y-x*M+A*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],d=t[10];return e*(o*d-a*c)-n*(r*d-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],f=t[11],m=t[12],x=t[13],A=t[14],p=t[15],_=e*a-n*o,b=e*l-s*o,y=e*c-r*o,w=n*l-s*a,M=n*c-r*a,C=s*c-r*l,v=d*x-h*m,E=d*A-u*m,B=d*p-f*m,R=h*A-u*x,I=h*p-f*x,z=u*p-f*A,L=_*z-b*I+y*R+w*B-M*E+C*v;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return t[0]=(a*z-l*I+c*R)*F,t[1]=(s*I-n*z-r*R)*F,t[2]=(x*C-A*M+p*w)*F,t[3]=(u*M-h*C-f*w)*F,t[4]=(l*B-o*z-c*E)*F,t[5]=(e*z-s*B+r*E)*F,t[6]=(A*y-m*C-p*b)*F,t[7]=(d*C-u*y+f*b)*F,t[8]=(o*I-a*B+c*v)*F,t[9]=(n*B-e*I-r*v)*F,t[10]=(m*M-x*y+p*_)*F,t[11]=(h*y-d*M-f*_)*F,t[12]=(a*E-o*R-l*v)*F,t[13]=(e*R-n*E+s*v)*F,t[14]=(x*b-m*w-A*_)*F,t[15]=(d*w-h*b+u*_)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,h=a+a,u=r*c,f=r*d,m=r*h,x=o*d,A=o*h,p=a*h,_=l*c,b=l*d,y=l*h,w=n.x,M=n.y,C=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+y)*w,s[2]=(m-b)*w,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(u+p))*M,s[6]=(A+_)*M,s[7]=0,s[8]=(m+b)*C,s[9]=(A-_)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ds.set(s[0],s[1],s[2]).length(),a=ds.set(s[4],s[5],s[6]).length(),l=ds.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bn.copy(this);let c=1/o,d=1/a,h=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=d,bn.elements[5]*=d,bn.elements[6]*=d,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,d=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===En)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ts)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,d=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===En)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ts)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ds=new k,bn=new ye,op=new k(0,0,0),ap=new k(1,1,1),xi=new k,ro=new k,cn=new k,$h=new ye,tu=new dn,si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,eu=new k,fs=new dn,Zn=new ye,oo=new k,er=new k,lp=new k,hp=new dn,nu=new k(1,0,0),iu=new k(0,1,0),su=new k(0,0,1),ru={type:"added"},up={type:"removed"},ps={type:"childadded",child:null},kc={type:"childremoved",child:null},Oe=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new si,n=new dn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new $t}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?oo.copy(t):oo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(er,oo,this.up):Zn.lookAt(oo,er,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(Zn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),ps.child=t,this.dispatchEvent(ps),ps.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new k(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let A=e.getJointPose(x,n),p=this._getHandJoint(c,x);A!==null&&(p.matrix.fromArray(A.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=A.radius),p.visible=A!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ao={h:0,s:0,l:0};function zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Ul(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zc(o,r,t+1/3),this.g=zc(o,r,t),this.b=zc(o,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return ae.workingToColorSpace(He.copy(this),t),Math.round(re(He.r*255,0,255))*65536+Math.round(re(He.g*255,0,255))*256+Math.round(re(He.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=hn){ae.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(ao);let n=or(_i.h,ao.h,e),s=or(_i.s,ao.s,e),r=or(_i.l,ao.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new ne;ne.NAMES=ad;var fr=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wn=new k,Jn=new k,Vc=new k,Kn=new k,As=new k,ms=new k,ou=new k,Gc=new k,Hc=new k,Wc=new k,Xc=new Ee,Qc=new Ee,jc=new Ee,ei=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),Jn.subVectors(n,e),Vc.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(Jn),l=wn.dot(Vc),c=Jn.dot(Jn),d=Jn.dot(Vc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(c*l-a*d)*u,m=(o*d-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(o,Kn.y),l.addScaledVector(a,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xc.setScalar(0),Qc.setScalar(0),jc.setScalar(0),Xc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),jc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),Jn.subVectors(t,e),wn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),wn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,n),ms.subVectors(r,n),Gc.subVectors(t,n);let l=As.dot(Gc),c=ms.dot(Gc);if(l<=0&&c<=0)return e.copy(n);Hc.subVectors(t,s);let d=As.dot(Hc),h=ms.dot(Hc);if(d>=0&&h<=d)return e.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(As,o);Wc.subVectors(t,r);let f=As.dot(Wc),m=ms.dot(Wc);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ms,a);let A=d*m-f*h;if(A<=0&&h-d>=0&&f-m>=0)return ou.subVectors(r,s),a=(h-d)/(h-d+(f-m)),e.copy(s).addScaledVector(ou,a);let p=1/(A+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(As,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},nn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),lo.subVectors(this.max,nr),gs.subVectors(t.a,nr),xs.subVectors(t.b,nr),_s.subVectors(t.c,nr),yi.subVectors(xs,gs),vi.subVectors(_s,xs),Hi.subVectors(gs,_s);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Hi.z,Hi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Hi.z,0,-Hi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Hi.y,Hi.x,0];return!Yc(e,gs,xs,_s,lo)||(e=[1,0,0,0,1,0,0,0,1],!Yc(e,gs,xs,_s,lo))?!1:(ho.crossVectors(yi,vi),e=[ho.x,ho.y,ho.z],Yc(e,gs,xs,_s,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new k,new k,new k,new k,new k,new k,new k,new k],Mn=new k,co=new nn,gs=new k,xs=new k,_s=new k,yi=new k,vi=new k,Hi=new k,nr=new k,lo=new k,ho=new k,Wi=new k;function Yc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),d=n.dot(Wi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var Be=new k,uo=new jt,fp=0,un=class extends Cn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var pr=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ar=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=new nn,ir=new k,qc=new k,wi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(qc)),this.expandByPoint(ir.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ap=0,mn=new ye,Zc=new Oe,ys=new k,ln=new nn,sr=new nn,Le=new k,Me=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?Ar:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(ln.min,sr.min),ln.expandByPoint(Le),Le.addVectors(ln.max,sr.max),ln.expandByPoint(Le)):(ln.expandByPoint(sr.min),ln.expandByPoint(sr.max))}ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Le.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(t,c),Le.add(ys)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new k,l[v]=new k;let c=new k,d=new k,h=new k,u=new jt,f=new jt,m=new jt,x=new k,A=new k;function p(v,E,B){c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,B),u.fromBufferAttribute(r,v),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,B),d.sub(c),h.sub(c),f.sub(u),m.sub(u);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),A.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(R),a[v].add(x),a[E].add(x),a[B].add(x),l[v].add(A),l[E].add(A),l[B].add(A))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let v=0,E=_.length;v<E;++v){let B=_[v],R=B.start,I=B.count;for(let z=R,L=R+I;z<L;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let b=new k,y=new k,w=new k,M=new k;function C(v){w.fromBufferAttribute(s,v),M.copy(w);let E=a[v];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),y.crossVectors(M,E);let R=y.dot(l[v])<0?-1:1;o.setXYZW(v,b.x,b.y,b.z,R)}for(let v=0,E=_.length;v<E;++v){let B=_[v],R=B.start,I=B.count;for(let z=R,L=R+I;z<L;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,d=new k,h=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),x=t.getX(u+1),A=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,A),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,A),a.add(d),l.add(d),c.add(d),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d),f=0,m=0;for(let x=0,A=l.length;x<A;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*d;for(let p=0;p<d;p++)u[m++]=c[f++]}return new un(u,d,h)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){let u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let f=c[h];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,d=o.length;c<d;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},mr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Ye=new k,Ls=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jc=new k,mp=new k,gp=new $t,qe=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xp=0,Gn=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=ks,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=xl,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qe().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ti=new k,Kc=new k,fo=new k,po=new k,ri=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),po.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),d=Math.abs(1-o*o),h,u,f,m;if(d>0)if(h=o*l-a,u=o*a-l,m=r*d,h>=0)if(u>=-m)if(u<=m){let x=1/d;h*=x,u*=x,f=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Kc).addScaledVector(fo,u),f}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,x=e.y-o.y,A=e.z-o.z,p=n.x-o.x,_=n.y-o.y,b=n.z-o.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(d),C,v,E,B,R,I,z,L,F,X,W,tt;if(y>=w&&y>=M?(E=l,I=h,F=m,tt=p,l>=0?(C=c,v=d,B=u,R=f,z=x,L=A,X=_,W=b):(C=d,v=c,B=f,R=u,z=A,L=x,X=b,W=_)):w>=M?(E=c,I=u,F=x,tt=_,c>=0?(C=d,v=l,B=f,R=h,z=A,L=m,X=b,W=p):(C=l,v=d,B=h,R=f,z=m,L=A,X=p,W=b)):(E=d,I=f,F=A,tt=b,d>=0?(C=l,v=c,B=h,R=u,z=m,L=x,X=p,W=_):(C=c,v=l,B=u,R=h,z=x,L=m,X=_,W=p)),E===0)return null;let Y=C/E,V=v/E,J=1/E,At=B-Y*I,dt=R-V*I,kt=z-Y*F,mt=L-V*F,Jt=X-Y*tt,q=W-V*tt,$=Jt*mt-q*kt,yt=At*q-dt*Jt,Nt=kt*dt-mt*At;if(s){if($<0||yt<0||Nt<0)return null}else if(($<0||yt<0||Nt<0)&&($>0||yt>0||Nt>0))return null;let G=$+yt+Nt;if(G===0)return null;let rt=J*($*I+yt*F+Nt*tt);return(G>0?rt<0:rt>0)?null:this.at(rt/G,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},au=new ye,Xi=new ri,Ao=new wi,cu=new k,mo=new k,go=new k,xo=new k,$c=new k,_o=new k,lu=new k,yo=new k,Ne=class extends Oe{constructor(t=new Me,e=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],h=r[l];d!==0&&($c.fromBufferAttribute(h,t),o?_o.addScaledVector($c,d):_o.addScaledVector($c.sub(e),d))}e.add(_o)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Ao.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Ao,cu)===null||Xi.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(au.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let A=u[m],p=o[A.materialIndex],_=Math.max(A.start,f.start),b=Math.min(a.count,Math.min(A.start+A.count,f.start+f.count));for(let y=_,w=b;y<w;y+=3){let M=a.getX(y),C=a.getX(y+1),v=a.getX(y+2);s=vo(this,p,t,n,c,d,h,M,C,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let A=m,p=x;A<p;A+=3){let _=a.getX(A),b=a.getX(A+1),y=a.getX(A+2);s=vo(this,o,t,n,c,d,h,_,b,y),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let A=u[m],p=o[A.materialIndex],_=Math.max(A.start,f.start),b=Math.min(l.count,Math.min(A.start+A.count,f.start+f.count));for(let y=_,w=b;y<w;y+=3){let M=y,C=y+1,v=y+2;s=vo(this,p,t,n,c,d,h,M,C,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let A=m,p=x;A<p;A+=3){let _=A,b=A+1,y=A+2;s=vo(this,o,t,n,c,d,h,_,b,y),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}}};function _p(i,t,e,n,s,r,o,a){let l;if(t.side===Je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;yo.copy(a),yo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yo);return c<e.near||c>e.far?null:{distance:c,point:yo.clone(),object:i}}function vo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,mo),i.getVertexPosition(l,go),i.getVertexPosition(c,xo);let d=_p(i,t,e,n,mo,go,xo,lu);if(d){let h=new k;ei.getBarycoord(lu,mo,go,xo,h),s&&(d.uv=ei.getInterpolatedAttribute(s,a,l,c,h,new jt)),r&&(d.uv1=ei.getInterpolatedAttribute(r,a,l,c,h,new jt)),o&&(d.normal=ei.getInterpolatedAttribute(o,a,l,c,h,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};ei.getNormal(mo,go,xo,u.normal),d.face=u,d.barycoord=h}return d}var Qo=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Fe,d=Fe,h,u){super(null,o,a,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=new wi,yp=new jt(.5,.5),bo=new k,Fs=class{constructor(t=new qe,e=new qe,n=new qe,s=new qe,r=new qe,o=new qe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],m=r[8],x=r[9],A=r[10],p=r[11],_=r[12],b=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-d,p-m,w-_).normalize(),s[1].setComponents(c+o,f+d,p+m,w+_).normalize(),s[2].setComponents(c+a,f+h,p+x,w+b).normalize(),s[3].setComponents(c-a,f-h,p-x,w-b).normalize(),n)s[4].setComponents(l,u,A,y).normalize(),s[5].setComponents(c-l,f-u,p-A,w-y).normalize();else if(s[4].setComponents(c-l,f-u,p-A,w-y).normalize(),e===En)s[5].setComponents(c+l,f+u,p+A,w+y).normalize();else if(e===Ts)s[5].setComponents(l,u,A,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){Qi.center.set(0,0,0);let e=yp.distanceTo(t.center);return Qi.radius=.7071067811865476+e,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wn=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jo=new k,Yo=new k,hu=new ye,rr=new ri,wo=new wi,tl=new k,uu=new k,qo=class extends Oe{constructor(t=new Me,e=new Wn){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)jo.fromBufferAttribute(e,s-1),Yo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=jo.distanceTo(Yo);t.setAttribute("lineDistance",new me(n,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;hu.copy(s).invert(),rr.copy(t.ray).applyMatrix4(hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,A=m-1;x<A;x+=c){let p=d.getX(x),_=d.getX(x+1),b=Mo(this,t,rr,l,p,_,x);b&&e.push(b)}if(this.isLineLoop){let x=d.getX(m-1),A=d.getX(f),p=Mo(this,t,rr,l,x,A,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,A=m-1;x<A;x+=c){let p=Mo(this,t,rr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Mo(this,t,rr,l,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Mo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(jo.fromBufferAttribute(a,s),Yo.fromBufferAttribute(a,r),e.distanceSqToSegment(jo,Yo,tl,uu)>n)return;tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(tl);if(!(c<t.near||c>t.far))return{distance:c,point:uu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var du=new k,fu=new k,oi=class extends qo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)du.fromBufferAttribute(e,s),fu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+du.distanceTo(fu);t.setAttribute("lineDistance",new me(n,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Us=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new ye,cl=new ri,So=new wi,Eo=new k,gr=class extends Oe{constructor(t=new Me,e=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,t.ray.intersectsSphere(So)===!1)return;pu.copy(s).invert(),cl.copy(t.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,x=f;m<x;m++){let A=c.getX(m);Eo.fromBufferAttribute(h,A),Au(Eo,A,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=u,x=f;m<x;m++)Eo.fromBufferAttribute(h,m),Au(Eo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Au(i,t,e,n,s,r,o){let a=cl.distanceSqToPoint(i);if(a<e){let l=new k;cl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xr=class extends tn{constructor(t=[],e=Ii,n,s,r,o,a,l,c,d){super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Mi=class extends tn{constructor(t,e,n=Bn,s,r,o,a=Fe,l=Fe,c,d=Vn,h=1){if(d!==Vn&&d!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zo=class extends Mi{constructor(t,e=Bn,n=Ii,s,r,o=Fe,a=Fe,l,c=Vn){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_r=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Si=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],h=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(h,2));function m(x,A,p,_,b,y,w,M,C,v,E){let B=y/C,R=w/v,I=y/2,z=w/2,L=M/2,F=C+1,X=v+1,W=0,tt=0,Y=new k;for(let V=0;V<X;V++){let J=V*R-z;for(let At=0;At<F;At++){let dt=At*B-I;Y[x]=dt*_,Y[A]=J*b,Y[p]=L,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[A]=0,Y[p]=M>0?1:-1,d.push(Y.x,Y.y,Y.z),h.push(At/C),h.push(1-V/v),W+=1}}for(let V=0;V<v;V++)for(let J=0;J<C;J++){let At=u+J+F*V,dt=u+J+F*(V+1),kt=u+(J+1)+F*(V+1),mt=u+(J+1)+F*V;l.push(At,dt,mt),l.push(dt,kt,mt),tt+=6}a.addGroup(f,tt,E),f+=tt,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yr=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,d=new jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=n+h/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vr=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],f=[],m=0,x=[],A=n/2,p=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function _(){let y=new k,w=new k,M=0,C=(e-t)/n;for(let v=0;v<=r;v++){let E=[],B=v/r,R=B*(e-t)+t;for(let I=0;I<=s;I++){let z=I/s,L=z*l+a,F=Math.sin(L),X=Math.cos(L);w.x=R*F,w.y=-B*n+A,w.z=R*X,h.push(w.x,w.y,w.z),y.set(F,C,X).normalize(),u.push(y.x,y.y,y.z),f.push(z,1-B),E.push(m++)}x.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let B=x[E][v],R=x[E+1][v],I=x[E+1][v+1],z=x[E][v+1];(t>0||E!==0)&&(d.push(B,R,z),M+=3),(e>0||E!==r-1)&&(d.push(R,I,z),M+=3)}c.addGroup(p,M,0),p+=M}function b(y){let w=m,M=new jt,C=new k,v=0,E=y===!0?t:e,B=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,A*B,0),u.push(0,B,0),f.push(.5,.5),m++;let R=m;for(let I=0;I<=s;I++){let L=I/s*l+a,F=Math.cos(L),X=Math.sin(L);C.x=E*X,C.y=A*B,C.z=E*F,h.push(C.x,C.y,C.z),u.push(0,B,0),M.x=F*.5+.5,M.y=X*.5*B+.5,f.push(M.x,M.y),m++}for(let I=0;I<s;I++){let z=w+I,L=R+I;y===!0?d.push(L,L+1,z):d.push(L+1,L,z),v+=3}c.addGroup(p,v,y===!0?1:2),p+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Co=new k,To=new k,el=new k,Po=new ei,Yi=class extends Me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ms*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],h=new Array(3),u={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:A,c:p}=Po;if(x.fromBufferAttribute(a,c[0]),A.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Po.getNormal(el),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(A.x*s)},${Math.round(A.y*s)},${Math.round(A.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let b=(_+1)%3,y=h[_],w=h[b],M=Po[d[_]],C=Po[d[b]],v=`${y}_${w}`,E=`${w}_${y}`;E in u&&u[E]?(el.dot(u[E].normal)<=r&&(f.push(M.x,M.y,M.z),f.push(C.x,C.y,C.z)),u[E]=null):v in u||(u[v]={index0:c[_],index1:c[b],normal:el.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:A}=u[m];Co.fromBufferAttribute(a,x),To.fromBufferAttribute(a,A),f.push(Co.x,Co.y,Co.z),f.push(To.x,To.y,To.z)}this.setAttribute("position",new me(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var br=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,h=t/a,u=e/l,f=[],m=[],x=[],A=[];for(let p=0;p<d;p++){let _=p*u-o;for(let b=0;b<c;b++){let y=b*h-r;m.push(y,-_,0),x.push(0,0,1),A.push(b/a),A.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let b=_+c*p,y=_+c*(p+1),w=_+1+c*(p+1),M=_+1+c*p;f.push(b,y,M),f.push(y,w,M)}this.setIndex(f),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(mu(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(mu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Ji(i[e]);for(let s in n)t[s]=n[s]}return t}function mu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var cd={clone:Ji,merge:We},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jo=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ei=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ko=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$o=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};var wr=class extends Wn{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ta=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ol:r=t,a=2*e-n;break;case al:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ol:o=t,l=2*n-e;break;case al:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,A=x*m,p=-u*A+2*u*x-u*m,_=(1+u)*A+(-1.5-2*u)*x+(-.5+u)*m+1,b=(-1-f)*A+(1.5+f)*x+.5*m,y=f*A-f*x;for(let w=0;w!==a;++w)r[w]=p*o[d+w]+_*o[c+w]+b*o[l+w]+y*o[h+w];return r}},ea=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*d;return r}},na=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ia=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let m=(n-e)/(s-e),x=1-m;for(let A=0;A!==a;++A)r[A]=o[c+A]*x+o[l+A]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let x=o[c+m],A=o[l+m],p=f*u+m*2,_=h[p],b=h[p+1],y=t*u+m*2,w=d[y],M=d[y+1],C=Sp(n,e,_,w,s);r[m]=ld(C,x,b,M,A)}return r}};function ld(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=ld(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Mp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),nl(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ia(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case sl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;nl(this.settings)&&(gu(this.settings.inTangents,t),gu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&zf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],d=t[a+1];if(c!==d&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,u=h-n,f=h+n;for(let m=0;m!==n;++m){let x=e[h+m];if(x!==e[u+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=Go;var Ti=class extends fn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=ar;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="number";var oa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let d=c+a;c!==d;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mr=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}};Mr.prototype.ValueTypeName="quaternion";Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends fn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ar;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="vector";var ca=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hd=new ca,la=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var il=new ye,xu=new k,_u=new k,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){il.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(il,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ts||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=new k,Do=new dn,Nn=new k,Er=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,Do,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,Do,Nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Bo,Do,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,Do,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new k,yu=new jt,vu=new jt,$e=class extends Er{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,yu,vu),e.subVectors(vu,yu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bi=class extends Er{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ll=class extends ha{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Tr=class extends Sr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var bs=-90,ws=1,ua=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(bs,ws,t,e);s.layers=this.layers,this.add(s);let r=new $e(bs,ws,t,e);r.layers=this.layers,this.add(r);let o=new $e(bs,ws,t,e);o.layers=this.layers,this.add(o);let a=new $e(bs,ws,t,e);a.layers=this.layers,this.add(a);let l=new $e(bs,ws,t,e);l.layers=this.layers,this.add(l);let c=new $e(bs,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let A=!1;t.isWebGLRenderer===!0?A=t.state.buffers.depth.getReversed():A=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},da=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var kl="\\[\\]\\.:\\/",Ep=new RegExp("["+kl+"]","g"),zl="[^"+kl+"]",Cp="[^"+kl.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",zl),Pp=/(WCOD+)?/.source.replace("WCOD",Cp),Bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),Rp=new RegExp("^"+Tp+Pp+Bp+Dp+"$"),Ip=["material","materials","bones","map"],hl=class{constructor(t,e,n){let s=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(t){let e=Rp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=hl;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);var bu=new ye,Pr=class{constructor(t,e,n=0,s=1/0){this.ray=new ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(t,e=!0,n=[]){return ul(t,this,n,e),n.sort(wu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ul(t[s],this,n,e);return n.sort(wu),n}};function wu(i,t){return i.distance-t.distance}function ul(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ul(r[o],t,e,!0)}}var Os=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var dl=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Br=class extends oi{constructor(t=10,e=10,n=4473924,s=8947848){n=new ne(n),s=new ne(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,f=0,m=-a;u<=e;u++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=u===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let d=new Me;d.setAttribute("position",new me(l,3)),d.setAttribute("color",new me(c,3));let h=new Wn({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Dr=class extends Cn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Vl(i,t,e,n){let s=Lp(n);switch(e){case Dl:return i*t;case Il:return i*t/s.components*s.byteLength;case ya:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case va:return i*t*2/s.components*s.byteLength;case Rl:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case ba:return i*t*4/s.components*s.byteLength;case Fr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:case Ea:return Math.max(i,16)*Math.max(t,8)/4;case wa:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case Ca:case Ta:case Ba:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pa:case kr:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ja:case Ya:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Za:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zr:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lp(i){switch(i){case sn:case Cl:return{byteLength:1,components:1};case zs:case Tl:case Rn:return{byteLength:2,components:1};case xa:case _a:return{byteLength:2,components:4};case Bn:case ga:case Dn:return{byteLength:4,components:1};case Pl:case Bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Rd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Up(i){let t=new WeakMap;function e(a,l){let c=a.array,d=a.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let d=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,h[u]=x)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,oA=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,aA=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cA=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fA="gl_FragColor = linearToOutputTexel( gl_FragColor );",pA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gA=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_A=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MA=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,SA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,EA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,CA=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TA=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,PA=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,BA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DA=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,RA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IA=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LA=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,FA=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,UA=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,OA=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,NA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kA=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jA=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,KA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$A=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Em=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Xm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$m=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ng=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ag=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ie={alphahash_fragment:Op,alphahash_pars_fragment:Np,alphamap_fragment:kp,alphamap_pars_fragment:zp,alphatest_fragment:Vp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:Qp,begin_vertex:jp,beginnormal_vertex:Yp,bsdfs:qp,iridescence_fragment:Zp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:tA,clipping_planes_vertex:eA,color_fragment:nA,color_pars_fragment:iA,color_pars_vertex:sA,color_vertex:rA,common:oA,cube_uv_reflection_fragment:aA,defaultnormal_vertex:cA,displacementmap_pars_vertex:lA,displacementmap_vertex:hA,emissivemap_fragment:uA,emissivemap_pars_fragment:dA,colorspace_fragment:fA,colorspace_pars_fragment:pA,envmap_fragment:AA,envmap_common_pars_fragment:mA,envmap_pars_fragment:gA,envmap_pars_vertex:xA,envmap_physical_pars_fragment:PA,envmap_vertex:_A,fog_vertex:yA,fog_pars_vertex:vA,fog_fragment:bA,fog_pars_fragment:wA,gradientmap_pars_fragment:MA,lightmap_pars_fragment:SA,lights_lambert_fragment:EA,lights_lambert_pars_fragment:CA,lights_pars_begin:TA,lights_toon_fragment:BA,lights_toon_pars_fragment:DA,lights_phong_fragment:RA,lights_phong_pars_fragment:IA,lights_physical_fragment:LA,lights_physical_pars_fragment:FA,lights_fragment_begin:UA,lights_fragment_maps:OA,lights_fragment_end:NA,lightprobes_pars_fragment:kA,logdepthbuf_fragment:zA,logdepthbuf_pars_fragment:VA,logdepthbuf_pars_vertex:GA,logdepthbuf_vertex:HA,map_fragment:WA,map_pars_fragment:XA,map_particle_fragment:QA,map_particle_pars_fragment:jA,metalnessmap_fragment:YA,metalnessmap_pars_fragment:qA,morphinstance_vertex:ZA,morphcolor_vertex:JA,morphnormal_vertex:KA,morphtarget_pars_vertex:$A,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:lm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:Am,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:ym,shadowmap_vertex:vm,shadowmask_pars_fragment:bm,skinbase_vertex:wm,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:Em,specularmap_fragment:Cm,specularmap_pars_fragment:Tm,tonemapping_fragment:Pm,tonemapping_pars_fragment:Bm,transmission_fragment:Dm,transmission_pars_fragment:Rm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Fm,worldpos_vertex:Um,background_vert:Om,background_frag:Nm,backgroundCube_vert:km,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:Gm,depth_vert:Hm,depth_frag:Wm,distance_vert:Xm,distance_frag:Qm,equirect_vert:jm,equirect_frag:Ym,linedashed_vert:qm,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:Km,meshlambert_vert:$m,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:og,meshphysical_vert:ag,meshphysical_frag:cg,meshtoon_vert:lg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:Ag,sprite_frag:mg},_t={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},jn={basic:{uniforms:We([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:We([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:We([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:We([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:We([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ne(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:We([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:We([_t.points,_t.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:We([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:We([_t.common,_t.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:We([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:We([_t.sprite,_t.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:We([_t.common,_t.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:We([_t.lights,_t.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};jn.physical={uniforms:We([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var nc={r:0,b:0,g:0},gg=new ye,Id=new $t;Id.set(-1,0,0,0,1,0,0,0,1);function xg(i,t,e,n,s,r){let o=new ne(0),a=s===!0?0:1,l,c,d=null,h=0,u=null;function f(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=t.get(b,y)}return b}function m(_){let b=!1,y=f(_);y===null?A(o,a):y&&y.isColor&&(A(y,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,b){let y=f(b);y&&(y.isCubeTexture||y.mapping===Ir)?(c===void 0&&(c=new Ne(new Si(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:Ji(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Id),c.material.toneMapped=ae.getTransfer(y.colorSpace)!==ue,(d!==y||h!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,h=y.version,u=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ne(new br(2,2),new Ze({name:"BackgroundMaterial",uniforms:Ji(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ae.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||h!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,h=y.version,u=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function A(_,b){_.getRGB(nc,Nl(i)),e.buffers.color.setClear(nc.r,nc.g,nc.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,A(o,a)},render:m,addToRenderList:x,dispose:p}}function _g(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(R,I,z,L,F){let X=!1,W=h(R,L,z,I);r!==W&&(r=W,c(r.object)),X=f(R,L,z,F),X&&m(R,L,z,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(R,I,z,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function d(R){return i.deleteVertexArray(R)}function h(R,I,z,L){let F=L.wireframe===!0,X=n[I.id];X===void 0&&(X={},n[I.id]=X);let W=R.isInstancedMesh===!0?R.id:0,tt=X[W];tt===void 0&&(tt={},X[W]=tt);let Y=tt[z.id];Y===void 0&&(Y={},tt[z.id]=Y);let V=Y[F];return V===void 0&&(V=u(l()),Y[F]=V),V}function u(R){let I=[],z=[],L=[];for(let F=0;F<e;F++)I[F]=0,z[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:L,object:R,attributes:{},index:null}}function f(R,I,z,L){let F=r.attributes,X=I.attributes,W=0,tt=z.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let J=F[Y],At=X[Y];if(At===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(At=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(At=R.instanceColor)),J===void 0||J.attribute!==At||At&&J.data!==At.data)return!0;W++}return r.attributesNum!==W||r.index!==L}function m(R,I,z,L){let F={},X=I.attributes,W=0,tt=z.getAttributes();for(let Y in tt)if(tt[Y].location>=0){let J=X[Y];J===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));let At={};At.attribute=J,J&&J.data&&(At.data=J.data),F[Y]=At,W++}r.attributes=F,r.attributesNum=W,r.index=L}function x(){let R=r.newAttributes;for(let I=0,z=R.length;I<z;I++)R[I]=0}function A(R){p(R,0)}function p(R,I){let z=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;z[R]=1,L[R]===0&&(i.enableVertexAttribArray(R),L[R]=1),F[R]!==I&&(i.vertexAttribDivisor(R,I),F[R]=I)}function _(){let R=r.newAttributes,I=r.enabledAttributes;for(let z=0,L=I.length;z<L;z++)I[z]!==R[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function b(R,I,z,L,F,X,W){W===!0?i.vertexAttribIPointer(R,I,z,F,X):i.vertexAttribPointer(R,I,z,L,F,X)}function y(R,I,z,L){x();let F=L.attributes,X=z.getAttributes(),W=I.defaultAttributeValues;for(let tt in X){let Y=X[tt];if(Y.location>=0){let V=F[tt];if(V===void 0&&(tt==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),tt==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),V!==void 0){let J=V.normalized,At=V.itemSize,dt=t.get(V);if(dt===void 0)continue;let kt=dt.buffer,mt=dt.type,Jt=dt.bytesPerElement,q=mt===i.INT||mt===i.UNSIGNED_INT||V.gpuType===ga;if(V.isInterleavedBufferAttribute){let $=V.data,yt=$.stride,Nt=V.offset;if($.isInstancedInterleavedBuffer){for(let G=0;G<Y.locationSize;G++)p(Y.location+G,$.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let G=0;G<Y.locationSize;G++)A(Y.location+G);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let G=0;G<Y.locationSize;G++)b(Y.location+G,At/Y.locationSize,mt,J,yt*Jt,(Nt+At/Y.locationSize*G)*Jt,q)}else{if(V.isInstancedBufferAttribute){for(let $=0;$<Y.locationSize;$++)p(Y.location+$,V.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let $=0;$<Y.locationSize;$++)A(Y.location+$);i.bindBuffer(i.ARRAY_BUFFER,kt);for(let $=0;$<Y.locationSize;$++)b(Y.location+$,At/Y.locationSize,mt,J,At*Jt,At/Y.locationSize*$*Jt,q)}}else if(W!==void 0){let J=W[tt];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(Y.location,J);break;case 3:i.vertexAttrib3fv(Y.location,J);break;case 4:i.vertexAttrib4fv(Y.location,J);break;default:i.vertexAttrib1fv(Y.location,J)}}}}_()}function w(){E();for(let R in n){let I=n[R];for(let z in I){let L=I[z];for(let F in L){let X=L[F];for(let W in X)d(X[W].object),delete X[W];delete L[F]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let I=n[R.id];for(let z in I){let L=I[z];for(let F in L){let X=L[F];for(let W in X)d(X[W].object),delete X[W];delete L[F]}}delete n[R.id]}function C(R){for(let I in n){let z=n[I];for(let L in z){let F=z[L];if(F[R.id]===void 0)continue;let X=F[R.id];for(let W in X)d(X[W].object),delete X[W];delete F[R.id]}}}function v(R){for(let I in n){let z=n[I],L=R.isInstancedMesh===!0?R.id:0,F=z[L];if(F!==void 0){for(let X in F){let W=F[X];for(let tt in W)d(W[tt].object),delete W[tt];delete F[X]}delete z[L],Object.keys(z).length===0&&delete n[I]}}}function E(){B(),o=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:B,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:A,disableUnusedAttributes:_}}function yg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function a(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==xn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let v=C===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==sn&&C!==Dn&&!v&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Qt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:A,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:M}}function bg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qe,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,x=h.clipIntersection,A=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!A)r?d(null):c();else{let _=r?0:n,b=_*4,y=p.clippingState||null;l.value=y,y=d(m,u,b,f);for(let w=0;w!==b;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,m){let x=h!==null?h.length:0,A=null;if(x!==0){if(A=l.value,m!==!0||A===null){let p=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(A===null||A.length<p)&&(A=new Float32Array(p));for(let b=0,y=f;b!==x;++b,y+=4)o.copy(h[b]).applyMatrix4(_,a),o.normal.toArray(A,y),A[y+3]=o.constant}l.value=A,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,A}}var Hs=4,wg=6,Mg=20,Sg=256,Vr=new Bi,ud=new ne,Gl=null,Hl=0,Wl=0,Xl=!1,Eg=new k,Ki=new k,sc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Eg}=r;Gl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Gl,Hl,Wl),this._renderer.xr.enabled=Xl,t.scissorTest=!1,Gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===Zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Wl=this._renderer.getActiveMipmapLevel(),Xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ue,minFilter:Ue,generateMipmaps:!1,type:Rn,format:xn,colorSpace:cr,depthBuffer:!1},s=dd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dd(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Cg(r)),this._blurMaterial=Pg(r,t,e),this._ggxMaterial=Tg(r,t,e)}return s}_compileMaterial(t){let e=new Ne(new Me,t);this._renderer.compile(e,Vr)}_sceneToCubeUV(t,e,n,s,r){let l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ud),h.toneMapping=Pn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ne(new Si,new Hn({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,A=x.material,p=!1,_=t.background;_?_.isColor&&(A.color.copy(_),t.background=null,p=!0):(A.color.copy(ud),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[b]));let w=this._cubeSize;Gs(s,y*w,b>2?w:0,w,w),h.setRenderTarget(s),p&&h.render(x,l),h.render(t,l)}h.toneMapping=f,h.autoClear=u,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ii||t.mapping===Zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Gs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Vr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(c*c-d*d),u=c*1.25,f=h*u,{_lodMax:m}=this,x=this._sizeLods[n],A=3*x*(n>m-Hs?n-m+Hs:0),p=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=m-e,Gs(r,A,p,3*x,2*x),s.setRenderTarget(r),s.render(a,Vr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Gs(t,A,p,3*x,2*x),s.setRenderTarget(t),s.render(a,Vr)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let d=this._sizeLods[s],h=3*d*(s>this._lodMax-Hs?s-this._lodMax+Hs:0),u=4*(this._cubeSize-d);Gs(e,h,u,3*d,2*d),o.setRenderTarget(e),o.render(l,Vr)}};function Cg(i){let t=[],e=[],n=i,s=i-Hs+1+wg;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,d=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,u=6,f=3,m=new Float32Array(f*u*h),x=new Float32Array(f*u*h);for(let p=0;p<h;p++){let _=p%3*2/3-1,b=p>2?0:-1,y=[_,b,0,_+2/3,b,0,_+2/3,b+1,0,_,b,0,_+2/3,b+1,0,_,b+1,0];m.set(y,f*u*p);for(let w=0;w<u;w++){let M=d[w*2]*2-1,C=d[w*2+1]*2-1;p===0?Ki.set(1,C,M):p===1?Ki.set(-M,1,-C):p===2?Ki.set(-M,C,1):p===3?Ki.set(-1,C,-M):p===4?Ki.set(-M,-1,C):Ki.set(M,C,-1),Ki.toArray(x,(p*u+w)*f)}}let A=new Me;A.setAttribute("position",new un(m,f)),A.setAttribute("outputDirection",new un(x,f)),e.push(new Ne(A,null)),n>Hs&&n--}return{lodMeshes:e,sizeLods:t}}function dd(i,t,e){let n=new en(i,t,e);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tg(i,t,e){return new Ze({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Sg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ac(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Pg(i,t,e){return new Ze({name:"SphericalGaussianBlur",defines:{SAMPLES:Mg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ac(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function fd(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function pd(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function ac(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var rc=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Si(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Xn});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=Ue),new ua(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function Bg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===pa||f===Aa)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new rc(m.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,m=f===pa||f===Aa,x=f===Ii||f===Zi;if(m||x){let A=e.get(u),p=A!==void 0?A.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new sc(i)),A=m?n.fromEquirectangular(u,A):n.fromCubemap(u,A),A.texture.pmremVersion=u.pmremVersion,e.set(u,A),A.texture;if(A!==void 0)return A.texture;{let _=u.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new sc(i)),A=m?n.fromEquirectangular(u):n.fromCubemap(u),A.texture.pmremVersion=u.pmremVersion,e.set(u,A),u.addEventListener("dispose",d),A.texture):null}}}return u}function a(u,f){return f===pa?u.mapping=Ii:f===Aa&&(u.mapping=Zi),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Dg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ji("WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,t,e,n){let s={},r=new WeakMap;function o(h){let u=h.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(h){let u=h.attributes;for(let f in u)t.update(u[f],i.ARRAY_BUFFER)}function c(h){let u=[],f=h.index,m=h.attributes.position,x=0;if(m===void 0)return;if(f!==null){let _=f.array;x=f.version;for(let b=0,y=_.length;b<y;b+=3){let w=_[b+0],M=_[b+1],C=_[b+2];u.push(w,M,M,C,C,w)}}else{let _=m.array;x=m.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let w=b+0,M=b+1,C=b+2;u.push(w,M,M,C,C,w)}}let A=new(m.count>=65535?Ar:pr)(u,1);A.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,A)}function d(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Ig(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*o),e.update(u,n,1)}function c(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*o,f),e.update(u,n,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let x=0;for(let A=0;A<f;A++)x+=u[A];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Lg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(a);if(u===void 0||u.count!==h){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*h),C=new dr(M,y,w,h);C.type=Dn,C.needsUpdate=!0;let v=b*4;for(let B=0;B<h;B++){let R=A[B],I=p[B],z=_[B],L=y*w*4*B;for(let F=0;F<R.count;F++){let X=F*v;f===!0&&(s.fromBufferAttribute(R,F),M[L+X+0]=s.x,M[L+X+1]=s.y,M[L+X+2]=s.z,M[L+X+3]=0),m===!0&&(s.fromBufferAttribute(I,F),M[L+X+4]=s.x,M[L+X+5]=s.y,M[L+X+6]=s.z,M[L+X+7]=0),x===!0&&(s.fromBufferAttribute(z,F),M[L+X+8]=s.x,M[L+X+9]=s.y,M[L+X+10]=s.z,M[L+X+11]=z.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new jt(y,w)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ug(i,t,e,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var Og={[_l]:"LINEAR_TONE_MAPPING",[yl]:"REINHARD_TONE_MAPPING",[vl]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[Ml]:"AGX_TONE_MAPPING",[Sl]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function Ng(i,t,e,n,s,r){let o=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new Me;c.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new me([0,2,0,0,2,0],2));let d=new Jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ne(c,d),u=new Bi(-1,1,1,-1,0,1),f=null,m=null,x=!1,A,p=null,_=[],b=!1;this.setSize=function(y,w){o.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let M=0;M<_.length;M++){let C=_[M];C.setSize&&C.setSize(y,w)}},this.setEffects=function(y){_=y,b=_.length>0&&_[0].isRenderPass===!0;let w=o.width,M=o.height;_.length>0&&a===null&&(a=new en(w,M,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new en(w,M,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));for(let C=0;C<_.length;C++){let v=_[C];v.setSize&&v.setSize(w,M)}},this.begin=function(y,w){if(x||y.toneMapping===Pn&&_.length===0)return!1;if(p=w,w!==null){let M=w.width,C=w.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return b===!1&&y.setRenderTarget(o),A=y.toneMapping,y.toneMapping=Pn,!0},this.hasRenderPass=function(){return b},this.end=function(y,w){y.toneMapping=A,x=!0;let M=o,C=a;for(let v=0;v<_.length;v++){let E=_[v];E.enabled!==!1&&(E.render(y,C,M,w),E.needsSwap!==!1&&(M=C,C=C===a?l:a))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,d.defines={},ae.getTransfer(f)===ue&&(d.defines.SRGB_TRANSFER="");let v=Og[m];v&&(d.defines[v]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,y.setRenderTarget(p),y.render(h,u),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}var Ld=new tn,Yl=new Mi(1,1),Fd=new dr,Ud=new Xo,Od=new xr,Ad=[],md=[],gd=new Float32Array(16),xd=new Float32Array(9),_d=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cc(i,t){let e=md[t];e===void 0&&(e=new Int32Array(t),md[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function kg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(De(e,n))return;_d.set(n),i.uniformMatrix2fv(this.addr,!1,_d),Re(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(De(e,n))return;xd.set(n),i.uniformMatrix3fv(this.addr,!1,xd),Re(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(De(e,n))return;gd.set(n),i.uniformMatrix4fv(this.addr,!1,gd),Re(e,n)}}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yl.compareFunction=e.isReversedDepthBuffer()?ec:tc,r=Yl):r=Ld,e.setTexture2D(t||r,s)}function e0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ud,s)}function n0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Od,s)}function i0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fd,s)}function s0(i){switch(i){case 5126:return kg;case 35664:return zg;case 35665:return Vg;case 35666:return Gg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return Qg;case 35667:case 35671:return jg;case 35668:case 35672:return Yg;case 35669:case 35673:return qg;case 5125:return Zg;case 36294:return Jg;case 36295:return Kg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}function r0(i,t){i.uniform1fv(this.addr,t)}function o0(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function a0(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function c0(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function l0(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h0(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u0(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d0(i,t){i.uniform1iv(this.addr,t)}function f0(i,t){i.uniform2iv(this.addr,t)}function p0(i,t){i.uniform3iv(this.addr,t)}function A0(i,t){i.uniform4iv(this.addr,t)}function m0(i,t){i.uniform1uiv(this.addr,t)}function g0(i,t){i.uniform2uiv(this.addr,t)}function x0(i,t){i.uniform3uiv(this.addr,t)}function _0(i,t){i.uniform4uiv(this.addr,t)}function y0(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yl:o=Ld;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function v0(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ud,r[o])}function b0(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Od,r[o])}function w0(i,t,e){let n=this.cache,s=t.length,r=cc(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fd,r[o])}function M0(i){switch(i){case 5126:return r0;case 35664:return o0;case 35665:return a0;case 35666:return c0;case 35674:return l0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return A0;case 5125:return m0;case 36294:return g0;case 36295:return x0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return w0}}var ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s0(e.type)}},Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M0(e.type)}},Jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function yd(i,t){i.seq.push(t),i.map[t.id]=t}function S0(i,t,e){let n=i.name,s=n.length;for(Ql.lastIndex=0;;){let r=Ql.exec(n),o=Ql.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yd(e,c===void 0?new ql(a,i,t):new Zl(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Jl(a),yd(e,h)),e=h}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);S0(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function vd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var E0=37297,C0=0;function T0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var bd=new $t;function P0(i){ae._getMatrix(bd,ae.workingColorSpace,i);let t=`mat3( ${bd.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case lr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+T0(i.getShaderSource(t),a)}else return r}function B0(i,t){let e=P0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var D0={[_l]:"Linear",[yl]:"Reinhard",[vl]:"Cineon",[bl]:"ACESFilmic",[Ml]:"AgX",[Sl]:"Neutral",[wl]:"Custom"};function R0(i,t){let e=D0[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ic=new k;function I0(){ae.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),t=ic.y.toFixed(4),e=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function F0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Hr(i){return i!==""}function Md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(i){return i.replace(O0,k0)}var N0=new Map;function k0(i,t){let e=ie[t];if(e===void 0){let n=N0.get(t);if(n!==void 0)e=ie[n],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Kl(e)}var z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ed(i){return i.replace(z0,V0)}function V0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var G0={[Rr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function H0(i){return G0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W0={[Ii]:"ENVMAP_TYPE_CUBE",[Zi]:"ENVMAP_TYPE_CUBE",[Ir]:"ENVMAP_TYPE_CUBE_UV"};function X0(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":W0[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Q0={[Zi]:"ENVMAP_MODE_REFRACTION"};function j0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Y0={[fa]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function q0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Y0[i.combine]||"ENVMAP_BLENDING_NONE"}function Z0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=H0(e),c=X0(e),d=j0(e),h=q0(e),u=Z0(e),f=L0(e),m=F0(r),x=s.createProgram(),A,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hr).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(A=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?ie.tonemapping_pars_fragment:"",e.toneMapping!==Pn?R0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,B0("linearToOutputTexel",e.outputColorSpace),I0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),o=Kl(o),o=Md(o,e),o=Sd(o,e),a=Kl(a),a=Md(a,e),a=Sd(a,e),o=Ed(o),a=Ed(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,A=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+A+o,y=_+p+a,w=vd(s,s.VERTEX_SHADER,b),M=vd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,w),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(M)||"",F=I.trim(),X=z.trim(),W=L.trim(),tt=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,M);else{let V=wd(s,w,"vertex"),J=wd(s,M,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+V+`
`+J)}else F!==""?Qt("WebGLProgram: Program Info Log:",F):(X===""||W==="")&&(Y=!1);Y&&(R.diagnostics={runnable:tt,programLog:F,vertexShader:{log:X,prefix:A},fragmentShader:{log:W,prefix:p}})}s.deleteShader(w),s.deleteShader(M),v=new Ws(s,x),E=U0(s,x)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(x,E0)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=M,this}var K0=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new th(t),e.set(t,n)),n}},th=class{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}};function $0(i){return i===Ui||i===kr||i===zr}function tx(i,t,e,n,s,r){let o=new Rs,a=new $l,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,E,B,R,I,z){let L=R.fog,F=I.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,tt=t.get(v.envMap||X,W),Y=tt&&tt.mapping===Ir?tt.image.height:null,V=f[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let J=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,At=J!==void 0?J.length:0,dt=0;F.morphAttributes.position!==void 0&&(dt=1),F.morphAttributes.normal!==void 0&&(dt=2),F.morphAttributes.color!==void 0&&(dt=3);let kt,mt,Jt,q;if(V){let ge=jn[V];kt=ge.vertexShader,mt=ge.fragmentShader}else{kt=v.vertexShader,mt=v.fragmentShader;let ge=a.getVertexShaderStage(v),le=a.getFragmentShaderStage(v);a.update(v,ge,le),Jt=ge.id,q=le.id}let $=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,G=I.isBatchedMesh===!0,rt=!!v.map,at=!!v.matcap,ct=!!tt,st=!!v.aoMap,Ct=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,Wt=!!v.displacementMap,vt=!!v.emissiveMap,Xt=!!v.metalnessMap,ht=!!v.roughnessMap,D=v.anisotropy>0,qt=v.clearcoat>0,zt=v.dispersion>0,P=v.retroreflectivity>0,g=v.iridescence>0,T=v.sheen>0,O=v.transmission>0,H=D&&!!v.anisotropyMap,nt=qt&&!!v.clearcoatMap,ut=qt&&!!v.clearcoatNormalMap,K=qt&&!!v.clearcoatRoughnessMap,et=g&&!!v.iridescenceMap,ft=g&&!!v.iridescenceThicknessMap,Ft=T&&!!v.sheenColorMap,gt=T&&!!v.sheenRoughnessMap,lt=!!v.specularMap,Et=!!v.specularColorMap,Ht=!!v.specularIntensityMap,Kt=O&&!!v.transmissionMap,U=O&&!!v.thicknessMap,pt=!!v.gradientMap,it=!!v.alphaMap,xt=v.alphaTest>0,St=!!v.alphaHash,ot=!!v.extensions,Vt=Pn;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let Lt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:mt,defines:v.defines,customVertexShaderID:Jt,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:G,batchingColor:G&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:rt,matcap:at,envMap:ct,envMapMode:ct&&tt.mapping,envMapCubeUVHeight:Y,aoMap:st,lightMap:Ct,bumpMap:Dt,normalMap:Mt,displacementMap:Wt,emissiveMap:vt,normalMapObjectSpace:Mt&&v.normalMapType===qu,normalMapTangentSpace:Mt&&v.normalMapType===$a,packedNormalMap:Mt&&v.normalMapType===$a&&$0(v.normalMap.format),metalnessMap:Xt,roughnessMap:ht,anisotropy:D,anisotropyMap:H,clearcoat:qt,clearcoatMap:nt,clearcoatNormalMap:ut,clearcoatRoughnessMap:K,dispersion:zt,retroreflection:P,iridescence:g,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:T,sheenColorMap:Ft,sheenRoughnessMap:gt,specularMap:lt,specularColorMap:Et,specularIntensityMap:Ht,transmission:O,transmissionMap:Kt,thicknessMap:U,gradientMap:pt,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:xt,alphaHash:St,combine:v.combine,mapUv:rt&&m(v.map.channel),aoMapUv:st&&m(v.aoMap.channel),lightMapUv:Ct&&m(v.lightMap.channel),bumpMapUv:Dt&&m(v.bumpMap.channel),normalMapUv:Mt&&m(v.normalMap.channel),displacementMapUv:Wt&&m(v.displacementMap.channel),emissiveMapUv:vt&&m(v.emissiveMap.channel),metalnessMapUv:Xt&&m(v.metalnessMap.channel),roughnessMapUv:ht&&m(v.roughnessMap.channel),anisotropyMapUv:H&&m(v.anisotropyMap.channel),clearcoatMapUv:nt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:gt&&m(v.sheenRoughnessMap.channel),specularMapUv:lt&&m(v.specularMap.channel),specularColorMapUv:Et&&m(v.specularColorMap.channel),specularIntensityMapUv:Ht&&m(v.specularIntensityMap.channel),transmissionMapUv:Kt&&m(v.transmissionMap.channel),thicknessMapUv:U&&m(v.thicknessMap.channel),alphaMapUv:it&&m(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Mt||D),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(rt||it),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:dt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:rt&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===ue,decodeVideoTextureEmissive:vt&&v.emissiveMap.isVideoTexture===!0&&ae.getTransfer(v.emissiveMap.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gn,flipSided:v.side===Je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ot&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&v.extensions.multiDraw===!0||G)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function A(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)E.push(B),E.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(p(E,v),_(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapCubeUVHeight),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.morphAttributeCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function _(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function b(v){let E=f[v.type],B;if(E){let R=jn[E];B=cd.clone(R.uniforms)}else B=v.uniforms;return B}function y(v,E){let B=d.get(E);return B!==void 0?++B.usedTimes:(B=new J0(i,E,v,s),c.push(B),d.set(E,B)),B}function w(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function M(v){a.remove(v)}function C(){a.dispose()}return{getParameters:x,getProgramCacheKey:A,getUniforms:b,acquireProgram:y,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:C}}function ex(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,x,A,p){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:A,group:p},i[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=A,_.group=p),t++,_}function l(u,f,m,x,A,p,_){_.reversedDepth===!0&&(A=-A);let b=a(u,f,m,x,A,p);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,f,m,x,A,p){let _=a(u,f,m,x,A,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function d(u,f){e.length>1&&e.sort(u||nx),n.length>1&&n.sort(f||Td),s.length>1&&s.sort(f||Td)}function h(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Pd,i.set(n,[o])):s>=r.length?(o=new Pd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ne};break;case"SpotLight":e={position:new k,direction:new k,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ox=0;function ax(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cx(i){let t=new sx,e=rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new ye,o=new ye;function a(c){let d=0,h=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,m=0,x=0,A=0,p=0,_=0,b=0,y=0,w=0,M=0,C=0,v=0,E=0,B=0;c.sort(ax);for(let I=0,z=c.length;I<z;I++){let L=c[I],F=L.color,X=L.intensity,W=L.distance,tt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ui?tt=L.shadow.map.texture:tt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=F.r*X,h+=F.g*X,u+=F.b*X;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],X);B++}else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,J=e.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=tt;let At=V.getViewportCount();for(let dt=0;dt<At;dt++)n.sunShadowMatrix[x+dt]=V.getMatrix(dt),n.sunShadowCascade[x+dt]=V._cascadeData[dt];x+=At,m++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,J=e.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[A]=J,n.directionalShadowMap[A]=tt,n.directionalShadowMatrix[A]=L.shadow.matrix,w++}n.directional[A]=Y,A++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(F).multiplyScalar(X),Y.distance=W,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[_]=Y;let V=L.shadow;if(L.map&&(n.spotLightMap[v]=L.map,v++,V.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=V.matrix,L.castShadow){let J=e.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=tt,C++}_++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(F).multiplyScalar(X),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=Y,b++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let V=L.shadow,J=e.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=tt,n.pointShadowMatrix[p]=L.shadow.matrix,M++}n.point[p]=Y,p++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(X),Y.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[y]=Y,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==A||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==w||R.numPointShadows!==M||R.numSpotShadows!==C||R.numSpotMaps!==v||R.numLightProbes!==B)&&(n.sun.length=f,n.directional.length=A,n.spot.length=_,n.rectArea.length=b,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=B,R.sunLength=f,R.directionalLength=A,R.pointLength=p,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=w,R.numPointShadows=M,R.numSpotShadows=C,R.numSpotMaps=v,R.numLightProbes=B,n.version=ox++)}function l(c,d){let h=0,u=0,f=0,m=0,x=0,A=0,p=d.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),h++}else if(y.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(y.isSpotLight){let w=n.spot[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=n.hemi[A];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),A++}}}return{setup:a,setupView:l,state:n}}function Bd(i){let t=new cx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){e.push(u)}function a(u){n.push(u)}function l(u){s.push(u)}function c(){t.setup(e)}function d(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:d,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function lx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Bd(i),t.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,dx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],fx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Dd=new ye,Gr=new k,jl=new k;function px(i,t,e){let n=new Fs,s=new jt,r=new jt,o=new Ee,a=new Ko,l=new $o,c={},d=e.maxTextureSize,h={[Ri]:Je,[Je]:Ri,[gn]:gn},u=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(m,u),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let p=this.type;this.render=function(M,C,v){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||M.length===0)return;this.type===Eu&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let E=i.getRenderTarget(),B=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Xn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=p!==this.type;z&&C.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=M.length;L<F;L++){let X=M[L],W=X.shadow;if(W===void 0){Qt("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let tt=W.getFrameExtents();s.multiply(tt),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/tt.x),s.x=r.x*tt.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/tt.y),s.y=r.y*tt.y,W.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||z===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ns){if(X.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new en(s.x,s.y,{format:Ui,type:Rn,minFilter:Ue,magFilter:Ue,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new Mi(s.x,s.y,Dn),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=Vn,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Fe,W.map.depthTexture.magFilter=Fe}else X.isPointLight?(W.map=new rc(s.x),W.map.depthTexture=new Zo(s.x,Bn)):(W.map=new en(s.x,s.y),W.map.depthTexture=new Mi(s.x,s.y,Bn)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=Vn,this.type===Rr?(W.map.depthTexture.compareFunction=Y?ec:tc,W.map.depthTexture.minFilter=Ue,W.map.depthTexture.magFilter=Ue):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Fe,W.map.depthTexture.magFilter=Fe);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let V=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,v);for(let J=0;J<V;J++){let At=W.getCamera(J);if(X.isPointLight){let dt=W.camera,kt=W.matrix,mt=X.distance||dt.far;mt!==dt.far&&(dt.far=mt,dt.updateProjectionMatrix()),Gr.setFromMatrixPosition(X.matrixWorld),dt.position.copy(Gr),jl.copy(dt.position),jl.add(dx[J]),dt.up.copy(fx[J]),dt.lookAt(jl),dt.updateMatrixWorld(),kt.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Dd.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Dd,dt.coordinateSystem,dt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,J),i.clear();else{J===0&&(i.setRenderTarget(W.map),i.clear());let dt=W.getViewport(J);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),I.viewport(o)}n=W.getFrustum(J),y(C,v,At,X,this.type)}W.isPointLightShadow!==!0&&this.type===Ns&&_(W,v),W.needsUpdate=!1}p=this.type,A.needsUpdate=!1,i.setRenderTarget(E,B,R)};function _(M,C){let v=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new en(s.x,s.y,{format:Ui,type:Rn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(C,null,v,u,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(C,null,v,f,x,null)}function b(M,C,v,E){let B=null,R=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)B=R;else if(B=v.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let I=B.uuid,z=C.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let F=L[z];F===void 0&&(F=B.clone(),L[z]=F,C.addEventListener("dispose",w)),B=F}if(B.visible=C.visible,B.wireframe=C.wireframe,E===Ns?B.side=C.shadowSide!==null?C.shadowSide:C.side:B.side=C.shadowSide!==null?C.shadowSide:h[C.side],B.alphaMap=C.alphaMap,B.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,B.map=C.map,B.clipShadows=C.clipShadows,B.clippingPlanes=C.clippingPlanes,B.clipIntersection=C.clipIntersection,B.displacementMap=C.displacementMap,B.displacementScale=C.displacementScale,B.displacementBias=C.displacementBias,B.wireframeLinewidth=C.wireframeLinewidth,B.linewidth=C.linewidth,v.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let I=i.properties.get(B);I.light=v}return B}function y(M,C,v,E,B){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===Ns)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);let z=t.update(M),L=M.material;if(Array.isArray(L)){let F=z.groups;for(let X=0,W=F.length;X<W;X++){let tt=F[X],Y=L[tt.materialIndex];if(Y&&Y.visible){let V=b(M,Y,E,B);M.onBeforeShadow(i,M,C,v,z,V,tt),i.renderBufferDirect(v,null,z,V,M,tt),M.onAfterShadow(i,M,C,v,z,V,tt)}}}else if(L.visible){let F=b(M,L,E,B);M.onBeforeShadow(i,M,C,v,z,F,null),i.renderBufferDirect(v,null,z,F,M,null),M.onAfterShadow(i,M,C,v,z,F,null)}}let I=M.children;for(let z=0,L=I.length;z<L;z++)y(I[z],C,v,E,B)}function w(M){M.target.removeEventListener("dispose",w);for(let v in c){let E=c[v],B=M.target.uuid;B in E&&(E[B].dispose(),delete E[B])}}}function Ax(i,t){function e(){let U=!1,pt=new Ee,it=null,xt=new Ee(0,0,0,0);return{setMask:function(St){it!==St&&!U&&(i.colorMask(St,St,St,St),it=St)},setLocked:function(St){U=St},setClear:function(St,ot,Vt,Lt,ge){ge===!0&&(St*=Lt,ot*=Lt,Vt*=Lt),pt.set(St,ot,Vt,Lt),xt.equals(pt)===!1&&(i.clearColor(St,ot,Vt,Lt),xt.copy(pt))},reset:function(){U=!1,it=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,pt=!1,it=null,xt=null,St=null;return{setReversed:function(ot){if(pt!==ot){let Vt=t.get("EXT_clip_control");ot?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;let Lt=St;St=null,this.setClear(Lt)}},getReversed:function(){return pt},setTest:function(ot){ot?$(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(ot){it!==ot&&!U&&(i.depthMask(ot),it=ot)},setFunc:function(ot){if(pt&&(ot=od[ot]),xt!==ot){switch(ot){case Lo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Cs:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=ot}},setLocked:function(ot){U=ot},setClear:function(ot){St!==ot&&(St=ot,pt&&(ot=1-ot),i.clearDepth(ot))},reset:function(){U=!1,it=null,xt=null,St=null,pt=!1}}}function s(){let U=!1,pt=null,it=null,xt=null,St=null,ot=null,Vt=null,Lt=null,ge=null;return{setTest:function(le){U||(le?$(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(le){pt!==le&&!U&&(i.stencilMask(le),pt=le)},setFunc:function(le,vn,In){(it!==le||xt!==vn||St!==In)&&(i.stencilFunc(le,vn,In),it=le,xt=vn,St=In)},setOp:function(le,vn,In){(ot!==le||Vt!==vn||Lt!==In)&&(i.stencilOp(le,vn,In),ot=le,Vt=vn,Lt=In)},setLocked:function(le){U=le},setClear:function(le){ge!==le&&(i.clearStencil(le),ge=le)},reset:function(){U=!1,pt=null,it=null,xt=null,St=null,ot=null,Vt=null,Lt=null,ge=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,d={},h={},u={},f=new WeakMap,m=[],x=null,A=!1,p=null,_=null,b=null,y=null,w=null,M=null,C=null,v=new ne(0,0,0),E=0,B=!1,R=null,I=null,z=null,L=null,F=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,tt=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=tt>=1):Y.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=tt>=2);let V=null,J={},At=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),kt=new Ee().fromArray(At),mt=new Ee().fromArray(dt);function Jt(U,pt,it,xt){let St=new Uint8Array(4),ot=i.createTexture();i.bindTexture(U,ot),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<it;Vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(pt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return ot}let q={};q[i.TEXTURE_2D]=Jt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=Jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=Jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=Jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Es),Dt(!1),Mt(fl),$(i.CULL_FACE),st(Xn);function $(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function yt(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Nt(U,pt){return u[U]!==pt?(i.bindFramebuffer(U,pt),u[U]=pt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function G(U,pt){let it=m,xt=!1;if(U){it=f.get(pt),it===void 0&&(it=[],f.set(pt,it));let St=U.textures;if(it.length!==St.length||it[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Vt=St.length;ot<Vt;ot++)it[ot]=i.COLOR_ATTACHMENT0+ot;it.length=St.length,xt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,xt=!0);xt&&i.drawBuffers(it)}function rt(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let at={[qi]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Pu]:i.FUNC_REVERSE_SUBTRACT};at[Bu]=i.MIN,at[Du]=i.MAX;let ct={[Ru]:i.ZERO,[Iu]:i.ONE,[Lu]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Uu]:i.DST_ALPHA,[Fu]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Gu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function st(U,pt,it,xt,St,ot,Vt,Lt,ge,le){if(U===Xn){A===!0&&(yt(i.BLEND),A=!1);return}if(A===!1&&($(i.BLEND),A=!0),U!==Cu){if(U!==p||le!==B){if((_!==qi||w!==qi)&&(i.blendEquation(i.FUNC_ADD),_=qi,w=qi),le)switch(U){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ml:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",U);break}else switch(U){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",U);break}b=null,y=null,M=null,C=null,v.set(0,0,0),E=0,p=U,B=le}return}St=St||pt,ot=ot||it,Vt=Vt||xt,(pt!==_||St!==w)&&(i.blendEquationSeparate(at[pt],at[St]),_=pt,w=St),(it!==b||xt!==y||ot!==M||Vt!==C)&&(i.blendFuncSeparate(ct[it],ct[xt],ct[ot],ct[Vt]),b=it,y=xt,M=ot,C=Vt),(Lt.equals(v)===!1||ge!==E)&&(i.blendColor(Lt.r,Lt.g,Lt.b,ge),v.copy(Lt),E=ge),p=U,B=!1}function Ct(U,pt){U.side===gn?yt(i.CULL_FACE):$(i.CULL_FACE);let it=U.side===Je;pt&&(it=!it),Dt(it),U.blending===ks&&U.transparent===!1?st(Xn):st(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;a.setTest(xt),xt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(U){R!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),R=U)}function Mt(U){U!==Mu?($(i.CULL_FACE),U!==I&&(U===fl?i.cullFace(i.BACK):U===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),I=U}function Wt(U){U!==z&&(W&&i.lineWidth(U),z=U)}function vt(U,pt,it){U?($(i.POLYGON_OFFSET_FILL),(L!==pt||F!==it)&&(L=pt,F=it,o.getReversed()&&(pt=-pt),i.polygonOffset(pt,it))):yt(i.POLYGON_OFFSET_FILL)}function Xt(U){U?$(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function ht(U){U===void 0&&(U=i.TEXTURE0+X-1),V!==U&&(i.activeTexture(U),V=U)}function D(U,pt,it){it===void 0&&(V===null?it=i.TEXTURE0+X-1:it=V);let xt=J[it];xt===void 0&&(xt={type:void 0,texture:void 0},J[it]=xt),(xt.type!==U||xt.texture!==pt)&&(V!==it&&(i.activeTexture(it),V=it),i.bindTexture(U,pt||q[U]),xt.type=U,xt.texture=pt)}function qt(){let U=J[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function zt(){try{i.compressedTexImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function P(){try{i.compressedTexImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function g(){try{i.texSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function T(){try{i.texSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function O(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function nt(){try{i.texStorage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function ut(){try{i.texStorage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function K(){try{i.texImage2D(...arguments)}catch(U){Yt("WebGLState:",U)}}function et(){try{i.texImage3D(...arguments)}catch(U){Yt("WebGLState:",U)}}function ft(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function Ft(U,pt){h[U]!==pt&&(i.pixelStorei(U,pt),h[U]=pt)}function gt(U){kt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),kt.copy(U))}function lt(U){mt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),mt.copy(U))}function Et(U,pt){let it=c.get(pt);it===void 0&&(it=new WeakMap,c.set(pt,it));let xt=it.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(pt,U.name),it.set(U,xt))}function Ht(U,pt){let xt=c.get(pt).get(U);l.get(pt)!==xt&&(i.uniformBlockBinding(pt,xt,U.__bindingPointIndex),l.set(pt,xt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},V=null,J={},u={},f=new WeakMap,m=[],x=null,A=!1,p=null,_=null,b=null,y=null,w=null,M=null,C=null,v=new ne(0,0,0),E=0,B=!1,R=null,I=null,z=null,L=null,F=null,kt.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:yt,bindFramebuffer:Nt,drawBuffers:G,useProgram:rt,setBlending:st,setMaterial:Ct,setFlipSided:Dt,setCullFace:Mt,setLineWidth:Wt,setPolygonOffset:vt,setScissorTest:Xt,activeTexture:ht,bindTexture:D,unbindTexture:qt,compressedTexImage2D:zt,compressedTexImage3D:P,texImage2D:K,texImage3D:et,pixelStorei:Ft,getParameter:ft,updateUBOMapping:Et,uniformBlockBinding:Ht,texStorage2D:nt,texStorage3D:ut,texSubImage2D:g,texSubImage3D:T,compressedTexSubImage2D:O,compressedTexSubImage3D:H,scissor:gt,viewport:lt,reset:Kt}}function mx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,d=new WeakMap,h=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,g){return m?new OffscreenCanvas(P,g):hr("canvas")}function A(P,g,T){let O=1,H=zt(P);if((H.width>T||H.height>T)&&(O=T/Math.max(H.width,H.height)),O<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let nt=Math.floor(O*H.width),ut=Math.floor(O*H.height);u===void 0&&(u=x(nt,ut));let K=g?x(nt,ut):u;return K.width=nt,K.height=ut,K.getContext("2d").drawImage(P,0,0,nt,ut),Qt("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+nt+"x"+ut+")."),K}else return"data"in P&&Qt("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),P;return P}function p(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,g,T,O,H,nt=!1){if(P!==null){if(i[P]!==void 0)return i[P];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ut;O&&(ut=t.get("EXT_texture_norm16"),ut||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=g;if(g===i.RED&&(T===i.FLOAT&&(K=i.R32F),T===i.HALF_FLOAT&&(K=i.R16F),T===i.UNSIGNED_BYTE&&(K=i.R8),T===i.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),T===i.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),g===i.RED_INTEGER&&(T===i.UNSIGNED_BYTE&&(K=i.R8UI),T===i.UNSIGNED_SHORT&&(K=i.R16UI),T===i.UNSIGNED_INT&&(K=i.R32UI),T===i.BYTE&&(K=i.R8I),T===i.SHORT&&(K=i.R16I),T===i.INT&&(K=i.R32I)),g===i.RG&&(T===i.FLOAT&&(K=i.RG32F),T===i.HALF_FLOAT&&(K=i.RG16F),T===i.UNSIGNED_BYTE&&(K=i.RG8),T===i.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),T===i.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(T===i.UNSIGNED_BYTE&&(K=i.RG8UI),T===i.UNSIGNED_SHORT&&(K=i.RG16UI),T===i.UNSIGNED_INT&&(K=i.RG32UI),T===i.BYTE&&(K=i.RG8I),T===i.SHORT&&(K=i.RG16I),T===i.INT&&(K=i.RG32I)),g===i.RGB_INTEGER&&(T===i.UNSIGNED_BYTE&&(K=i.RGB8UI),T===i.UNSIGNED_SHORT&&(K=i.RGB16UI),T===i.UNSIGNED_INT&&(K=i.RGB32UI),T===i.BYTE&&(K=i.RGB8I),T===i.SHORT&&(K=i.RGB16I),T===i.INT&&(K=i.RGB32I)),g===i.RGBA_INTEGER&&(T===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),T===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),T===i.UNSIGNED_INT&&(K=i.RGBA32UI),T===i.BYTE&&(K=i.RGBA8I),T===i.SHORT&&(K=i.RGBA16I),T===i.INT&&(K=i.RGBA32I)),g===i.RGB&&(T===i.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),T===i.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),T===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),T===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),g===i.RGBA){let et=nt?lr:ae.getTransfer(H);T===i.FLOAT&&(K=i.RGBA32F),T===i.HALF_FLOAT&&(K=i.RGBA16F),T===i.UNSIGNED_BYTE&&(K=et===ue?i.SRGB8_ALPHA8:i.RGBA8),T===i.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),T===i.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),T===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),T===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function w(P,g){let T;return P?g===null||g===Bn||g===Vs?T=i.DEPTH24_STENCIL8:g===Dn?T=i.DEPTH32F_STENCIL8:g===zs&&(T=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Bn||g===Vs?T=i.DEPTH_COMPONENT24:g===Dn?T=i.DEPTH_COMPONENT32F:g===zs&&(T=i.DEPTH_COMPONENT16),T}function M(P,g){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Fe&&P.minFilter!==Ue?Math.log2(Math.max(g.width,g.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?g.mipmaps.length:1}function C(P){let g=P.target;g.removeEventListener("dispose",C),E(g),g.isVideoTexture&&d.delete(g),g.isHTMLTexture&&h.delete(g)}function v(P){let g=P.target;g.removeEventListener("dispose",v),R(g)}function E(P){let g=n.get(P);if(g.__webglInit===void 0)return;let T=P.source,O=f.get(T);if(O){let H=O[g.__cacheKey];H.usedTimes--,H.usedTimes===0&&B(P),Object.keys(O).length===0&&f.delete(T)}n.remove(P)}function B(P){let g=n.get(P);i.deleteTexture(g.__webglTexture);let T=P.source,O=f.get(T);delete O[g.__cacheKey],o.memory.textures--}function R(P){let g=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(g.__webglFramebuffer[O]))for(let H=0;H<g.__webglFramebuffer[O].length;H++)i.deleteFramebuffer(g.__webglFramebuffer[O][H]);else i.deleteFramebuffer(g.__webglFramebuffer[O]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[O])}else{if(Array.isArray(g.__webglFramebuffer))for(let O=0;O<g.__webglFramebuffer.length;O++)i.deleteFramebuffer(g.__webglFramebuffer[O]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let O=0;O<g.__webglColorRenderbuffer.length;O++)g.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[O]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let T=P.textures;for(let O=0,H=T.length;O<H;O++){let nt=n.get(T[O]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(T[O])}n.remove(P)}let I=0;function z(){I=0}function L(){return I}function F(P){I=P}function X(){let P=I;return P>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function W(P){let g=[];return g.push(P.wrapS),g.push(P.wrapT),g.push(P.wrapR||0),g.push(P.magFilter),g.push(P.minFilter),g.push(P.anisotropy),g.push(P.internalFormat),g.push(P.format),g.push(P.type),g.push(P.generateMipmaps),g.push(P.premultiplyAlpha),g.push(P.flipY),g.push(P.unpackAlignment),g.push(P.colorSpace),g.join()}function tt(P,g){let T=n.get(P);if(P.isVideoTexture&&D(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&T.__version!==P.version){let O=P.image;if(O===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(T,P,g);return}}else P.isExternalTexture&&(T.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,T.__webglTexture,i.TEXTURE0+g)}function Y(P,g){let T=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&T.__version!==P.version){yt(T,P,g);return}else P.isExternalTexture&&(T.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,T.__webglTexture,i.TEXTURE0+g)}function V(P,g){let T=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&T.__version!==P.version){yt(T,P,g);return}e.bindTexture(i.TEXTURE_3D,T.__webglTexture,i.TEXTURE0+g)}function J(P,g){let T=n.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&T.__version!==P.version){Nt(T,P,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+g)}let At={[zo]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},dt={[Fe]:i.NEAREST,[ju]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[Ue]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},kt={[Ju]:i.NEVER,[nd]:i.ALWAYS,[Ku]:i.LESS,[tc]:i.LEQUAL,[$u]:i.EQUAL,[ec]:i.GEQUAL,[td]:i.GREATER,[ed]:i.NOTEQUAL};function mt(P,g){if(g.type===Dn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Ue||g.magFilter===ma||g.magFilter===Lr||g.magFilter===Li||g.minFilter===Ue||g.minFilter===ma||g.minFilter===Lr||g.minFilter===Li)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,At[g.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,At[g.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,At[g.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,dt[g.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,dt[g.minFilter]),g.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,kt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Fe||g.minFilter!==Lr&&g.minFilter!==Li||g.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let T=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,T.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Jt(P,g){let T=!1;P.__webglInit===void 0&&(P.__webglInit=!0,g.addEventListener("dispose",C));let O=g.source,H=f.get(O);H===void 0&&(H={},f.set(O,H));let nt=W(g);if(nt!==P.__cacheKey){H[nt]===void 0&&(H[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,T=!0),H[nt].usedTimes++;let ut=H[P.__cacheKey];ut!==void 0&&(H[P.__cacheKey].usedTimes--,ut.usedTimes===0&&B(g)),P.__cacheKey=nt,P.__webglTexture=H[nt].texture}return T}function q(P,g,T){return Math.floor(Math.floor(P/T)/g)}function $(P,g,T,O){let nt=P.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,T,O,g.data);else{nt.sort((Ft,gt)=>Ft.start-gt.start);let ut=0;for(let Ft=1;Ft<nt.length;Ft++){let gt=nt[ut],lt=nt[Ft],Et=gt.start+gt.count,Ht=q(lt.start,g.width,4),Kt=q(gt.start,g.width,4);lt.start<=Et+1&&Ht===Kt&&q(lt.start+lt.count-1,g.width,4)===Ht?gt.count=Math.max(gt.count,lt.start+lt.count-gt.start):(++ut,nt[ut]=lt)}nt.length=ut+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Ft=0,gt=nt.length;Ft<gt;Ft++){let lt=nt[Ft],Et=Math.floor(lt.start/4),Ht=Math.ceil(lt.count/4),Kt=Et%g.width,U=Math.floor(Et/g.width),pt=Ht,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Kt,U,pt,it,T,O,g.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function yt(P,g,T){let O=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(O=i.TEXTURE_3D);let H=Jt(P,g),nt=g.source;e.bindTexture(O,P.__webglTexture,i.TEXTURE0+T);let ut=n.get(nt);if(nt.version!==ut.__version||H===!0){if(e.activeTexture(i.TEXTURE0+T),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let it=ae.getPrimaries(ae.workingColorSpace),xt=g.colorSpace===ai?null:ae.getPrimaries(g.colorSpace),St=g.colorSpace===ai||it===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let et=A(g.image,!1,s.maxTextureSize);et=qt(g,et);let ft=r.convert(g.format,g.colorSpace),Ft=r.convert(g.type),gt=y(g.internalFormat,ft,Ft,g.normalized,g.colorSpace,g.isVideoTexture);mt(O,g);let lt,Et=g.mipmaps,Ht=g.isVideoTexture!==!0,Kt=ut.__version===void 0||H===!0,U=nt.dataReady,pt=M(g,et);if(g.isDepthTexture)gt=w(g.format===Fi,g.type),Kt&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,gt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,gt,et.width,et.height,0,ft,Ft,null));else if(g.isDataTexture)if(Et.length>0){Ht&&Kt&&e.texStorage2D(i.TEXTURE_2D,pt,gt,Et[0].width,Et[0].height);for(let it=0,xt=Et.length;it<xt;it++)lt=Et[it],Ht?U&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt.width,lt.height,ft,Ft,lt.data):e.texImage2D(i.TEXTURE_2D,it,gt,lt.width,lt.height,0,ft,Ft,lt.data);g.generateMipmaps=!1}else Ht?(Kt&&e.texStorage2D(i.TEXTURE_2D,pt,gt,et.width,et.height),U&&$(g,et,ft,Ft)):e.texImage2D(i.TEXTURE_2D,0,gt,et.width,et.height,0,ft,Ft,et.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Ht&&Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,gt,Et[0].width,Et[0].height,et.depth);for(let it=0,xt=Et.length;it<xt;it++)if(lt=Et[it],g.format!==xn)if(ft!==null)if(Ht){if(U)if(g.layerUpdates.size>0){let St=Vl(lt.width,lt.height,g.format,g.type);for(let ot of g.layerUpdates){let Vt=lt.data.subarray(ot*St/lt.data.BYTES_PER_ELEMENT,(ot+1)*St/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,ot,lt.width,lt.height,1,ft,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,lt.width,lt.height,et.depth,ft,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,gt,lt.width,lt.height,et.depth,0,lt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,lt.width,lt.height,et.depth,ft,Ft,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,gt,lt.width,lt.height,et.depth,0,ft,Ft,lt.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Ht&&Kt&&e.texStorage2D(i.TEXTURE_2D,pt,gt,Et[0].width,Et[0].height);for(let it=0,xt=Et.length;it<xt;it++)lt=Et[it],g.format!==xn?ft!==null?Ht?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,lt.width,lt.height,ft,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,gt,lt.width,lt.height,0,lt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?U&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt.width,lt.height,ft,Ft,lt.data):e.texImage2D(i.TEXTURE_2D,it,gt,lt.width,lt.height,0,ft,Ft,lt.data)}else if(g.isDataArrayTexture)if(Ht){if(Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,gt,et.width,et.height,et.depth),U)if(g.layerUpdates.size>0){let it=Vl(et.width,et.height,g.format,g.type);for(let xt of g.layerUpdates){let St=et.data.subarray(xt*it/et.data.BYTES_PER_ELEMENT,(xt+1)*it/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,et.width,et.height,1,ft,Ft,St)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ft,Ft,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,et.width,et.height,et.depth,0,ft,Ft,et.data);else if(g.isData3DTexture)Ht?(Kt&&e.texStorage3D(i.TEXTURE_3D,pt,gt,et.width,et.height,et.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ft,Ft,et.data)):e.texImage3D(i.TEXTURE_3D,0,gt,et.width,et.height,et.depth,0,ft,Ft,et.data);else if(g.isFramebufferTexture){if(Kt)if(Ht)e.texStorage2D(i.TEXTURE_2D,pt,gt,et.width,et.height);else{let it=et.width,xt=et.height;for(let St=0;St<pt;St++)e.texImage2D(i.TEXTURE_2D,St,gt,it,xt,0,ft,Ft,null),it>>=1,xt>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),et.parentNode!==it){it.appendChild(et),h.add(g),it.onpaint=xt=>{let St=xt.changedElements;for(let ot of h)St.includes(ot.image)&&(ot.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let St=i.RGBA,ot=i.RGBA,Vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,St,ot,Vt,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Ht&&Kt){let it=zt(Et[0]);e.texStorage2D(i.TEXTURE_2D,pt,gt,it.width,it.height)}for(let it=0,xt=Et.length;it<xt;it++)lt=Et[it],Ht?U&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft,Ft,lt):e.texImage2D(i.TEXTURE_2D,it,gt,ft,Ft,lt);g.generateMipmaps=!1}else if(Ht){if(Kt){let it=zt(et);e.texStorage2D(i.TEXTURE_2D,pt,gt,it.width,it.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ft,et)}else e.texImage2D(i.TEXTURE_2D,0,gt,ft,Ft,et);p(g)&&_(O),ut.__version=nt.version,g.onUpdate&&g.onUpdate(g)}P.__version=g.version}function Nt(P,g,T){if(g.image.length!==6)return;let O=Jt(P,g),H=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+T);let nt=n.get(H);if(H.version!==nt.__version||O===!0){e.activeTexture(i.TEXTURE0+T);let ut=ae.getPrimaries(ae.workingColorSpace),K=g.colorSpace===ai?null:ae.getPrimaries(g.colorSpace),et=g.colorSpace===ai||ut===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ft=g.isCompressedTexture||g.image[0].isCompressedTexture,Ft=g.image[0]&&g.image[0].isDataTexture,gt=[];for(let ot=0;ot<6;ot++)!ft&&!Ft?gt[ot]=A(g.image[ot],!0,s.maxCubemapSize):gt[ot]=Ft?g.image[ot].image:g.image[ot],gt[ot]=qt(g,gt[ot]);let lt=gt[0],Et=r.convert(g.format,g.colorSpace),Ht=r.convert(g.type),Kt=y(g.internalFormat,Et,Ht,g.normalized,g.colorSpace),U=g.isVideoTexture!==!0,pt=nt.__version===void 0||O===!0,it=H.dataReady,xt=M(g,lt);mt(i.TEXTURE_CUBE_MAP,g);let St;if(ft){U&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Kt,lt.width,lt.height);for(let ot=0;ot<6;ot++){St=gt[ot].mipmaps;for(let Vt=0;Vt<St.length;Vt++){let Lt=St[Vt];g.format!==xn?Et!==null?U?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Lt.width,Lt.height,Et,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,Kt,Lt.width,Lt.height,0,Lt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,0,0,Lt.width,Lt.height,Et,Ht,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt,Kt,Lt.width,Lt.height,0,Et,Ht,Lt.data)}}}else{if(St=g.mipmaps,U&&pt){St.length>0&&xt++;let ot=zt(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Kt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Ft){U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,gt[ot].width,gt[ot].height,Et,Ht,gt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Kt,gt[ot].width,gt[ot].height,0,Et,Ht,gt[ot].data);for(let Vt=0;Vt<St.length;Vt++){let ge=St[Vt].image[ot].image;U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,ge.width,ge.height,Et,Ht,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,Kt,ge.width,ge.height,0,Et,Ht,ge.data)}}else{U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Et,Ht,gt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Kt,Et,Ht,gt[ot]);for(let Vt=0;Vt<St.length;Vt++){let Lt=St[Vt];U?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,0,0,Et,Ht,Lt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt+1,Kt,Et,Ht,Lt.image[ot])}}}p(g)&&_(i.TEXTURE_CUBE_MAP),nt.__version=H.version,g.onUpdate&&g.onUpdate(g)}P.__version=g.version}function G(P,g,T,O,H,nt){let ut=r.convert(T.format,T.colorSpace),K=r.convert(T.type),et=y(T.internalFormat,ut,K,T.normalized,T.colorSpace),ft=n.get(g),Ft=n.get(T);if(Ft.__renderTarget=g,!ft.__hasExternalTextures){let gt=Math.max(1,g.width>>nt),lt=Math.max(1,g.height>>nt);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?e.texImage3D(H,nt,et,gt,lt,g.depth,0,ut,K,null):e.texImage2D(H,nt,et,gt,lt,0,ut,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ht(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,H,Ft.__webglTexture,0,Xt(g)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,H,Ft.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(P,g,T){if(i.bindRenderbuffer(i.RENDERBUFFER,P),g.depthBuffer){let O=g.depthTexture,H=O&&O.isDepthTexture?O.type:null,nt=w(g.stencilBuffer,H),ut=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(g),nt,g.width,g.height):T?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(g),nt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,nt,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,P)}else{let O=g.textures;for(let H=0;H<O.length;H++){let nt=O[H],ut=r.convert(nt.format,nt.colorSpace),K=r.convert(nt.type),et=y(nt.internalFormat,ut,K,nt.normalized,nt.colorSpace);ht(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(g),et,g.width,g.height):T?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(g),et,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,et,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(P,g,T){let O=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(g.depthTexture);if(H.__renderTarget=g,(!H.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),O){if(H.__webglInit===void 0&&(H.__webglInit=!0,g.depthTexture.addEventListener("dispose",C)),H.__webglTexture===void 0){H.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),mt(i.TEXTURE_CUBE_MAP,g.depthTexture);let ft=r.convert(g.depthTexture.format),Ft=r.convert(g.depthTexture.type),gt;g.depthTexture.format===Vn?gt=i.DEPTH_COMPONENT24:g.depthTexture.format===Fi&&(gt=i.DEPTH24_STENCIL8);for(let lt=0;lt<6;lt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,gt,g.width,g.height,0,ft,Ft,null)}}else tt(g.depthTexture,0);let nt=H.__webglTexture,ut=Xt(g),K=O?i.TEXTURE_CUBE_MAP_POSITIVE_X+T:i.TEXTURE_2D,et=g.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===Vn)ht(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,K,nt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,et,K,nt,0);else if(g.depthTexture.format===Fi)ht(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,K,nt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,et,K,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(P){let g=n.get(P),T=P.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==P.depthTexture){let O=P.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),O){let H=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,O.removeEventListener("dispose",H)};O.addEventListener("dispose",H),g.__depthDisposeCallback=H}g.__boundDepthTexture=O}if(P.depthTexture&&!g.__autoAllocateDepthBuffer)if(T)for(let O=0;O<6;O++)at(g.__webglFramebuffer[O],P,O);else{let O=P.texture.mipmaps;O&&O.length>0?at(g.__webglFramebuffer[0],P,0):at(g.__webglFramebuffer,P,0)}else if(T){g.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[O]),g.__webglDepthbuffer[O]===void 0)g.__webglDepthbuffer[O]=i.createRenderbuffer(),rt(g.__webglDepthbuffer[O],P,!1);else{let H=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=g.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,nt)}}else{let O=P.texture.mipmaps;if(O&&O.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),rt(g.__webglDepthbuffer,P,!1);else{let H=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,g,T){let O=n.get(P);g!==void 0&&G(O.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),T!==void 0&&ct(P)}function Ct(P){let g=P.texture,T=n.get(P),O=n.get(g);P.addEventListener("dispose",v);let H=P.textures,nt=P.isWebGLCubeRenderTarget===!0,ut=H.length>1;if(ut||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=g.version,o.memory.textures++),nt){T.__webglFramebuffer=[];for(let K=0;K<6;K++)if(g.mipmaps&&g.mipmaps.length>0){T.__webglFramebuffer[K]=[];for(let et=0;et<g.mipmaps.length;et++)T.__webglFramebuffer[K][et]=i.createFramebuffer()}else T.__webglFramebuffer[K]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){T.__webglFramebuffer=[];for(let K=0;K<g.mipmaps.length;K++)T.__webglFramebuffer[K]=i.createFramebuffer()}else T.__webglFramebuffer=i.createFramebuffer();if(ut)for(let K=0,et=H.length;K<et;K++){let ft=n.get(H[K]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ht(P)===!1){T.__webglMultisampledFramebuffer=i.createFramebuffer(),T.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,T.__webglMultisampledFramebuffer);for(let K=0;K<H.length;K++){let et=H[K];T.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,T.__webglColorRenderbuffer[K]);let ft=r.convert(et.format,et.colorSpace),Ft=r.convert(et.type),gt=y(et.internalFormat,ft,Ft,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),lt=Xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,gt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,T.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(T.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(T.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),mt(i.TEXTURE_CUBE_MAP,g);for(let K=0;K<6;K++)if(g.mipmaps&&g.mipmaps.length>0)for(let et=0;et<g.mipmaps.length;et++)G(T.__webglFramebuffer[K][et],P,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,et);else G(T.__webglFramebuffer[K],P,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);p(g)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let K=0,et=H.length;K<et;K++){let ft=H[K],Ft=n.get(ft),gt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(gt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Ft.__webglTexture),mt(gt,ft),G(T.__webglFramebuffer,P,ft,i.COLOR_ATTACHMENT0+K,gt,0),p(ft)&&_(gt)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(K=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,O.__webglTexture),mt(K,g),g.mipmaps&&g.mipmaps.length>0)for(let et=0;et<g.mipmaps.length;et++)G(T.__webglFramebuffer[et],P,g,i.COLOR_ATTACHMENT0,K,et);else G(T.__webglFramebuffer,P,g,i.COLOR_ATTACHMENT0,K,0);p(g)&&_(K),e.unbindTexture()}P.depthBuffer&&ct(P)}function Dt(P){let g=P.textures;for(let T=0,O=g.length;T<O;T++){let H=g[T];if(p(H)){let nt=b(P),ut=n.get(H).__webglTexture;e.bindTexture(nt,ut),_(nt),e.unbindTexture()}}}let Mt=[],Wt=[];function vt(P){if(P.samples>0){if(ht(P)===!1){let g=P.textures,T=P.width,O=P.height,H=i.COLOR_BUFFER_BIT,nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(P),K=g.length>1;if(K)for(let ft=0;ft<g.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);let et=P.texture.mipmaps;et&&et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ft=0;ft<g.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ft]);let Ft=n.get(g[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,T,O,0,0,T,O,H,i.NEAREST),l===!0&&(Mt.length=0,Wt.length=0,Mt.push(i.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(Mt.push(nt),Wt.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Wt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ft=0;ft<g.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ft]);let Ft=n.get(g[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let g=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Xt(P){return Math.min(s.maxSamples,P.samples)}function ht(P){let g=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function D(P){let g=o.render.frame;d.get(P)!==g&&(d.set(P,g),P.update())}function qt(P,g){let T=P.colorSpace,O=P.format,H=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||T!==cr&&T!==ai&&(ae.getTransfer(T)===ue?(O!==xn||H!==sn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",T)),g}function zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=z,this.getTextureUnits=L,this.setTextureUnits=F,this.setTexture2D=tt,this.setTexture2DArray=Y,this.setTexture3D=V,this.setTextureCube=J,this.rebindTextures=st,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=G,this.useMultisampledRTT=ht,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function gx(i,t){function e(n,s=ai){let r,o=ae.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Tl)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===Dl)return i.ALPHA;if(n===Rl)return i.RGB;if(n===xn)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===ya)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===va)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===Fr||n===Ur||n===Or||n===Nr)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Ma||n===Sa||n===Ea)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===Ta||n===Pa||n===Ba||n===Da||n===kr||n===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ca||n===Ta)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ba)return r.COMPRESSED_R11_EAC;if(n===Da)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===La||n===Fa||n===Ua||n===Oa||n===Na||n===ka||n===za||n===Va||n===Ga||n===Ha||n===Wa||n===Xa||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===La)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Va)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Ya||n===qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===Ja||n===zr||n===Ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:xx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Cn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",A=new eh,p={},_=e.getContextAttributes(),b=null,y=null,w=[],M=[],C=new jt,v=null,E=null,B=new $e;B.viewport=new Ee;let R=new $e;R.viewport=new Ee;let I=[B,R],z=new da,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=w[q];return $===void 0&&($=new Is,w[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=w[q];return $===void 0&&($=new Is,w[q]=$),$.getGripSpace()},this.getHand=function(q){let $=w[q];return $===void 0&&($=new Is,w[q]=$),$.getHandSpace()};function X(q){let $=M.indexOf(q.inputSource);if($===-1)return;let yt=w[$];yt!==void 0&&(yt.update(q.inputSource,q.frame,c||o),yt.dispatchEvent({type:q.type,data:q.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",tt);for(let q=0;q<w.length;q++){let $=M[q];$!==null&&(M[q]=null,w[q].disconnect($))}L=null,F=null,A.reset();for(let q in p)delete p[q];if(t.setRenderTarget(b),f=null,u=null,h=null,s=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(C.width,C.height,!1),E!==null){let q=E.camera;q.fov=E.fov,q.zoom=E.zoom,q.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Nt=null,G=null;_.depth&&(G=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=_.stencil?Fi:Vn,Nt=_.stencil?Vs:Bn);let rt={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new en(u.textureWidth,u.textureHeight,{format:xn,type:sn,depthTexture:new Mi(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new en(f.framebufferWidth,f.framebufferHeight,{format:xn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function tt(q){for(let $=0;$<q.removed.length;$++){let yt=q.removed[$],Nt=M.indexOf(yt);Nt>=0&&(M[Nt]=null,w[Nt].disconnect(yt))}for(let $=0;$<q.added.length;$++){let yt=q.added[$],Nt=M.indexOf(yt);if(Nt===-1){for(let rt=0;rt<w.length;rt++)if(rt>=M.length){M.push(yt),Nt=rt;break}else if(M[rt]===null){M[rt]=yt,Nt=rt;break}if(Nt===-1)break}let G=w[Nt];G&&G.connect(yt)}}let Y=new k,V=new k;function J(q,$,yt){Y.setFromMatrixPosition($.matrixWorld),V.setFromMatrixPosition(yt.matrixWorld);let Nt=Y.distanceTo(V),G=$.projectionMatrix.elements,rt=yt.projectionMatrix.elements,at=G[14]/(G[10]-1),ct=G[14]/(G[10]+1),st=(G[9]+1)/G[5],Ct=(G[9]-1)/G[5],Dt=(G[8]-1)/G[0],Mt=(rt[8]+1)/rt[0],Wt=at*Dt,vt=at*Mt,Xt=Nt/(-Dt+Mt),ht=Xt*-Dt;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ht),q.translateZ(Xt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),G[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let D=at+Xt,qt=ct+Xt,zt=Wt-ht,P=vt+(Nt-ht),g=st*ct/qt*D,T=Ct*ct/qt*D;q.projectionMatrix.makePerspective(zt,P,g,T,D,qt),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function At(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let $=q.near,yt=q.far;A.texture!==null&&(A.depthNear>0&&($=A.depthNear),A.depthFar>0&&(yt=A.depthFar)),z.near=R.near=B.near=$,z.far=R.far=B.far=yt,(L!==z.near||F!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,F=z.far),z.layers.mask=q.layers.mask|6,B.layers.mask=z.layers.mask&-5,R.layers.mask=z.layers.mask&-3;let Nt=q.parent,G=z.cameras;At(z,Nt);for(let rt=0;rt<G.length;rt++)At(G[rt],Nt);G.length===2?J(z,B,R):z.projectionMatrix.copy(B.projectionMatrix),E===null&&q.isPerspectiveCamera&&(E={camera:q,fov:q.fov,zoom:q.zoom}),dt(q,z,Nt)};function dt(q,$,yt){yt===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(yt.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Bs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(z)},this.getCameraTexture=function(q){return p[q]};let kt=null;function mt(q,$){if(d=$.getViewerPose(c||o),m=$,d!==null){let yt=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Nt=!1;yt.length!==z.cameras.length&&(z.cameras.length=0,Nt=!0);for(let ct=0;ct<yt.length;ct++){let st=yt[ct],Ct=null;if(f!==null)Ct=f.getViewport(st);else{let Mt=h.getViewSubImage(u,st);Ct=Mt.viewport,ct===0&&(t.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(y))}let Dt=I[ct];Dt===void 0&&(Dt=new $e,Dt.layers.enable(ct),Dt.viewport=new Ee,I[ct]=Dt),Dt.matrix.fromArray(st.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(st.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ct===0&&(z.matrix.copy(Dt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Nt===!0&&z.cameras.push(Dt)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let ct=h.getDepthInformation(yt[0]);ct&&ct.isValid&&ct.texture&&A.init(ct,s.renderState)}if(G&&G.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let ct=0;ct<yt.length;ct++){let st=yt[ct].camera;if(st){let Ct=p[st];Ct||(Ct=new _r,p[st]=Ct);let Dt=h.getCameraImage(st);Ct.sourceTexture=Dt}}}}for(let yt=0;yt<w.length;yt++){let Nt=M[yt],G=w[yt];Nt!==null&&G!==void 0&&G.update(Nt,$,c||o)}kt&&kt(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let Jt=new Rd;Jt.setAnimationLoop(mt),this.setAnimationLoop=function(q){kt=q},this.dispose=function(){}}},yx=new ye,Nd=new $t;Nd.set(-1,0,0,0,1,0,0,0,1);function vx(i,t){function e(A,p){A.matrixAutoUpdate===!0&&A.updateMatrix(),p.value.copy(A.matrix)}function n(A,p){p.color.getRGB(A.fogColor.value,Nl(i)),p.isFog?(A.fogNear.value=p.near,A.fogFar.value=p.far):p.isFogExp2&&(A.fogDensity.value=p.density)}function s(A,p,_,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(A,p):p.isMeshLambertMaterial?(r(A,p),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(A,p),h(A,p)):p.isMeshPhongMaterial?(r(A,p),d(A,p),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(A,p),u(A,p),p.isMeshPhysicalMaterial&&f(A,p,y)):p.isMeshMatcapMaterial?(r(A,p),m(A,p)):p.isMeshDepthMaterial?r(A,p):p.isMeshDistanceMaterial?(r(A,p),x(A,p)):p.isMeshNormalMaterial?r(A,p):p.isLineBasicMaterial?(o(A,p),p.isLineDashedMaterial&&a(A,p)):p.isPointsMaterial?l(A,p,_,b):p.isSpriteMaterial?c(A,p):p.isShadowMaterial?(A.color.value.copy(p.color),A.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(A,p){A.opacity.value=p.opacity,p.color&&A.diffuse.value.copy(p.color),p.emissive&&A.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(A.map.value=p.map,e(p.map,A.mapTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,e(p.alphaMap,A.alphaMapTransform)),p.bumpMap&&(A.bumpMap.value=p.bumpMap,e(p.bumpMap,A.bumpMapTransform),A.bumpScale.value=p.bumpScale,p.side===Je&&(A.bumpScale.value*=-1)),p.normalMap&&(A.normalMap.value=p.normalMap,e(p.normalMap,A.normalMapTransform),A.normalScale.value.copy(p.normalScale),p.side===Je&&A.normalScale.value.negate()),p.displacementMap&&(A.displacementMap.value=p.displacementMap,e(p.displacementMap,A.displacementMapTransform),A.displacementScale.value=p.displacementScale,A.displacementBias.value=p.displacementBias),p.emissiveMap&&(A.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,A.emissiveMapTransform)),p.specularMap&&(A.specularMap.value=p.specularMap,e(p.specularMap,A.specularMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,y=_.envMapRotation;b&&(A.envMap.value=b,A.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Nd),A.reflectivity.value=p.reflectivity,A.ior.value=p.ior,A.refractionRatio.value=p.refractionRatio),p.lightMap&&(A.lightMap.value=p.lightMap,A.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,A.lightMapTransform)),p.aoMap&&(A.aoMap.value=p.aoMap,A.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,A.aoMapTransform))}function o(A,p){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,p.map&&(A.map.value=p.map,e(p.map,A.mapTransform))}function a(A,p){A.dashSize.value=p.dashSize,A.totalSize.value=p.dashSize+p.gapSize,A.scale.value=p.scale}function l(A,p,_,b){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,A.size.value=p.size*_,A.scale.value=b*.5,p.map&&(A.map.value=p.map,e(p.map,A.uvTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,e(p.alphaMap,A.alphaMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest)}function c(A,p){A.diffuse.value.copy(p.color),A.opacity.value=p.opacity,A.rotation.value=p.rotation,p.map&&(A.map.value=p.map,e(p.map,A.mapTransform)),p.alphaMap&&(A.alphaMap.value=p.alphaMap,e(p.alphaMap,A.alphaMapTransform)),p.alphaTest>0&&(A.alphaTest.value=p.alphaTest)}function d(A,p){A.specular.value.copy(p.specular),A.shininess.value=Math.max(p.shininess,1e-4)}function h(A,p){p.gradientMap&&(A.gradientMap.value=p.gradientMap)}function u(A,p){A.metalness.value=p.metalness,p.metalnessMap&&(A.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,A.metalnessMapTransform)),A.roughness.value=p.roughness,p.roughnessMap&&(A.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,A.roughnessMapTransform)),p.envMap&&(A.envMapIntensity.value=p.envMapIntensity)}function f(A,p,_){A.ior.value=p.ior,p.sheen>0&&(A.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),A.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(A.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,A.sheenColorMapTransform)),p.sheenRoughnessMap&&(A.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,A.sheenRoughnessMapTransform))),p.clearcoat>0&&(A.clearcoat.value=p.clearcoat,A.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(A.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,A.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(A.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Je&&A.clearcoatNormalScale.value.negate())),p.dispersion>0&&(A.dispersion.value=p.dispersion),p.retroreflectivity>0&&(A.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(A.iridescence.value=p.iridescence,A.iridescenceIOR.value=p.iridescenceIOR,A.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],A.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(A.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,A.iridescenceMapTransform)),p.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),p.transmission>0&&(A.transmission.value=p.transmission,A.transmissionSamplerMap.value=_.texture,A.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(A.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,A.transmissionMapTransform)),A.thickness.value=p.thickness,p.thicknessMap&&(A.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=p.attenuationDistance,A.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(A.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(A.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=p.specularIntensity,A.specularColor.value.copy(p.specularColor),p.specularColorMap&&(A.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,A.specularColorMapTransform)),p.specularIntensityMap&&(A.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,A.specularIntensityMapTransform))}function m(A,p){p.matcap&&(A.matcap.value=p.matcap)}function x(A,p){let _=t.get(p).light;A.referencePosition.value.setFromMatrixPosition(_.matrixWorld),A.nearDistance.value=_.shadow.camera.near,A.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){let M=w.program;n.uniformBlockBinding(y,M)}function c(y,w){let M=s[y.id];M===void 0&&(A(y),M=d(y),s[y.id]=M,y.addEventListener("dispose",_));let C=w.program;n.updateUBOMapping(y,C);let v=t.render.frame;r[y.id]!==v&&(u(y),r[y.id]=v)}function d(y){let w=h();y.__bindingPointIndex=w;let M=i.createBuffer(),C=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,C,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let w=s[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,E=M.length;v<E;v++){let B=M[v];if(Array.isArray(B))for(let R=0,I=B.length;R<I;R++)f(B[R],v,R,C);else f(B,v,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,w,M,C){if(x(y,w,M,C)===!0){let v=y.__offset,E=y.value;if(Array.isArray(E)){let B=0;for(let R=0;R<E.length;R++){let I=E[R],z=p(I);m(I,y.__data,B),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(B+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function m(y,w,M){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,M)}function x(y,w,M,C){let v=y.value,E=w+"_"+M;if(C[E]===void 0)return typeof v=="number"||typeof v=="boolean"?C[E]=v:ArrayBuffer.isView(v)?C[E]=v.slice():C[E]=v.clone(),!0;{let B=C[E];if(typeof v=="number"||typeof v=="boolean"){if(B!==v)return C[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(B.equals(v)===!1)return B.copy(v),!0}}return!1}function A(y){let w=y.uniforms,M=0,C=16;for(let E=0,B=w.length;E<B;E++){let R=Array.isArray(w[E])?w[E]:[w[E]];for(let I=0,z=R.length;I<z;I++){let L=R[I],F=Array.isArray(L.value)?L.value:[L.value];for(let X=0,W=F.length;X<W;X++){let tt=F[X],Y=p(tt),V=M%C,J=V%Y.boundary,At=V+J;M+=J,At!==0&&C-At<Y.storage&&(M+=C-At),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=Y.storage}}}let v=M%C;return v>0&&(M+=C-v),y.__size=M,y.__cache={},this}function p(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",y),w}function _(y){let w=y.target;w.removeEventListener("dispose",_);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function b(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:b}}var wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function Mx(){return Qn===null&&(Qn=new Qo(wx,16,16,Ui,Rn),Qn.name="DFG_LUT",Qn.minFilter=Ue,Qn.magFilter=Ue,Qn.wrapS=kn,Qn.wrapT=kn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var oc=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=sn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=f,A=new Set([ba,va,ya]),p=new Set([sn,Bn,zs,Vs,xa,_a]),_=new Uint32Array(4),b=new Int32Array(4),y=new k,w=null,M=null,C=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,R=!1,I=null,z=null,L=null,F=null;this._outputColorSpace=hn;let X=0,W=0,tt=null,Y=-1,V=null,J=new Ee,At=new Ee,dt=null,kt=new ne(0),mt=0,Jt=e.width,q=e.height,$=1,yt=null,Nt=null,G=new Ee(0,0,Jt,q),rt=new Ee(0,0,Jt,q),at=!1,ct=new Fs,st=!1,Ct=!1,Dt=new ye,Mt=new k,Wt=new Ee,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function ht(){return tt===null?$:1}let D=n;function qt(S,N){return e.getContext(S,N)}let zt,P,g,T,O,H,nt,ut,K,et,ft,Ft,gt,lt,Et,Ht,Kt,U,pt,it,xt,St,ot;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",vn,!1),D===null){let N="webgl2";if(D=qt(N,S),D===null)throw qt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(S){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",vn,!1),Yt("WebGLRenderer: "+S.message),S}function Vt(){zt=new Dg(D),zt.init(),xt=new gx(D,zt),P=new vg(D,zt,t,xt),g=new Ax(D,zt),P.reversedDepthBuffer&&u&&g.buffers.depth.setReversed(!0),z=D.createFramebuffer(),L=D.createFramebuffer(),F=D.createFramebuffer(),T=new Lg(D),O=new ex,H=new mx(D,zt,g,O,P,xt,T),nt=new Bg(B),ut=new Up(D),St=new _g(D,ut),K=new Rg(D,ut,T,St),et=new Ug(D,K,ut,St,T),U=new Fg(D,P,H),Et=new bg(O),ft=new tx(B,nt,zt,P,St,Et),Ft=new vx(B,O),gt=new ix,lt=new lx(zt),Kt=new xg(B,nt,g,et,m,l),Ht=new px(B,et,P),ot=new bx(D,T,P,g),pt=new yg(D,zt,T),it=new Ig(D,zt,T),T.programs=ft.programs,B.capabilities=P,B.extensions=zt,B.properties=O,B.renderLists=gt,B.shadowMap=Ht,B.state=g,B.info=T}x!==sn&&(E=new Ng(x,e.width,e.height,a,s,r));let Lt=new nh(B,D);this.xr=Lt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(S){S!==void 0&&($=S,this.setSize(Jt,q,!1))},this.getSize=function(S){return S.set(Jt,q)},this.setSize=function(S,N,Z=!0){if(Lt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Jt=S,q=N,e.width=Math.floor(S*$),e.height=Math.floor(N*$),Z===!0&&(e.style.width=S+"px",e.style.height=N+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Jt*$,q*$).floor()},this.setDrawingBufferSize=function(S,N,Z){Jt=S,q=N,$=Z,e.width=Math.floor(S*Z),e.height=Math.floor(N*Z),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===sn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(J)},this.getViewport=function(S){return S.copy(G)},this.setViewport=function(S,N,Z,Q){S.isVector4?G.set(S.x,S.y,S.z,S.w):G.set(S,N,Z,Q),g.viewport(J.copy(G).multiplyScalar($).round())},this.getScissor=function(S){return S.copy(rt)},this.setScissor=function(S,N,Z,Q){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,N,Z,Q),g.scissor(At.copy(rt).multiplyScalar($).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(S){g.setScissorTest(at=S)},this.setOpaqueSort=function(S){yt=S},this.setTransparentSort=function(S){Nt=S},this.getClearColor=function(S){return S.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Z=!0){let Q=0;if(S){let j=!1;if(tt!==null){let wt=tt.texture.format;j=A.has(wt)}if(j){let wt=tt.texture.type,Bt=p.has(wt),bt=Kt.getClearColor(),Rt=Kt.getClearAlpha(),Ut=bt.r,ee=bt.g,oe=bt.b;Bt?(_[0]=Ut,_[1]=ee,_[2]=oe,_[3]=Rt,D.clearBufferuiv(D.COLOR,0,_)):(b[0]=Ut,b[1]=ee,b[2]=oe,b[3]=Rt,D.clearBufferiv(D.COLOR,0,b))}else Q|=D.COLOR_BUFFER_BIT}N&&(Q|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",vn,!1),Kt.dispose(),gt.dispose(),lt.dispose(),O.dispose(),nt.dispose(),et.dispose(),St.dispose(),ot.dispose(),ft.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Mh),Lt.removeEventListener("sessionend",Sh),zi.stop()};function ge(S){S.preventDefault(),ur("WebGLRenderer: Context Lost."),R=!0}function le(){ur("WebGLRenderer: Context Restored."),R=!1;let S=T.autoReset,N=Ht.enabled,Z=Ht.autoUpdate,Q=Ht.needsUpdate,j=Ht.type;Vt(),T.autoReset=S,Ht.enabled=N,Ht.autoUpdate=Z,Ht.needsUpdate=Q,Ht.type=j}function vn(S){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function In(S){let N=S.target;N.removeEventListener("dispose",In),Tf(N)}function Tf(S){Pf(S),O.remove(S)}function Pf(S){let N=O.get(S).programs;N!==void 0&&(N.forEach(function(Z){ft.releaseProgram(Z)}),S.isShaderMaterial&&ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Z,Q,j,wt){N===null&&(N=vt);let Bt=j.isMesh&&j.matrixWorld.determinantAffine()<0,bt=Rf(S,N,Z,Q,j);g.setMaterial(Q,Bt);let Rt=Z.index,Ut=1;if(Q.wireframe===!0){if(Rt=K.getWireframeAttribute(Z),Rt===void 0)return;Ut=2}let ee=Z.drawRange,oe=Z.attributes.position,It=ee.start*Ut,he=(ee.start+ee.count)*Ut;wt!==null&&(It=Math.max(It,wt.start*Ut),he=Math.min(he,(wt.start+wt.count)*Ut)),Rt!==null?(It=Math.max(It,0),he=Math.min(he,Rt.count)):oe!=null&&(It=Math.max(It,0),he=Math.min(he,oe.count));let Pe=he-It;if(Pe<0||Pe===1/0)return;St.setup(j,Q,bt,Z,Rt);let ve,Ae=pt;if(Rt!==null&&(ve=ut.get(Rt),Ae=it,Ae.setIndex(ve)),j.isMesh)Q.wireframe===!0?(g.setLineWidth(Q.wireframeLinewidth*ht()),Ae.setMode(D.LINES)):Ae.setMode(D.TRIANGLES);else if(j.isLine){let Ve=Q.linewidth;Ve===void 0&&(Ve=1),g.setLineWidth(Ve*ht()),j.isLineSegments?Ae.setMode(D.LINES):j.isLineLoop?Ae.setMode(D.LINE_LOOP):Ae.setMode(D.LINE_STRIP)}else j.isPoints?Ae.setMode(D.POINTS):j.isSprite&&Ae.setMode(D.TRIANGLES);if(j.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ve=j._multiDrawStarts,Pt=j._multiDrawCounts,je=j._multiDrawCount,ce=Rt?ut.get(Rt).bytesPerElement:1,pn=O.get(Q).currentProgram.getUniforms();for(let Ln=0;Ln<je;Ln++)pn.setValue(D,"_gl_DrawID",Ln),Ae.render(Ve[Ln]/ce,Pt[Ln])}else if(j.isInstancedMesh)Ae.renderInstances(It,Pe,j.count);else if(Z.isInstancedBufferGeometry){let Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Pt=Math.min(Z.instanceCount,Ve);Ae.renderInstances(It,Pe,Pt)}else Ae.render(It,Pe)};function wh(S,N,Z,Q){I!==null&&S.isNodeMaterial&&I.setObject(Q,S),st===!0&&Et.setState(S,Z,!1),S.transparent===!0&&S.side===gn&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,jr(S,N,Q),S.side=Ri,S.needsUpdate=!0,jr(S,N,Q),S.side=gn):jr(S,N,Q)}this.compile=function(S,N,Z=null){Z===null&&(Z=S),I!==null&&I.renderStart(S,N,Z),M=lt.get(Z),M.init(N),v.push(M),Z.traverseVisible(function(j){j.isLight&&j.layers.test(N.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),S!==Z&&S.traverseVisible(function(j){j.isLight&&j.layers.test(N.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Ct=this.localClippingEnabled,st=Et.init(this.clippingPlanes,Ct),st===!0&&Et.setGlobalState(this.clippingPlanes,N),I!==null&&Ht.render(M.state.shadowsArray,Z,N);let Q=new Set;return S.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let wt=j.material;if(wt)if(Array.isArray(wt))for(let Bt=0;Bt<wt.length;Bt++){let bt=wt[Bt];wh(bt,Z,N,j),Q.add(bt)}else wh(wt,Z,N,j),Q.add(wt)}),M=v.pop(),I!==null&&I.renderEnd(),Q},this.compileAsync=function(S,N,Z=null){let Q=this.compile(S,N,Z);return new Promise(j=>{function wt(){if(Q.forEach(function(Bt){let Rt=O.get(Bt).currentProgram;(Rt===void 0||Rt.isReady())&&Q.delete(Bt)}),Q.size===0){j(S);return}setTimeout(wt,10)}zt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let bc=null;function Bf(S){bc&&bc(S)}function Mh(){zi.stop()}function Sh(){zi.start()}let zi=new Rd;zi.setAnimationLoop(Bf),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(S){bc=S,Lt.setAnimationLoop(S),S===null?zi.stop():zi.start()},Lt.addEventListener("sessionstart",Mh),Lt.addEventListener("sessionend",Sh),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;I!==null&&I.renderStart(S,N);let Z=Lt.enabled===!0&&Lt.isPresenting===!0,Q=E!==null&&(tt===null||Z)&&E.begin(B,tt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(N),N=Lt.getCamera()),S.isScene===!0&&S.onBeforeRender(B,S,N,tt),M=lt.get(S,v.length),M.init(N),M.state.textureUnits=H.getTextureUnits(),v.push(M),Dt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ct.setFromProjectionMatrix(Dt,En,N.reversedDepth),Ct=this.localClippingEnabled,st=Et.init(this.clippingPlanes,Ct),w=gt.get(S,C.length),w.init(),C.push(w),Lt.enabled===!0&&Lt.isPresenting===!0){let Bt=B.xr.getDepthSensingMesh();Bt!==null&&wc(Bt,N,-1/0,B.sortObjects)}wc(S,N,0,B.sortObjects),w.finish(),I!==null&&I.updateLights(M.state.lightsArray),B.sortObjects===!0&&w.sort(yt,Nt),Xt=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,Xt&&Kt.addToRenderList(w,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),st===!0&&Et.beginShadows();let j=M.state.shadowsArray;if(Ht.render(j,S,N),st===!0&&Et.endShadows(),(Q&&E.hasRenderPass())===!1){let Bt=w.opaque,bt=w.transmissive;if(M.setupLights(),N.isArrayCamera){let Rt=N.cameras;if(bt.length>0)for(let Ut=0,ee=Rt.length;Ut<ee;Ut++){let oe=Rt[Ut];Ch(Bt,bt,S,oe)}Xt&&Kt.render(S);for(let Ut=0,ee=Rt.length;Ut<ee;Ut++){let oe=Rt[Ut];Eh(w,S,oe,oe.viewport)}}else bt.length>0&&Ch(Bt,bt,S,N),Xt&&Kt.render(S),Eh(w,S,N)}tt!==null&&W===0&&(H.updateMultisampleRenderTarget(tt),H.updateRenderTargetMipmap(tt)),Q&&E.end(B),S.isScene===!0&&S.onAfterRender(B,S,N),St.resetDefaultState(),Y=-1,V=null,v.pop(),v.length>0?(M=v[v.length-1],H.setTextureUnits(M.state.textureUnits),st===!0&&Et.setGlobalState(B.clippingPlanes,M.state.camera)):M=null,C.pop(),C.length>0?w=C[C.length-1]:w=null,I!==null&&I.renderEnd()};function wc(S,N,Z,Q){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLightProbeGrid)M.pushLightProbeGrid(S);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(ct)){Q&&Wt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Dt);let Bt=et.update(S),bt=S.material;bt.visible&&w.push(S,Bt,bt,Z,Wt.z,null,N)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(ct))){let Bt=et.update(S),bt=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Wt.copy(S.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Wt.copy(Bt.boundingSphere.center)),Wt.applyMatrix4(S.matrixWorld).applyMatrix4(Dt)),Array.isArray(bt)){let Rt=Bt.groups;for(let Ut=0,ee=Rt.length;Ut<ee;Ut++){let oe=Rt[Ut],It=bt[oe.materialIndex];It&&It.visible&&w.push(S,Bt,It,Z,Wt.z,oe,N)}}else bt.visible&&w.push(S,Bt,bt,Z,Wt.z,null,N)}}let wt=S.children;for(let Bt=0,bt=wt.length;Bt<bt;Bt++)wc(wt[Bt],N,Z,Q)}function Eh(S,N,Z,Q){let{opaque:j,transmissive:wt,transparent:Bt}=S;M.setupLightsView(Z),st===!0&&Et.setGlobalState(B.clippingPlanes,Z),Q&&g.viewport(J.copy(Q)),j.length>0&&Qr(j,N,Z),wt.length>0&&Qr(wt,N,Z),Bt.length>0&&Qr(Bt,N,Z),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function Ch(S,N,Z,Q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Q.id]===void 0){let It=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Q.id]=new en(1,1,{generateMipmaps:!0,type:It?Rn:sn,minFilter:Li,samples:Math.max(4,P.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let wt=M.state.transmissionRenderTarget[Q.id],Bt=Q.viewport||J;wt.setSize(Bt.z*B.transmissionResolutionScale,Bt.w*B.transmissionResolutionScale);let bt=B.getRenderTarget(),Rt=B.getActiveCubeFace(),Ut=B.getActiveMipmapLevel();B.setRenderTarget(wt),B.getClearColor(kt),mt=B.getClearAlpha(),mt<1&&B.setClearColor(16777215,.5),B.clear(),Xt&&Kt.render(Z);let ee=B.toneMapping;B.toneMapping=Pn;let oe=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),M.setupLightsView(Q),st===!0&&Et.setGlobalState(B.clippingPlanes,Q),Qr(S,Z,Q),H.updateMultisampleRenderTarget(wt),H.updateRenderTargetMipmap(wt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let he=0,Pe=N.length;he<Pe;he++){let ve=N[he],{object:Ae,geometry:Ve,material:Pt,group:je}=ve;if(Pt.side===gn&&Ae.layers.test(Q.layers)){let ce=Pt.side;Pt.side=Je,Pt.needsUpdate=!0,Th(Ae,Z,Q,Ve,Pt,je),Pt.side=ce,Pt.needsUpdate=!0,It=!0}}It===!0&&(H.updateMultisampleRenderTarget(wt),H.updateRenderTargetMipmap(wt))}B.setRenderTarget(bt,Rt,Ut),B.setClearColor(kt,mt),oe!==void 0&&(Q.viewport=oe),B.toneMapping=ee}function Qr(S,N,Z){let Q=N.isScene===!0?N.overrideMaterial:null;for(let j=0,wt=S.length;j<wt;j++){let Bt=S[j],{object:bt,geometry:Rt,group:Ut}=Bt,ee=Bt.material;ee.allowOverride===!0&&Q!==null&&(ee=Q),bt.layers.test(Z.layers)&&Th(bt,N,Z,Rt,ee,Ut)}}function Th(S,N,Z,Q,j,wt){I!==null&&j.isNodeMaterial&&I.setObject(S,j),S.onBeforeRender(B,N,Z,Q,j,wt),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),j.onBeforeRender(B,N,Z,Q,S,wt),j.transparent===!0&&j.side===gn&&j.forceSinglePass===!1?(j.side=Je,j.needsUpdate=!0,B.renderBufferDirect(Z,N,Q,j,S,wt),j.side=Ri,j.needsUpdate=!0,B.renderBufferDirect(Z,N,Q,j,S,wt),j.side=gn):B.renderBufferDirect(Z,N,Q,j,S,wt),S.onAfterRender(B,N,Z,Q,j,wt)}function jr(S,N,Z){N.isScene!==!0&&(N=vt);let Q=O.get(S),j=M.state.lights,wt=M.state.shadowsArray,Bt=j.state.version,bt=ft.getParameters(S,j.state,wt,N,Z,M.state.lightProbeGridArray),Rt=ft.getProgramCacheKey(bt),Ut=Q.programs;Q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,Q.fog=N.fog;let ee=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Q.envMap=nt.get(S.envMap||Q.environment,ee),Q.envMapRotation=Q.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Ut===void 0&&(S.addEventListener("dispose",In),Ut=new Map,Q.programs=Ut);let oe=Ut.get(Rt);if(oe!==void 0){if(Q.currentProgram===oe&&Q.lightsStateVersion===Bt)return Bh(S,bt),oe}else bt.uniforms=ft.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,Z,bt),S.onBeforeCompile(bt,B),oe=ft.acquireProgram(bt,Rt),Ut.set(Rt,oe),Q.uniforms=bt.uniforms;let It=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(It.clippingPlanes=Et.uniform),Bh(S,bt),Q.needsLights=Lf(S),Q.lightsStateVersion=Bt,Q.needsLights&&(It.ambientLightColor.value=j.state.ambient,It.lightProbe.value=j.state.probe,It.sunLights.value=j.state.sun,It.sunLightShadows.value=j.state.sunShadow,It.directionalLights.value=j.state.directional,It.directionalLightShadows.value=j.state.directionalShadow,It.spotLights.value=j.state.spot,It.spotLightShadows.value=j.state.spotShadow,It.rectAreaLights.value=j.state.rectArea,It.ltc_1.value=j.state.rectAreaLTC1,It.ltc_2.value=j.state.rectAreaLTC2,It.pointLights.value=j.state.point,It.pointLightShadows.value=j.state.pointShadow,It.hemisphereLights.value=j.state.hemi,It.sunShadowMatrix.value=j.state.sunShadowMatrix,It.sunShadowCascade.value=j.state.sunShadowCascade,It.directionalShadowMatrix.value=j.state.directionalShadowMatrix,It.spotLightMatrix.value=j.state.spotLightMatrix,It.spotLightMap.value=j.state.spotLightMap,It.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.lightProbeGrid=M.state.lightProbeGridArray.length>0,Q.currentProgram=oe,Q.uniformsList=null,oe}function Ph(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ws.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Bh(S,N){let Z=O.get(S);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function Df(S,N){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;y.setFromMatrixPosition(N.matrixWorld);for(let Z=0,Q=S.length;Z<Q;Z++){let j=S[Z];if(j.texture!==null&&j.boundingBox.containsPoint(y))return j}return null}function Rf(S,N,Z,Q,j){N.isScene!==!0&&(N=vt),H.resetTextureUnits();let wt=N.fog,Bt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?N.environment:null,bt=tt===null?B.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ae.workingColorSpace,Rt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ut=nt.get(Q.envMap||Bt,Rt),ee=Q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,oe=!!Z.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),It=!!Z.morphAttributes.position,he=!!Z.morphAttributes.normal,Pe=!!Z.morphAttributes.color,ve=Pn;Q.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(ve=B.toneMapping);let Ae=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ve=Ae!==void 0?Ae.length:0,Pt=O.get(Q),je=M.state.lights;if(st===!0&&(Ct===!0||S!==V)){let xe=S===V&&Q.id===Y;Et.setState(Q,S,xe)}let ce=!1;Q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==je.state.version||Pt.outputColorSpace!==bt||j.isBatchedMesh&&Pt.batching===!1||!j.isBatchedMesh&&Pt.batching===!0||j.isBatchedMesh&&Pt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Pt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Pt.instancing===!1||!j.isInstancedMesh&&Pt.instancing===!0||j.isSkinnedMesh&&Pt.skinning===!1||!j.isSkinnedMesh&&Pt.skinning===!0||j.isInstancedMesh&&Pt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Pt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Pt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Pt.instancingMorph===!1&&j.morphTexture!==null||Pt.envMap!==Ut||Q.fog===!0&&Pt.fog!==wt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Et.numPlanes||Pt.numIntersection!==Et.numIntersection)||Pt.vertexAlphas!==ee||Pt.vertexTangents!==oe||Pt.morphTargets!==It||Pt.morphNormals!==he||Pt.morphColors!==Pe||Pt.toneMapping!==ve||Pt.morphTargetsCount!==Ve||!!Pt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(ce=!0):(ce=!0,Pt.__version=Q.version);let pn=Pt.currentProgram;ce===!0&&(pn=jr(Q,N,j),I&&Q.isNodeMaterial&&I.onUpdateProgram(Q,pn,Pt));let Ln=!1,fi=!1,os=!1,pe=pn.getUniforms(),Te=Pt.uniforms;if(g.useProgram(pn.program)&&(Ln=!0,fi=!0,os=!0),Q.id!==Y&&(Y=Q.id,fi=!0),Pt.needsLights){let xe=Df(M.state.lightProbeGridArray,j);Pt.lightProbeGrid!==xe&&(Pt.lightProbeGrid=xe,fi=!0)}if(Ln||V!==S){g.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),pe.setValue(D,"projectionMatrix",S.projectionMatrix),pe.setValue(D,"viewMatrix",S.matrixWorldInverse);let Ai=pe.map.cameraPosition;Ai!==void 0&&Ai.setValue(D,Mt.setFromMatrixPosition(S.matrixWorld)),P.logarithmicDepthBuffer&&pe.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&pe.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),V!==S&&(V=S,fi=!0,os=!0)}if(Pt.needsLights&&(je.state.sunShadowMap.length>0&&pe.setValue(D,"sunShadowMap",je.state.sunShadowMap,H),je.state.directionalShadowMap.length>0&&pe.setValue(D,"directionalShadowMap",je.state.directionalShadowMap,H),je.state.spotShadowMap.length>0&&pe.setValue(D,"spotShadowMap",je.state.spotShadowMap,H),je.state.pointShadowMap.length>0&&pe.setValue(D,"pointShadowMap",je.state.pointShadowMap,H)),j.isSkinnedMesh){pe.setOptional(D,j,"bindMatrix"),pe.setOptional(D,j,"bindMatrixInverse");let xe=j.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),pe.setValue(D,"boneTexture",xe.boneTexture,H))}j.isBatchedMesh&&(pe.setOptional(D,j,"batchingTexture"),pe.setValue(D,"batchingTexture",j._matricesTexture,H),pe.setOptional(D,j,"batchingIdTexture"),pe.setValue(D,"batchingIdTexture",j._indirectTexture,H),pe.setOptional(D,j,"batchingColorTexture"),j._colorsTexture!==null&&pe.setValue(D,"batchingColorTexture",j._colorsTexture,H));let pi=Z.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&U.update(j,Z,pn),(fi||Pt.receiveShadow!==j.receiveShadow)&&(Pt.receiveShadow=j.receiveShadow,pe.setValue(D,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&N.environment!==null&&(Te.envMapIntensity.value=N.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=Mx()),fi){if(pe.setValue(D,"toneMappingExposure",B.toneMappingExposure),Pt.needsLights&&If(Te,os),wt&&Q.fog===!0&&Ft.refreshFogUniforms(Te,wt),Ft.refreshMaterialUniforms(Te,Q,$,q,M.state.transmissionRenderTarget[S.id]),Pt.needsLights&&Pt.lightProbeGrid){let xe=Pt.lightProbeGrid;Te.probesSH.value=xe.texture,Te.probesMin.value.copy(xe.boundingBox.min),Te.probesMax.value.copy(xe.boundingBox.max),Te.probesResolution.value.copy(xe.resolution)}Ws.upload(D,Ph(Pt),Te,H)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ws.upload(D,Ph(Pt),Te,H),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&pe.setValue(D,"center",j.center),pe.setValue(D,"modelViewMatrix",j.modelViewMatrix),pe.setValue(D,"normalMatrix",j.normalMatrix),pe.setValue(D,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){let xe=Q.uniformsGroups;for(let Ai=0,as=xe.length;Ai<as;Ai++){let Rh=xe[Ai];ot.update(Rh,pn),ot.bind(Rh,pn)}}return pn}function If(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Lf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(S,N,Z){let Q=O.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),O.get(S.texture).__webglTexture=N,O.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Z,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let Z=O.get(S);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Z=0){tt=S,X=N,W=Z;let Q=null,j=!1,wt=!1;if(S){let bt=O.get(S);if(bt.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(D.FRAMEBUFFER,bt.__webglFramebuffer),J.copy(S.viewport),At.copy(S.scissor),dt=S.scissorTest,g.viewport(J),g.scissor(At),g.setScissorTest(dt),Y=-1;return}else if(bt.__webglFramebuffer===void 0)H.setupRenderTarget(S);else if(bt.__hasExternalTextures)H.rebindTextures(S,O.get(S.texture).__webglTexture,O.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ee=S.depthTexture;if(bt.__boundDepthTexture!==ee){if(ee!==null&&O.has(ee)&&(S.width!==ee.image.width||S.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(S)}}let Rt=S.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(wt=!0);let Ut=O.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?Q=Ut[N][Z]:Q=Ut[N],j=!0):S.samples>0&&H.useMultisampledRTT(S)===!1?Q=O.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?Q=Ut[Z]:Q=Ut,J.copy(S.viewport),At.copy(S.scissor),dt=S.scissorTest}else J.copy(G).multiplyScalar($).floor(),At.copy(rt).multiplyScalar($).floor(),dt=at;if(Z!==0&&(Q=z),g.bindFramebuffer(D.FRAMEBUFFER,Q)&&g.drawBuffers(S,Q),g.viewport(J),g.scissor(At),g.setScissorTest(dt),j){let bt=O.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,Z)}else if(wt){let bt=N;for(let Rt=0;Rt<S.textures.length;Rt++){let Ut=O.get(S.textures[Rt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Rt,Ut.__webglTexture,Z,bt)}}else if(S!==null&&Z!==0){let bt=O.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,Z)}Y=-1};function Dh(S){let N=O.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=P.textureFormatReadable(S.format),N.__typeReadable=P.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,Z,Q,j,wt,Bt,bt=0){if(!(S&&S.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=O.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Bt!==void 0&&(Rt=Rt[Bt]),Rt){g.bindFramebuffer(D.FRAMEBUFFER,Rt);try{let Ut=S.textures[bt],ee=Ut.format,oe=Ut.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+bt);let It=Dh(Ut);if(It.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(It.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-Q&&Z>=0&&Z<=S.height-j&&D.readPixels(N,Z,Q,j,xt.convert(ee),xt.convert(oe),wt)}finally{let Ut=tt!==null?O.get(tt).__webglFramebuffer:null;g.bindFramebuffer(D.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,N,Z,Q,j,wt,Bt,bt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=O.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Bt!==void 0&&(Rt=Rt[Bt]),Rt)if(N>=0&&N<=S.width-Q&&Z>=0&&Z<=S.height-j){g.bindFramebuffer(D.FRAMEBUFFER,Rt);let Ut=S.textures[bt],ee=Ut.format,oe=Ut.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+bt);let It=Dh(Ut);if(It.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(It.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,he),D.bufferData(D.PIXEL_PACK_BUFFER,wt.byteLength,D.STREAM_READ),D.readPixels(N,Z,Q,j,xt.convert(ee),xt.convert(oe),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Pe=tt!==null?O.get(tt).__webglFramebuffer:null;g.bindFramebuffer(D.FRAMEBUFFER,Pe);let ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await rd(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,he),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,wt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(he),D.deleteSync(ve),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Z=0){let Q=Math.pow(2,-Z),j=Math.floor(S.image.width*Q),wt=Math.floor(S.image.height*Q),Bt=N!==null?N.x:0,bt=N!==null?N.y:0;H.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Bt,bt,j,wt),g.unbindTexture()},this.copyTextureToTexture=function(S,N,Z=null,Q=null,j=0,wt=0){let Bt,bt,Rt,Ut,ee,oe,It,he,Pe,ve=S.isCompressedTexture?S.mipmaps[wt]:S.image;if(Z!==null)Bt=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,Rt=Z.isBox3?Z.max.z-Z.min.z:1,Ut=Z.min.x,ee=Z.min.y,oe=Z.isBox3?Z.min.z:0;else{let Te=Math.pow(2,-j);Bt=Math.floor(ve.width*Te),bt=Math.floor(ve.height*Te),S.isDataArrayTexture?Rt=ve.depth:S.isData3DTexture?Rt=Math.floor(ve.depth*Te):Rt=1,Ut=0,ee=0,oe=0}Q!==null?(It=Q.x,he=Q.y,Pe=Q.z):(It=0,he=0,Pe=0);let Ae=xt.convert(N.format),Ve=xt.convert(N.type),Pt;N.isData3DTexture?(H.setTexture3D(N,0),Pt=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(H.setTexture2DArray(N,0),Pt=D.TEXTURE_2D_ARRAY):(H.setTexture2D(N,0),Pt=D.TEXTURE_2D),g.activeTexture(D.TEXTURE0),g.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),g.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),g.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let je=g.getParameter(D.UNPACK_ROW_LENGTH),ce=g.getParameter(D.UNPACK_IMAGE_HEIGHT),pn=g.getParameter(D.UNPACK_SKIP_PIXELS),Ln=g.getParameter(D.UNPACK_SKIP_ROWS),fi=g.getParameter(D.UNPACK_SKIP_IMAGES);g.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),g.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),g.pixelStorei(D.UNPACK_SKIP_PIXELS,Ut),g.pixelStorei(D.UNPACK_SKIP_ROWS,ee),g.pixelStorei(D.UNPACK_SKIP_IMAGES,oe);let os=S.isDataArrayTexture||S.isData3DTexture,pe=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let Te=O.get(S),pi=O.get(N),xe=O.get(Te.__renderTarget),Ai=O.get(pi.__renderTarget);g.bindFramebuffer(D.READ_FRAMEBUFFER,xe.__webglFramebuffer),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let as=0;as<Rt;as++)os&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,O.get(S).__webglTexture,j,oe+as),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,O.get(N).__webglTexture,wt,Pe+as)),D.blitFramebuffer(Ut,ee,Bt,bt,It,he,Bt,bt,D.DEPTH_BUFFER_BIT,D.NEAREST);g.bindFramebuffer(D.READ_FRAMEBUFFER,null),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(j!==0||S.isRenderTargetTexture||O.has(S)){let Te=O.get(S),pi=O.get(N);g.bindFramebuffer(D.READ_FRAMEBUFFER,L),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,F);for(let xe=0;xe<Rt;xe++)os?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Te.__webglTexture,j,oe+xe):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,j),pe?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pi.__webglTexture,wt,Pe+xe):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pi.__webglTexture,wt),j!==0?D.blitFramebuffer(Ut,ee,Bt,bt,It,he,Bt,bt,D.COLOR_BUFFER_BIT,D.NEAREST):pe?D.copyTexSubImage3D(Pt,wt,It,he,Pe+xe,Ut,ee,Bt,bt):D.copyTexSubImage2D(Pt,wt,It,he,Ut,ee,Bt,bt);g.bindFramebuffer(D.READ_FRAMEBUFFER,null),g.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pe?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Pt,wt,It,he,Pe,Bt,bt,Rt,Ae,Ve,ve.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Pt,wt,It,he,Pe,Bt,bt,Rt,Ae,ve.data):D.texSubImage3D(Pt,wt,It,he,Pe,Bt,bt,Rt,Ae,Ve,ve):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,wt,It,he,Bt,bt,Ae,Ve,ve.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,wt,It,he,ve.width,ve.height,Ae,ve.data):D.texSubImage2D(D.TEXTURE_2D,wt,It,he,Bt,bt,Ae,Ve,ve);g.pixelStorei(D.UNPACK_ROW_LENGTH,je),g.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ce),g.pixelStorei(D.UNPACK_SKIP_PIXELS,pn),g.pixelStorei(D.UNPACK_SKIP_ROWS,Ln),g.pixelStorei(D.UNPACK_SKIP_IMAGES,fi),wt===0&&N.generateMipmaps&&D.generateMipmap(Pt),g.unbindTexture()},this.initRenderTarget=function(S){O.get(S).__webglFramebuffer===void 0&&H.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?H.setTextureCube(S,0):S.isData3DTexture?H.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?H.setTexture2DArray(S,0):H.setTexture2D(S,0),g.unbindTexture()},this.resetState=function(){X=0,W=0,tt=null,g.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function kd(i,t,e){let n=new Hn({color:16777215,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),s=new Wn({color:2242377,depthWrite:!1}),r=new wr({color:7440025,depthFunc:Cs,depthWrite:!1,transparent:!0,opacity:.26,dashSize:4,gapSize:6}),o=new oi(new Me,s),a=new oi(o.geometry,r);o.visible=a.visible=!1,o.renderOrder=1,a.renderOrder=2,a.onBeforeRender=()=>{r.scale=e.clientHeight*t.zoom/(t.top-t.bottom)},i.add(o,a);let l=new Map;function c(h,u){if(o.visible=h!=="Shaded",a.visible=h==="Hidden line",!o.visible)return;let f=[],m=new k;for(let x of u.values())for(let A of x){if(!A.visible)continue;l.has(A.geometry)||l.set(A.geometry,new Yi(A.geometry,18));let p=l.get(A.geometry).getAttribute("position");for(let _=0;_<p.count;_++)m.fromBufferAttribute(p,_).applyMatrix4(A.matrixWorld),f.push(m.x,m.y,m.z);if(A.userData.bar)break}o.geometry.dispose(),o.geometry=a.geometry=new Me().setAttribute("position",new me(f,3)),a.computeLineDistances()}function d(){for(let h of[n,s,r,o.geometry,...l.values()])h.dispose()}return{draw:c,dispose:d,paper:n,ink:s,ghost:r}}function zd({axis:i,offset:t,flip:e}){let n=e?1:-1;return new qe(new k().setComponent(i,n),-n*t)}function Vd(i,{axis:t,offset:e}){let n=new nn().setFromObject(i);if(n.min.getComponent(t)>=e||n.max.getComponent(t)<=e)return;let s=(t+1)%3,r=(t+2)%3,{index:o,attributes:a}=i.geometry,l=x=>new k().fromBufferAttribute(a.position,o?o.getX(x):x).applyMatrix4(i.matrixWorld),c=[],d=new Set,h=o?.count??a.position.count;for(let x=0;x<h;x+=3){let A=[l(x),l(x+1),l(x+2)],p=[];for(let v=0;v<3;v++){let E=A[v],B=A[(v+1)%3],R=E.getComponent(t)-e,I=B.getComponent(t)-e;R<0!=I<0&&p.push(E.clone().lerp(B,R/(R-I)))}if(p.length!==2)continue;let[_,b]=p.sort((v,E)=>v.getComponent(r)-E.getComponent(r)),y=_.getComponent(r),w=b.getComponent(r);if(w-y<1e-8)continue;let M=_.getComponent(s),C=(b.getComponent(s)-M)/(w-y);c.push({lo:y,hi:w,at:v=>M+(v-y)*C}),d.add(y),d.add(w)}let u=[],f=[...d].sort((x,A)=>x-A);function m(x,A){let p=new k().setComponent(t,e).setComponent(s,x).setComponent(r,A);u.push(p.x,p.y,p.z)}for(let x=1;x<f.length;x++){let A=f[x-1],p=f[x],_=(A+p)/2;if(p-A<1e-8)continue;let b=c.filter(y=>y.lo<=_&&_<y.hi).sort((y,w)=>y.at(_)-w.at(_));for(let y=1;y<b.length;y+=2){let w=b[y-1].at,M=b[y].at;m(w(A),A),m(M(A),A),m(M(p),p),m(w(A),A),m(M(p),p),m(w(p),p)}}if(u.length)return new Me().setAttribute("position",new me(u,3))}function Gd(){return new Ze({side:gn,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`void main(){
      float ink = smoothstep(0.4,1.6,abs(mod(gl_FragCoord.x+gl_FragCoord.y,9.)-4.5));
      gl_FragColor=vec4(mix(vec3(.55,.24,.06),vec3(1.,.77,.4),ink),1.);
    }`})}var Hd={type:"change"},rh={type:"start"},Xd={type:"end"},lc=new ri,Wd=new qe,Sx=Math.cos(70*Ol.DEG2RAD),Ie=new k,rn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sh=1e-6,hc=class extends Dr{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Tn.ROTATE,MIDDLE:Tn.DOLLY,RIGHT:Tn.PAN},this.touches={ONE:Di.ROTATE,TWO:Di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new dn,this._lastTargetPosition=new k,this._quat=new dn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new k,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new k,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cx.bind(this),this._onPointerDown=Ex.bind(this),this._onPointerUp=Tx.bind(this),this._onContextMenu=Fx.bind(this),this._onMouseWheel=Dx.bind(this),this._onKeyDown=Rx.bind(this),this._onTouchStart=Ix.bind(this),this._onTouchMove=Lx.bind(this),this._onMouseDown=Px.bind(this),this._onMouseMove=Bx.bind(this),this._interceptControlDown=Ux.bind(this),this._interceptControlUp=Ox.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hd),this.update(),this.state=fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ie.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(lc.origin.copy(this.object.position),lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lc.direction))<Sx?this.object.lookAt(this.target):(Wd.setFromNormalAndCoplanarPoint(this.object.up,this.target),lc.intersectPlane(Wd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>sh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sh||this._lastTargetPosition.distanceToSquared(this.target)>sh?(this.dispatchEvent(Hd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ex(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Cx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Tx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Xd),this.state=fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Px(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Tn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=fe.DOLLY;break;case Tn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}break;case Tn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(rh)}function Bx(i){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Dx(i){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(i.preventDefault(),this.dispatchEvent(rh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Xd))}function Rx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Ix(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Di.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=fe.TOUCH_ROTATE;break;case Di.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case Di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=fe.TOUCH_DOLLY_PAN;break;case Di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(rh)}function Lx(i){switch(this._trackPointer(i),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=fe.NONE}}function Fx(i){this.enabled!==!1&&i.preventDefault()}function Ux(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ox(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qd="AAAAAAAAAADjpZu8AAAAAAAAAADjpZs8CtcjPQAAAADjpZs8CtcjPQAAAADjpZu8H4XrPAAAAAAK1yM8m4HrPAAAAAB/RCI8EnfrPAAAAABysiA8h2XrPAAAAABgIR88/0zrPAAAAADFkR08gS3rPAAAAAAgBBw8GAfrPAAAAADreBo8z9nqPAAAAACi8Bg8tqXqPAAAAAC/axc822rqPAAAAAC86hU8USnqPAAAAAARbhQ8LeHpPAAAAAA09hI8hpLpPAAAAACagxE8cz3pPAAAAAC4FhA8D+LoPAAAAAD/rw48d4DoPAAAAADfTw08yhjoPAAAAADG9gs8J6vnPAAAAAAfpQo8sDfnPAAAAABUWwk8i77mPAAAAADLGQg83D/mPAAAAADp4AY8y7vlPAAAAAAQsQU8gTLlPAAAAACeigQ8KqTkPAAAAADvbQM88RDkPAAAAABcWwI8BHnjPAAAAAA6UwE8k9ziPAAAAADcVQA8zzviPAAAAAAix/476ZbhPAAAAABJ+fw7Fu7gPAAAAAC9Qvs7iUHgPAAAAAAGpPk7eZHfPAAAAACnHfg7Hd7ePAAAAAAYsPY7rCfePAAAAADNW/U7X27dPAAAAAAuIfQ7cbLcPAAAAACfAPM7G/TbPAAAAAB4+vE7mTPbPAAAAAAND/E7KHHaPAAAAAClPvA7A63ZPAAAAACEie87aefYPAAAAADf7+47liDYPAAAAADpce47yVjXPAAAAADID+47QJDWPAAAAACaye07OcfVPAAAAAB2n+079P3UPAAAAABoke07rjTUPAAAAAB2n+07qGvTPAAAAACaye07HqPSPAAAAADID+47UdvRPAAAAADpce47fhTRPAAAAADf7+475E7QPAAAAACEie87v4rPPAAAAAClPvA7TsjOPAAAAAAND/E7zQfOPAAAAAB4+vE7d0nNPAAAAACfAPM7iI3MPAAAAAAuIfQ7PNTLPAAAAADNW/U7yx3LPAAAAAAYsPY7bmrKPAAAAACnHfg7XrrJPAAAAAAGpPk70g3JPAAAAAC9Qvs7/mTIPAAAAABJ+fw7GMDHPAAAAAAix/47VB/HPAAAAADcVQA844LGPAAAAAA6UwE89+rFPAAAAABcWwI8vlfFPAAAAADvbQM8ZsnEPAAAAACeigQ8HEDEPAAAAAAQsQU8DLzDPAAAAADp4AY8XT3DPAAAAADLGQg8N8TCPAAAAABUWwk8wVDCPAAAAAAfpQo8HuPBPAAAAADG9gs8cHvBPAAAAADfTw082BnBPAAAAAD/rw48db7APAAAAAC4FhA8YmnAPAAAAACagxE8uhrAPAAAAAA09hI8ltK/PAAAAAARbhQ8DZG/PAAAAAC86hU8Mla/PAAAAAC/axc8GCK/PAAAAACi8Bg8z/S+PAAAAADreBo8Zs6+PAAAAAAgBBw86a6+PAAAAADFkR08YZa+PAAAAABgIR881YS+PAAAAABysiA8THq+PAAAAAB/RCI8yXa+PAAAAAAK1yM8THq+PAAAAACVaSU81YS+PAAAAACi+yY8YZa+PAAAAAC1jCg86a6+PAAAAABPHCo8Zs6+PAAAAAD1qSs8z/S+PAAAAAAqNS08GCK/PAAAAABzvS48Mla/PAAAAABVQjA8DZG/PAAAAABZwzE8ltK/PAAAAAAEQDM8uhrAPAAAAADhtzQ8YmnAPAAAAAB6KjY8db7APAAAAABclzc82BnBPAAAAAAV/jg8cHvBPAAAAAA1Xjo8HuPBPAAAAABPtzs8wVDCPAAAAAD1CD08N8TCPAAAAADBUj48XT3DPAAAAABJlD88DLzDPAAAAAArzUA8HEDEPAAAAAAE/UE8ZsnEPAAAAAB3I0M8vlfFPAAAAAAmQEQ89+rFPAAAAAC5UkU844LGPAAAAADbWkY8VB/HPAAAAAA5WEc8GMDHPAAAAACESkg8/mTIPAAAAABwMUk80g3JPAAAAAC2DEo8XrrJPAAAAAAR3Eo8bmrKPAAAAABBn0s8yx3LPAAAAAAIVkw8PNTLPAAAAAAuAE08iI3MPAAAAAB9nU08d0nNPAAAAADFLU48zQfOPAAAAADYsE48TsjOPAAAAACOJk88v4rPPAAAAADCjk885E7QPAAAAABT6U88fhTRPAAAAAAlNlA8UdvRPAAAAAAgdVA8HqPSPAAAAAAxplA8qGvTPAAAAABHyVA8rjTUPAAAAABZ3lA89P3UPAAAAABg5VA8OcfVPAAAAABZ3lA8QJDWPAAAAABHyVA8yVjXPAAAAAAxplA8liDYPAAAAAAgdVA8aefYPAAAAAAlNlA8A63ZPAAAAABT6U88KHHaPAAAAADCjk88mTPbPAAAAACOJk88G/TbPAAAAADYsE48cbLcPAAAAADFLU48X27dPAAAAAB9nU08rCfePAAAAAAuAE08Hd7ePAAAAAAIVkw8eZHfPAAAAABBn0s8iUHgPAAAAAAR3Eo8Fu7gPAAAAAC2DEo86ZbhPAAAAABwMUk8zzviPAAAAACESkg8k9ziPAAAAAA5WEc8BHnjPAAAAADbWkY88RDkPAAAAAC5UkU8KqTkPAAAAAAmQEQ8gTLlPAAAAAB3I0M8y7vlPAAAAAAE/UE83D/mPAAAAAArzUA8i77mPAAAAABJlD88sDfnPAAAAADBUj48J6vnPAAAAAD1CD08yhjoPAAAAABPtzs8d4DoPAAAAAA1Xjo8D+LoPAAAAAAV/jg8cz3pPAAAAABclzc8hpLpPAAAAAB6KjY8LeHpPAAAAADhtzQ8USnqPAAAAAAEQDM822rqPAAAAABZwzE8tqXqPAAAAABVQjA8z9nqPAAAAABzvS48GAfrPAAAAAAqNS08gS3rPAAAAAD1qSs8/0zrPAAAAABPHCo8h2XrPAAAAAC1jCg8EnfrPAAAAACi+yY8m4HrPAAAAACVaSU8H4XrPAAAAAAK1yO8m4HrPAAAAACVaSW8EnfrPAAAAACi+ya8h2XrPAAAAAC1jCi8/0zrPAAAAABPHCq8gS3rPAAAAAD1qSu8GAfrPAAAAAAqNS28z9nqPAAAAABzvS68tqXqPAAAAABVQjC822rqPAAAAABZwzG8USnqPAAAAAAEQDO8LeHpPAAAAADhtzS8hpLpPAAAAAB6Kja8cz3pPAAAAABclze8D+LoPAAAAAAV/ji8d4DoPAAAAAA1Xjq8yhjoPAAAAABPtzu8J6vnPAAAAAD1CD28sDfnPAAAAADBUj68i77mPAAAAABJlD+83D/mPAAAAAArzUC8y7vlPAAAAAAE/UG8gTLlPAAAAAB3I0O8KqTkPAAAAAAmQES88RDkPAAAAAC5UkW8BHnjPAAAAADbWka8k9ziPAAAAAA5WEe8zzviPAAAAACESki86ZbhPAAAAABwMUm8Fu7gPAAAAAC2DEq8iUHgPAAAAAAR3Eq8eZHfPAAAAABBn0u8Hd7ePAAAAAAIVky8rCfePAAAAAAuAE28X27dPAAAAAB9nU28cbLcPAAAAADFLU68G/TbPAAAAADYsE68mTPbPAAAAACOJk+8KHHaPAAAAADCjk+8A63ZPAAAAABT6U+8aefYPAAAAAAlNlC8liDYPAAAAAAgdVC8yVjXPAAAAAAxplC8QJDWPAAAAABHyVC8OcfVPAAAAABZ3lC89P3UPAAAAABg5VC8rjTUPAAAAABZ3lC8qGvTPAAAAABHyVC8HqPSPAAAAAAxplC8UdvRPAAAAAAgdVC8fhTRPAAAAAAlNlC85E7QPAAAAABT6U+8v4rPPAAAAADCjk+8TsjOPAAAAACOJk+8zQfOPAAAAADYsE68d0nNPAAAAADFLU68iI3MPAAAAAB9nU28PNTLPAAAAAAuAE28yx3LPAAAAAAIVky8bmrKPAAAAABBn0u8XrrJPAAAAAAR3Eq80g3JPAAAAAC2DEq8/mTIPAAAAABwMUm8GMDHPAAAAACESki8VB/HPAAAAAA5WEe844LGPAAAAADbWka89+rFPAAAAAC5UkW8vlfFPAAAAAAmQES8ZsnEPAAAAAB3I0O8HEDEPAAAAAAE/UG8DLzDPAAAAAArzUC8XT3DPAAAAABJlD+8N8TCPAAAAADBUj68wVDCPAAAAAD1CD28HuPBPAAAAABPtzu8cHvBPAAAAAA1Xjq82BnBPAAAAAAV/ji8db7APAAAAABclze8YmnAPAAAAAB6Kja8uhrAPAAAAADhtzS8ltK/PAAAAAAEQDO8DZG/PAAAAABZwzG8Mla/PAAAAABVQjC8GCK/PAAAAABzvS68z/S+PAAAAAAqNS28Zs6+PAAAAAD1qSu86a6+PAAAAABPHCq8YZa+PAAAAAC1jCi81YS+PAAAAACi+ya8THq+PAAAAACVaSW8yXa+PAAAAAAK1yO8THq+PAAAAAB/RCK81YS+PAAAAABysiC8YZa+PAAAAABgIR+86a6+PAAAAADFkR28Zs6+PAAAAAAgBBy8z/S+PAAAAADreBq8GCK/PAAAAACi8Bi8Mla/PAAAAAC/axe8DZG/PAAAAAC86hW8ltK/PAAAAAARbhS8uhrAPAAAAAA09hK8YmnAPAAAAACagxG8db7APAAAAAC4FhC82BnBPAAAAAD/rw68cHvBPAAAAADfTw28HuPBPAAAAADG9gu8wVDCPAAAAAAfpQq8N8TCPAAAAABUWwm8XT3DPAAAAADLGQi8DLzDPAAAAADp4Aa8HEDEPAAAAAAQsQW8ZsnEPAAAAACeigS8vlfFPAAAAADvbQO89+rFPAAAAABcWwK844LGPAAAAAA6UwG8VB/HPAAAAADcVQC8GMDHPAAAAAAix/67/mTIPAAAAABJ+fy70g3JPAAAAAC9Qvu7XrrJPAAAAAAGpPm7bmrKPAAAAACnHfi7yx3LPAAAAAAYsPa7PNTLPAAAAADNW/W7iI3MPAAAAAAuIfS7d0nNPAAAAACfAPO7zQfOPAAAAAB4+vG7TsjOPAAAAAAND/G7v4rPPAAAAAClPvC75E7QPAAAAACEie+7fhTRPAAAAADf7+67UdvRPAAAAADpce67HqPSPAAAAADID+67qGvTPAAAAACaye27rjTUPAAAAAB2n+279P3UPAAAAABoke27OcfVPAAAAAB2n+27QJDWPAAAAACaye27yVjXPAAAAADID+67liDYPAAAAADpce67aefYPAAAAADf7+67A63ZPAAAAACEie+7KHHaPAAAAAClPvC7mTPbPAAAAAAND/G7G/TbPAAAAAB4+vG7cbLcPAAAAACfAPO7X27dPAAAAAAuIfS7rCfePAAAAADNW/W7Hd7ePAAAAAAYsPa7eZHfPAAAAACnHfi7iUHgPAAAAAAGpPm7Fu7gPAAAAAC9Qvu76ZbhPAAAAABJ+fy7zzviPAAAAAAix/67k9ziPAAAAADcVQC8BHnjPAAAAAA6UwG88RDkPAAAAABcWwK8KqTkPAAAAADvbQO8gTLlPAAAAACeigS8y7vlPAAAAAAQsQW83D/mPAAAAADp4Aa8i77mPAAAAADLGQi8sDfnPAAAAABUWwm8J6vnPAAAAAAfpQq8yhjoPAAAAADG9gu8d4DoPAAAAADfTw28D+LoPAAAAAD/rw68cz3pPAAAAAC4FhC8hpLpPAAAAACagxG8LeHpPAAAAAA09hK8USnqPAAAAAARbhS822rqPAAAAAC86hW8tqXqPAAAAAC/axe8z9nqPAAAAACi8Bi8GAfrPAAAAADreBq8gS3rPAAAAAAgBBy8/0zrPAAAAADFkR28h2XrPAAAAABgIR+8EnfrPAAAAABysiC8m4HrPAAAAAB/RCK8AAAAAI/Cdb3jpZu8AAAAAI/Cdb3jpZs8AAAAAA4tMr1Dp6KhAAAAAO4vMr0urSQ5AAAAAI04Mr2Ak6Q5AAAAAOhGMr0UnfY5AAAAAPpaMr3fLCQ6AAAAAL50Mr3+10w6AAAAACuUMr06Q3U6AAAAADi5Mr38sI46AAAAANnjMr3Zk6I6AAAAAAAUM70BRLY6AAAAAJ9JM71Qu8k6AAAAAKWEM72089w6AAAAAADFM70t5+86AAAAAJsKNL3qRwE7AAAAAGFVNL3rcwo7AAAAADqlNL28dBM7AAAAAA76NL2RRxw7AAAAAMJTNb2n6SQ7AAAAADqyNb1NWC07AAAAAFkVNr3jkDU7AAAAAP98Nr3XkD07AAAAAA3pNr2rVUU7AAAAAGFZN73z3Ew7AAAAANfNN71WJFQ7AAAAAEtGOL2OKVs7AAAAAJjCOL1r6mE7AAAAAJhCOb3SZGg7AAAAACHGOb29lm47AAAAAAtNOr0+fnQ7AAAAAC3XOr19GXo7AAAAAFpkO727Zn87AAAAAGf0O70oMoI7AAAAACeHPL1XiIQ7AAAAAGwcPb0wtYY7AAAAAAi0Pb0FuIg7AAAAAMtNPr01kIo7AAAAAIbpPr0uPYw7AAAAAAeHP71qvo07AAAAAB4mQL1wE487AAAAAJnGQL3WO5A7AAAAAEZoQb0/N5E7AAAAAPIKQr1eBZI7AAAAAGyuQr3ypZI7AAAAAH9SQ73IGJM7AAAAAPn2Q72+XZM7AAAAAKabRL28dJM7AAAAAFNARb2+XZM7AAAAAM3kRb3IGJM7AAAAAOCIRr3ypZI7AAAAAFksR71eBZI7AAAAAAbPR70/N5E7AAAAALNwSL3WO5A7AAAAAC4RSb1wE487AAAAAEWwSb1qvo07AAAAAMZNSr0uPYw7AAAAAIDpSr01kIo7AAAAAESDS70FuIg7AAAAAN8aTL0wtYY7AAAAACWwTL1XiIQ7AAAAAOVCTb0oMoI7AAAAAPLSTb27Zn87AAAAAB9gTr19GXo7AAAAAEDqTr0+fnQ7AAAAACtxT729lm47AAAAALT0T73SZGg7AAAAALN0UL1r6mE7AAAAAAHxUL2OKVs7AAAAAHVpUb1WJFQ7AAAAAOvdUb3z3Ew7AAAAAD9OUr2rVUU7AAAAAE26Ur3XkD07AAAAAPMhU73jkDU7AAAAABKFU71NWC07AAAAAIrjU72n6SQ7AAAAAD49VL2RRxw7AAAAABKSVL28dBM7AAAAAOvhVL3rcwo7AAAAALEsVb3qRwE7AAAAAExyVb0t5+86AAAAAKayVb2089w6AAAAAK3tVb1Qu8k6AAAAAEwjVr0BRLY6AAAAAHNTVr3Zk6I6AAAAABR+Vr38sI46AAAAACGjVr06Q3U6AAAAAI7CVr3+10w6AAAAAFLcVr3fLCQ6AAAAAGTwVr0UnfY5AAAAAL/+Vr2Ak6Q5AAAAAF4HV70urSQ5AAAAAD0KV72CX46jAAAAAF4HV70urSS5AAAAAL/+Vr2Ak6S5AAAAAGTwVr0Unfa5AAAAAFLcVr3fLCS6AAAAAI7CVr3+10y6AAAAACGjVr06Q3W6AAAAABR+Vr38sI66AAAAAHNTVr3Zk6K6AAAAAEwjVr0BRLa6AAAAAK3tVb1Qu8m6AAAAAKayVb2089y6AAAAAExyVb0t5++6AAAAALEsVb3qRwG7AAAAAOvhVL3rcwq7AAAAABKSVL28dBO7AAAAAD49VL2RRxy7AAAAAIrjU72n6SS7AAAAABKFU71NWC27AAAAAPMhU73jkDW7AAAAAE26Ur3XkD27AAAAAD9OUr2rVUW7AAAAAOvdUb3z3Ey7AAAAAHVpUb1WJFS7AAAAAAHxUL2OKVu7AAAAALN0UL1r6mG7AAAAALT0T73SZGi7AAAAACtxT729lm67AAAAAEDqTr0+fnS7AAAAAB9gTr19GXq7AAAAAPLSTb27Zn+7AAAAAOVCTb0oMoK7AAAAACWwTL1XiIS7AAAAAN8aTL0wtYa7AAAAAESDS70FuIi7AAAAAIDpSr01kIq7AAAAAMZNSr0uPYy7AAAAAEWwSb1qvo27AAAAAC4RSb1wE4+7AAAAALNwSL3WO5C7AAAAAAbPR70/N5G7AAAAAFksR71eBZK7AAAAAOCIRr3ypZK7AAAAAM3kRb3IGJO7AAAAAFNARb2+XZO7AAAAAKabRL28dJO7AAAAAPn2Q72+XZO7AAAAAH9SQ73IGJO7AAAAAGyuQr3ypZK7AAAAAPIKQr1eBZK7AAAAAEZoQb0/N5G7AAAAAJnGQL3WO5C7AAAAAB4mQL1wE4+7AAAAAAeHP71qvo27AAAAAIbpPr0uPYy7AAAAAMtNPr01kIq7AAAAAAi0Pb0FuIi7AAAAAGwcPb0wtYa7AAAAACeHPL1XiIS7AAAAAGf0O70oMoK7AAAAAFpkO727Zn+7AAAAAC3XOr19GXq7AAAAAAtNOr0+fnS7AAAAACHGOb29lm67AAAAAJhCOb3SZGi7AAAAAJjCOL1r6mG7AAAAAEtGOL2OKVu7AAAAANfNN71WJFS7AAAAAGFZN73z3Ey7AAAAAA3pNr2rVUW7AAAAAP98Nr3XkD27AAAAAFkVNr3jkDW7AAAAADqyNb1NWC27AAAAAMJTNb2n6SS7AAAAAA76NL2RRxy7AAAAADqlNL28dBO7AAAAAGFVNL3rcwq7AAAAAJsKNL3qRwG7AAAAAADFM70t5++6AAAAAKWEM72089y6AAAAAJ9JM71Qu8m6AAAAAAAUM70BRLa6AAAAANnjMr3Zk6K6AAAAADi5Mr38sI66AAAAACuUMr06Q3W6AAAAAL50Mr3+10y6AAAAAPpaMr3fLCS6AAAAAOhGMr0Unfa5AAAAAI04Mr2Ak6S5AAAAAO4vMr0urSS5AAAAAHe+n7xDp6KhAAAAADbEn7wurSQ5AAAAAHTVn7yAk6Q5AAAAACnyn7wUnfY5AAAAAE4aoLzfLCQ6AAAAANZNoLz+10w6AAAAALCMoLw6Q3U6AAAAAMrWoLz8sI46AAAAAAssobzZk6I6AAAAAFqMobwBRLY6AAAAAJn3obxQu8k6AAAAAKVtory089w6AAAAAFruorwt5+86AAAAAJB5o7zqRwE7AAAAABwPpLzrcwo7AAAAAM+upLy8dBM7AAAAAHZYpbyRRxw7AAAAAN4Lpryn6SQ7AAAAAM7IprxNWC07AAAAAAyPp7zjkDU7AAAAAFheqLzXkD07AAAAAHQ2qbyrVUU7AAAAABsXqrzz3Ew7AAAAAAcAq7xWJFQ7AAAAAPDwq7yOKVs7AAAAAIvprLxr6mE7AAAAAIrprbzSZGg7AAAAAJzwrry9lm47AAAAAHH+r7w+fnQ7AAAAALQSsbx9GXo7AAAAAA4tsry7Zn87AAAAAClNs7woMoI7AAAAAKlytLxXiIQ7AAAAADOdtbwwtYY7AAAAAGvMtrwFuIg7AAAAAPH/t7w1kIo7AAAAAGY3ubwuPYw7AAAAAGhyurxqvo07AAAAAJawu7xwE487AAAAAIzxvLzWO5A7AAAAAOY0vrw/N5E7AAAAAD96v7xeBZI7AAAAADLBwLzypZI7AAAAAFgJwrzIGJM7AAAAAExSw7y+XZM7AAAAAKabxLy8dJM7AAAAAADlxby+XZM7AAAAAPQtx7zIGJM7AAAAABp2yLzypZI7AAAAAA29ybxeBZI7AAAAAGYCy7w/N5E7AAAAAMBFzLzWO5A7AAAAALaGzbxwE487AAAAAOPEzrxqvo07AAAAAOb/z7wuPYw7AAAAAFs30bw1kIo7AAAAAOFq0rwFuIg7AAAAABma07wwtYY7AAAAAKPE1LxXiIQ7AAAAACPq1bwoMoI7AAAAAD0K17y7Zn87AAAAAJgk2Lx9GXo7AAAAANs42bw+fnQ7AAAAALBG2ry9lm47AAAAAMJN27zSZGg7AAAAAMFN3Lxr6mE7AAAAAFtG3byOKVs7AAAAAEQ33rxWJFQ7AAAAADEg37zz3Ew7AAAAANgA4LyrVUU7AAAAAPPY4LzXkD07AAAAAECo4bzjkDU7AAAAAH5u4rxNWC07AAAAAG4r47yn6SQ7AAAAANXe47yRRxw7AAAAAH2I5Ly8dBM7AAAAADAo5bzrcwo7AAAAALy95bzqRwE7AAAAAPJI5rwt5+86AAAAAKfJ5ry089w6AAAAALM/57xQu8k6AAAAAPGq57wBRLY6AAAAAEAL6LzZk6I6AAAAAIJg6Lz8sI46AAAAAJuq6Lw6Q3U6AAAAAHbp6Lz+10w6AAAAAP0c6bzfLCQ6AAAAACJF6bwUnfY5AAAAANhh6byAk6Q5AAAAABVz6bwurSQ5AAAAANV46byCX46jAAAAABVz6bwurSS5AAAAANhh6byAk6S5AAAAACJF6bwUnfa5AAAAAP0c6bzfLCS6AAAAAHbp6Lz+10y6AAAAAJuq6Lw6Q3W6AAAAAIJg6Lz8sI66AAAAAEAL6LzZk6K6AAAAAPGq57wBRLa6AAAAALM/57xQu8m6AAAAAKfJ5ry089y6AAAAAPJI5rwt5++6AAAAALy95bzqRwG7AAAAADAo5bzrcwq7AAAAAH2I5Ly8dBO7AAAAANXe47yRRxy7AAAAAG4r47yn6SS7AAAAAH5u4rxNWC27AAAAAECo4bzjkDW7AAAAAPPY4LzXkD27AAAAANgA4LyrVUW7AAAAADEg37zz3Ey7AAAAAEQ33rxWJFS7AAAAAFtG3byOKVu7AAAAAMFN3Lxr6mG7AAAAAMJN27zSZGi7AAAAALBG2ry9lm67AAAAANs42bw+fnS7AAAAAJgk2Lx9GXq7AAAAAD0K17y7Zn+7AAAAACPq1bwoMoK7AAAAAKPE1LxXiIS7AAAAABma07wwtYa7AAAAAOFq0rwFuIi7AAAAAFs30bw1kIq7AAAAAOb/z7wuPYy7AAAAAOPEzrxqvo27AAAAALaGzbxwE4+7AAAAAMBFzLzWO5C7AAAAAGYCy7w/N5G7AAAAAA29ybxeBZK7AAAAABp2yLzypZK7AAAAAPQtx7zIGJO7AAAAAADlxby+XZO7AAAAAKabxLy8dJO7AAAAAExSw7y+XZO7AAAAAFgJwrzIGJO7AAAAADLBwLzypZK7AAAAAD96v7xeBZK7AAAAAOY0vrw/N5G7AAAAAIzxvLzWO5C7AAAAAJawu7xwE4+7AAAAAGhyurxqvo27AAAAAGY3ubwuPYy7AAAAAPH/t7w1kIq7AAAAAGvMtrwFuIi7AAAAADOdtbwwtYa7AAAAAKlytLxXiIS7AAAAAClNs7woMoK7AAAAAA4tsry7Zn+7AAAAALQSsbx9GXq7AAAAAHH+r7w+fnS7AAAAAJzwrry9lm67AAAAAIrprbzSZGi7AAAAAIvprLxr6mG7AAAAAPDwq7yOKVu7AAAAAAcAq7xWJFS7AAAAABsXqrzz3Ey7AAAAAHQ2qbyrVUW7AAAAAFheqLzXkD27AAAAAAyPp7zjkDW7AAAAAM7IprxNWC27AAAAAN4Lpryn6SS7AAAAAHZYpbyRRxy7AAAAAM+upLy8dBO7AAAAABwPpLzrcwq7AAAAAJB5o7zqRwG7AAAAAFruorwt5++6AAAAAKVtory089y6AAAAAJn3obxQu8m6AAAAAFqMobwBRLa6AAAAAAssobzZk6K6AAAAAMrWoLz8sI66AAAAALCMoLw6Q3W6AAAAANZNoLz+10y6AAAAAE4aoLzfLCS6AAAAACnyn7wUnfa5AAAAAHTVn7yAk6S5AAAAADbEn7wurSS5CtcjPQrXo7vjpZu8CtcjPArXo7vjpZu8JfsgPJfwo7vjpZu8JCAePDY9pLvjpZu860YbPM+8pLvjpZu8XnAYPDpvpbvjpZu8YJ0VPEBUprvjpZu80c4SPJlrp7vjpZu8kgUQPO20qLvjpZu8gUINPNgvqrvjpZu8fIYKPOHbq7vjpZu8XNIHPIS4rbvjpZu8+CYFPCzFr7vjpZu8KIUCPDUBsrvjpZu8dtv/O+1rtLvjpZu8BMP6O5MEt7vjpZu8j8L1O1jKubvjpZu8qNvwO128vLvjpZu81A/sO7nZv7vjpZu8lGDnO3Mhw7vjpZu8Xs/iO4OSxrvjpZu8nV3eO9kryrvjpZu8tQzaO1TszbvjpZu8/93VO8jS0bvjpZu8yNLRO//d1bvjpZu8VOzNO7UM2rvjpZu82SvKO51d3rvjpZu8g5LGO17P4rvjpZu8cyHDO5Rg57vjpZu8udm/O9QP7LvjpZu8Xby8O6jb8LvjpZu8WMq5O4/C9bvjpZu8kwS3OwTD+rvjpZu87Wu0O3bb/7vjpZu8NQGyOyiFArzjpZu8LMWvO/gmBbzjpZu8hLitO1zSB7zjpZu84durO3yGCrzjpZu82C+qO4FCDbzjpZu87bSoO5IFELzjpZu8mWunO9HOErzjpZu8QFSmO2CdFbzjpZu8Om+lO15wGLzjpZu8z7ykO+tGG7zjpZu8Nj2kOyQgHrzjpZu8l/CjOyX7ILzjpZu8CtejOwrXI7zjpZu8CtejO4/Cdb3jpZu8CtcjPQrXo7vjpZs8CtcjPArXo7vjpZs8JfsgPJfwo7vjpZs8JCAePDY9pLvjpZs860YbPM+8pLvjpZs8XnAYPDpvpbvjpZs8YJ0VPEBUprvjpZs80c4SPJlrp7vjpZs8kgUQPO20qLvjpZs8gUINPNgvqrvjpZs8fIYKPOHbq7vjpZs8XNIHPIS4rbvjpZs8+CYFPCzFr7vjpZs8KIUCPDUBsrvjpZs8dtv/O+1rtLvjpZs8BMP6O5MEt7vjpZs8j8L1O1jKubvjpZs8qNvwO128vLvjpZs81A/sO7nZv7vjpZs8lGDnO3Mhw7vjpZs8Xs/iO4OSxrvjpZs8nV3eO9kryrvjpZs8tQzaO1TszbvjpZs8/93VO8jS0bvjpZs8yNLRO//d1bvjpZs8VOzNO7UM2rvjpZs82SvKO51d3rvjpZs8g5LGO17P4rvjpZs8cyHDO5Rg57vjpZs8udm/O9QP7LvjpZs8Xby8O6jb8LvjpZs8WMq5O4/C9bvjpZs8kwS3OwTD+rvjpZs87Wu0O3bb/7vjpZs8NQGyOyiFArzjpZs8LMWvO/gmBbzjpZs8hLitO1zSB7zjpZs84durO3yGCrzjpZs82C+qO4FCDbzjpZs87bSoO5IFELzjpZs8mWunO9HOErzjpZs8QFSmO2CdFbzjpZs8Om+lO15wGLzjpZs8z7ykO+tGG7zjpZs8Nj2kOyQgHrzjpZs8l/CjOyX7ILzjpZs8CtejOwrXI7zjpZs8CtejO4/Cdb3jpZs8H4XrPArXo7sK1yM8m4HrPArXo7t/RCI8EnfrPArXo7tysiA8h2XrPArXo7tgIR88/0zrPArXo7vFkR08gS3rPArXo7sgBBw8GAfrPArXo7vreBo8z9nqPArXo7ui8Bg8tqXqPArXo7u/axc822rqPArXo7u86hU8USnqPArXo7sRbhQ8LeHpPArXo7s09hI8hpLpPArXo7uagxE8cz3pPArXo7u4FhA8D+LoPArXo7v/rw48d4DoPArXo7vfTw08yhjoPArXo7vG9gs8J6vnPArXo7sfpQo8sDfnPArXo7tUWwk8i77mPArXo7vLGQg83D/mPArXo7vp4AY8y7vlPArXo7sQsQU8gTLlPArXo7ueigQ8KqTkPArXo7vvbQM88RDkPArXo7tcWwI8BHnjPArXo7s6UwE8k9ziPArXo7vcVQA8zzviPArXo7six/476ZbhPArXo7tJ+fw7Fu7gPArXo7u9Qvs7iUHgPArXo7sGpPk7eZHfPArXo7unHfg7Hd7ePArXo7sYsPY7rCfePArXo7vNW/U7X27dPArXo7suIfQ7cbLcPArXo7ufAPM7G/TbPArXo7t4+vE7mTPbPArXo7sND/E7KHHaPArXo7ulPvA7A63ZPArXo7uEie87aefYPArXo7vf7+47liDYPArXo7vpce47yVjXPArXo7vID+47QJDWPArXo7uaye07OcfVPArXo7t2n+079P3UPArXo7toke07rjTUPArXo7t2n+07qGvTPArXo7uaye07HqPSPArXo7vID+47UdvRPArXo7vpce47fhTRPArXo7vf7+475E7QPArXo7uEie87v4rPPArXo7ulPvA7TsjOPArXo7sND/E7zQfOPArXo7t4+vE7d0nNPArXo7ufAPM7iI3MPArXo7suIfQ7PNTLPArXo7vNW/U7yx3LPArXo7sYsPY7bmrKPArXo7unHfg7XrrJPArXo7sGpPk70g3JPArXo7u9Qvs7/mTIPArXo7tJ+fw7GMDHPArXo7six/47VB/HPArXo7vcVQA844LGPArXo7s6UwE89+rFPArXo7tcWwI8vlfFPArXo7vvbQM8ZsnEPArXo7ueigQ8HEDEPArXo7sQsQU8DLzDPArXo7vp4AY8XT3DPArXo7vLGQg8N8TCPArXo7tUWwk8wVDCPArXo7sfpQo8HuPBPArXo7vG9gs8cHvBPArXo7vfTw082BnBPArXo7v/rw48db7APArXo7u4FhA8YmnAPArXo7uagxE8uhrAPArXo7s09hI8ltK/PArXo7sRbhQ8DZG/PArXo7u86hU8Mla/PArXo7u/axc8GCK/PArXo7ui8Bg8z/S+PArXo7vreBo8Zs6+PArXo7sgBBw86a6+PArXo7vFkR08YZa+PArXo7tgIR881YS+PArXo7tysiA8THq+PArXo7t/RCI8yXa+PArXo7sK1yM8THq+PArXo7uVaSU81YS+PArXo7ui+yY8YZa+PArXo7u1jCg86a6+PArXo7tPHCo8Zs6+PArXo7v1qSs8z/S+PArXo7sqNS08GCK/PArXo7tzvS48Mla/PArXo7tVQjA8DZG/PArXo7tZwzE8ltK/PArXo7sEQDM8uhrAPArXo7vhtzQ8YmnAPArXo7t6KjY8db7APArXo7tclzc82BnBPArXo7sV/jg8cHvBPArXo7s1Xjo8HuPBPArXo7tPtzs8wVDCPArXo7v1CD08N8TCPArXo7vBUj48XT3DPArXo7tJlD88DLzDPArXo7srzUA8HEDEPArXo7sE/UE8ZsnEPArXo7t3I0M8vlfFPArXo7smQEQ89+rFPArXo7u5UkU844LGPArXo7vbWkY8VB/HPArXo7s5WEc8GMDHPArXo7uESkg8/mTIPArXo7twMUk80g3JPArXo7u2DEo8XrrJPArXo7sR3Eo8bmrKPArXo7tBn0s8yx3LPArXo7sIVkw8PNTLPArXo7suAE08iI3MPArXo7t9nU08d0nNPArXo7vFLU48zQfOPArXo7vYsE48TsjOPArXo7uOJk88v4rPPArXo7vCjk885E7QPArXo7tT6U88fhTRPArXo7slNlA8UdvRPArXo7sgdVA8HqPSPArXo7sxplA8qGvTPArXo7tHyVA8rjTUPArXo7tZ3lA89P3UPArXo7tg5VA8OcfVPArXo7tZ3lA8QJDWPArXo7tHyVA8yVjXPArXo7sxplA8liDYPArXo7sgdVA8aefYPArXo7slNlA8A63ZPArXo7tT6U88KHHaPArXo7vCjk88mTPbPArXo7uOJk88G/TbPArXo7vYsE48cbLcPArXo7vFLU48X27dPArXo7t9nU08rCfePArXo7suAE08Hd7ePArXo7sIVkw8eZHfPArXo7tBn0s8iUHgPArXo7sR3Eo8Fu7gPArXo7u2DEo86ZbhPArXo7twMUk8zzviPArXo7uESkg8k9ziPArXo7s5WEc8BHnjPArXo7vbWkY88RDkPArXo7u5UkU8KqTkPArXo7smQEQ8gTLlPArXo7t3I0M8y7vlPArXo7sE/UE83D/mPArXo7srzUA8i77mPArXo7tJlD88sDfnPArXo7vBUj48J6vnPArXo7v1CD08yhjoPArXo7tPtzs8d4DoPArXo7s1Xjo8D+LoPArXo7sV/jg8cz3pPArXo7tclzc8hpLpPArXo7t6KjY8LeHpPArXo7vhtzQ8USnqPArXo7sEQDM822rqPArXo7tZwzE8tqXqPArXo7tVQjA8z9nqPArXo7tzvS48GAfrPArXo7sqNS08gS3rPArXo7v1qSs8/0zrPArXo7tPHCo8h2XrPArXo7u1jCg8EnfrPArXo7ui+yY8m4HrPArXo7uVaSU8H4XrPArXo7sK1yO8m4HrPArXo7uVaSW8EnfrPArXo7ui+ya8h2XrPArXo7u1jCi8/0zrPArXo7tPHCq8gS3rPArXo7v1qSu8GAfrPArXo7sqNS28z9nqPArXo7tzvS68tqXqPArXo7tVQjC822rqPArXo7tZwzG8USnqPArXo7sEQDO8LeHpPArXo7vhtzS8hpLpPArXo7t6Kja8cz3pPArXo7tclze8D+LoPArXo7sV/ji8d4DoPArXo7s1Xjq8yhjoPArXo7tPtzu8J6vnPArXo7v1CD28sDfnPArXo7vBUj68i77mPArXo7tJlD+83D/mPArXo7srzUC8y7vlPArXo7sE/UG8gTLlPArXo7t3I0O8KqTkPArXo7smQES88RDkPArXo7u5UkW8BHnjPArXo7vbWka8k9ziPArXo7s5WEe8zzviPArXo7uESki86ZbhPArXo7twMUm8Fu7gPArXo7u2DEq8iUHgPArXo7sR3Eq8eZHfPArXo7tBn0u8Hd7ePArXo7sIVky8rCfePArXo7suAE28X27dPArXo7t9nU28cbLcPArXo7vFLU68G/TbPArXo7vYsE68mTPbPArXo7uOJk+8KHHaPArXo7vCjk+8A63ZPArXo7tT6U+8aefYPArXo7slNlC8liDYPArXo7sgdVC8yVjXPArXo7sxplC8QJDWPArXo7tHyVC8OcfVPArXo7tZ3lC89P3UPArXo7tg5VC8rjTUPArXo7tZ3lC8qGvTPArXo7tHyVC8HqPSPArXo7sxplC8UdvRPArXo7sgdVC8fhTRPArXo7slNlC85E7QPArXo7tT6U+8v4rPPArXo7vCjk+8TsjOPArXo7uOJk+8zQfOPArXo7vYsE68d0nNPArXo7vFLU68iI3MPArXo7t9nU28PNTLPArXo7suAE28yx3LPArXo7sIVky8bmrKPArXo7tBn0u8XrrJPArXo7sR3Eq80g3JPArXo7u2DEq8/mTIPArXo7twMUm8GMDHPArXo7uESki8VB/HPArXo7s5WEe844LGPArXo7vbWka89+rFPArXo7u5UkW8vlfFPArXo7smQES8ZsnEPArXo7t3I0O8HEDEPArXo7sE/UG8DLzDPArXo7srzUC8XT3DPArXo7tJlD+8N8TCPArXo7vBUj68wVDCPArXo7v1CD28HuPBPArXo7tPtzu8cHvBPArXo7s1Xjq82BnBPArXo7sV/ji8db7APArXo7tclze8YmnAPArXo7t6Kja8uhrAPArXo7vhtzS8ltK/PArXo7sEQDO8DZG/PArXo7tZwzG8Mla/PArXo7tVQjC8GCK/PArXo7tzvS68z/S+PArXo7sqNS28Zs6+PArXo7v1qSu86a6+PArXo7tPHCq8YZa+PArXo7u1jCi81YS+PArXo7ui+ya8THq+PArXo7uVaSW8yXa+PArXo7sK1yO8THq+PArXo7t/RCK81YS+PArXo7tysiC8YZa+PArXo7tgIR+86a6+PArXo7vFkR28Zs6+PArXo7sgBBy8z/S+PArXo7vreBq8GCK/PArXo7ui8Bi8Mla/PArXo7u/axe8DZG/PArXo7u86hW8ltK/PArXo7sRbhS8uhrAPArXo7s09hK8YmnAPArXo7uagxG8db7APArXo7u4FhC82BnBPArXo7v/rw68cHvBPArXo7vfTw28HuPBPArXo7vG9gu8wVDCPArXo7sfpQq8N8TCPArXo7tUWwm8XT3DPArXo7vLGQi8DLzDPArXo7vp4Aa8HEDEPArXo7sQsQW8ZsnEPArXo7ueigS8vlfFPArXo7vvbQO89+rFPArXo7tcWwK844LGPArXo7s6UwG8VB/HPArXo7vcVQC8GMDHPArXo7six/67/mTIPArXo7tJ+fy70g3JPArXo7u9Qvu7XrrJPArXo7sGpPm7bmrKPArXo7unHfi7yx3LPArXo7sYsPa7PNTLPArXo7vNW/W7iI3MPArXo7suIfS7d0nNPArXo7ufAPO7zQfOPArXo7t4+vG7TsjOPArXo7sND/G7v4rPPArXo7ulPvC75E7QPArXo7uEie+7fhTRPArXo7vf7+67UdvRPArXo7vpce67HqPSPArXo7vID+67qGvTPArXo7uaye27rjTUPArXo7t2n+279P3UPArXo7toke27OcfVPArXo7t2n+27QJDWPArXo7uaye27yVjXPArXo7vID+67liDYPArXo7vpce67aefYPArXo7vf7+67A63ZPArXo7uEie+7KHHaPArXo7ulPvC7mTPbPArXo7sND/G7G/TbPArXo7t4+vG7cbLcPArXo7ufAPO7X27dPArXo7suIfS7rCfePArXo7vNW/W7Hd7ePArXo7sYsPa7eZHfPArXo7unHfi7iUHgPArXo7sGpPm7Fu7gPArXo7u9Qvu76ZbhPArXo7tJ+fy7zzviPArXo7six/67k9ziPArXo7vcVQC8BHnjPArXo7s6UwG88RDkPArXo7tcWwK8KqTkPArXo7vvbQO8gTLlPArXo7ueigS8y7vlPArXo7sQsQW83D/mPArXo7vp4Aa8i77mPArXo7vLGQi8sDfnPArXo7tUWwm8J6vnPArXo7sfpQq8yhjoPArXo7vG9gu8d4DoPArXo7vfTw28D+LoPArXo7v/rw68cz3pPArXo7u4FhC8hpLpPArXo7uagxG8LeHpPArXo7s09hK8USnqPArXo7sRbhS822rqPArXo7u86hW8tqXqPArXo7u/axe8z9nqPArXo7ui8Bi8GAfrPArXo7vreBq8gS3rPArXo7sgBBy8/0zrPArXo7vFkR28h2XrPArXo7tgIR+8EnfrPArXo7tysiC8m4HrPArXo7t/RCK8CtejOw4tMr1Dp6KhCtejO+4vMr0urSQ5CtejO404Mr2Ak6Q5CtejO+hGMr0UnfY5CtejO/paMr3fLCQ6CtejO750Mr3+10w6CtejOyuUMr06Q3U6CtejOzi5Mr38sI46CtejO9njMr3Zk6I6CtejOwAUM70BRLY6CtejO59JM71Qu8k6CtejO6WEM72089w6CtejOwDFM70t5+86CtejO5sKNL3qRwE7CtejO2FVNL3rcwo7CtejOzqlNL28dBM7CtejOw76NL2RRxw7CtejO8JTNb2n6SQ7CtejOzqyNb1NWC07CtejO1kVNr3jkDU7CtejO/98Nr3XkD07CtejOw3pNr2rVUU7CtejO2FZN73z3Ew7CtejO9fNN71WJFQ7CtejO0tGOL2OKVs7CtejO5jCOL1r6mE7CtejO5hCOb3SZGg7CtejOyHGOb29lm47CtejOwtNOr0+fnQ7CtejOy3XOr19GXo7CtejO1pkO727Zn87CtejO2f0O70oMoI7CtejOyeHPL1XiIQ7CtejO2wcPb0wtYY7CtejOwi0Pb0FuIg7CtejO8tNPr01kIo7CtejO4bpPr0uPYw7CtejOweHP71qvo07CtejOx4mQL1wE487CtejO5nGQL3WO5A7CtejO0ZoQb0/N5E7CtejO/IKQr1eBZI7CtejO2yuQr3ypZI7CtejO39SQ73IGJM7CtejO/n2Q72+XZM7CtejO6abRL28dJM7CtejO1NARb2+XZM7CtejO83kRb3IGJM7CtejO+CIRr3ypZI7CtejO1ksR71eBZI7CtejOwbPR70/N5E7CtejO7NwSL3WO5A7CtejOy4RSb1wE487CtejO0WwSb1qvo07CtejO8ZNSr0uPYw7CtejO4DpSr01kIo7CtejO0SDS70FuIg7CtejO98aTL0wtYY7CtejOyWwTL1XiIQ7CtejO+VCTb0oMoI7CtejO/LSTb27Zn87CtejOx9gTr19GXo7CtejO0DqTr0+fnQ7CtejOytxT729lm47CtejO7T0T73SZGg7CtejO7N0UL1r6mE7CtejOwHxUL2OKVs7CtejO3VpUb1WJFQ7CtejO+vdUb3z3Ew7CtejOz9OUr2rVUU7CtejO026Ur3XkD07CtejO/MhU73jkDU7CtejOxKFU71NWC07CtejO4rjU72n6SQ7CtejOz49VL2RRxw7CtejOxKSVL28dBM7CtejO+vhVL3rcwo7CtejO7EsVb3qRwE7CtejO0xyVb0t5+86CtejO6ayVb2089w6CtejO63tVb1Qu8k6CtejO0wjVr0BRLY6CtejO3NTVr3Zk6I6CtejOxR+Vr38sI46CtejOyGjVr06Q3U6CtejO47CVr3+10w6CtejO1LcVr3fLCQ6CtejO2TwVr0UnfY5CtejO7/+Vr2Ak6Q5CtejO14HV70urSQ5CtejOz0KV72CX46jCtejO14HV70urSS5CtejO7/+Vr2Ak6S5CtejO2TwVr0Unfa5CtejO1LcVr3fLCS6CtejO47CVr3+10y6CtejOyGjVr06Q3W6CtejOxR+Vr38sI66CtejO3NTVr3Zk6K6CtejO0wjVr0BRLa6CtejO63tVb1Qu8m6CtejO6ayVb2089y6CtejO0xyVb0t5++6CtejO7EsVb3qRwG7CtejO+vhVL3rcwq7CtejOxKSVL28dBO7CtejOz49VL2RRxy7CtejO4rjU72n6SS7CtejOxKFU71NWC27CtejO/MhU73jkDW7CtejO026Ur3XkD27CtejOz9OUr2rVUW7CtejO+vdUb3z3Ey7CtejO3VpUb1WJFS7CtejOwHxUL2OKVu7CtejO7N0UL1r6mG7CtejO7T0T73SZGi7CtejOytxT729lm67CtejO0DqTr0+fnS7CtejOx9gTr19GXq7CtejO/LSTb27Zn+7CtejO+VCTb0oMoK7CtejOyWwTL1XiIS7CtejO98aTL0wtYa7CtejO0SDS70FuIi7CtejO4DpSr01kIq7CtejO8ZNSr0uPYy7CtejO0WwSb1qvo27CtejOy4RSb1wE4+7CtejO7NwSL3WO5C7CtejOwbPR70/N5G7CtejO1ksR71eBZK7CtejO+CIRr3ypZK7CtejO83kRb3IGJO7CtejO1NARb2+XZO7CtejO6abRL28dJO7CtejO/n2Q72+XZO7CtejO39SQ73IGJO7CtejO2yuQr3ypZK7CtejO/IKQr1eBZK7CtejO0ZoQb0/N5G7CtejO5nGQL3WO5C7CtejOx4mQL1wE4+7CtejOweHP71qvo27CtejO4bpPr0uPYy7CtejO8tNPr01kIq7CtejOwi0Pb0FuIi7CtejO2wcPb0wtYa7CtejOyeHPL1XiIS7CtejO2f0O70oMoK7CtejO1pkO727Zn+7CtejOy3XOr19GXq7CtejOwtNOr0+fnS7CtejOyHGOb29lm67CtejO5hCOb3SZGi7CtejO5jCOL1r6mG7CtejO0tGOL2OKVu7CtejO9fNN71WJFS7CtejO2FZN73z3Ey7CtejOw3pNr2rVUW7CtejO/98Nr3XkD27CtejO1kVNr3jkDW7CtejOzqyNb1NWC27CtejO8JTNb2n6SS7CtejOw76NL2RRxy7CtejOzqlNL28dBO7CtejO2FVNL3rcwq7CtejO5sKNL3qRwG7CtejOwDFM70t5++6CtejO6WEM72089y6CtejO59JM71Qu8m6CtejOwAUM70BRLa6CtejO9njMr3Zk6K6CtejOzi5Mr38sI66CtejOyuUMr06Q3W6CtejO750Mr3+10y6CtejO/paMr3fLCS6CtejO+hGMr0Unfa5CtejO404Mr2Ak6S5CtejO+4vMr0urSS5CtejO3e+n7xDp6KhCtejOzbEn7wurSQ5CtejO3TVn7yAk6Q5CtejOynyn7wUnfY5CtejO04aoLzfLCQ6CtejO9ZNoLz+10w6CtejO7CMoLw6Q3U6CtejO8rWoLz8sI46CtejOwssobzZk6I6CtejO1qMobwBRLY6CtejO5n3obxQu8k6CtejO6Vtory089w6CtejO1ruorwt5+86CtejO5B5o7zqRwE7CtejOxwPpLzrcwo7CtejO8+upLy8dBM7CtejO3ZYpbyRRxw7CtejO94Lpryn6SQ7CtejO87IprxNWC07CtejOwyPp7zjkDU7CtejO1heqLzXkD07CtejO3Q2qbyrVUU7CtejOxsXqrzz3Ew7CtejOwcAq7xWJFQ7CtejO/Dwq7yOKVs7CtejO4vprLxr6mE7CtejO4rprbzSZGg7CtejO5zwrry9lm47CtejO3H+r7w+fnQ7CtejO7QSsbx9GXo7CtejOw4tsry7Zn87CtejOylNs7woMoI7CtejO6lytLxXiIQ7CtejOzOdtbwwtYY7CtejO2vMtrwFuIg7CtejO/H/t7w1kIo7CtejO2Y3ubwuPYw7CtejO2hyurxqvo07CtejO5awu7xwE487CtejO4zxvLzWO5A7CtejO+Y0vrw/N5E7CtejOz96v7xeBZI7CtejOzLBwLzypZI7CtejO1gJwrzIGJM7CtejO0xSw7y+XZM7CtejO6abxLy8dJM7CtejOwDlxby+XZM7CtejO/Qtx7zIGJM7CtejOxp2yLzypZI7CtejOw29ybxeBZI7CtejO2YCy7w/N5E7CtejO8BFzLzWO5A7CtejO7aGzbxwE487CtejO+PEzrxqvo07CtejO+b/z7wuPYw7CtejO1s30bw1kIo7CtejO+Fq0rwFuIg7CtejOxma07wwtYY7CtejO6PE1LxXiIQ7CtejOyPq1bwoMoI7CtejOz0K17y7Zn87CtejO5gk2Lx9GXo7CtejO9s42bw+fnQ7CtejO7BG2ry9lm47CtejO8JN27zSZGg7CtejO8FN3Lxr6mE7CtejO1tG3byOKVs7CtejO0Q33rxWJFQ7CtejOzEg37zz3Ew7CtejO9gA4LyrVUU7CtejO/PY4LzXkD07CtejO0Co4bzjkDU7CtejO35u4rxNWC07CtejO24r47yn6SQ7CtejO9Xe47yRRxw7CtejO32I5Ly8dBM7CtejOzAo5bzrcwo7CtejO7y95bzqRwE7CtejO/JI5rwt5+86CtejO6fJ5ry089w6CtejO7M/57xQu8k6CtejO/Gq57wBRLY6CtejO0AL6LzZk6I6CtejO4Jg6Lz8sI46CtejO5uq6Lw6Q3U6CtejO3bp6Lz+10w6CtejO/0c6bzfLCQ6CtejOyJF6bwUnfY5CtejO9hh6byAk6Q5CtejOxVz6bwurSQ5CtejO9V46byCX46jCtejOxVz6bwurSS5CtejO9hh6byAk6S5CtejOyJF6bwUnfa5CtejO/0c6bzfLCS6CtejO3bp6Lz+10y6CtejO5uq6Lw6Q3W6CtejO4Jg6Lz8sI66CtejO0AL6LzZk6K6CtejO/Gq57wBRLa6CtejO7M/57xQu8m6CtejO6fJ5ry089y6CtejO/JI5rwt5++6CtejO7y95bzqRwG7CtejOzAo5bzrcwq7CtejO32I5Ly8dBO7CtejO9Xe47yRRxy7CtejO24r47yn6SS7CtejO35u4rxNWC27CtejO0Co4bzjkDW7CtejO/PY4LzXkD27CtejO9gA4LyrVUW7CtejOzEg37zz3Ey7CtejO0Q33rxWJFS7CtejO1tG3byOKVu7CtejO8FN3Lxr6mG7CtejO8JN27zSZGi7CtejO7BG2ry9lm67CtejO9s42bw+fnS7CtejO5gk2Lx9GXq7CtejOz0K17y7Zn+7CtejOyPq1bwoMoK7CtejO6PE1LxXiIS7CtejOxma07wwtYa7CtejO+Fq0rwFuIi7CtejO1s30bw1kIq7CtejO+b/z7wuPYy7CtejO+PEzrxqvo27CtejO7aGzbxwE4+7CtejO8BFzLzWO5C7CtejO2YCy7w/N5G7CtejOw29ybxeBZK7CtejOxp2yLzypZK7CtejO/Qtx7zIGJO7CtejOwDlxby+XZO7CtejO6abxLy8dJO7CtejO0xSw7y+XZO7CtejO1gJwrzIGJO7CtejOzLBwLzypZK7CtejOz96v7xeBZK7CtejO+Y0vrw/N5G7CtejO4zxvLzWO5C7CtejO5awu7xwE4+7CtejO2hyurxqvo27CtejO2Y3ubwuPYy7CtejO/H/t7w1kIq7CtejO2vMtrwFuIi7CtejOzOdtbwwtYa7CtejO6lytLxXiIS7CtejOylNs7woMoK7CtejOw4tsry7Zn+7CtejO7QSsbx9GXq7CtejO3H+r7w+fnS7CtejO5zwrry9lm67CtejO4rprbzSZGi7CtejO4vprLxr6mG7CtejO/Dwq7yOKVu7CtejOwcAq7xWJFS7CtejOxsXqrzz3Ey7CtejO3Q2qbyrVUW7CtejO1heqLzXkD27CtejOwyPp7zjkDW7CtejO87IprxNWC27CtejO94Lpryn6SS7CtejO3ZYpbyRRxy7CtejO8+upLy8dBO7CtejOxwPpLzrcwq7CtejO5B5o7zqRwG7CtejO1ruorwt5++6CtejO6Vtory089y6CtejO5n3obxQu8m6CtejO1qMobwBRLa6CtejOwssobzZk6K6CtejO8rWoLz8sI66CtejO7CMoLw6Q3W6CtejO9ZNoLz+10y6CtejO04aoLzfLCS6CtejOynyn7wUnfa5CtejO3TVn7yAk6S5CtejOzbEn7wurSS5dQB0AAEAdgB1AAEAcwABAHQAdwB2AAEAcgABAHMAcQABAHIAeAB3AAEAcAABAHEAeQB4AAEAbwABAHAAegB5AAEAewB6AAEAbgABAG8AbQABAG4AfAB7AAEAbAABAG0AfQB8AAEAfgB9AAEAawABAGwAagABAGsAfwB+AAEAaQABAGoAgAB/AAEAaAABAGkAgQCAAAEAggCBAAEAZwABAGgAZgABAGcAgwCCAAEAZQABAGYAhACDAAEAhQCEAAEAZAABAGUAhgCFAAEAYwABAGQAYgABAGMAYQABAGIAYAABAGEAXwABAGAAXgABAF8AXQABAF4AXAABAF0AWwABAFwAWgABAFsAWQABAFoAWAABAFkAVwABAFgAVgABAFcAVQABAFYAVAABAFUAUwABAFQAUgABAFMAUQABAFIAAgAFAAQAAgAGAAUAAgAHAAYAAgAIAAcAAgAJAAgAAgAKAAkAAgALAAoAAgAMAAsAAgANAAwAAgAOAA0AAgAPAA4AAgAQAA8AAgARABAAAgCGAAEAAgCHAIYAAgCIAIcAAgCJAIgAAgCKAIkAAgCLAIoAAgCMAIsAAgCNAIwAAgCOAI0AAgCPAI4AAgCQAI8AAgCRAJAAAgCSAJEAAgCTAJIAAgCUAJMAAgCVAJQAAgCWAJUAAgCXAJYAAgCYAJcAAgCZAJgAAgCaAJkAAgCbAJoAAgCcAJsAAgCdAJwAAgCeAJ0AAgCfAJ4AAgCgAJ8AAgChAKAAAgCiAKEAAgCjAKIAAgCkAKMAAgClAKQAAgCmAKUAAgCnAKYAAgCoAKcAAgCpAKgAAgCqAKkAAgCrAKoAAgCsAKsAAgCtAKwAAgCuAK0AAgCvAK4AAgCwAK8AAgCxALAAAgCyALEAAgCzALIAAgC0ALMAAgC1ALQAAgC2ALUAAgC3ALYAAgAEALcAKAFHACkBKAFIAEcAKAFJAEgAJwFJACgBKgEpAUcAKgFHAEYAJgFJACcBJgFKAEkAKwEqAUYAKwFGAEUAJQFKACYBJQFLAEoALAErAUUALAFEAEMALAFFAEQAJAFLACUBJAFMAEsALQEsAUMALQFDAEIAIwFMACQBIwFNAEwALgEtAUIAIgFNACMBIgFOAE0ALwFBAEAALwFCAEEALwEuAUIAIQFOACIBIQFPAE4AMAEvAUAAIAFQAE8AIAFPACEBMQEwAUAAMQE/AD4AMQFAAD8AHwEAAAEAHwEBAFEAHwFQACABHwFRAFAAMgExAT4AHgEAAB8BMwE+AD0AMwEyAT4AHQEAAB4BNAE9ADwANAEzAT0AHAEAAB0BNQE8ADsANQE0ATwAGwEAABwBNgE1ATsANgE6ADkANgE7ADoAGgEAABsBNwE2ATkAGQEAABoBOAE3ATkAOAE4ADcAOAE5ADgAGAEAABkBOQE4ATcAFwEAABgBOgE5ATcAOgE3ADYAOwE1ADQAOwE2ADUAOwE6ATYAFgEAABcBFQEAABYBPAE7ATQAFAEAABUBPQE8ATQAPQEzADIAPQE0ADMAEwEAABQBPgE9ATIAPgEyADEAEgEAABMBPwE+ATEAPwExADAAEQEAABIBQAE/ATAAQAEwAC8AQQFAAS8AQQEvAC4AEAEAABEBDwEAABABQgFBAS4AQgEuAC0AQwFCAS0ADgEAAA8BRAFDAS0ARAEtACwADQEAAA4BRQEsACsARQFEASwADAEAAA0BRgFFASsARgErACoACwEAAAwBRwFGASoARwEpACgARwEqACkACgEAAAsBSAFHASgACQEAAAoBSQEnACYASQEoACcASQFIASgACAEAAAkBSgFJASYABwEAAAgBSwFKASYASwElACQASwEmACUABgEAAAcBTAFLASQABQEAAAYBTQFMASQATQEkACMABAEAAAUBTgEiACEATgEjACIATgFNASMAAwEAAAQBTwFOASEAAgEAAAMBUAEgAB8AUAEhACAAUAFPASEAAQEAAAIBUQFQAR8AAAEAAAEBUgFRAR8AUgEfAB4A/wAAAAABUwFSAR4AUwEdABwAUwEeAB0A/gAAAP8AVAFTARwA/QAAAP4AVQEbABoAVQEcABsAVQFUARwA/AAAAP0AVgFVARoA+wAAAPwAVwFWARoAVwEZABgAVwEaABkA+gAAAPsAWAFXARgA+QAAAPoAWQFYARgAWQEXABYAWQEYABcA+AAAAPkAWgFZARYAWgEWABUA9wAAAPgAWwFaARUA9gAAAPcAXAFbARUAXAEUABMAXAEVABQA9QAAAPYAXQFcARMA9AAAAPUAXgFdARMAXgESABEAXgETABIA8wAAAPQAXwERAAIAXwFeAREA8gAAAPMA8QAAAPIA8AAAAPEA7wAAAPAA7gAAAO8AAwDKAMkAAwDLAMoAAwDMAMsAAwDNAMwAAwDOAM0AAwDPAM4AAwDQAM8AAwDRANAAAwDSANEAAwDTANIAAwDUANMAAwDVANQAAwDWANUAAwDXANYAAwDYANcAAwDZANgAAwDaANkAAwDbANoAAwDcANsAAwDdANwAAwDeAN0AAwDfAN4AAwDgAN8AAwDhAOAAAwDiAOEAAwDjAOIAAwDkAOMAAwDlAOQAAwDmAOUAAwDnAOYAAwBfAQIAAwBgAV8BAwBhAWABAwBiAWEBAwBjAWIBAwBkAWMBAwBlAWQBAwBmAWUBAwBnAWYBAwBoAWcBAwBpAWgBAwBqAWkBAwBrAWoBAwC4AGsBAwC5ALgAAwC6ALkAAwC7ALoAAwC8ALsAAwC9ALwAAwC+AL0AAwC/AL4AAwDAAL8AAwDBAMAAAwDCAMEAAwDDAMIAAwDEAMMAAwDFAMQAAwDGAMUAAwDHAMYAAwDIAMcAAwDJAMgAAwAAAOcA5wAAAOgA6AAAAOkA6QAAAOoA6gAAAOsA6wAAAOwA7AAAAO0A7QAAAO4AsgFtAbEBsAGxAW0BswFtAbIBrwGwAW0BtAFtAbMBrgGvAW0BtQFtAbQBrQGuAW0BtgFtAbUBrAGtAW0BtwFtAbYBqwGsAW0BuAFtAbcBqgGrAW0BuQFtAbgBqQGqAW0BugFtAbkBqAGpAW0BuwFtAboBpwGoAW0BvAFtAbsBpgGnAW0BvQFtAbwBpQGmAW0BvgFtAb0BpAGlAW0BvwFtAb4BowGkAW0BwAFtAb8BogGjAW0BwQFtAcABoQGiAW0BwgFtAcEBoAGhAW0BwwFtAcIBnwGgAW0BxAFtAcMBngGfAW0BxQFtAcQBnQGeAW0BxgFtAcUBnAGdAW0BxwFtAcYBmwGcAW0ByAFtAccBmgGbAW0BmQGaAW0BmAGZAW0BlwGYAW0BlgGXAW0BlQGWAW0BlAGVAW0BkwGUAW0BkgGTAW0BkQGSAW0BkAGRAW0BjwGQAW0BbAHOAc8BbAHPAdABbAHQAdEBbAHRAdIBbAHSAdMBbAHTAdQBbAHUAdUBbAHVAdYBbAHWAdcBbAHXAdgBbAHYAdkBbAHZAdoBbAHaAdsBbAHbAdwBbAHcAd0BbAHdAd4BbAHeAd8BbAHfAeABbAHgAeEBbAHhAeIBbAHiAeMBbAHjAeQBbAHkAeUBbAHlAeYBbAHmAecBbAHnAegBbAHoAekBbAHpAeoBbAHqAesBbAHrAewBbAHsAe0BbAHtAe4BbAHuAe8BbAHvAfABbAHwAfEBbAHxAfIBbAHyAfMBbAHzAfQBbAH0AfUBbAH1AfYBbAH2AfcBbAH3AfgBbAH4AfkBbAH5AfoBbAH6AfsBbAH7AfwBbAH8Af0BbAH9Af4BbAH+Af8BbAH/AQACbAEAAgECbAFtAcgBbAHIAckBbAHJAcoBbAHKAcsBbAHLAcwBbAHMAc0BbAHNAc4BZgKEAYUBZgKFAWUCZwKEAWYCZwKCAYMBZwKDAYQBZAKFAYYBZAJlAoUBYwKGAYcBYwJkAoYBaAKCAWcCaQKCAWgCaQKBAYIBYgKHAYgBYgKIAYkBYgJjAocBYQJiAokBagKBAWkCagJ/AYABagKAAYEBYAKJAYoBYAJhAokBawJ/AWoCbAJ9AX4BbAJ+AX8BbAJ/AWsCXwKKAYsBXwJgAooBXgKLAYwBXgJfAosBbQJ8AX0BbQJ9AWwCXQKMAY0BXQKNAY4BXQJeAowBbgJ8AW0CXAKOAY8BXAJdAo4BbwJ7AXwBbwJ8AW4CWwJcAo8BWwKPAW0BcAJ6AXsBcAJ7AW8CWgJbAm0BcQJ5AXoBcQJ6AXACWQJaAm0BcgJ5AXECcgJ3AXgBcgJ4AXkBWAJZAm0BcwJ2AXcBcwJ3AXICVwJYAm0BdAJ2AXMCVgJXAm0BdQJ1AXYBdQJ2AXQCVQJWAm0BdgJ0AXUBdgJ1AXUCVAJVAm0BdwJzAXQBdwJ0AXYCUwJUAm0BeAJxAXIBeAJyAXMBeAJzAXcCeQJxAXgCegJvAXABegJwAXEBegJxAXkCewJvAXoCfAJuAW8BfAJvAXsCfAIhAm4BfQIhAnwCfgIhAn0CfgIgAiECfwIgAn4CfwIfAiACgAIfAn8CgAIeAh8CgQIeAoACgQIdAh4CggIdAoECggIcAh0CgwIcAoICgwIbAhwChAIbAoMChAIaAhsChQIaAoQChQIZAhoChgIZAoUChgIYAhkChwIYAoYChwIWAhcChwIXAhgCiAIWAocCiQIWAogCiQIUAhUCiQIVAhYCigIUAokCiwITAhQCiwIUAooCjAITAosCjAISAhMCjQISAowCjQIRAhICjgIQAhECjgIRAo0CjwIQAo4CjwIPAhACkAIPAo8CkAIOAg8CkQIMAg0CkQINAg4CkQIOApACkgIMApECkwILAgwCkwIMApIClAIKAgsClAILApMClQIKApQClQIJAgoClgIJApUClgIIAgkClwIIApYClwIHAggCmAIHApcCmAIGAgcCmQIGApgCmQIFAgYCmgIFApkCmgIEAgUCmwIEApoCmwIDAgQCnAIDApsCnAICAgMCnQICApwCnQIBAgICnQJsAQECngJsAZ0CnwJsAZ4CoAJsAZ8CoQJsAaACogJsAaECowJsAaICpAJsAaMCpQJsAaQCAQAzAjQCAQA0AjUCAQA1AjYCAQA2AjcCAQA3AjgCAQA4AjkCAQA5AjoCAQA6AjsCAQA7AjwCAQA8Aj0CAQA9Aj4CAQA+Aj8CAQA/AkACAQBAAkECAQBBAkICAQBCAkMCAQBDAkQCAQBEAkUCAQBFAkYCAQBGAkcCAQBHAkgCAQBIAkkCAQBJAkoCAQBKAksCAQBLAkwCAQBMAk0CAQBNAk4CAQBOAk8CAQBPAlACAQBQAlECAQBRAlICAQBSAlMCAQAiAiMCAQAjAiQCAQAkAiUCAQAlAiYCAQAmAicCAQAnAigCAQAoAikCAQApAioCAQAqAisCAQArAiwCAQAsAi0CAQAtAi4CAQAuAi8CAQAvAjACAQAwAjECAQBTAm0BAQAxAjICAQAyAjMCAAClAqYCAACmAqcCAACnAqgCAACoAqkCAACpAqoCAACqAqsCAACrAqwCAACsAq0CAACtAq4CAACuAq8CAACvArACAACwArECAACxArICAACyArMCAACzArQCAAC0ArUCAAC1ArYCAAC2ArcCAAC3ArgCAAC4ArkCAAC5AroCAAC6ArsCAAC7ArwCAAC8Ar0CAAC9Ar4CAAC+Ar8CAAC/AsACAADAAsECAADBAsICAADCAsMCAADDAsQCAADEAsUCAADFAsYCAADGAscCAADHAsgCAADIAskCAADJAsoCAADKAssCAADLAswCAADMAs0CAADNAs4CAADOAs8CAADPAtACAADQAtECAADRAtICAADSAtMCAADTAtQCAADUAtUCAADVAiICAAAiAgEAAABsAaUCBAMFA2wBAADuAu8CAADvAvACAADwAvECAADxAvICAADyAvMCAADzAvQCAAD0AvUCAAD1AvYCAAD2AvcCAAD3AvgCAAD4AvkCAAD5AvoCAAD6AvsCAAD7AvwCAAD8Av0CAAD9Av4CAAD+Av8CAAD/AgADAAAAAwEDAAABAwIDAAACAwMDAAADAwQDAAAEA2wB7QLuAgAA7ALtAgAA6wLsAgAA6gLrAgAA6QLqAgAA6ALpAgAA5wLoAgAA5gLnAgAA5QLmAgAA5ALlAgAA4wLkAgAA4gLjAgAA4QLiAgAA4ALhAgAA3wLgAgAA3gLfAgAA3QLeAgAA3ALdAgAA2wLcAgAA2gLbAgAA2QLaAgAA2ALZAgAA1wLYAgAAAwDWAtcCAwDXAgAANANtATUDAQAfAx4DAQAgAx8DAQAhAyADAQAiAyEDAQAjAyIDAQAkAyMDAQAlAyQDAQAmAyUDAQAnAyYDAQAoAycDAQApAygDAQAqAykDAQArAyoDAQAsAysDAQAtAywDAQAuAy0DAQAvAy4DAQAwAy8DAQAxAzADAQAyAzEDAQAzAzIDAQA0AzMDAQBtATQDHQMBAB4DHAMBAB0DGwMBABwDGgMBABsDGQMBABoDGAMBABkDFwMBABgDFgMBABcDFQMBABYDFAMBABUDEwMBABQDEgMBABMDEQMBABIDEAMBABEDDwMBABADDgMBAA8DDQMBAA4DDAMBAA0DCwMBAAwDCgMBAAsDCQMBAAoDCAMBAAkDBwMBAAgDAgAHAwYDAgABAAcD1gIDAAIA1gICAAYDBQA2AwQABQA3AzYDBgA3AwUABgA4AzcDBwA4AwYABwA5AzgDCAA5AwcACAA6AzkDCQA6AwgACQA7AzoDCQA8AzsDCgA8AwkACwA9AzwDCwA8AwoADAA+Az0DDAA9AwsADQA/Az4DDQA+AwwADgA/Aw0ADgBAAz8DDgBBA0ADDwBBAw4AEABBAw8AEABCA0EDEQBCAxAAEQBDA0IDEgBDAxEAEgBEA0MDEwBEAxIAEwBFA0QDFABFAxMAFABGA0UDFQBGAxQAFQBHA0YDFgBHAxUAFgBIA0cDFwBIAxYAFwBJA0gDGABJAxcAGABKA0kDGQBLA0oDGQBKAxgAGgBMA0sDGgBLAxkAGwBNA0wDGwBMAxoAHABOA00DHABNAxsAHQBPA04DHQBOAxwAHgBQA08DHgBPAx0AHwBRA1ADHwBQAx4AIABSA1EDIABRAx8AIQBTA1IDIQBSAyAAIgBUA1MDIgBTAyEAIwBVA1QDIwBUAyIAJABWA1UDJABVAyMAJQBXA1YDJQBWAyQAJgBYA1cDJgBXAyUAJwBZA1gDJwBaA1kDJwBYAyYAKABaAycAKQBaAygAKQBbA1oDKgBbAykAKgBcA1sDKwBdA1wDKwBcAyoALABeA10DLABdAysALQBfA14DLQBgA18DLQBeAywALgBhA2ADLgBgAy0ALwBhAy4AMABiA2EDMABjA2IDMABhAy8AMQBkA2MDMQBjAzAAMgBkAzEAMwBlA2QDMwBkAzIANABmA2UDNABlAzMANQBnA2YDNQBmAzQANgBoA2cDNgBnAzUANwBpA2gDNwBqA2kDNwBoAzYAOABrA2oDOABqAzcAOQBrAzgAOgBsA2sDOgBtA2wDOgBrAzkAOwBtAzoAPABuA20DPABtAzsAPQBvA24DPQBwA28DPQBuAzwAPgBwAz0APwBxA3ADPwBwAz4AQAByA3EDQABzA3IDQABxAz8AQQBzA0AAQQB0A3MDQgB0A0EAQwB0A0IAQwB1A3QDRAB1A0MARAB2A3UDRAB3A3YDRQB3A0QARgB3A0UARgB4A3cDRgB5A3gDRwB5A0YASAB5A0cASAB6A3kDSQB6A0gASQB7A3oDSgB7A0kASgB8A3sDSwB8A0oASwB9A3wDSwB+A30DTAB+A0sATQB/A34DTQB+A0wATgCAA38DTgB/A00ATwCBA4ADTwCAA04AUACCA4EDUACBA08AUQCDA4IDUQCCA1AAUgCEA4MDUgCDA1EAUwCFA4QDUwCGA4UDUwCEA1IAVACHA4YDVACGA1MAVQCHA1QAVgCIA4cDVgCJA4gDVgCHA1UAVwCJA1YAWACKA4kDWACJA1cAWQCKA1gAWQCLA4oDWgCLA1kAWgCMA4sDWwCMA1oAWwCNA4wDXACNA1sAXACOA40DXACPA44DXQCPA1wAXgCPA10AXgCQA48DXwCQA14AXwCRA5ADYACRA18AYACSA5EDYQCSA2AAYQCTA5IDYgCTA2EAYgCUA5MDYwCUA2IAYwCVA5QDYwCWA5UDZACWA2MAZQCWA2QAZQCXA5YDZgCXA2UAZgCYA5cDZwCYA2YAZwCZA5gDaACZA2cAaACaA5kDaQCaA2gAaQCbA5oDaQCcA5sDagCcA2kAawCcA2oAawCdA5wDbACdA2sAbACeA50DbQCeA2wAbQCfA54DbgCfA20AbgCgA58DbwChA6ADbwCgA24AcACiA6EDcAChA28AcQCjA6IDcQCiA3AAcgCkA6MDcgClA6QDcgCjA3EAcwClA3IAdAClA3MAdACmA6UDdQCmA3QAdQCnA6YDdQCoA6cDdgCoA3UAdwCoA3YAdwCpA6gDdwCqA6kDeACqA3cAeQCqA3gAeQCrA6oDegCrA3kAegCsA6sDewCsA3oAewCtA6wDfACtA3sAfACuA60DfQCwA68DfQCuA3wAfQCvA64DfgCwA30AfwCxA7ADfwCyA7EDfwCwA34AgACyA38AgQCzA7IDgQCyA4AAggC0A7MDggC1A7QDggCzA4EAgwC2A7UDgwC1A4IAhAC2A4MAhQC3A7YDhQC2A4QAhgC4A7cDhgC3A4UAhwC5A7gDhwC4A4YAiAC6A7kDiAC5A4cAiQC7A7oDiQC6A4gAigC8A7sDigC9A7wDigC7A4kAiwC+A70DiwC9A4oAjAC+A4sAjQC/A74DjQDAA78DjQC+A4wAjgDAA40AjwDAA44AjwDBA8ADkADBA48AkADCA8EDkADDA8IDkQDDA5AAkgDEA8MDkgDDA5EAkwDFA8QDkwDEA5IAlADGA8UDlADHA8YDlADFA5MAlQDIA8cDlQDHA5QAlgDIA5UAlwDJA8gDlwDKA8kDlwDIA5YAmADKA5cAmADLA8oDmQDLA5gAmgDMA8sDmgDNA8wDmgDLA5kAmwDNA5oAnADOA80DnADNA5sAnQDPA84DnQDOA5wAngDQA88DngDPA50AnwDRA9ADnwDQA54AoADSA9EDoADRA58AoQDTA9IDoQDSA6AAogDUA9MDogDVA9QDogDTA6EAowDVA6IApADWA9UDpADVA6MApQDWA6QApQDXA9YDpQDYA9cDpgDYA6UApwDYA6YApwDZA9gDpwDaA9kDqADaA6cAqQDaA6gAqQDbA9oDqgDbA6kAqgDcA9sDqgDdA9wDqwDdA6oArADdA6sArADeA90DrQDeA6wArQDfA94DrgDfA60ArgDgA98DrwDgA64ArwDhA+ADsADhA68AsADiA+EDsQDjA+IDsQDiA7AAsgDkA+MDsgDjA7EAswDlA+QDswDmA+UDswDkA7IAtADmA7MAtQDnA+YDtQDoA+cDtQDmA7QAtgDoA7UAtwDpA+gDtwDoA7YABAA2A+kDBADpA7cAuQDqA7gAuQDrA+oDugDrA7kAugDsA+sDuwDsA7oAuwDtA+wDvADtA7sAvADuA+0DvQDuA7wAvQDvA+4DvQDwA+8DvgDwA70AvwDxA/ADvwDwA74AwADyA/EDwADxA78AwQDzA/IDwQDyA8AAwgDzA8EAwgD0A/MDwgD1A/QDwwD1A8IAxAD1A8MAxAD2A/UDxQD2A8QAxQD3A/YDxgD3A8UAxgD4A/cDxwD4A8YAxwD5A/gDyAD5A8cAyAD6A/kDyQD6A8gAyQD7A/oDygD7A8kAygD8A/sDywD8A8oAywD9A/wDzAD9A8sAzAD+A/0DzQD/A/4DzQD+A8wAzgAABP8DzgD/A80AzwABBAAEzwAABM4A0AACBAEE0AABBM8A0QADBAIE0QACBNAA0gAEBAME0gADBNEA0wAFBAQE0wAEBNIA1AAGBAUE1AAFBNMA1QAHBAYE1QAGBNQA1gAIBAcE1gAHBNUA1wAJBAgE1wAIBNYA2AAKBAkE2AAJBNcA2QALBAoE2QAKBNgA2gAMBAsE2gALBNkA2wANBAwE2wAOBA0E2wAMBNoA3AAOBNsA3QAOBNwA3QAPBA4E3gAPBN0A3gAQBA8E3wARBBAE3wAQBN4A4AASBBEE4AARBN8A4QATBBIE4QAUBBME4QASBOAA4gAVBBQE4gAUBOEA4wAVBOIA5AAWBBUE5AAXBBYE5AAVBOMA5QAYBBcE5QAXBOQA5gAYBOUA5wAZBBgE5wAYBOYA6AAaBBkE6AAZBOcA6QAbBBoE6QAaBOgA6gAcBBsE6gAbBOkA6wAdBBwE6wAeBB0E6wAcBOoA7AAfBB4E7AAeBOsA7QAfBOwA7gAgBB8E7gAhBCAE7gAfBO0A7wAhBO4A8AAiBCEE8AAhBO8A8QAjBCIE8QAkBCME8QAiBPAA8gAkBPEA8wAlBCQE8wAkBPIA9AAmBCUE9AAnBCYE9AAlBPMA9QAnBPQA9QAoBCcE9gAoBPUA9wAoBPYA9wApBCgE+AApBPcA+AAqBCkE+AArBCoE+QArBPgA+gArBPkA+gAsBCsE+gAtBCwE+wAtBPoA/AAtBPsA/AAuBC0E/QAuBPwA/QAvBC4E/gAvBP0A/gAwBC8E/wAwBP4A/wAxBDAE/wAyBDEEAAEyBP8AAQEzBDIEAQEyBAABAgE0BDMEAgEzBAEBAwE1BDQEAwE0BAIBBAE2BDUEBAE1BAMBBQE3BDYEBQE2BAQBBgE4BDcEBgE3BAUBBwE5BDgEBwE6BDkEBwE4BAYBCAE7BDoECAE6BAcBCQE7BAgBCgE8BDsECgE9BDwECgE7BAkBCwE9BAoBDAE+BD0EDAE9BAsBDQE+BAwBDQE/BD4EDgE/BA0BDgFABD8EDwFABA4BDwFBBEAEEAFBBA8BEAFCBEEEEAFDBEIEEQFDBBABEgFDBBEBEgFEBEMEEwFEBBIBEwFFBEQEFAFFBBMBFAFGBEUEFQFGBBQBFQFHBEYEFgFHBBUBFgFIBEcEFwFIBBYBFwFJBEgEFwFKBEkEGAFKBBcBGQFKBBgBGQFLBEoEGgFLBBkBGgFMBEsEGwFMBBoBGwFNBEwEHAFNBBsBHAFOBE0EHQFOBBwBHQFPBE4EHQFQBE8EHgFQBB0BHwFQBB4BHwFRBFAEIAFRBB8BIAFSBFEEIQFSBCABIQFTBFIEIgFTBCEBIgFUBFMEIwFVBFQEIwFUBCIBJAFWBFUEJAFVBCMBJQFXBFYEJQFWBCQBJgFYBFcEJgFZBFgEJgFXBCUBJwFZBCYBKAFZBCcBKAFaBFkEKQFaBCgBKQFbBFoEKQFcBFsEKgFcBCkBKwFcBCoBKwFdBFwEKwFeBF0ELAFeBCsBLQFeBCwBLQFfBF4ELgFfBC0BLgFgBF8ELwFgBC4BLwFhBGAEMAFhBC8BMAFiBGEEMQFkBGMEMQFiBDABMQFjBGIEMgFkBDEBMwFlBGQEMwFmBGUEMwFkBDIBNAFmBDMBNQFnBGYENQFmBDQBNgFoBGcENgFpBGgENgFnBDUBNwFqBGkENwFpBDYBOAFqBDcBOQFrBGoEOQFqBDgBOgFsBGsEOgFrBDkBOwFtBGwEOwFsBDoBPAFuBG0EPAFtBDsBPQFvBG4EPQFuBDwBPgFwBG8EPgFxBHAEPgFvBD0BPwFyBHEEPwFxBD4BQAFyBD8BQQFzBHIEQQF0BHMEQQFyBEABQgF0BEEBQwF0BEIBQwF1BHQERAF1BEMBRAF2BHUERAF3BHYERQF3BEQBRgF4BHcERgF3BEUBRwF5BHgERwF4BEYBSAF6BHkESAF7BHoESAF5BEcBSQF8BHsESQF7BEgBSgF8BEkBSwF9BHwESwF+BH0ESwF8BEoBTAF+BEsBTAF/BH4ETQF/BEwBTgGABH8ETgGBBIAETgF/BE0BTwGBBE4BUAGCBIEEUAGBBE8BUQGDBIIEUQGCBFABUgGEBIMEUgGDBFEBUwGFBIQEUwGEBFIBVAGGBIUEVAGFBFMBVQGHBIYEVQGGBFQBVgGIBIcEVgGJBIgEVgGHBFUBVwGJBFYBWAGKBIkEWAGJBFcBWQGKBFgBWQGLBIoEWQGMBIsEWgGMBFkBWwGMBFoBWwGNBIwEWwGOBI0EXAGOBFsBXQGOBFwBXQGPBI4EXgGPBF0BXgGQBI8EXgGRBJAEXwGRBF4BYAGRBF8BYAGSBJEEYQGSBGABYQGTBJIEYgGTBGEBYgGUBJMEYwGUBGIBYwGVBJQEZAGVBGMBZAGWBJUEZQGXBJYEZQGWBGQBZgGYBJcEZgGXBGUBZwGZBJgEZwGaBJkEZwGYBGYBaAGaBGcBaQGbBJoEaQGcBJsEaQGaBGgBagGcBGkBawGdBJwEawGcBGoBuADqA50EuACdBGsBbAEFAzUDbAE1A20BnwRuAZ4EnwRvAW4BoARvAZ8EoARwAW8BoQRwAaAEoQRxAXABogRxAaEEogRyAXEBowRyAaIEowRzAXIBowR0AXMBpAR0AaMEpQR1AXQBpQR0AaQEpgR2AXUBpgR1AaUEpwR3AXYBpwR2AaYEqAR3AacEqAR4AXcBqAR5AXgBqQR5AagEqgR5AakEqgR6AXkBqwR6AaoEqwR7AXoBrAR7AasErAR8AXsBrQR8AawErQR9AXwBrgR9Aa0ErgR+AX0BrwR+Aa4ErwR/AX4BsAR/Aa8EsASAAX8BsQSAAbAEsQSBAYABsgSBAbEEsgSCAYEBswSDAYIBswSCAbIEtASEAYMBtASDAbMEtQSFAYQBtQSEAbQEtgSGAYUBtgSFAbUEtwSHAYYBtwSGAbYEuASIAYcBuASHAbcEuQSJAYgBuQSIAbgEugSKAYkBugSJAbkEuwSLAYoBuwSKAboEvASMAYsBvASLAbsEvQSNAYwBvQSMAbwEvgSOAY0BvgSNAb0EvwSPAY4BvwSOAb4EwASQAY8BwASPAb8EwQSRAZABwQSSAZEBwQSQAcAEwgSSAcEEwwSSAcIEwwSTAZIBxASTAcMExASUAZMBxQSVAZQBxQSUAcQExgSWAZUBxgSVAcUExwSXAZYBxwSYAZcBxwSWAcYEyASZAZgByASYAccEyQSZAcgEygSaAZkBygSbAZoBygSZAckEywScAZsBywSbAcoEzAScAcsEzQSdAZwBzQScAcwEzgSeAZ0BzgSdAc0EzwSfAZ4BzwSeAc4E0ASgAZ8B0ASfAc8E0QShAaAB0QSiAaEB0QSgAdAE0gSjAaIB0gSiAdEE0wSjAdIE1ASkAaMB1ASlAaQB1ASjAdME1QSlAdQE1gSmAaUB1gSlAdUE1wSnAaYB1wSoAacB1wSmAdYE2ASoAdcE2QSpAagB2QSoAdgE2gSqAakB2gSrAaoB2gSpAdkE2wSrAdoE2wSsAasB3ASsAdsE3QSsAdwE3QStAawB3gStAd0E3gSuAa0B3gSvAa4B3wSvAd4E4ASvAd8E4ASwAa8B4ASxAbAB4QSxAeAE4gSxAeEE4gSyAbEB4wSyAeIE4wSzAbIB5ASzAeME5AS0AbMB5QS0AeQE5QS1AbQB5QS2AbUB5gS2AeUE5wS3AbYB5wS2AeYE6AS4AbcB6AS3AecE6QS5AbgB6QS4AegE6gS6AbkB6gS5AekE6wS7AboB6wS6AeoE7AS8AbsB7AS7AesE7QS9AbwB7QS+Ab0B7QS8AewE7gS/Ab4B7gS+Ae0E7wS/Ae4E8ATAAb8B8ATBAcAB8AS/Ae8E8QTBAfAE8gTCAcEB8gTBAfEE8wTCAfIE8wTDAcIB9ATDAfME9ATEAcMB9QTEAfQE9QTFAcQB9gTFAfUE9gTGAcUB9gTHAcYB9wTHAfYE+ATHAfcE+ATIAccB+QTIAfgE+QTJAcgB+gTJAfkE+gTKAckB+wTKAfoE+wTLAcoB/ATLAfsE/ATMAcsB/QTMAfwE/QTNAcwB/QTOAc0B/gTOAf0E/wTOAf4E/wTPAc4BAAXPAf8EAAXQAc8BAQXQAQAFAQXRAdABAgXRAQEFAgXSAdEBAwXSAQIFAwXTAdIBAwXUAdMBBAXUAQMFBQXUAQQFBQXVAdQBBgXVAQUFBgXWAdUBBwXWAQYFBwXXAdYBCAXXAQcFCAXYAdcBCQXZAdgBCQXYAQgFCgXaAdkBCgXZAQkFCwXbAdoBCwXaAQoFDAXcAdsBDAXdAdwBDAXbAQsFDQXdAQwFDgXdAQ0FDgXeAd0BDwXeAQ4FDwXfAd4BDwXgAd8BEAXgAQ8FEQXgARAFEQXhAeABEQXiAeEBEgXiAREFEwXiARIFEwXjAeIBFAXjARMFFAXkAeMBFQXkARQFFQXlAeQBFgXlARUFFgXmAeUBFwXoAecBFwXmARYFFwXnAeYBGAXoARcFGQXpAegBGQXqAekBGQXoARgFGgXqARkFGwXrAeoBGwXqARoFHAXsAesBHAXtAewBHAXrARsFHQXuAe0BHQXtARwFHgXuAR0FHwXvAe4BHwXuAR4FIAXwAe8BIAXvAR8FIQXxAfABIQXwASAFIgXyAfEBIgXxASEFIwXzAfIBIwXyASIFJAX0AfMBJAX1AfQBJAXzASMFJQX2AfUBJQX1ASQFJgX2ASUFJwX3AfYBJwX4AfcBJwX2ASYFKAX4AScFKQX4ASgFKQX5AfgBKgX5ASkFKgX6AfkBKgX7AfoBKwX7ASoFLAX8AfsBLAX7ASsFLQX9AfwBLQX8ASwFLgX+Af0BLgX/Af4BLgX9AS0FLwUAAv8BLwX/AS4FMAUAAi8FMQUBAgACMQUCAgECMQUAAjAFMgUCAjEFMgUDAgICMwUDAjIFNAUEAgMCNAUFAgQCNAUDAjMFNQUFAjQFNgUGAgUCNgUFAjUFNwUHAgYCNwUGAjYFOAUIAgcCOAUHAjcFOQUJAggCOQUIAjgFOgUKAgkCOgUJAjkFOwULAgoCOwUKAjoFPAUMAgsCPAUNAgwCPAULAjsFPQUNAjwFPgUOAg0CPgUNAj0FPwUOAj4FPwUPAg4CPwUQAg8CQAUQAj8FQQUQAkAFQQURAhACQQUSAhECQgUSAkEFQwUSAkIFQwUTAhICRAUTAkMFRAUUAhMCRAUVAhQCRQUVAkQFRgUVAkUFRgUWAhUCRwUWAkYFRwUXAhYCSAUXAkcFSAUYAhcCSQUYAkgFSQUZAhgCSgUZAkkFSgUaAhkCSwUbAhoCSwUaAkoFTAUcAhsCTAUbAksFTQUdAhwCTQUeAh0CTQUcAkwFTgUeAk0FTwUfAh4CTwUgAh8CTwUeAk4FUAUgAk8FUQUhAiACUQUgAlAFngRuASECngQhAlEFUwUiAlIFUwUjAiICVAUjAlMFVAUkAiMCVQUkAlQFVQUlAiQCVgUlAlUFVgUmAiUCVwUmAlYFVwUnAiYCVwUoAicCWAUoAlcFWQUpAigCWQUoAlgFWgUqAikCWgUpAlkFWwUrAioCWwUqAloFXAUrAlsFXAUsAisCXAUtAiwCXQUtAlwFXgUtAl0FXgUuAi0CXwUuAl4FXwUvAi4CYAUvAl8FYAUwAi8CYQUwAmAFYQUxAjACYgUxAmEFYgUyAjECYwUyAmIFYwUzAjICZAUzAmMFZAU0AjMCZQU0AmQFZQU1AjQCZgU1AmUFZgU2AjUCZwU3AjYCZwU2AmYFaAU4AjcCaAU3AmcFaQU5AjgCaQU4AmgFagU6AjkCagU5AmkFawU7AjoCawU6AmoFbAU8AjsCbAU7AmsFbQU9AjwCbQU8AmwFbgU+Aj0CbgU9Am0FbwU/Aj4CbwU+Am4FcAVAAj8CcAU/Am8FcQVBAkACcQVAAnAFcgVCAkECcgVBAnEFcwVDAkICcwVCAnIFdAVEAkMCdAVDAnMFdQVFAkQCdQVGAkUCdQVEAnQFdgVGAnUFdwVGAnYFdwVHAkYCeAVHAncFeAVIAkcCeQVJAkgCeQVIAngFegVKAkkCegVJAnkFewVLAkoCewVMAksCewVKAnoFfAVNAkwCfAVMAnsFfQVNAnwFfgVOAk0CfgVPAk4CfgVNAn0FfwVQAk8CfwVPAn4FgAVQAn8FgQVRAlACgQVQAoAFggVSAlECggVRAoEFgwVTAlICgwVSAoIFhAVUAlMChAVTAoMFhQVVAlQChQVWAlUChQVUAoQFhgVXAlYChgVWAoUFhwVXAoYFiAVYAlcCiAVZAlgCiAVXAocFiQVZAogFigVaAlkCigVZAokFiwVbAloCiwVcAlsCiwVaAooFjAVcAosFjQVdAlwCjQVcAowFjgVeAl0CjgVfAl4CjgVdAo0FjwVfAo4FjwVgAl8CkAVgAo8FkQVgApAFkQVhAmACkgVhApEFkgViAmECkgVjAmICkwVjApIFlAVjApMFlAVkAmMClAVlAmQClQVlApQFlgVlApUFlgVmAmUClwVmApYFlwVnAmYCmAVnApcFmAVoAmcCmQVoApgFmQVpAmgCmQVqAmkCmgVqApkFmwVrAmoCmwVqApoFnAVsAmsCnAVrApsFnQVtAmwCnQVsApwFngVuAm0CngVtAp0FnwVvAm4CnwVuAp4FoAVwAm8CoAVvAp8FoQVxAnACoQVyAnECoQVwAqAFogVzAnICogVyAqEFowVzAqIFpAV0AnMCpAV1AnQCpAVzAqMFpQV1AqQFpgV2AnUCpgV1AqUFpwV2AqYFpwV3AnYCqAV3AqcFqAV4AncCqQV4AqgFqQV5AngCqgV5AqkFqgV6AnkCqgV7AnoCqwV7AqoFrAV7AqsFrAV8AnsCrQV8AqwFrQV9AnwCrgV9Aq0FrgV+An0CrwV+Aq4FrwV/An4CsAV/Aq8FsAWAAn8CsQWAArAFsQWBAoACsQWCAoECsgWCArEFswWCArIFswWDAoICtAWDArMFtAWEAoMCtQWEArQFtQWFAoQCtgWFArUFtgWGAoUCtwWGArYFtwWHAoYCtwWIAocCuAWIArcFuQWIArgFuQWJAogCugWJArkFugWKAokCuwWKAroFuwWLAooCvAWLArsFvAWMAosCvQWNAowCvQWMArwFvgWOAo0CvgWNAr0FvwWPAo4CvwWOAr4FwAWQAo8CwAWRApACwAWPAr8FwQWRAsAFwgWRAsEFwgWSApECwwWSAsIFwwWTApICwwWUApMCxAWUAsMFxQWUAsQFxQWVApQCxQWWApUCxgWWAsUFxwWWAsYFxwWXApYCyAWXAscFyAWYApcCyQWYAsgFyQWZApgCygWZAskFygWaApkCywWcApsCywWaAsoFywWbApoCzAWcAssFzQWdApwCzQWeAp0CzQWcAswFzgWeAs0FzwWfAp4CzwWeAs4F0AWgAp8C0AWhAqAC0AWfAs8F0QWiAqEC0QWhAtAF0gWiAtEF0wWjAqIC0wWiAtIF1AWkAqMC1AWjAtMF1QWlAqQC1QWkAtQF1gWmAqUC1gWlAtUF1wWnAqYC1wWmAtYF2AWoAqcC2AWpAqgC2AWnAtcF2QWqAqkC2QWpAtgF2gWqAtkF2wWrAqoC2wWsAqsC2wWqAtoF3AWsAtsF3QWsAtwF3QWtAqwC3gWtAt0F3gWuAq0C3gWvAq4C3wWvAt4F4AWwAq8C4AWvAt8F4QWxArAC4QWwAuAF4gWyArEC4gWzArIC4gWxAuEF4wW0ArMC4wWzAuIF5AW0AuMF5QW1ArQC5QW2ArUC5QW0AuQF5gW2AuUF5gW3ArYC5wW3AuYF6AW4ArcC6AW5ArgC6AW3AucF6QW5AugF6gW6ArkC6gW5AukF6wW7AroC6wW6AuoF7AW8ArsC7AW7AusF7QW9ArwC7QW8AuwF7gW+Ar0C7gW9Au0F7wW/Ar4C7wW+Au4F8AXAAr8C8AXBAsAC8AW/Au8F8QXBAvAF8gXCAsEC8gXBAvEF8wXCAvIF8wXDAsIC8wXEAsMC9AXEAvMF9QXEAvQF9QXFAsQC9QXGAsUC9gXGAvUF9wXGAvYF9wXHAsYC+AXHAvcF+AXIAscC+AXJAsgC+QXJAvgF+gXJAvkF+gXKAskC+wXKAvoF+wXLAsoC/AXLAvsF/AXMAssC/QXMAvwF/QXNAswC/gXNAv0F/gXOAs0C/wXPAs4C/wXOAv4FAAbQAs8CAAbPAv8FAQbRAtACAQbSAtECAQbQAgAGAgbSAgEGAwbTAtICAwbUAtMCAwbSAgIGBAbUAgMGBQbVAtQCBQbUAgQGUgUiAtUCUgXVAgUG0wPUAwYD1QMGA9QD0gPTAwYD1gMGA9UD0QPSAwYD1wMGA9YD0APRAwYD2AMGA9cDzwPQAwYD2QMGA9gDzgPPAwYD2gMGA9kDzQPOAwYD2wMGA9oDzAPNAwYD3AMGA9sDywPMAwYD3QMGA9wDygPLAwYD3gMGA90DyQPKAwYD3wMGA94DyAPJAwYD4AMGA98DxwPIAwYD4QMGA+ADxgPHAwYD4gMGA+EDxQPGAwYD4wMGA+IDxAPFAwYD5AMGA+MDwwPEAwYD5QMGA+QDwgPDAwYD5gMGA+UDwQPCAwYD5wMGA+YDwAPBAwYD6AMGA+cDvwPAAwYD6QMGA+gDvgO/AwYDNgMGA+kDvQO+AwYDNwMGAzYDvAO9AwYDOAMGAzcDOQMGAzgDOgMGAzkDOwMGAzoDPAMGAzsDPQMGAzwDPgMGAz0DPwMGAz4DQAMGAz8DQQMGA0ADQgMGA0EDQwMGA0IDBwOWA5cDBwOXA5gDBwOYA5kDBwOZA5oDBwOaA5sDBwObA5wDBwOcA50DBwOdA54DBwOeA58DBwOfA6ADBwOgA6EDBwOhA6IDBwOiA6MDBwOjA6QDBwOkA6UDBwOlA6YDBwOmA6cDBwOnA6gDBwOoA6kDBwOpA6oDBwOqA6sDBwOrA6wDBwOsA60DBwOtA64DBwOuA68DBwOvA7ADBwOwA7EDBwOxA7IDBwOyA7MDBwOzA7QDBwO0A7UDBwO1A7YDBwO2A7cDBwO3A7gDBwO4A7kDBwO5A7oDBwO6A7sDBwO7A7wDBwO8AwYDBwODA4QDBwOEA4UDBwOFA4YDBwOGA4cDBwOHA4gDBwOIA4kDBwOJA4oDBwOKA4sDBwOLA4wDBwOMA40DBwONA44DBwOOA48DBwOPA5ADBwOQA5EDBwORA5IDBwOSA5MDBwOTA5QDBwOUA5UDBwOVA5YDiARLA0wDhwSIBEwDhwRMA00DhwRNA04DiQRKA0sDiQRLA4gEhgSHBE4DigRKA4kEhQROA08DhQSGBE4DiwRJA0oDiwRKA4oEhARPA1ADhASFBE8DjARHA0gDjARIA0kDjARJA4sEgwSEBFADgwRQA1EDjQRHA4wEggRRA1IDggRSA1MDggSDBFEDjgRGA0cDjgRHA40EgQSCBFMDjwREA0UDjwRFA0YDjwRGA44EgARTA1QDgARUA1UDgASBBFMDkAREA48EfwSABFUDkQTWAgYDkQQGA0MDkQRDA0QDkQREA5AEfgR/BFUDfgRVA1YDkgTWApEEfQR+BFYDfQRWA1cDfQRXA1gDkwTWApIEfAR9BFgDlATWApMEewR8BFgDewRYA1kDewRZA1oDlQTWApQEegR7BFoDlgTWApUEeQRaA1sDeQR6BFoDlwTWApYEeARbA1wDeAR5BFsDmATWApcEdwRcA10DdwR4BFwDmQTWApgEdgRdA14DdgReA18DdgR3BF0DmgTWApkEdQRfA2ADdQR2BF8DmwTWApoEdAR1BGADnATWApsEcwRgA2EDcwR0BGADnQTWApwEcgRhA2IDcgRzBGED6gPWAp0EcQRiA2MDcQRyBGID6wPWAuoDcARxBGMDcARjA2QDcARkA2UD7APWAusDbwRlA2YDbwRwBGUD7QPWAuwDbgRvBGYD7gPWAu0DbQRuBGYDbQRmA2cDbARnA2gDbARoA2kDbARtBGcD7wPWAu4D8APWAu8DawRsBGkDawRpA2oD8QPWAvADagRrBGoDaQRqA2sDaQRqBGoD8gPWAvEDaARpBGsDaARrA2wD8wPWAvIDZwRoBGwDZwRsA20D9APWAvMDZgRtA24DZgRuA28DZgRnBG0D9QPWAvQDZQRmBG8D9gPWAvUDZARlBG8DZARvA3AD9wPWAvYDYwRwA3EDYwRkBHAD+APWAvcDYgRjBHEDYgRxA3ID+QPWAvgDYQRiBHIDYQRyA3MD+gPWAvkDYARzA3QDYAR0A3UDYARhBHMD+wPWAvoDXwRgBHUD/APWAvsDXgR1A3YDXgRfBHUD/QPWAvwDXQR2A3cDXQReBHYD/gPWAv0DXARdBHcDXAR3A3gD/wPWAv4DWwR4A3kDWwRcBHgDAATWAv8DWgR5A3oDWgRbBHkDAQTWAgAEWQR6A3sDWQRaBHoDAgTWAgEEWARZBHsDWAR7A3wDAwTWAgIEVwR8A30DVwR9A34DVwRYBHwDBATWAgMEVgRXBH4DBQTWAgQEVQRWBH4DVQR+A38DBgTWAgUEVARVBH8DVAR/A4ADBwTWAgYEUwRUBIADUwSAA4EDUwSBA4IDCATWAgcEUgRTBIIDUgSCA4MDCQTWAggEUQRSBIMDCgTWAgkECwTWAgoEDATWAgsEDQTWAgwEDgTWAg0EDwTWAg4EEATWAg8EEQTWAhAEEgTWAhEEEwTWAhIEFATWAhMEFQTWAhQEFgTWAhUEFwTWAhYEGATWAhcE1wLWAhgE1wIYBBkE1wIZBBoE1wIaBBsE1wIbBBwE1wIcBB0E1wIdBB4E1wIeBB8E1wJRBIMD1wIfBCAE1wIgBCEE1wIhBCIE1wIiBCME1wIjBCQE1wIkBCUE1wIlBCYE1wImBCcE1wInBCgE1wIoBCkE1wIpBCoE1wIqBCsE1wIrBCwE1wIsBC0E1wItBC4E1wIuBC8E1wIvBDAE1wIwBDEE1wIxBDIE1wIyBDME1wIzBDQE1wI0BDUE1wI1BDYE1wI2BDcE1wI3BDgE1wI4BDkE1wI5BDoE1wI6BDsE1wI7BDwE1wI8BD0E1wI9BD4E1wI+BD8E1wI/BEAE1wJABEEE1wJBBEIE1wJCBEME1wJDBEQE1wJEBEUE1wJFBEYE1wJGBEcE1wJHBEgE1wJIBEkE1wJJBEoE1wJKBEsE1wJLBEwE1wJMBE0E1wJNBE4E1wJOBE8E1wJPBFAE1wJQBFEE1wKDAwcD2ALXAgcD2AIHAwgD2QIIAwkD2QLYAggD2gIJAwoD2gLZAgkD2wIKAwsD2wLaAgoD3AILAwwD3ALbAgsD3QIMAw0D3QLcAgwD3gINAw4D3gLdAg0D3wIOAw8D3wLeAg4D4AIPAxAD4ALfAg8D4QIQAxED4QIRAxID4QLgAhAD4gLhAhID4gISAxMD4wLiAhMD5AITAxQD5ALjAhMD5QIUAxUD5QLkAhQD5gIVAxYD5gIWAxcD5gLlAhUD5wLmAhcD6AIXAxgD6AIYAxkD6ALnAhcD6QIZAxoD6QLoAhkD6gLpAhoD6wIaAxsD6wIbAxwD6wLqAhoD7ALrAhwD7QIcAx0D7QLsAhwD7gIdAx4D7gIeAx8D7gLtAh0D7wLuAh8D8AIfAyAD8ALvAh8D8QIgAyED8QLwAiAD8gLxAiED8gIhAyID8wLyAiID8wIiAyMD8wIjAyQD9ALzAiQD9QL0AiQD9QIkAyUD9gL1AiUD9gIlAyYD9wL2AiYD9wImAycD+AL3AicD+AInAygD+AIoAykD+QL4AikD+gL5AikD+gIpAyoD+wIqAysD+wL6AioD/AIrAywD/AIsAy0D/AL7AisD/QL8Ai0D/gItAy4D/gL9Ai0D/wIuAy8D/wL+Ai4DAAMvAzADAAP/Ai8DAQMwAzEDAQMAAzADAgMxAzIDAgMyAzMDAgMBAzEDAwMCAzMDBAMzAzQDBAMDAzMDaAU0A2kFagVpBTQDZwU0A2gFZgU0A2cFawVqBTQDZQU0A2YFbAVrBTQDbQVsBTQDZAU0A2UFYwU0A2QFbgVtBTQDYgU0A2MFbwVuBTQDYQU0A2IFcAVvBTQDYAU0A2EFcQVwBTQDXwU0A2AFcgVxBTQDcwVyBTQDXgU0A18FXQU0A14FdAVzBTQDdQV0BTQDXAU0A10FWwU0A1wFdgV1BTQDWgU0A1sFdwV2BTQDWQU0A1oFeAV3BTQDWAU0A1kFeQV4BTQDegV5BTQDVwU0A1gFVgU0A1cFewV6BTQDVQU0A1YFfAV7BTQDfQV8BTQDVAU0A1UFUwU0A1QFfgV9BTQDUgU0A1MFfwV+BTQDgAV/BTQDgQWABTQDggWBBTQDgwWCBTQDhAWDBTQDhQWEBTQDhgWFBTQDhwWGBTQDiAWHBTQDiQWIBTQDBAPXBdYFBAPYBdcFBAPZBdgFBAPaBdkFBAPbBdoFBAPcBdsFBAPdBdwFBAPeBd0FBAPfBd4FBAPgBd8FBAPhBeAFBAPiBeEFBAPjBeIFBAPkBeMFBAPlBeQFBAM0A1IFBAPmBeUFBAPnBeYFBAPoBecFBAPpBegFBAPqBekFBAPrBeoFBAPsBesFBAPtBewFBAPuBe0FBAPvBe4FBAPwBe8FBAPxBfAFBAPyBfEFBAPzBfIFBAP0BfMFBAP1BfQFBAP2BfUFBAP3BfYFBAP4BfcFBAP5BfgFBAP6BfkFBAP7BfoFBAP8BfsFBAP9BfwFBAP+Bf0FBAP/Bf4FBAMABv8FBAMBBgAGBAMCBgEGBAMDBgIGBAMEBgMGBAMFBgQGBANSBQUG1QUEA9YF1AUEA9UF0wUEA9QF0gUEA9MF0QUEA9IF0AUEA9EFzwUEA9AFNQOKBYkFNQOLBYoFNQOJBTQDtASWBZUFtQS0BJUFswSWBbQEswSXBZYFtgSVBZQFtgS1BJUFsgSXBbMEsgSYBZcFtwS2BJQFtwSTBZIFtwSUBZMFsQSYBbIEsQSZBZgFuAS3BJIFuASSBZEFsASZBbEEsASaBZkFuQS4BJEFrwSaBbAErwSbBZoFugS5BJEFugSRBZAFrgSbBa8ErgScBZsFrgSdBZwFuwS6BJAFuwSPBY4FuwSQBY8FrQSdBa4EvAS7BI4FrASdBa0ErASeBZ0FvQS8BI4FvQSOBY0FvgSMBYsFvgSNBYwFvgS9BI0FqwSeBawEqwSfBZ4FqgSfBasEqgSgBZ8FvwS+BIsFvwSLBTUDqQShBaAFqQSgBaoEwAS/BDUDqAShBakEqASiBaEFwQTABDUDpwSiBagEpwSjBaIFwgTBBDUDpgSjBacEpgSkBaMFwwTCBDUDpQSkBaYEpQSlBaQFxATDBDUDpASlBaUEpASmBaUFpASnBaYFxQTEBDUDowSnBaQExgTFBDUDogSoBacFogSpBagFogSnBaMExwTGBDUDoQSpBaIEyATHBDUDoASpBaEEoASqBakFyQTIBDUDnwSrBaoFnwSqBaAEygTJBDUDngSrBZ8EngSsBasFywTKBDUDzATLBDUDUQWtBawFUQWuBa0FUQWsBZ4EzQTMBDUDUAWuBVEFzgTNBDUDTwWuBVAFTwWvBa4FzwTOBDUDTgWvBU8FTgWwBa8FTgWxBbAF0ATPBDUDTQWxBU4FTQWyBbEF0QTQBDUDTAWzBbIFTAWyBU0F0gTRBDUDSwW0BbMFSwWzBUwF0wTSBDUDSgW1BbQFSgW0BUsF1ATTBDUDSQW1BUoF1QTUBDUDSAW2BbUFSAW3BbYFSAW1BUkF1gTVBDUDRwW3BUgF1wTWBDUDRgW4BbcFRgW3BUcF2ATXBDUDRQW4BUYFRQW5BbgFRQW6BbkF2QTYBDUDRAW6BUUF2gTZBDUDQwW7BboFQwW8BbsFQwW6BUQF2wTaBDUDQgW8BUMF3ATbBDUDQQW9BbwFQQW+Bb0FQQW8BUIF3QTcBDUDQAW/Bb4FQAW+BUEF3gTdBDUDPwW/BUAF3wTeBDUDPgXABb8FPgW/BT8F4ATfBDUDPQXBBcAFPQXCBcEFPQXABT4F4QTgBDUDPAXCBT0F4gThBDUDOwXCBTwFOwXDBcIFOwXEBcMF4wTiBDUDOgXEBTsFOgXFBcQF5ATjBDUDOQXFBToF5QTkBDUDOAXFBTkFOAXGBcUF5gTlBDUDNwXHBcYFNwXGBTgF5wTmBDUDNgXHBTcFNgXIBccF6ATnBDUDNQXJBcgFNQXIBTYF6QToBDUDNAXJBTUFNAXKBckF6gTpBDUDMwXLBcoFMwXMBcsFMwXKBTQF6wTqBDUDMgXNBcwFMgXMBTMF7ATrBDUDMQXNBTIF7QTsBDUD7gTtBDUD7wTuBDUD8ATvBDUD8QTwBDUD8gTxBDUD8wTyBDUD9ATzBDUD9QT0BDUD9gT1BDUD9wT2BDUD+AT3BDUDBQMVBRQFBQMWBRUFBQMXBRYFBQMYBRcFBQMZBRgFBQMaBRkFBQMbBRoFBQMcBRsFBQMdBRwFBQMeBR0FBQMfBR4FBQMgBR8FBQMhBSAFBQMiBSEFBQMjBSIFBQMkBSMFBQMlBSQFBQMmBSUFBQMnBSYFBQMoBScFBQMpBSgFBQMqBSkFBQMrBSoFBQMsBSsFBQMtBSwFBQMuBS0FBQMvBS4FBQPOBc0FBQMwBS8FBQPPBc4FBQMxBTAFBQPNBTEFBQP5BPgEBQP6BPkEBQP7BPoEBQP8BPsEBQMEA88FBQP9BPwEBQP+BP0EBQP/BP4EBQMABf8EBQMBBQAFBQMCBQEFBQMDBQIFBQMEBQMFBQMFBQQFBQMGBQUFBQMHBQYFBQMIBQcFBQMJBQgFBQMKBQkFBQMLBQoFBQMMBQsFBQMNBQwFBQMOBQ0FBQP4BDUDBQMPBQ4FBQMQBQ8FBQMRBRAFBQMSBREFBQMTBRIFBQMUBRMF";var oh;function jd(){if(oh)return oh;let i=Uint8Array.from(atob(Qd),s=>s.charCodeAt(0)).buffer,t=new Float32Array(i,0,1542*3),e=new Uint16Array(i,t.byteLength),n=new Float32Array(e.length*6);for(let s=0;s<e.length;s+=3){let[r,o,a]=[s,s+1,s+2].map(p=>t.subarray(e[p]*3,e[p]*3+3)),[l,c,d]=o.map((p,_)=>p-r[_]),[h,u,f]=a.map((p,_)=>p-r[_]),m=[c*f-d*u,d*h-l*f,l*u-c*h],x=Math.hypot(...m),A=m.map(p=>p/x);for(let[p,_]of[r,o,a].entries())n.set(_,6*(s+p)),n.set(A,6*(s+p)+3)}return oh=n}var Xe=i=>new k(...i),Nx=(i,t)=>Xe(t).multiplyScalar(.5).add(Xe(i)),ah={Iso:[.65,-1,.56],Right:[1,0,0],Front:[0,-1,0],Top:[0,-1e-6,1]};function kx(i,t){let e=new oc({canvas:i,antialias:!0,alpha:!0});e.setPixelRatio(Math.min(2,window.devicePixelRatio));let n=new fr,s=new zn,r=new Bi(-1,1,1,-1,.01,1e5);r.up.set(0,0,1),r.position.copy(Xe(ah.Iso)).normalize().multiplyScalar(1e4);let o=new hc(r,i);o.screenSpacePanning=!0;let a=new Cr(16777215,2.1);a.position.set(4,-5,8);let l=new Br(1e4,200,8890030,13227993);l.material.transparent=!0,l.material.opacity=.48,l.material.depthWrite=!1,l.rotation.x=Math.PI/2,l.position.z=-.5,n.add(s,l,a,new Tr(16777215,1.65));let c=new Si,d=new Yi(c),h=new Me,u=new mr(jd(),6);h.setAttribute("position",new Ls(u,3,0)),h.setAttribute("normal",new Ls(u,3,3));let f=new Wn({color:2308422}),m=new Map;function x(C,v,E,B=!1,R=c){m.has(E)||m.set(E,new Ei({color:E}));let I=new Ne(R,m.get(E));return I.position.copy(C),I.scale.set(...v),B&&I.add(new oi(d,f)),s.add(I),I}let A=[];function p(C,v){let E=An(C),B=Nx(C.at,E),R=x(B,E,v?16750650:11914196,!0);R.userData.bar=C,A.push(R);let{slot_width:I}=Ce[C.width===40?"rail-l":"rail-s"].dim;for(let z of Gt)if(z!==C.axis)for(let L of[-1,1]){let F=B.clone();F.setComponent(z,F.getComponent(z)+L*C.width/2);let X=Gt.map(W=>W===z?.25:W===C.axis?C.length:I);x(F,X,v?10372117:4611952)}}let _=new Ne(c,new Hn({color:36483,transparent:!0,opacity:.55,depthTest:!1}));_.visible=!1,n.add(_);function b(){r.updateMatrixWorld(),l.visible=!s.userData.linework&&Math.abs(r.getWorldDirection(new k).z)>.1,e.render(n,r);let C=r.quaternion.clone().invert();t.innerHTML=Gt.map(v=>{let E=new k().setComponent(v,1).applyQuaternion(C),B=E.x*21,R=-E.y*19,I=["#b03b22","#006964","#214fa3"][v];return`<g fill="${I}"><line x2="${B}" y2="${R}" stroke="${I}" stroke-width="2"/><text x="${B*1.28}" y="${R*1.2+4}" text-anchor="middle">${"XYZ"[v]}</text></g>`}).join("")}o.addEventListener("change",b);function y(C,v=s.children.filter(B=>B.visible),E=[]){let B=Math.max(1,i.clientWidth),R=Math.max(1,i.clientHeight);e.setSize(B,R,!1);let I=Array.isArray(C)?Xe(C):C&&ah[C]?Xe(ah[C]):r.position.clone().sub(o.target),z=new nn().setFromObject(s),L=Math.max(1e3,z.getSize(new k).length()),F=new nn;for(let V of v)F.expandByObject(V);for(let V of E)F.expandByPoint(Xe(V));F.getCenter(o.target),r.position.copy(I.normalize().multiplyScalar(L*4)).add(o.target),r.far=L*10,r.zoom=1,o.update(),r.updateMatrixWorld();let X=new nn;for(let V of v){let J=V,At=J.geometry.getAttribute("position");for(let dt=0;dt<At.count;dt++)X.expandByPoint(new k().fromBufferAttribute(At,dt).applyMatrix4(J.matrixWorld).applyMatrix4(r.matrixWorldInverse))}for(let V of E)X.expandByPoint(Xe(V).applyMatrix4(r.matrixWorldInverse));let W=X.getCenter(new k);W.z=0,W.applyQuaternion(r.quaternion),r.position.add(W),o.target.add(W);let tt=X.getSize(new k),Y=X.isEmpty()?Math.min(B,R)/900:Math.min(B/Math.max(1,tt.x),R/Math.max(1,tt.y))*.8;r.right=B/Y/2,r.left=-r.right,r.top=R/Y/2,r.bottom=-r.top,r.updateProjectionMatrix(),b()}let w=new ResizeObserver(()=>{(i.width!==Math.floor(i.clientWidth*e.getPixelRatio())||i.height!==Math.floor(i.clientHeight*e.getPixelRatio()))&&y()});w.observe(i);function M(){w.disconnect(),o.dispose();for(let C of[c,d,h,f,l,_.material,...m.values()])C.dispose();e.dispose()}return{renderer:e,scene:n,world:s,camera:r,orbit:o,box:x,seatGeometry:h,targets:A,member:p,preview:_,paint:b,fit:y,dispose:M,colors:m,pen:f}}function Yd(i,t){let{renderer:e,scene:n,world:s,camera:r,orbit:o,box:a,seatGeometry:l,targets:c,member:d,paint:h,fit:u,dispose:f,colors:m,pen:x}=kx(i,t);o.zoomToCursor=!0,o.minZoom=.001,o.maxZoom=1e4,o.mouseButtons={LEFT:null,MIDDLE:Tn.PAN,RIGHT:Tn.ROTATE};let A=0;function p(){A||(A=requestAnimationFrame(()=>{A=0,i.dispatchEvent(new Event("inspectionviewchange",{bubbles:!0}))}))}o.addEventListener("change",p);let _=new Map,b=new Map,y=new vr(.5,.5,1,48),w=new yr(1,6).rotateX(-Math.PI/2),M=new Hn({color:2504777,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),C=new Ei({color:3310335}),v=new Ei({color:10468581}),E=new Ei({color:15172388}),B=kd(n,r,i),R="Shaded",I=[],z=[];function L(ht){R=ht,s.userData.linework=R!=="Shaded",$(),at(I,At,z)}let F=new Pr,X=new Map,W=new Set,tt,Y=new zn,V=Gd(),J=new gr(new Me,new Us({color:16753434,size:10,depthTest:!1,depthWrite:!1,transparent:!0}));J.renderOrder=10,J.visible=!1,n.add(J);let At=new Map;function dt(){J.material.clippingPlanes=mt?[mt]:null;let ht=[...At].filter(([D])=>!W.has(X.get(D))).map(([,D])=>Xe(D));J.visible=!!ht.length,J.geometry.dispose(),J.geometry=new Me().setFromPoints(ht)}n.add(Y),e.localClippingEnabled=!0;let kt,mt;function Jt(){for(let ht of Y.children)ht.geometry.dispose();Y.clear()}function q(ht){Jt(),kt=ht,p(),mt=ht&&zd(ht);for(let D of[x,C,v,E,M,B.paper,B.ink,B.ghost,...m.values()])D.clippingPlanes=mt?[mt]:null;if(dt(),ht)for(let[D,qt]of _)for(let zt of qt){let P=Vd(zt,ht);if(P){let g=new Ne(P,V);g.userData.id=D,g.visible=!W.has(D),Y.add(g)}if(zt.userData.bar)break}h()}function $(){p(),dt();for(let ht of Y.children)ht.visible=!W.has(ht.userData.id);for(let[ht,D]of _)for(let qt of D){qt.visible=!W.has(ht)&&(!s.userData.linework||!D[0].userData.bar||qt===D[0]);for(let zt of qt.children)zt.visible=!s.userData.linework}B.draw(R,_),h()}function yt(ht){if(!ht.length)return;tt??=new Set(W);let D=new Set(ht);W=new Set([..._.keys()].filter(qt=>!D.has(qt))),$()}function Nt(){tt&&(W=tt),tt=void 0,$()}function G(ht,D){for(let qt of ht)D?W.delete(qt):W.add(qt);$()}function rt(ht,D){let{bars:qt,joints:zt}=ht.state,P=new Map(qt.map(T=>[T.id,T])),g=new Map(zt.map(T=>[T.id,T]));s.clear(),c.length=0,_.clear(),b.clear(),X.clear();for(let T of ht.entities)X.set(T.id,T.at?T.owner:T.id);for(let{body:T,owner:O}of ht.entities){if(!T)continue;let{id:H,centre:nt,size:ut,kind:K,group:et}=T,ft=g.get(O),Ft=s.children.length;if(et==="bar")d(P.get(H),!1);else if(ft?.seat&&K==="U38-v1"){let{heel:lt,n:Et}=ft.seat;a(Xe(lt),[1e3,1e3,1e3],36483,!1,l).rotation.set(Math.PI/2,0,Math.atan2(Et[1],Et[0]),"ZXY")}else if(ft?.seat&&(K==="M5\xD710"||K==="M8\xD716")){let lt=K==="M5\xD710",{head_diameter:Et,head_height:Ht,hex_AF:Kt}=Ce[lt?"bolt-s":"bolt-l"].dim,U=a(Xe(nt),[Et,Ht,Et],3557730,!1,y),pt=lt?new k(0,0,-1):Xe(ft.seat.n);U.quaternion.setFromUnitVectors(new k(0,1,0),pt);let it=new Ne(w,M);it.position.y=.5,it.scale.setScalar(Kt/(Math.sqrt(3)*Et)),U.add(it)}else if(ft&&K.includes("corner")){let lt=P.get(ft.rail),Et=P.get(ft.post),{shift:Ht}=Fn(ft,lt,Et);for(let Kt of[lt.axis,Et.axis]){let U=Gt.map(pt=>pt===Kt?Math.min(24,lt.width):pt===lt.axis||pt===Et.axis?5:14);a(Xe(Ht(U[lt.axis]/2,U[Et.axis]/2)),U,36483,!0)}}else a(Xe(nt),ut,et==="board"?14727549:K.includes("nut")||K.includes("slider")?7702937:3426138,!0);let gt=s.children.slice(Ft);_.set(H,gt);for(let lt of gt)lt.userData.id=H,lt.userData.fixing=!!ft&&!K.includes("corner")&&K!=="U38-v1",b.set(lt,lt.material)}s.updateMatrixWorld(!0),kt&&q(kt),$(),D&&u("Iso")}function at(ht,D,qt){z=qt,I=ht,At=D,dt();let zt=new Set(ht),P=new Set([...D.keys()].map(g=>X.get(g)).concat(qt));for(let[g,T]of b){let{id:O,fixing:H}=g.userData;g.material=zt.has(O)?P.has(O)?v:H?E:C:R==="Shaded"?T:B.paper}h()}function ct(ht,D,qt=[]){let zt=ht.flatMap(P=>_.get(P)??[]).filter(P=>P.visible);u(D,zt.length||qt.length?zt:void 0,qt),p()}function st(){return{hidden:new Set(W),previous:tt&&new Set(tt),section:kt,style:R,target:o.target.clone(),position:r.position.clone(),far:r.far,height:r.top*2/r.zoom}}function Ct(ht){W=new Set(ht.hidden),tt=ht.previous&&new Set(ht.previous),r.position.copy(ht.position),o.target.copy(ht.target),r.far=ht.far,r.zoom=r.top*2/ht.height,r.updateProjectionMatrix(),o.update(),q(ht.section),L(ht.style)}function Dt(ht){let D=Xe(ht).project(r);return Math.abs(D.z)>1?null:{x:(D.x+1)*i.clientWidth/2,y:(1-D.y)*i.clientHeight/2,depth:(D.z+1)/2}}function Mt(ht,D){return F.setFromCamera(new jt(2*ht/i.clientWidth-1,1-2*D/i.clientHeight),r),{origin:F.ray.origin.toArray(),direction:F.ray.direction.toArray()}}function Wt(ht,D){return Mt(ht,D),F.intersectObjects([...s.children,...Y.children],!1).find(qt=>qt.object.visible&&(!mt||mt.distanceToPoint(qt.point)>=-1e-6))}function vt(ht,D){return Wt(ht,D)?.object.userData.id}function Xt(ht,D,qt){let zt=X.get(ht),P=Dt(D);if(!P||!zt)return!1;if(qt)return!0;if(W.has(zt)||mt&&mt.distanceToPoint(Xe(D))<-1e-6)return!1;let g=Wt(P.x,P.y);return!g||g.distance+(g.object.userData.id===zt?.13:1e-5)>=Xe(D).distanceTo(F.ray.origin)}return{load:rt,highlight:at,frame:ct,project:Dt,ray:Mt,pick:vt,pickable:Xt,show:G,isolate:yt,restore:Nt,visible:ht=>!W.has(ht),get isolated(){return!!tt},cut:q,display:L,bookmark:st,recall:Ct,get section(){return kt},dispose(){cancelAnimationFrame(A),o.removeEventListener("change",p),B.dispose(),Jt(),V.dispose(),y.dispose(),w.dispose(),M.dispose(),J.material.dispose(),J.geometry.dispose(),C.dispose(),E.dispose(),v.dispose(),f()}}}var ch=new WeakMap,lh=new WeakMap;function Zd(i,t){let e=new Set(i.inspect().entities.map(s=>s.id)),n=t.ids.filter(s=>e.has(s));n.length&&lh.get(i)?.(n)}function js(i){let t=ch.get(i);if(!t)throw Error("Inspection is not mounted");return t}function Qs(i,t,e=t+"s"){return`${i} ${i===1?t:e}`}function _n(i,t,e){let n=document.createElement("button");return n.type="button",n.title=i,n.setAttribute("aria-label",i),n.textContent=t,n.onclick=e,n}var qd=i=>i.ctrlKey||i.metaKey?"toggle":i.shiftKey?"add":"set";function Jd(i,t){i.classList.add("inspection"),i.innerHTML=`<nav aria-label="View"></nav>
    <aside class="model"><h2>Model <small>mm</small></h2><input type="search" aria-label="Search model" placeholder="ID, profile, recipe or action"><div class="tree" role="tree" aria-label="Model tree" aria-multiselectable="true"></div></aside>
    <div class="stage"><canvas tabindex="0" aria-label="Assembly viewport"></canvas><svg class="compass" viewBox="-36 -36 72 72" aria-hidden="true"></svg></div>
    <aside class="inspector"><h2>Selection</h2><section class="summary"></section>
      <section class="sectioning"><div><label for="ix-axis">Section</label>
      <select id="ix-axis" aria-label="Section plane"><option>Off</option><option>X</option><option>Y</option><option>Z</option></select>
      <button aria-label="Flip section">Flip</button></div>
      <div><input type="range" aria-label="Move section" step="0.1"><input aria-label="Offset in mm" type="number" step="0.1"> mm</div></section>
      <h2>Issues <small class="tally"></small></h2><div class="issues"></div>
      <div class="eligibility"></div></aside>
    <footer></footer>`;let e=G=>i.querySelector(G),n=i.querySelector("canvas"),s=Yd(n,e(".compass"));ch.set(t,s);let r=e(".tree"),o=e("nav"),a,l,c=i.querySelector("select"),d=i.querySelector(".sectioning button"),[h,u]=i.querySelectorAll(".sectioning input");function f(){let G=c.selectedIndex-1,rt=G>=0;if(h.disabled=u.disabled=d.disabled=!rt,!rt){s.cut(),E(),u.value="";return}let at=a.entities.flatMap(Mt=>Mt.body?[Mt.body]:[]),ct=Math.min(0,...at.map(Mt=>Mt.centre[G]-Mt.size[G]/2)),st=Math.max(ct+1,...at.map(Mt=>Mt.centre[G]+Mt.size[G]/2));h.min=String(ct),h.max=String(st);let Ct=l.byId.get(t.selection()[0]),Dt=Ct?.at?.[G]??Ct?.body?.centre[G]??(ct+st)/2;u.value=String(Math.round(Dt*10)/10),m()}function m(){Number.isFinite(u.valueAsNumber)&&(h.value=u.value,s.cut({axis:c.selectedIndex-1,offset:u.valueAsNumber,flip:d.getAttribute("aria-pressed")==="true"}),E())}c.onchange=f,u.onchange=m,h.oninput=()=>{u.value=h.value,m()},d.onclick=()=>{d.setAttribute("aria-pressed",String(d.getAttribute("aria-pressed")!=="true")),m()};let x=new Map,A=new Set,p=new Map,_=new Map,b=_n("Isolate","Isolate",()=>M(t.selection())),y=_n("Restore","Restore",()=>{s.restore(),B()}),w=_n("Show all","Show all",()=>{s.isolated&&s.restore(),s.show(l.bodies([l.tree.entity.id]),!0),B()});function M(G){s.isolate(l.bodies(G)),B()}let C=[],v=_n("Hide all hardware","Hide hardware",()=>{s.show(C,!C.some(s.visible)),B()});function E(){let G=s.section,{bars:rt,boards:at,joints:ct}=a.state,st=[`Revision ${a.revision}`,Qs(rt.length,"bar"),Qs(at.length,"board"),Qs(ct.length,"joint"),Qs(rt.length+at.length+C.length,"body","bodies")],Ct=a.entities.filter(Dt=>Dt.body&&!s.visible(Dt.id)).length;s.isolated&&st.push("Isolated"),Ct&&st.push(`${Ct} hidden`),G&&st.push(`${"XYZ"[G.axis]} ${G.flip?"\u2265":"\u2264"} ${G.offset} mm`),e("footer:not(.draw-status)").textContent=st.join("   \xB7   ")}function B(){E();let G=C.some(s.visible)?"Hide":"Show";v.textContent=G+" hardware",v.setAttribute("aria-label",G+" all hardware"),v.disabled=!C.length,b.disabled=!l.bodies(t.selection()).length,y.disabled=!s.isolated;for(let[rt,{button:at,ids:ct}]of _){let st=ct.filter(s.visible).length,Ct=(st?"Hide ":"Show ")+(rt.entity?.id??rt.label);at.setAttribute("aria-label",Ct),at.title=Ct,at.setAttribute("aria-pressed",st===ct.length?"true":st?"mixed":"false"),x.get(rt).dataset.hidden=String(!st)}}let R=i.querySelector("input[type=search]"),I=G=>G.toLowerCase().replaceAll("\xD7","x").trim(),z=new Map;function L(){let G=I(R.value);if(!G){F(l.tree);return}let rt=new Set;for(let[at,ct]of z)if(ct.includes(G)){rt.add(at);for(let st=p.get(at);st;st=p.get(st))rt.add(st)}for(let[at,ct]of x)ct.hidden=!rt.has(at),at.children.length&&(ct.setAttribute("aria-expanded",String(at.children.some(st=>rt.has(st)))),ct.querySelector("button").disabled=!0);r.scrollTop=0}R.oninput=L,R.onkeydown=G=>{if(G.key==="Escape"&&(R.value="",L()),G.key==="Enter"){let rt=I(R.value),at=[...z].find(([ct])=>I(ct.entity.id)===rt)??[...z].find(([,ct])=>rt&&ct.includes(rt));at&&t.select([at[0].entity.id],"set")}};function F(G,rt=!0){let at=x.get(G);at.hidden=!rt;let ct=A.has(G);if(G.children.length){at.setAttribute("aria-expanded",String(ct));let st=at.querySelector("button");st.disabled=!1,st.setAttribute("aria-label",(ct?"Collapse ":"Expand ")+G.label),st.textContent=ct?"\u2304":"\u203A"}for(let st of G.children)F(st,rt&&ct)}function X(G,rt=1){let{entity:at,label:ct,children:st}=G,Ct=document.createElement("div");Ct.className="branch",Ct.setAttribute("role","treeitem"),Ct.setAttribute("aria-level",String(rt)),Ct.style.paddingLeft=4+12*(rt-1)+"px",x.set(G,Ct),at&&(G.link?Ct.dataset.link=at.id:(Ct.dataset.entity=at.id,at.body&&(Ct.dataset.body=at.id)),at.kind==="occurrence"&&A.add(G)),st.length?Ct.append(_n("Expand "+ct,"\u203A",()=>{A.has(G)?A.delete(G):A.add(G),F(l.tree)})):Ct.append(document.createElement("span"));let Dt=at?[at.id]:st.flatMap(vt=>vt.entity?[vt.entity.id]:[]),Mt=_n("Select "+(at?.id??ct),(G.link?"\u2197 ":"")+ct,vt=>t.select(Dt,qd(vt)));Mt.ondblclick=()=>M(Dt),Mt.className="label";let Wt=document.createElement("small");if(Wt.textContent=at?.body?.kind??(at?.kind==="joint"?a.state.joints.find(vt=>vt.id===ct)?.recipe??"":st.length?String(st.length):""),at&&!G.link){let vt=a.issues.filter(Xt=>Xt.ids.includes(at.id)).flatMap(Xt=>[Xt.code,...Xt.actions??[]]);z.set(G,I([at.id,at.kind,at.occurrence,at.body?.kind,Wt.textContent,...vt].join(" ")))}if(Mt.append(Wt),Ct.append(Mt),!G.link&&!at?.at&&ct!=="Faces"){let vt=l.bodies(Dt,!1);if(vt.length){let Xt=_n("Visibility","",()=>{s.show(vt,!vt.some(s.visible)),B()});Xt.className="eye",Xt.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/><path d="M3 3L21 21"/></svg>',_.set(G,{button:Xt,ids:vt}),Ct.append(Xt)}}r.append(Ct),st.forEach(vt=>{p.set(vt,G),X(vt,rt+1)})}let W=e(".issues"),tt=new Map;function Y(){W.replaceChildren(),tt.clear();let G=a.issues.filter(Mt=>Mt.severity==="blocker").length;e(".tally").textContent=`${G} blocking \xB7 ${Qs(a.issues.length-G,"warning")}`;let rt=new Map,at=new Set(a.state.joints.filter(Mt=>Mt.seat).map(Mt=>Mt.id));for(let Mt of a.issues){let Wt=document.createElement("section");Wt.className=Mt.severity,Wt.dataset.issue=Mt.code;let vt=document.createElement("b");vt.textContent=Mt.ids[0]==="occ:root"?"Assembly":Mt.ids[0];let Xt=document.createElement("small");Xt.textContent=Mt.code.replaceAll("_"," ").toLowerCase();let ht=document.createElement("div");ht.textContent=Mt.message;let D=_n("Go to","Go to \u2197",()=>t.focusIssue(Mt));if(Mt.code==="PROVISIONAL"){let qt=Mt.ids[0]==="occ:root"?"Assembly limits":at.has(Mt.ids[0])?"Check U38 seats":"Check fittings and access",zt=rt.get(qt);zt||(zt=document.createElement("details"),zt.append(document.createElement("summary"),ht),rt.set(qt,zt)),Wt.append(vt,D),zt.append(Wt),zt.firstElementChild.textContent=`${qt} \xB7 ${zt.childElementCount-2}`}else Wt.append(vt,Xt,D,ht),W.append(Wt);tt.set(Mt,Wt)}W.append(...rt.values());let{cuts:ct,instructions:st,package:Ct}=a.outputEligibility,Dt=e(".eligibility");Dt.hidden=!a.issues.length,Dt.textContent=`Cut list ${ct?"\u2713":"blocked"} \xB7 Instructions ${st?"\u2713":"blocked"}`,Dt.classList.toggle("blocked",!Ct)}function V(G){let rt=G.map(st=>l.byId.get(st)),at=new Set(G);for(let st of rt)st?.kind==="hardware"&&st.owner&&at.add(st.owner);let ct;for(let[st,Ct]of tt){let Dt=st.ids.length===G.length&&st.ids.every((Wt,vt)=>Wt===G[vt]),Mt=st.ids.some(Wt=>at.has(Wt)||at.has(l.byId.get(Wt)?.owner??"")&&l.byId.get(Wt)?.at);Ct.classList.toggle("related",Mt),Ct.setAttribute("aria-current",String(Dt)),(Dt||!ct&&Mt)&&(ct=Ct)}ct?.closest("details:not([open])")||ct?.scrollIntoView({block:"nearest"})}function J(G){let rt=new Map;for(let at of G){let ct=l.byId.get(at)?.at;ct&&rt.set(at,ct)}return rt}function At(G){let rt=t.selection(),at=J(rt),ct=l.bodies(rt.filter(Ct=>!at.has(Ct))),st=[...at.values()];if(!ct.length)for(let[Ct,Dt]of at){let Mt=l.byId.get(l.byId.get(Ct).owner).body,Wt=Dt.findIndex((vt,Xt)=>Math.abs(vt-Mt.centre[Xt])>1e-6);for(let vt of[-1,1])for(let Xt of[-1,1])st.push(Dt.map((ht,D)=>D===Wt?ht:ht+Mt.size[D]/2*(D===(Wt+1)%3?vt:Xt)))}s.frame(ct,G,st)}lh.set(t,G=>{s.isolated&&s.restore(),s.section&&(c.selectedIndex=0,f()),s.show(l.bodies(G),!0),dt=void 0,t.select(G,"set");let rt=a.state.joints.find(at=>at.id===G[0])?.seat;if(rt){let{n:at,M5:ct,heel:st}=rt;At([at[0]||Math.sign(ct[0]-st[0]),at[1]||Math.sign(ct[1]-st[1]),-.55])}else At()});let dt;function kt(){let G=t.inspect(),rt=t.selection();if(a?.revision===G.revision&&dt?.length===rt.length&&dt.every((vt,Xt)=>vt===rt[Xt]))return;dt=[...rt],(!a||a.revision!==G.revision)&&(s.load(G,!a),a=G,l=jh(G),C=G.entities.filter(vt=>vt.kind==="hardware").map(vt=>vt.id),Y(),z.clear(),R.value="",x.clear(),A.clear(),_.clear(),p.clear(),r.replaceChildren(),X(l.tree),F(l.tree));let at;for(let[vt,Xt]of x){let ht=!!vt.entity&&rt.includes(vt.entity.id);Xt.setAttribute("aria-selected",String(ht)),vt.entity?.id===rt[0]&&!vt.link&&(at=vt)}if(at){R.value="";for(let vt=p.get(at);vt;vt=p.get(vt))A.add(vt);F(l.tree),x.get(at).scrollIntoView({block:"nearest"})}B(),V(rt);let ct=new Set(l.bodies(rt,!1)),st=l.bodies(rt),Ct=st.filter(vt=>!ct.has(vt));s.highlight(st,J(rt),Ct);let Dt=e(".summary");Dt.textContent=rt.length?rt.join(" \xB7 "):"Select a body in the model or tree.";let Mt=l.byId.get(rt[0]);if(Mt?.kind==="occurrence"){let vt=document.createElement("p");vt.textContent=`${ct.size} owned \xB7 ${Qs(Ct.length,"linked body","linked bodies")}`,Dt.append(vt)}let Wt=Mt?.body;if(Wt){let vt=document.createElement("p");if(a.state.joints.find(D=>D.id===l.byId.get(Wt.id)?.owner)?.seat&&(Wt.kind==="M5\xD710"||Wt.kind==="M8\xD716")){let D=Ce[Wt.kind==="M5\xD710"?"bolt-s":"bolt-l"].dim;vt.textContent=`${Wt.kind} \xB7 ${D.hex_AF} mm AF`,vt.append(document.createElement("br"),`Head symbol \xB7 \xD8${D.head_diameter} \xD7 ${D.head_height} mm`)}else vt.textContent=`${Wt.kind} \xB7 ${Wt.size.join(" \xD7 ")} mm`;let ht=l.users(Mt);ht.length&&vt.append(document.createElement("br"),`Owner: ${Mt.occurrence.slice(4)}`,document.createElement("br"),`Used by: ${ht.map(D=>D.slice(4)).join(", ")}`),Dt.append(vt)}}let mt=["Iso","Front","Right","Top"];for(let G of mt)o.append(_n(G,G,()=>s.frame([],G)));o.append(_n("Fit all","Fit all",()=>s.frame([])),_n("Frame selection","Frame  F",()=>At())),o.append(b,y,w,v);let Jt=document.createElement("select");Jt.setAttribute("aria-label","Display style");for(let G of["Shaded","Hidden line removed","Hidden line"])Jt.add(new Option(G,G));Jt.onchange=()=>s.display(Jt.value),o.append(Jt);let q=[],$=document.createElement("select");$.setAttribute("aria-label","Recall view"),$.add(new Option("Recall view","")),$.disabled=!0,$.onchange=()=>{if(!$.selectedIndex)return;let G=q[$.selectedIndex-1];Jt.value=G.style,c.selectedIndex=G.section?G.section.axis+1:0,d.setAttribute("aria-pressed",String(G.section?.flip??!1)),f(),G.section&&(u.value=h.value=String(G.section.offset)),s.recall(G),B(),$.selectedIndex=0},o.append(_n("Bookmark view","+ Bookmark",()=>{let G=s.bookmark();q.push(G);let rt=G.section?`${c.value} ${G.section.offset} mm`:t.selection()[0]??G.style;$.add(new Option(`${q.length} \xB7 ${rt}`)),$.disabled=!1}),$),n.onclick=G=>{if(G.defaultPrevented||n.closest("[data-draw-view]")&&!document.body.classList.contains("linked"))return;let rt=s.pick(G.offsetX,G.offsetY);t.select(rt?[rt]:[],qd(G))};function yt(G){if(!(G.defaultPrevented||G.isComposing||G.ctrlKey||G.altKey||G.metaKey||G.target.closest("input,textarea,select,[contenteditable]"))){if(G.key.toLowerCase()==="f"&&At(),G.key.toLowerCase()==="k"){let rt=l.byId.get(t.selection()[0]),at=l.byId.get(rt?.owner??"")?.body,ct=rt?.at&&at?rt.at.findIndex((st,Ct)=>Math.abs(st-at.centre[Ct])>1e-6):2;c.selectedIndex=c.selectedIndex?0:ct+1,f()}/^[0-3]$/.test(G.key)&&s.frame([],mt[Number(G.key)])}}i.addEventListener("keydown",yt);let Nt=t.subscribe(kt);return kt(),f(),()=>{Nt(),i.removeEventListener("keydown",yt),s.dispose(),ch.delete(t),lh.delete(t),i.replaceChildren(),i.classList.remove("inspection")}}function hh(i){let t=new Map(i.entities.map(d=>[d.id,d]));function e(d){if(d==="square")return[an];let h=t.get(d.split(":")[0]);return h.kind==="joint"?[h.id,h.owner,h.hostPort]:[h.id]}let s=i.issues.find(d=>d.code==="ORDER_BLOCKED")?Bc(i.design,i.pins):void 0,r=i.steps??(s?[...s.pending.values()]:[]),o=Kr(r,i.pins),a=s?$r(o,s.lifts):[],l=[...o,...a.filter(d=>d.kind==="lift")].map(d=>({...d,owners:[...new Set([...e(d.from),...e(d.to)])]})),c=a.map(d=>l.find(h=>h.from===d.from&&h.to===d.to&&h.kind===d.kind));return{actions:r,edges:l,witness:c}}function zx(i){let t=Gt.map(e=>[-1,1].map(n=>i.map(s=>({post:s,port:hs(s.id,e,n),station:n*(n>0?se(s,e):s.at[e])})).sort((s,r)=>r.station-s.station)));return(e,n)=>{let s=e.axis,r=n?e.at[s]:-se(e,s),o=t[s][n?1:0],a=0,l=o.length;for(;a<l;){let c=a+l>>>1;o[c].station>r+1e-7?a=c+1:l=c}for(let c=a;c<o.length;c++){let{post:d,port:h,station:u}=o[c];if(d!==e&&Gt.every(f=>f===s||se(e,f)>d.at[f]&&se(d,f)>e.at[f]))return{post:d,port:h,gap:r-u}}}}function Kd(i){let t=new Set(i.design.history.flat().flatMap(e=>"id"in e?[e.id]:[]));return(e,n)=>{let s=`J${e}_${n}`,r=s;for(let o=2;t.has(r);o++)r=`${s}_${o}`;return t.add(r),r}}function uh(i,t){let e=Kd(i),n=new Map(i.entities.map(a=>[a.id,a])),s=new Map(i.entities.filter(a=>a.kind==="joint").map(a=>[a.owner,a])),r=new Map(i.state.bars.map(a=>[a.id,a])),o=zx(i.state.bars);return t.map(a=>{let l=n.get(a),c=l?.kind==="end"&&r.get(l.owner),d={id:a,rail:l?.owner??"",end:a===Gi(l?.owner??"",0)?0:1,eligible:!1,choices:[]};function h(y,w,M=[]){return d.reason={code:y,message:w,ids:[a,...M]},d}if(!c)return h("MISSING_MEMBER","Unknown rail end");let u=s.get(a);if(u)return d.joint=u.id,d.hostPort=u.hostPort,d.post=n.get(u.hostPort).owner,h("END_OCCUPIED",`Assigned to ${u.id}`,[u.id]);let f=o(c,l.at[c.axis]===c.at[c.axis]);if(!f)return h("NO_CONTACT","No opposing face");let{post:m,gap:x}=f;d.post=m.id,d.hostPort=f.port;let A=c.width===20&&m.width===40?.010000001:1e-7;if(x>=A)return h("NO_CONTACT",`Gap: ${+x.toFixed(8)} mm`,[f.port]);if(Gt.some(y=>y!==c.axis&&(c.at[y]<m.at[y]-A||se(c,y)>se(m,y)+A)))return h("NO_CONTACT","Partial face coverage",[f.port]);let p=[_e,"large","small"].find(y=>be[y].rail===c.width&&be[y].post===m.width);if(!p||c.axis===m.axis)return h("WRONG_INTERFACE","No matching square-end interface",[f.port]);let _=e(c.id,d.end),b;for(let y of[1,-1])for(let w of["slide","hammer"]){if(p===_e&&(y!==-1||w!=="slide"))continue;let M={recipe:p,entry:w,side:y},C={op:"joint",id:_,rail:c.id,post:m.id,...M,provisional:!0};try{$s(cs(i.design,C),"transaction")}catch(v){if(!(v instanceof Zt))throw v;if(v.code!=="ORDER_BLOCKED"){b??=v;continue}}d.choices.push(M)}if(!d.choices.length&&b){if(b.code==="WRONG_OFFSET"){let y=Gt.find(M=>M!==c.axis&&M!==m.axis),w=l.at[y]-(m.at[y]+m.width/2);return h(b.code,`${"XYZ"[y]} offset ${+w.toFixed(5)} mm \xB7 flush requires \xB110 mm`,[f.port])}return h(b.code,b.message,b.ids)}return d.eligible=!0,d})}function $d(i,t){return i.choices.some(e=>e.recipe===t.recipe&&e.side===t.side&&e.entry===t.entry)}function tf(i){return i.length?i[0].choices.filter(t=>i.every(e=>$d(e,t))):[]}function ef(i,t,e){if(!t.length)throw new Zt("INVALID_REQUEST","Select at least one end");if(e.recipe==="mixed")throw new Zt("LEGACY_RECIPE","A/B is replay-only",[...t]);let n=new Set;for(let c of t){if(n.has(c))throw new Zt("END_OCCUPIED","End selected twice",[c]);n.add(c)}let s=uh(i,t).sort((c,d)=>c.rail<d.rail?-1:c.rail>d.rail?1:c.end-d.end);for(let c of s){if(c.reason)throw new Zt(c.reason.code,`${c.id}: ${c.reason.message}`,c.reason.ids);if(!$d(c,e))throw new Zt("WRONG_INTERFACE",`${c.id}: incompatible recipe, side or entry`,[c.id])}let r=Kd(i),{recipe:o,side:a,entry:l}=e;return{op:"transaction",baseRevision:i.revision,commands:s.map(({rail:c,post:d,end:h})=>({op:"joint",id:r(c,h),rail:c,post:d,end:h,recipe:o,side:a,entry:l,provisional:!0}))}}function Tt(i,t="",e=""){let n=document.createElement(i);return t&&(n.textContent=t),e&&(n.className=e),n}function Qe(i,t,e=""){let n=Tt("button",i,e);return n.type="button",n.onclick=()=>{n.isConnected&&t()},n}function $i(i,t){let e=Tt("div","","jb-line");return e.append(Tt("span",i),Tt("strong",t)),e}var Ke=i=>Tt("h3",i);function dh(i,t,e,n,s){let r=e==="order.unpin",o=Tt("div","","jb-pin"),a={op:"transaction",baseRevision:t.revision,commands:[{op:e,from:n,to:s}]},l=`${e}:${t.revision}:${n}:${s}`,c=i.run({op:"preview",requestId:l,transaction:a});if(!c.ok)return Tt("p",c.message,"jb-error");if(c.effect!=="preview"||c.revision!==t.revision||c.requestId!==l)return Tt("p","Drawing changed. Check order again.","jb-error");let d=Qe(r?"Remove order pin":"Add order pin",()=>{let u=i.run(a);u.ok||o.replaceChildren(Tt("p",u.message,"jb-error"))},"jb-primary"),h=c.outputEligibility.instructions?`${c.steps.length} actions`:"Would block instructions";return o.append(Tt("p",r?`After removal \xB7 ${h}`:h,c.outputEligibility.instructions?"jb-ok":"jb-error"),d),o}function nf(i,t,e,n,s,r){let o=Tt("section","","jb-strip"),{edges:a,actions:l,witness:c}=hh(e),d=e.issues.find(x=>x.code==="ORDER_BLOCKED");if(d){t.append(Tt("h2","Assembly order conflict"),Tt("p","Instructions blocked. The drawing can still be saved.","jb-error"));for(let p of c){let _=p.kind==="pin"?"User pin":p.kind==="lift"?"Same lift":"Required",b=p.kind==="lift"?"\u2194":"\u2192",y=Tt("div","","jb-edge");y.append(Ke(_),Tt("code",`${p.from} ${b} ${p.to}`),Tt("small",p.owners.join(" \xB7 "))),t.append(y)}t.append(Qe("Go to conflict",()=>i.focusIssue(d)));for(let p of c.filter(_=>_.kind==="pin"))t.append(dh(i,e,"order.unpin",p.from,p.to));c.some(p=>p.kind==="pin")||o.append(Ke("Required sequence"),Tt("p",d.message),Tt("p","Change the joint side, recipe or geometry to clear access.","jb-warn"));let x=c.find(p=>p.from.endsWith(":insert")),A=l.find(p=>p.id===x?.from);return A&&o.append(Ke("Required preload"),Tt("p",A.text),Tt("p","If already installed, revise disassembly and staging before proceeding.","jb-warn")),o}let h=s||(n?n.id+":insert":void 0),u=l.find(x=>x.id===h)??l[0];if(!u)return t.append(Tt("p",e.issues.find(x=>x.severity==="blocker")?.message??"No assembly actions.")),o;let f=l.indexOf(u);t.append(Ke(n?`${n.id} \xB7 ${n.rail} / ${n.post}`:"Assembly order"));let m=Tt("select");m.setAttribute("aria-label","Operation");for(let x of l)m.add(new Option(x.id));m.selectedIndex=f,m.onchange=()=>r(m.value),t.append(m,Tt("p",u.text));for(let x of["Before","After"]){let A=x==="Before",p=a.filter(b=>(A?b.to:b.from)===u.id),_=Tt("div","","jb-links");for(let b of p){let y=A?b.from:b.to;_.append(Qe(A?`${y} \u2192`:`\u2192 ${y}`,()=>r(y),"jb-link"))}t.append(Ke(`${x} \xB7 ${p.length}`),_)}for(let x of e.pins??[])t.append(Ke("User pin"),Tt("code",`${x.from} \u2192 ${x.to}`),dh(i,e,"order.unpin",x.from,x.to));if(l.length>1){let x=Tt("select");x.setAttribute("aria-label","Run first"),x.add(new Option("Select an action\u2026",""));for(let p of l)p.id!==u.id&&x.add(new Option(p.id));let A=Tt("div");x.onchange=()=>A.replaceChildren(...x.value?[dh(i,e,"order.pin",x.value,u.id)]:[]),t.append(Ke("New order pin"),Tt("code",`Run first \u2192 ${u.id}`),x,A)}if(e.steps){let x=Tt("div","","jb-stages");if(n)for(let[p,_]of[["Preloaded",n.id+":insert"],["Loosely mounted",n.id+":loose"],["Squared","square"],["Locked",n.id+":lock"],["Boards added",e.state.boards.at(-1)?.id+":panel"]]){if(!l.some(y=>y.id===_))continue;let b=Qe(p,()=>r(_));b.setAttribute("aria-pressed",String(u.id===_)),x.append(b)}let A=Tt("input");A.type="range",A.min="0",A.max=String(l.length-1),A.value=String(f),A.setAttribute("aria-label","Assembly action"),A.onchange=()=>r(l[Number(A.value)].id),o.append(Ke(`Action ${f+1} / ${l.length} \xB7 ${u.id}`),A,x)}return o}var fh=i=>`${i} end${i===1?"":"s"}`,ph=i=>i.recipe===_e?"U38 seat":i.recipe==="mixed"?"A/B offset":`${i.recipe==="small"?"20":"40"} mm corner`,sf=i=>Number(i.toFixed(5));function Vx(i,t){let e=i.state.bars.find(l=>l.id===t.rail),n=i.state.bars.find(l=>l.id===t.post),s=Fn(t,e,n),o=(t.seat?[...t.seat.M8].reverse():[s.postFix()]).map(l=>sf(l[n.axis]-n.at[n.axis])).join(" \u2192 "),a=sf(s.railFix()[e.axis]-e.at[e.axis]);return{fromBase:o,fromLow:a,hand:t.seat?(t.seat.sign>0?"+":"\u2212")+"10":t.recipe==="mixed"?s.hand:"0",face:`${t.start?"+":"\u2212"}${"XYZ"[e.axis]}`}}function rf(i,t,e,n){let s=Tt("section","","jb-strip");s.append(Ke(`${e?"Proposed":"Assigned"} \xB7 slot stations from low ends (mm)`));let r=Tt("table"),o=r.createTHead().insertRow();for(let l of["Joint","Host face","Offset","Post","Rail"])o.append(Tt("th",l));let a=r.createTBody();for(let l of t){let c=Vx(i,l),d=a.insertRow(),h=i.entities.find(f=>f.id===l.id).owner,u=Qe(l.id,()=>n.select([h],"set"),"jb-link");u.setAttribute("aria-label","Inspect "+h),d.insertCell().append(u);for(let f of[`${l.post}  ${c.face}`,c.hand,c.fromBase,`${l.rail}  ${c.fromLow}`])d.insertCell().textContent=f}return s.append(r),s}function of(i){let t=be[i.recipe],e=Tt("div","","jb-detail");e.append(Tt("h2",ph(i)),Tt("p",t.connects),$i("Position",i.recipe===_e?"Under rail":i.side===1?"Towards high end":"Towards low end"),$i("Entry",i.entry==="slide"?"End feed":"Drop in and turn"),Tt("p",t.cut),Ke(`Per end \xB7 ${t.consumes.length} items`)),i.recipe===_e?e.append($i("U38-v1","1 seat"),$i("M8\xD716","2 screws \xB7 2 sliders"),$i("M5\xD710","1 screw \xB7 1 hammer nut")):e.append(Tt("p",t.consumes.join(" \xB7 "))),e.append(Tt("p",i.recipe===_e?"Before seating: feed M8 sliders from the top, rib out, lower first. M5 from the high rail end, crossways, boss down.":t.entry[i.entry])),e.append(Tt("p","Fit unverified \xB7 load unrated","jb-warn"),Ke("Loose"));let n=Tt("ul");for(let s of t.loose)n.append(Tt("li",s));return e.append(n,Ke("Tightened"),Tt("p",t.tighten),Tt("p","Assumption: no motion after clamping.")),e}function Gx(i){return`${i.side===1?"High side":"Low side"} \xB7 ${i.entry==="slide"?"End feed":"Drop in and turn"}`}function Hx(i,t,e){let n=new Map(i.entities.map(r=>[r.id,r])),s=new Set;for(let r of e){let o=n.get(r);if(o?.kind==="hardware"&&(o=n.get(o.owner)),o?.kind==="joint")s.add(o.owner);else if(o?.kind==="end")s.add(o.id);else if(o?.kind==="bar"){let a=t.filter(c=>c.rail===o.id&&c.hostPort),l=a.filter(c=>!c.joint);for(let c of l.length?l:a)s.add(c.id)}}return t.filter(r=>s.has(r.id))}function Wx(i,t,e,n){t.append(Tt("h2","No common recipe"));for(let o of e.filter(a=>a.reason)){let a=o.reason,l=Tt("p",`${o.id} \xB7 ${a.message}`,"jb-error"),c=new Set(n.entities.map(h=>h.id)),d=[o.id,...a.ids.filter(h=>h!==o.id&&c.has(h))];t.append(l,Qe(`Go to ${o.id}`,()=>i.focusIssue({severity:"blocker",code:a.code,message:a.message,ids:d})))}let s=new Map;for(let o of e){if(!o.eligible)continue;let a=JSON.stringify(o.choices),l=s.get(a)??[];l.push(o),s.set(a,l)}for(let o of s.values()){let a=o[0].choices[0];t.append(Qe(`Select compatible \xB7 ${ph(a)} (${o.length})`,()=>i.select(o.map(l=>l.id),"set")),Tt("code",o.map(l=>l.id).join(" \xB7 ")))}let r=Tt("button",`Apply to ${fh(e.length)}`,"jb-disabled");r.disabled=!0,t.append(r)}function Xx(i,t,e,n,s,r){let o=ef(e,n.map(l=>l.id),s),a=i.run({op:"preview",transaction:o,requestId:r});if(a.ok&&a.effect==="preview"&&a.revision===e.revision&&a.requestId===r){let l=new Set(a.delta.added),c=a.state.joints.filter(m=>l.has(m.id)),d=a.entities.filter(m=>m.body&&l.has(m.id)).length,h=rf(a,c,!0,i),u=Qe(`Apply to ${fh(n.length)}`,()=>{let m=i.run(o);m.ok||t.prepend(Tt("p",m.message,"jb-error"))},"jb-primary"),f=a.issues.find(m=>m.severity==="blocker");return f&&t.append(Tt("p",`Would block instructions \xB7 ${f.message}`,"jb-error")),t.append(of(s),Tt("div",`+${d} physical items added${a.steps?` \xB7 ${a.steps.length} actions total`:""}`,"jb-total"),u),h}else if(!a.ok){t.append(Tt("p",a.message,"jb-error"));for(let c of o.commands){if(c.op!=="joint"||!a.ids.some(h=>h===c.id||h.startsWith(c.id+":")))continue;let d=n.find(h=>h.rail===c.rail&&h.end===c.end);t.append(Qe(`Go to ${d.id}`,()=>i.focusIssue({severity:"blocker",code:a.code,message:a.message,ids:[d.id,d.hostPort]})))}let l=Tt("button",`Apply to ${fh(n.length)}`,"jb-disabled");l.disabled=!0,t.append(l)}return Tt("section","","jb-strip")}function af(i,t,e){i.classList.add("joint-bench");let n=0,s=!1,r="",o=0,a="",l,c=[],d=new Map;function h(){for(let x of d.values())x.remove();d.clear()}function u(){if(!e||!d.size)return;let{clientWidth:x,clientHeight:A}=e.stage,p=[];for(let[_,b]of d){let y=e.locate(_);if(b.hidden=!0,!(!y||y.x<0||y.x>x||y.y<0||y.y>A))for(let[w,M]of[[0,0],[18,-30],[-18,30],[18,30],[-18,-30],[40,0],[-40,0],[0,-62],[0,62]]){let C=y.x+w,v=y.y+M;if(!(C<12||C>x-12||v<12||v>A-12||p.some(E=>Math.hypot(E.x-C,E.y-v)<29))){p.push({x:C,y:v}),b.hidden=!1,b.style.left=C+"px",b.style.top=v+"px",b.style.setProperty("--stem",Math.max(0,Math.hypot(w,M)-11)+"px"),b.style.setProperty("--angle",Math.atan2(-M,-w)+"rad");break}}}}function f(){let x=t.inspect(),A=JSON.stringify([x.revision,t.selection()]);a!==A&&(o=0,r=""),a=A,l!==x.revision&&(c=uh(x,x.entities.filter(V=>V.kind==="end").map(V=>V.id)),l=x.revision),h();let p=Hx(x,c,t.selection()),_=new Set(p.map(V=>V.id)),b=Tt("section","","jb-ends"),y=Tt("aside","","jb-panel"),w=Tt("section","","jb-strip"),M=c.filter(V=>!V.joint&&V.hostPort),C=Qe(`Select open ends \xB7 ${M.length}`,()=>t.select(M.map(V=>V.id),"set"));C.disabled=!M.length,b.append(Ke("Rail ends"),C);let v=Tt("div","","jb-list"),E=[...M,...c.filter(V=>V.joint),...c.filter(V=>!V.hostPort)];for(let V of E){let J=Tt("label","","jb-row"),At=Tt("input");if(At.type="checkbox",At.checked=_.has(V.id),At.setAttribute("aria-label",V.id),At.onchange=()=>t.select(At.checked?[..._,V.id]:[..._].filter(dt=>dt!==V.id),"set"),J.append(At,Tt("code",V.id),Tt("span",V.hostPort?.replace(":face:"," ")??"Free")),e&&!s&&(_.has(V.id)||V.hostPort&&!V.joint)){let dt=Qe("",()=>At.click());dt.dataset.endMarker=V.id,dt.title=V.id,dt.setAttribute("aria-label","Toggle "+V.id),dt.setAttribute("aria-pressed",String(At.checked)),dt.onpointerdown=kt=>kt.stopPropagation(),dt.onpointerenter=()=>{J.classList.add("hot"),J.scrollIntoView({block:"nearest"})},dt.onpointerleave=()=>J.classList.remove("hot"),J.onpointerenter=At.onfocus=()=>dt.classList.add("hot"),J.onpointerleave=At.onblur=()=>dt.classList.remove("hot"),d.set(V.id,dt),e.stage.append(dt)}v.append(J)}u(),b.append(v);let B=p.flatMap(V=>x.state.joints.filter(J=>J.id===V.joint)),R=Tt("div","","jb-tabs"),I=Qe("Joint recipe",()=>{s=!1,!p.length&&M.length?t.select(M.map(V=>V.id),"set"):f()}),z=Qe("Check order",()=>{s=!0,f()});I.setAttribute("aria-pressed",String(!s)),z.setAttribute("aria-pressed",String(s)),I.setAttribute("aria-keyshortcuts","J"),z.setAttribute("aria-keyshortcuts","O"),R.append(I,z),y.append(R);let L=x.issues.find(V=>V.code==="ORDER_BLOCKED");!s&&L&&y.append(Qe("Instructions blocked \xB7 Go to conflict",()=>{s=!0,t.focusIssue(L)},"jb-error"));let F=tf(p),X=F[o];if(s)w=nf(t,y,x,B[0],r,V=>{r=V,f()});else if(X){if(F.length>1){let V=Tt("select");V.setAttribute("aria-label","Side and entry");for(let J of F)V.add(new Option(Gx(J)));V.selectedIndex=o,V.onchange=()=>{o=V.selectedIndex,f()},y.append(V)}w=Xx(t,y,x,p,X,`bench:${++n}`)}else if(B.length&&B.length===p.length){w=rf(x,B,!1,t);let V=B[0];B.every(J=>J.recipe===V.recipe&&J.side===V.side&&J.entry===V.entry)?y.append(of(V)):y.append(Tt("h2","Mixed"),...B.map(J=>$i(J.id,ph(J))))}else p.length?Wx(t,y,p,x):y.append(Tt("p","Select a rail end."));let W=document.activeElement,tt=W&&i.contains(W)?W.getAttribute("aria-label"):null;i.replaceChildren(b,y,w);let Y=tt&&Array.from(i.querySelectorAll("[aria-label]")).find(V=>V.getAttribute("aria-label")===tt);Y?Y.focus():v.querySelector("input:checked")?.closest("label")?.scrollIntoView({block:"center"})}let m=t.subscribe(()=>{JSON.stringify([t.inspect().revision,t.selection()])===a?u():f()});return f(),()=>{m(),h(),i.replaceChildren(),i.classList.remove("joint-bench")}}function cf(i){let t=[["revision","status","group","catalogue_item","kind","quantity","ids","width_mm","net_mm","stick","stock_mm","kerf_mm","stick_offcut_mm","x_mm","y_mm","z_mm"]],e=[i.revision,i.provisional?"Provisional":""];for(let s of i.profiles)t.push([...e,"profile",s.catalogueItem,"",1,s.id,s.width,s.length,s.stick,i.stockLength,i.kerf,i.stock[s.stick-1].offcut,"","",""]);for(let s of i.hardware)t.push([...e,"hardware",s.catalogueItem??"Unresolved",s.kind,s.ids.length,s.ids.join(" "),"","","","","","","","",""]);for(let s of i.panels)t.push([...e,"panel","",s.kind,1,s.id,"","","","","","",...s.size]);let n=s=>`"${String(s).replaceAll('"','""')}"`;return t.map(s=>s.map(n).join(",")+`\r
`).join("")}function Se(i,t=""){let e=document.createElement(i);return e.textContent=t,e}function uc(i,t,e){let n=Se("table");n.createCaption().textContent=t;let s=n.createTHead().insertRow();for(let o of e)s.append(Se("th",o));let r=n.createTBody();return i.append(n),(...o)=>{let a=r.insertRow();for(let l of o)a.insertCell().append(typeof l=="number"?String(l):l);return a}}function lf(i,t){let e=Se("article");e.className="bom";let n=Se("div");n.className="bom-heading";let s=Se("h1","Bill of materials"),r=Se("div");r.className="bom-stamp",t&&r.append(Se("strong",t)),r.append(Se("span",`Revision ${i.revision}`)),i.provisional&&r.append(Se("b","Provisional")),n.append(s,r),e.append(n),i.provisional&&e.append(Se("p","Layout only. Verify stock and fit before ordering. Load rating unknown."));let o=Se("div");o.className="bom-columns";let a=Se("section"),l=Se("section");o.append(a,l),e.append(o);let c=uc(a,"Profile stock",["Catalogue item","Section (mm)","Length (mm)","Sticks"]);for(let x of new Set(i.profiles.map(A=>A.width)))c(i.profiles.find(A=>A.width===x).catalogueItem,`${x} \xD7 ${x}`,i.stockLength,i.stock.filter(A=>A.width===x).length);if(i.hardware.length){let x=i.hardware.reduce((b,y)=>b+y.ids.length,0),A=i.hardware.reduce((b,y)=>b+(y.catalogueItem?0:y.ids.length),0),p=`Hardware \xB7 ${x}`+(A?` \xB7 ${A} unresolved`:""),_=uc(a,p,["Catalogue item","Fitting","Qty"]);for(let b of i.hardware){let y=_(b.catalogueItem??"Unresolved",b.kind,b.ids.length);b.catalogueItem===null&&(y.className="bom-unknown")}}if(i.panels.length){let x=uc(a,`Panels \xB7 ${i.panels.length}`,["Material","X \xD7 Y \xD7 Z (mm)","IDs","Qty"]),A=new Map;for(let p of i.panels){let _=JSON.stringify([p.kind,p.size]);A.has(_)||A.set(_,[]),A.get(_).push(p)}for(let p of A.values()){let _=Se("div");for(let w of p)_.append(Se("code",w.id)," ");let{kind:b,size:y}=p[0];x(b.replace(" "+y.join("x"),""),y.join(" \xD7 "),_,p.length)}}let d=i.profiles.length,h=i.stock.length,u=`${d} ${d===1?"piece":"pieces"} \xB7 ${h} ${h===1?"stick":"sticks"}`,f=uc(l,u,["Stick","Section","ID / net cut (mm)","Offcut (mm)"]),m=Se("small",`${i.stockLength} mm stock \xB7 ${i.kerf} mm kerf`);l.querySelector("caption").append(m);for(let[x,A]of i.stock.entries()){let p=Se("div");p.className="bom-pieces";for(let _ of A.pieces){let b=Se("span");b.append(Se("code",_.id)," ",Se("strong",String(_.length))),p.append(b)}f(x+1,`${A.width} \xD7 ${A.width}`,p,A.offcut)}if(i.hardware.length){let x=Se("section");x.className="bom-register",x.append(Se("h2","Hardware IDs"));for(let A of i.hardware){let p=Se("div"),_=[A.catalogueItem??"Unresolved",A.kind].filter((b,y,w)=>w.indexOf(b)===y);p.append(Se("h3",`${_.join(" \xB7 ")}  /  ${A.ids.length}`));for(let b of A.ids)p.append(Se("code",b)," ");x.append(p)}e.append(x)}return e}function hf(i,t,{drawing:e="",baseRevision:n=t.inspect().revision}={}){let s=()=>t.run({op:"bom export",baseRevision:n}),r=s(),o=new AbortController,{signal:a}=o,l=()=>{o.abort(),i.replaceChildren()};function c(_,b){o.abort();let y=document.createElement("p");y.className="bom-error",y.role="alert",y.textContent=`${_} \xB7 ${b}`,i.replaceChildren(y)}if(!r.ok||!r.bom)return r.ok?c("INTERNAL_ERROR","No bill returned"):c(r.code,r.message),l;let{bom:d}=r,h=lf(d,e),u=()=>c("STALE_REVISION","Drawing changed. Run bom export again.");function f(){if(a.aborted)return!1;let _=s();return _.ok?JSON.stringify(_.bom)!==JSON.stringify(d)&&u():c(_.code,_.message),!a.aborted}let m=document.createElement("div");m.className="bom-actions";let x=document.createElement("button");x.type="button",x.textContent="Download CSV",x.onclick=()=>{if(!f())return;let _=document.createElement("a");_.href=URL.createObjectURL(new Blob([cf(d)],{type:"text/csv;charset=utf-8"})),_.download=`bom-r${d.revision}.csv`,_.click(),setTimeout(()=>URL.revokeObjectURL(_.href),3e4)};let A=document.createElement("button");A.type="button",A.textContent="Print BOM",A.onclick=()=>{f()&&window.print()},m.append(x,A),h.firstElementChild.append(m),i.replaceChildren(h),window.addEventListener("beforeprint",f,{signal:a});let p=t.subscribe(()=>{t.inspect().revision!==n&&u()});return a.addEventListener("abort",p,{once:!0}),l}var Ah=()=>location.origin+location.pathname;async function uf(i){let t=await crypto.subtle.digest("SHA-256",i);return Array.from(new Uint8Array(t),e=>e.toString(16).padStart(2,"0")).join("")}function df(i){let t=n=>n.reduce((s,r)=>s+(Array.isArray(r)?r.length:1),0);if(i?.version!==1&&i?.version!==2)throw Error("Unsupported drawing version");if((i.version===1?t(i.history):t(i.base.history)+i.history.reduce((n,s)=>n+s.commands.length,0))>256||i.version===2&&i.history.length>128)throw Error("Long history. Use a design file instead.");return i.version===1?0:i.revision}async function ff(i){let t=df(i),e=new TextEncoder().encode(JSON.stringify(i));if(e.length>65536)throw Error("Drawing exceeds 64 KiB. Use a file instead.");let n=btoa(Array.from(e,s=>String.fromCharCode(s)).join("")).replaceAll("+","-").replaceAll("/","_");return`${Ah()}#design=${n}&r=${t}&sha256=${await uf(e)}`}async function mh(i){if(i.length>9e4||!i.startsWith(Ah()+"#design="))throw Error("Use a drawing link from this editor.");let t=/^#design=([A-Za-z0-9_-]+={0,2})&r=(\d+)&sha256=([\da-f]{64})$/.exec(i.slice(Ah().length));if(!t)throw Error("Incomplete drawing link.");let e=Uint8Array.from(atob(t[1].replaceAll("-","+").replaceAll("_","/")),s=>s.charCodeAt(0));if(e.length>65536||await uf(e)!==t[3])throw Error("Drawing checksum mismatch.");let n=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(e));if(String(df(n))!==t[2])throw Error("Drawing revision mismatch.");return n}var ke=i=>Gt.map(i),Ys=(i,t)=>ke(e=>i[e]-t[e]),ts=(i,t)=>Gt.reduce((e,n)=>e+i[n]*t[n],0),li=(i,t)=>Math.hypot(i.x-t.x,i.y-t.y),ci=(i,t,e)=>ke(n=>t===n?e:i[n]),Af=i=>ci([0,0,0],i,1),es=(i,t)=>Number((Math.round(i/t)*t).toFixed(9))||0;function gh(i,t,e){let{direction:n,origin:s}=i;if(Math.abs(n[t])<1e-8)return;let r=(e-s[t])/n[t];if(r>=0)return ke(o=>o===t?e:s[o]+r*n[o])}function dc({origin:i,direction:t},e,n){let s=Ys(i,e),r=ts(t,n),o=ts(n,n)-r*r;if(o>1e-4*ts(n,n))return(ts(s,n)-ts(s,t)*r)/o}var pf={End:0,Midpoint:1,"Face centre":2,Slot:3,Face:4,"Guide end":0,Intersection:2,Guide:5};function Qx(i,t,e,{held:n,through:s=!1,step:r=1,guides:o=[]}={}){let a=[],l=t.ray(e.x,e.y);function c(d,h,u,f,m,x,A=u,p){let _=t.project(u);if(!_)return;let b=li(t.project(A)??_,e),y=d+":"+h;b<=f+(y===n?3:0)&&(d==="Guide"||d==="Guide end"||d==="Intersection"||t.pickable(h,u,s))&&a.push({kind:d,id:h,key:y,at:u,depth:_.depth,distance:b,normal:m,station:x,side:p})}for(let d of i.entities)d.kind==="end"&&d.at&&c("End",d.id,d.at,10);for(let d of i.state.bars){let h=ke(u=>(d.at[u]+se(d,u))/2);c("Midpoint",d.id,h,10);for(let u of Gt)for(let f of[-1,1]){let m=hs(d.id,u,f),x=f===1?se(d,u):d.at[u],A=ci(h,u,x);if(c("Face centre",m,A,6,u,void 0,A,f),u!==d.axis){let _=dc(l,A,Af(d.axis));if(_!==void 0){let b=Math.min(se(d,d.axis),Math.max(d.at[d.axis],es(A[d.axis]+_,r))),y=Math.min(se(d,d.axis),Math.max(d.at[d.axis],A[d.axis]+_));c("Slot",m,ci(A,d.axis,b),7,u,b-d.at[d.axis],ci(A,d.axis,y),f)}}let p=gh(l,u,x);if(p&&Gt.every(_=>p[_]>=d.at[_]-1e-8&&p[_]<=se(d,_)+1e-8)){let _=ke(b=>b===u?x:Math.min(se(d,b),Math.max(d.at[b],es(p[b],r))));c("Face",m,_,Math.max(1,li(e,t.project(_)??e)),u,void 0,_,f)}}}for(let[d,[h,u]]of o.entries()){let f="G"+(d+1),m=Ys(u,h),x=dc(l,h,m);if(c("Guide end",f+":start",h,10),c("Guide end",f+":end",u,10),x===void 0||x<0||x>1)continue;let A=Math.max(...m.map(Math.abs)),p=Math.min(1,es(x*A,r)/A);c("Guide",f,ke(_=>es(h[_]+p*m[_],1e-9)),7);for(let _=0;_<d;_++){let[b,y]=o[_],w=Ys(y,b),M=Math.hypot(...w);if(!M)continue;let C=dc({origin:b,direction:ke(R=>w[R]/M)},h,m);if(C===void 0||C<0||C>1)continue;let v=ke(R=>h[R]+m[R]*C),E=Ys(v,b),B=ts(E,w)/ts(w,w);B>=0&&B<=1&&Math.hypot(...ke(R=>E[R]-B*w[R]))<1e-7&&c("Intersection",`G${_+1} \xD7 ${f}`,ke(R=>es(v[R],1e-9)),10)}}return a.sort((d,h)=>pf[d.kind]-pf[h.kind]||+(h.key===n)-+(d.key===n)||Math.floor(d.distance/2)-Math.floor(h.distance/2)||d.depth-h.depth||d.distance-h.distance||d.id.localeCompare(h.id))}function xh(i,t){return Gt.flatMap(e=>{let[n,s]=Gt.filter(r=>r!==e);return[-1,1].map(r=>{let o=i[e]+r*t[e]/2,a=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([l,c])=>ke(d=>d===e?o:i[d]+t[d]/2*(d===n?l:c)));return{normal:e,level:o,corners:a,sign:r}})})}function jx(i,t,e){for(let n of["x","y"])for(let s of[-1,1]){let r=Math.max(s*t[n],s*e[n]),o=[];for(let[a,l]of i.entries()){let c=i.at(a-1),d=s*l[n]-r,h=s*c[n]-r;if(d>0!=h>0){let u=d/(d-h);o.push({x:l.x+u*(c.x-l.x),y:l.y+u*(c.y-l.y)})}d<=0&&o.push(l)}i=o}return i}function _h(i,t,e,n,{through:s=!1,ends:r=!1}){let o=l=>!!l&&(l.x-e.x)*(l.x-n.x)<=0&&(l.y-e.y)*(l.y-n.y)<=0,a=[];for(let{id:l,kind:c,at:d,body:h}of i.entities){if(r){c==="end"&&d&&o(t.project(d))&&t.pickable(l,d,s)&&a.push(l);continue}if(!h)continue;let u=xh(h.centre,h.size);if(!(e.x<=n.x&&!u.every(f=>f.corners.every(m=>o(t.project(m))))))for(let{corners:f,normal:m,level:x}of u){let A=f.map(b=>t.project(b));if(A.some(b=>!b))continue;let p=jx(A,e,n);if(!p.length)continue;if([p.reduce((b,y)=>({x:b.x+y.x/p.length,y:b.y+y.y/p.length}),{x:0,y:0}),...p].some(b=>{let y=gh(t.ray(b.x,b.y),m,x);return y&&t.pickable(l,y,s)})){a.push(l);break}}}return a}function mf(i,t,e,n){let{start:s,lock:r,exclude:o,step:a=10,suspend:l,cycle:c=0,free:d}=n,h=l?[]:Qx(i,t,e,n),u=h.findIndex(b=>b.key===n.choice),f=h.length?((Math.max(0,u)+c)%h.length+h.length)%h.length:0,m=h[f],x=t.ray(e.x,e.y),A,p;if(!s||d&&r===void 0){let b=n.planeAxis??Gt.reduce((w,M)=>Math.abs(x.direction[M])>Math.abs(x.direction[w])?M:w,2),y=gh(x,b,s?.[b]??0);A=m?.at??(y&&ke(w=>b===w?y[w]:es(y[w],a)))}else{let b=1/0;for(let y of Gt){if(y===o||r!==void 0&&y!==r)continue;let w=dc(x,s,Af(y));if(w===void 0)continue;let M=t.project(ci(s,y,s[y]+w));if(!M)continue;let C=li(M,e);C>=b||(b=C,p=y,A=ci(s,y,m?.at[y]??s[y]+es(w,a)))}}let _=s&&A&&p!==void 0&&A[p]<s[p]?-1:1;return{at:A,axis:p??r,sign:_,target:m,index:f,count:h.length}}function Yx(i,t,e){let n=0,s=1/0;for(let r of Gt){let o=t[r]-i.origin[r],a=e[r]/2,l=i.direction[r];if(Math.abs(l)<1e-9){if(Math.abs(o)>a+1e-8)return;continue}let c=(o-a)/l,d=(o+a)/l;if(n=Math.max(n,Math.min(c,d)),s=Math.min(s,Math.max(c,d)),n>s)return}return ke(r=>i.origin[r]+n*i.direction[r])}function yh(i,t,e,{through:n=!1,ends:s=!1}){if(t.pick&&!n&&!s){let a=t.pick(e.x,e.y);return a?[a]:[]}let r=t.ray(e.x,e.y),o=[];for(let{id:a,kind:l,at:c,body:d}of i.entities){let h=s?l==="end"?c:void 0:d&&Yx(r,d.centre,d.size);if(!h)continue;let u=t.project(h);if(!u)continue;let f=s?li(e,u):0;f<=10&&t.pickable(a,h,n)&&o.push({id:a,depth:u.depth,distance:f})}return o.sort((a,l)=>a.distance-l.distance||a.depth-l.depth||a.id.localeCompare(l.id)).map(a=>a.id)}function gf(i,t,e){let n=t.getContext("2d"),s="#115bc1";function r(){let h=i.clientWidth,u=i.clientHeight,f=devicePixelRatio;(t.width!==h*f||t.height!==u*f)&&(t.width=h*f,t.height=u*f),n.setTransform(f,0,0,f,0,0),n.clearRect(0,0,h,u),n.lineWidth=1.5,n.strokeStyle=s,n.fillStyle="white",n.font="bold 13px monospace"}function o(h,u){let f=e.project(h);f&&(n.save(),n.translate(f.x,f.y),n.beginPath(),u==="Midpoint"?(n.moveTo(0,-7),n.lineTo(7,5),n.lineTo(-7,5),n.closePath()):u==="Slot"?(n.rotate(Math.PI/4),n.rect(-5,-5,10,10)):u==="Face"||u==="Face centre"?(n.rect(-8,-4,16,8),n.fillStyle="#9dd3ff"):u==="End"?n.rect(-5,-5,10,10):n.arc(0,0,5,0,2*Math.PI),n.fill(),n.stroke(),n.restore())}function a(h,u){n.save();let f=n.measureText(u).width+18,m=Math.max(0,Math.min(i.clientWidth-f,h.x-f/2)),x=Math.max(0,Math.min(i.clientHeight-26,h.y-45));n.fillStyle=s,n.fillRect(m,x,f,26),n.fillStyle="white",n.fillText(u,m+9,x+17),n.restore()}function l(h,u,f){let m=An(h),x=e.project(u),A=e.project(f);if(!x||!A)return;n.save(),n.fillStyle="rgba(57,136,250,.16)",n.setLineDash([5,3]);for(let{corners:_}of xh(ke(b=>h.at[b]+m[b]/2),m)){let b=_.map(y=>e.project(y));if(!b.some(y=>!y)){n.beginPath();for(let y of b)n.lineTo(y.x,y.y);n.closePath(),n.fill(),n.stroke()}}n.setLineDash([]);let p=Math.hypot(A.x-x.x,A.y-x.y);p>60&&(n.save(),n.translate(A.x,A.y),n.rotate(Math.atan2(A.y-x.y,A.x-x.x)),n.strokeStyle="#906020",n.beginPath(),n.moveTo(12-p,0),n.lineTo(-25,0),n.moveTo(-32,-4),n.lineTo(-25,0),n.lineTo(-32,4),n.stroke(),n.restore()),a({x:(x.x+A.x)/2,y:(x.y+A.y)/2},`${f[h.axis]<u[h.axis]?"\u2212":"+"}${"XYZ"[h.axis]}  ${h.length} mm`),n.restore()}function c(h,u){n.save(),h.x>u.x&&n.setLineDash([7,4]),n.fillStyle=h.x>u.x?"#17846b1a":"#1f5fd11c",n.strokeStyle=h.x>u.x?"#00715f":s,n.fillRect(h.x,h.y,u.x-h.x,u.y-h.y),n.strokeRect(h.x,h.y,u.x-h.x,u.y-h.y),n.restore()}function d(h,u,f){let m=e.project(h),x=e.project(u);!m||!x||(n.save(),n.beginPath(),n.moveTo(m.x,m.y),n.lineTo(x.x,x.y),f||(n.setLineDash([9,4,2,4]),n.strokeStyle="#846227"),n.stroke(),f&&a({x:(m.x+x.x)/2,y:(m.y+x.y)/2},f),n.restore())}return{clear:r,point:o,proposal:l,windowBox:c,line:d}}function qx({id:i,baseRevision:t,occurrence:e,width:n,start:s,end:r,anchor:o,offsets:a}){let l=Gt.filter(x=>s[x]!==r[x]);if(l.length!==1)throw Error("Pick two distinct points on one axis");let c=l[0],d=r[c]>s[c]?1:-1,[h,u]=a,f=Yn(Math.abs(r[c]-s[c])-h-u);if(!(f>0))throw Error("Net cut must be positive");On(f);let m=[...s];return m[c]=Yn(d===1?s[c]+h:r[c]+u),Gt.filter(x=>x!==c).forEach((x,A)=>m[x]-=n*o[A]),{op:"transaction",baseRevision:t,commands:[{op:"bar",id:i,axis:c,at:m,length:f,width:n,direction:d,occurrence:e}]}}var Yn=i=>Number(i.toFixed(9));function xf(i,t){let e=i.trim(),n=/^([+-]?(?:\d+\.?\d*|\.\d+))\s*(mm|m)?$/i.exec(e);if(n){let r=n[2]?.toLowerCase()==="m";if((n[1].split(".")[1]??"").replace(/0+$/,"").length>(r?4:1))throw Error("Use 0.1 mm increments");let o=Yn(Number(n[1])*(r?1e3:1));return On(o),o}let s=e.startsWith("@")&&t;if(s||e.startsWith("[")&&e.endsWith("]")){let r=e.slice(1,s?void 0:-1).split(",").map(o=>o.trim());if(r.length===3&&r.every(o=>/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(o)&&Number.isFinite(+o)))return r.map((o,a)=>Yn(+o+(s?s[a]:0)))}throw Error("Enter a length in mm or m, or a point [x,y,z]")}var fc=["low","centre","high"],_f={select:["Select","V"],bar:["Draw bar","B"],guide:["Construction","L"],measure:["Measure","I"]},ns="XYZ";function yf(i,t,e,n=()=>!1){let s=i.querySelector("[data-draw-view]"),r=s.getAttribute("tabindex");s.tabIndex=0,i.classList.add("pd");let o=new AbortController,a={signal:o.signal},l=document.createElement("nav"),c=document.createElement("aside"),d=document.createElement("footer");l.innerHTML=`<button data-action="undo">Undo</button><button data-action="redo">Redo</button>
 ${Object.entries(_f).map(([g,[T,O]])=>`<button data-tool="${g}">${T}<kbd>${O}</kbd></button>`).join("")}<button data-action="through">Through</button>`,c.innerHTML=`<section><h2></h2><span data-phase></span></section>
 <section data-filter><div class="row"><button data-filter="body">Bodies</button><button data-filter="ends">Ends</button></div>
 <output data-selection></output><span class="muted">Shift adds \xB7 Ctrl / \u2318 toggles<br>\u2192 Window \xB7 \u2190 Crossing</span></section>
 <section data-profile>
 <div class="row"><button data-width="20">20 \xD7 20</button><button data-width="40">40 \xD7 40</button><button data-action="continue">Continue</button></div>
 <div class="row"><div class="cross">${[2,1,0].map(g=>fc.map((T,O)=>`<button data-anchor="${O/2},${g/2}" aria-label="Anchor ${T}, ${fc[g]}" title="${T}, ${fc[g]}"></button>`).join("")).join("")}</div>
 <div>Section anchor<br><output data-datum></output></div></div></section>
 <section data-stroke>
 <div class="row">Axis ${Gt.map(g=>`<button data-axis="${g}">${ns[g]}</button>`).join("")}<span data-lock></span></div>
 <label><span data-label></span><input data-value autocomplete="off" spellcheck="false"></label>
 <div data-cut><label>Start offset<input data-start value="0" inputmode="decimal"></label>
 <label>End offset<input data-end value="0" inputmode="decimal"></label>
 <div class="row">Net cut <output data-net></output></div></div>
 <output data-centres></output>
 <output data-measure></output>
 <div data-conflict><output data-gap></output><div class="row"><button data-action="keep">Keep length</button><button data-action="follow">Follow face</button></div></div>
 <button class="primary" data-action="accept">Accept \xB7 Enter</button></section><section data-datums><output data-first></output><output data-pick></output></section><section data-construction><span data-guides></span><button data-action="clear">Clear guides</button></section><section role="alert"></section>`,d.innerHTML='<span class="muted">Wheel zoom \xB7 Middle pan \xB7 Shift + middle orbit</span><span data-last></span><details hidden><summary>Transaction</summary><pre data-echo></pre></details>',l.className="tools",c.className="draw-panel",d.className="draw-status",i.append(l,c,d);let h=g=>c.querySelector(g)??l.querySelector(g)??d.querySelector(g),u=i.querySelector("[data-value]"),f=Array.from(c.querySelectorAll("[data-start],[data-end]")),m=h("[role=alert]"),x="select",A,p,_=[],b=[],y,w=!1,M=!1,C=!1,v=!1,E,B=!1,R=!1,I=0,z=!1,L,F=!1,X,W,tt=0,Y="bar",V=t.inspect(),J=!1,At=20,dt=[.5,.5],kt,mt,Jt=document.createElement("canvas");Jt.className="ink",s.append(Jt);let q=gf(s,Jt,t),$=document.createElement("output");$.dataset.snap="",s.append($);function yt(){C=!1,v=!1,w=!1,y=void 0,E=void 0,I=0,L=void 0,z=!1,X=void 0,W=void 0,tt=0,f.forEach(g=>g.value="0"),mt=void 0,kt=void 0,A=void 0,u.value="",p=void 0,m.textContent=""}function Nt(g){yt(),x=g,e?.(x),g!=="select"&&(Y=g),st(),s.focus()}function G(g,T=!1){C=!1,T?(L=L===g?void 0:g,p=void 0,z=!1):(L=void 0,p!==g?(p=g,z=!1):z?(p=void 0,z=!1):z=!0),s.focus(),st()}function rt(){M=!1,Nt(A||u.value?x:"select")}function at(){if(y)return y.at;let g=u.value.trim()?xf(u.value,A?.at):void 0;if(g===void 0)return mt?.at;if(typeof g!="number")return g;let T=p??mt?.axis??A?.target?.normal;if(!A||T===void 0)throw Error("Pick a start and direction");if(g<=0)throw Error("Length must be positive");let O=A.target?.normal===T?A.target.side:void 0,H=mt?.at&&mt.at[T]!==A.at[T]?mt.sign:O??1;return ci(A.at,T,Yn(A.at[T]+H*g))}function ct(g){if(Gt.some(nt=>g[nt]!==A.at[nt]&&(nt===L||p!==void 0&&nt!==p)))throw Error("Point conflicts with the axis lock");let T=f.map(nt=>{let ut=xf(nt.value);if(typeof ut!="number")throw Error("Enter an offset in mm");return ut}),O=new Set(V.design.history.flat().flatMap(nt=>"id"in nt?[nt.id]:[])),H=1;for(;O.has("R"+H);)H++;return qx({baseRevision:A.revision,id:"R"+H,occurrence:an,width:At,start:A.at,end:g,anchor:dt,offsets:T})}function st(){q.clear();for(let[g,T]of _)q.line(g,T);h("[data-action=undo]").textContent=x==="guide"?"Undo guide":"Undo",h("[data-action=redo]").textContent=x==="guide"?"Redo guide":"Redo",h("[data-construction]").hidden=!_.length&&x!=="guide",h("[data-guides]").textContent=`${_.length} guide${_.length===1?"":"s"} \xB7 session only`,h("[data-action=clear]").hidden=!_.length,h("[data-cut]").hidden=x!=="bar",h("[data-measure]").hidden=x==="bar"||!A,h("[data-measure]").textContent="",h("[data-action=accept]").textContent=y?"New measurement":"Accept \xB7 Enter",mt=kt&&x!=="select"?mf(V,t,kt,{lock:p,exclude:L,held:W,cycle:tt,choice:X,suspend:F,through:B,guides:_,free:x!=="bar",start:A?.at,step:10}):void 0,W=mt?.target?.key,tt&&(X=W),tt=0,Ct(),Dt(),Mt(),Wt()}function Ct(){let g=(H,nt)=>H?`${H.kind} \xB7 ${H.id.replace(/:face:([+-][XYZ])/," $1 face")}${H.station===void 0?"":" at "+Yn(H.station)+" mm"}`:nt?"["+nt.join(", ")+"]":"",T=y?void 0:mt?.target,O=T&&t.project(T.at);if($.hidden=!O,O){$.textContent=g(T),$.style.left="0px";let H=O.x+38+$.offsetWidth>s.clientWidth?O.x-$.offsetWidth-38:O.x+38;$.style.left=Math.max(0,H)+"px",$.style.top=Math.max(0,Math.min(s.clientHeight-$.offsetHeight,O.y+20))+"px"}h("[data-first]").hidden=!1,h("[data-first]").textContent=A?"From  "+g(A.target,A.at):"",h("[data-pick]").textContent=y?g(y.target,y.at):g(mt?.target,mt?.at)+(mt?.target&&mt.count>1?" \xB7 Tab to cycle":""),h("[data-datums]").hidden=x==="select",y?q.point(y.at):mt?.at&&q.point(mt.target?.at??mt.at,mt.target?.kind),A&&q.point(A.at)}function Dt(){h("[data-profile]").hidden=x!=="bar",h("[data-action=continue]").setAttribute("aria-pressed",String(M)),C&&(h("[data-pick]").textContent="Latched \xB7 "+h("[data-pick]").textContent);for(let T of c.querySelectorAll("[data-width]"))T.setAttribute("aria-pressed",String(T.dataset.width===String(At)));for(let T of c.querySelectorAll("[data-anchor]"))T.setAttribute("aria-pressed",String(T.dataset.anchor===dt.join(",")));let g=Gt.filter(T=>T!==(p??mt?.axis??0));h("[data-datum]").textContent=dt.map((T,O)=>`${ns[g[O]]} ${fc[T*2]}`).join(" \xB7 "),h("[data-lock]").textContent=L!==void 0?"No "+ns[L]:p!==void 0?z?"Local":"World":mt?.axis!==void 0?`Auto ${ns[mt.axis]}`:"Auto";for(let T of l.querySelectorAll("[data-tool]"))T.setAttribute("aria-pressed",String(T.dataset.tool===x));for(let T of c.querySelectorAll("[data-axis]"))T.setAttribute("aria-pressed",String(T.dataset.axis===String(p)));h("h2").textContent=_f[x][0],h("[data-phase]").textContent=x==="select"?`${t.selection().length} selected`:y?"":A?x==="bar"?"Pick end or type a length":"Pick second point":"Pick start or type [x,y,z]"}function Mt(){if(h("[data-filter]").hidden=x!=="select",h("[data-selection]").textContent=t.selection().join(" \xB7 "),h("[data-action=through]").setAttribute("aria-pressed",String(B)),h("[data-filter=body]").setAttribute("aria-pressed",String(!R)),h("[data-filter=ends]").setAttribute("aria-pressed",String(R)),x==="select"){if(R)for(let g of V.entities)g.kind==="end"&&g.at&&t.pickable(g.id,g.at,B)&&q.point(g.at,"End");if(kt&&E&&li(kt,E.p)>3){let g=_h(V,t,E.p,kt,{through:B,ends:R});q.windowBox(E.p,kt),h("[data-phase]").textContent=(E.p.x<=kt.x?"Window":"Crossing")+" \xB7 "+g.length}else if(kt){let g=yh(V,t,kt,{through:B,ends:R});g.length&&(I=(I+g.length)%g.length,g.length>1?h("[data-phase]").textContent+=` \xB7 ${g[I]} (${I+1}/${g.length})`:t.selection().includes(g[0])||(h("[data-phase]").textContent+=" \xB7 "+g[0]))}}}function Wt(){h("[data-stroke]").hidden=x==="select",h("[data-label]").textContent=A?x==="bar"?"Length":"End":"Start",u.disabled=!!y,u.placeholder=A&&x==="bar"?"mm":"[x,y,z]",h("[data-net]").textContent="\u2014",h("[data-centres]").textContent="",h("[data-conflict]").hidden=!0,m.textContent="";try{let g=at();if(A&&kt&&!g)throw Error("Axis points into view. Rotate or type a length.");if(g&&A&&g.some((T,O)=>T!==A.at[O])){if(x!=="bar"){let H=Ys(g,A.at),nt=Number(Math.hypot(...H).toFixed(3))+" mm",ut=Math.atan2(H[2],Math.hypot(H[0],H[1]))*180/Math.PI;h("[data-measure]").textContent=`${nt}   \xB7   ${Number(ut.toFixed(2))}\xB0 elevation
${H.map((K,et)=>`\u0394${ns[et]} ${Yn(K)}`).join("   ")}`,q.line(A.at,g,nt);return}let T=ct(g).commands[0];h("[data-net]").textContent=T.length+" mm";let O=[0,1].map(H=>ke(nt=>Yn(T.at[nt]+(nt===T.axis?H===(T.direction===1?1:0)?T.length:0:T.width/2))));if(h("[data-centres]").textContent=`Start   [${O[0].join(", ")}]
End     [${O[1].join(", ")}]`,h("[data-first]").hidden=!A.target&&Gt.every(H=>A.at[H]===O[0][H]),q.proposal(T,A.at,g),mt?.target&&q.point(mt.target.at,mt.target.kind),!w&&u.value.trim()&&mt?.target?.normal===T.axis&&mt.at){let H=Yn((mt.at[T.axis]-g[T.axis])*T.direction);H&&(h("[data-conflict]").hidden=!1,h("[data-gap]").textContent=`${H>0?"Gap":"Overrun"} ${Math.abs(H)} mm`)}}}catch(g){m.textContent=g.message}}function vt(g){J=!0;try{let T=V,O=t.run(g);if(!O.ok)throw Error(O.code+" \xB7 "+O.message);let H=M&&g.op==="transaction"?at():void 0;if(yt(),V=t.inspect(),g.op==="transaction"){let nt=g.commands[0];if(nt.op!=="bar")return;h("[data-last]").textContent=`Added ${nt.id} \xB7 ${ns[nt.axis]} \xB7 ${nt.length} mm`,h("[data-echo]").textContent=JSON.stringify(g,null,2),h("details").hidden=!1,H&&(A={at:ci(H,nt.axis,Yn(nt.at[nt.axis]+(nt.direction===-1?0:nt.length))),revision:V.revision}),t.select([Gi(nt.id,0),Gi(nt.id,1)],"set")}else if(O.effect==="commit"){let nt=O.delta.added.filter(K=>V.entities.some(et=>et.id===K&&et.body)),ut=O.delta.removed.filter(K=>T.entities.some(et=>et.id===K&&et.body));h("[data-last]").textContent=nt.length?"Restored "+nt[0]:ut.length?"Removed "+ut[0]:g.op==="undo"?"Edit undone":"Edit restored"}st()}catch(T){m.textContent=T.message}finally{J=!1,s.focus()}}function Xt(){try{if(y){Nt(x);return}let g=at();if(!g)throw Error("Pick a point or enter a value");if(!A){A={at:g,revision:V.revision,target:u.value?void 0:mt?.target},C=!1,kt=void 0,u.value="",st(),s.focus();return}if(x!=="bar"){if(!g.some((H,nt)=>H!==A.at[nt]))throw Error("Pick a different point");x==="guide"?(b.length=0,_.push([A.at,g]),Nt(x)):(y={at:g,target:mt?.target,revision:A.revision},u.value="",s.focus(),st());return}if(!h("[data-conflict]").hidden)throw Error("Choose the face or the typed length");let T=ct(g),O=t.run({op:"preview",requestId:"draw-"+A.revision,transaction:T});if(!O.ok)throw Error(O.code+" \xB7 "+O.message);vt(T)}catch(g){m.textContent=g.message}}function ht(g){if(A||u.value)return rt();if(x!=="guide")return vt({op:g,baseRevision:V.revision});let[T,O]=g==="undo"?[_,b]:[b,_],H=T.pop();H&&O.push(H),Nt(x)}i.addEventListener("click",g=>{let T=g.target.closest("button")?.dataset;T&&(T.action==="continue"&&(M=!M,st(),s.focus()),(T.action==="follow"||T.action==="keep")&&(T.action==="follow"?u.value="":w=!0,st(),s.focus()),T.action==="clear"&&(_.length=b.length=0,Nt(x)),(T.filter||T.action==="through")&&(T.filter?R=T.filter==="ends":B=!B,I=0,W=void 0,st(),s.focus()),(T.width||T.anchor)&&(T.width&&(At=Number(T.width)),T.anchor&&(dt=T.anchor.split(",").map(Number)),st(),s.focus()),T.tool&&Nt(T.tool),T.axis&&G(+T.axis),T.action==="accept"&&Xt(),(T.action==="undo"||T.action==="redo")&&ht(T.action))},a);for(let g of[u,...f])g.addEventListener("input",()=>{w=!1,st()},a),g.addEventListener("keydown",T=>{T.isComposing||(T.key==="Escape"?(T.preventDefault(),rt()):T.key==="Enter"&&(T.preventDefault(),Xt()))},a);s.addEventListener("keydown",g=>{if(n()||g.isComposing||g.defaultPrevented||g.target.closest("input,select,textarea,button"))return;let T=g.key.toLowerCase();if(v=T==="shift"&&!g.ctrlKey&&!g.metaKey&&x!=="select",g.ctrlKey||g.metaKey){if(T!=="z")return;ht(g.shiftKey?"redo":"undo")}else if(["b","v","l","i"].includes(T))Nt(T==="b"?"bar":T==="l"?"guide":T==="i"?"measure":"select");else if(T==="escape")rt();else if(T===" "&&x==="select")Nt(Y);else if(x==="select"&&(T==="]"||T==="["))I+=T==="]"?1:-1,st();else{if(x==="select")return;if(T==="tab"&&mt?.count&&mt.count>1&&!u.value)tt=g.shiftKey?-1:1,st();else if(T==="tab"&&!g.shiftKey)u.focus(),u.select();else if(T==="alt")F=!0,st();else if((T==="]"||T==="[")&&mt?.count)tt=T==="]"?1:-1,st();else if(/^[xyz]$/.test(T))G(ns.indexOf(T.toUpperCase()),g.shiftKey);else if(T==="enter")Xt();else if(/^[\d+.@\[-]$/.test(T))u.value=T,u.focus(),st();else return}g.preventDefault()},a);let D=()=>{F&&(F=!1,st())};s.addEventListener("keyup",g=>{g.key==="Alt"&&D(),g.key==="Shift"&&v&&mt?.at&&(v=!1,C=!C,st())},a),s.addEventListener("blur",D,a);let qt=g=>{let T=s.getBoundingClientRect();return{x:g.clientX-T.left,y:g.clientY-T.top}};s.addEventListener("pointerdown",g=>{n()||g.button!==0||!g.isPrimary||E||(y&&yt(),s.focus(),E={p:qt(g),id:g.pointerId},s.setPointerCapture(g.pointerId))},a);let zt=g=>{E?.id===g.pointerId&&(E=void 0,st())};s.addEventListener("pointercancel",zt,a),s.addEventListener("lostpointercapture",zt,a),s.addEventListener("pointermove",g=>{if(!n()&&(!g.buttons||E?.id===g.pointerId)){if(C||u.value||y)return;let T=qt(g);kt&&li(kt,T)>0&&(X=void 0),(!kt||li(kt,T)>2)&&(I=0),kt=T,st()}},a),s.addEventListener("pointerup",g=>{if(n()||g.button!==0||E?.id!==g.pointerId)return;let T=E.p;E=void 0;let O=qt(g);!C&&!u.value&&(kt=O),s.focus(),st();let H=li(T,O)>3;if(x==="select"){let nt=H?_h(V,t,T,O,{through:B,ends:R}):yh(V,t,O,{through:B,ends:R}).slice(I,I+1);t.select(nt,g.ctrlKey||g.metaKey?"toggle":g.shiftKey?"add":"set")}else H||Xt()},a);let P=t.subscribe(()=>{let g=t.inspect();!J&&V.revision!==g.revision&&yt(),V=g,st()});return st(),()=>{P(),o.abort(),Jt.remove(),$.remove(),l.remove(),c.remove(),d.remove(),i.classList.remove("pd"),r===null?s.removeAttribute("tabindex"):s.setAttribute("tabindex",r)}}var Ot=i=>document.querySelector(i),is=Ot("main"),Oi=Ot("#command"),_c=Ot("#reply"),hi=Ot("#echo"),Xr=[],Wr=0,ze=Lc(Ec),mc=0,ui=0,ss=!1,ki=matchMedia("screen and (max-width: 960px)"),yc=()=>ss||ki.matches,yn={inspect:()=>ze.inspect(),selection:()=>ze.selection(),select:(i,t)=>ze.select(i,t),subscribe:i=>ze.subscribe(i),pick:(i,t)=>js(yn).pick(i,t),project:i=>js(yn).project(i),ray:(i,t)=>js(yn).ray(i,t),pickable:(i,t,e)=>js(yn).pickable(i,t,e),focusIssue(i){!yc()&&i.severity==="warning"&&Ot("[data-tool=select]").click(),Zd(yn,i),di().focus()},run(i){if(ki.matches||ss&&!(typeof i=="object"&&i.op==="bom export"))return{ok:!1,code:"INVALID_REQUEST",revision:ze.inspect().revision,message:"Read-only drawing",ids:[]};let t=ze.run(i);if(t.ok&&t.effect==="commit"){let e=t.request,n=e.op==="transaction"?e.commands.map(s=>s.op).join(" + "):e.op;hi.textContent=`r${t.revision} \xB7 ${n}`,_c.value=JSON.stringify(e,null,2)}else!t.ok&&!(typeof i=="object"&&i.op==="preview")&&(hi.textContent=t.message);return t}},di=()=>Ot(".stage");function gc(){let i=ze.inspect();Ot("#name").classList.toggle("dirty",i.revision!==mc),Ot("#guide").disabled=!i.outputEligibility.instructions,Ot("#bom").disabled=!i.outputEligibility.package,Ot("#counts").textContent=ki.matches?`${i.state.bars.length} bars \xB7 ${i.state.joints.length} joints \xB7 ${i.entities.filter(t=>t.body).length} parts`:Ot("main > footer").textContent,Ot("#actions").textContent=ki.matches?i.entities.some(t=>t.body)?i.outputEligibility.instructions?"Fit unverified \xB7 load unrated":"Instructions blocked":"Open a drawing to view it here.":i.steps?.length?`${i.steps.length} actions`:i.issues.length?"Instructions blocked":"",Ot("#state").textContent=yc()?"Read only":i.issues.length?"Fit unverified \xB7 load unrated":""}var xc;function vf(i){xc?.(),xc=void 0;for(let t of is.querySelectorAll("[data-bench]"))t.setAttribute("aria-pressed","false");is.dataset.mode=i,Ot(".inspector").scrollTop=0}function wf(i){Ot("[data-tool=select]").click(),is.dataset.mode="bench";let t=Ot("#bench");xc=af(t,yn,{stage:di(),locate(e){let n=js(yn),s=yn.inspect().entities.find(o=>o.id===e);if(!s?.at||!n.visible(s.owner))return;let r=n.section;if(!(r&&(s.at[r.axis]-r.offset)*(r.flip?-1:1)>0))return n.project(s.at)??void 0}}),Ot(`[data-bench=${i}]`).setAttribute("aria-pressed","true"),Ot(`[aria-keyshortcuts="${i}"]`).click(),Ot(".inspector").scrollTop=0,di().focus()}function Mf(){let i=Jd(is,yn),t=di();t.dataset.drawView="",Ot("canvas").tabIndex=-1;let e=yf(is,yn,vf,yc);Ot(".inspector").prepend(Ot(".draw-panel")),Ot(".inspector").insertAdjacentHTML("beforeend",'<div id="bench"></div>'),Ot(".tools").insertAdjacentHTML("beforeend",'<button data-bench="J">Join ends<kbd>J</kbd></button><button data-bench="O">Check order<kbd>O</kbd></button>');for(let r of is.querySelectorAll("[data-bench]"))r.onclick=()=>wf(r.dataset.bench);let n=Ot(".issues");Ot(".model").append(n.previousElementSibling,n),Ot(".model").append(Ot(".eligibility"));let s=ze.subscribe(gc);return vf("select"),gc(),t.focus(),()=>{xc?.(),s(),e(),i()}}var qs=Ot("#instructions");Ot("#guide").onclick=()=>{let{design:i,pins:t,revision:e,outputEligibility:n}=ze.inspect();if(!n.instructions)return;let s=Object.assign(document.createElement("iframe"),{title:"Instructions",src:"./instructions.html",drawing:structuredClone(i),pins:structuredClone(t),drawingTitle:`Revision ${e} \xB7 ${Ot("#name").textContent}`});qs.append(s),qs.onsubmit=qs.oncancel=r=>{r.preventDefault(),s.remove(),qs.close(),di().focus()},qs.showModal()};var vh=Ot("#bill"),rs;function Sf(i){let t=hf(Ot("#paper"),yn,{drawing:Ot("#name").textContent,baseRevision:i}),e=[...document.querySelectorAll("body > :not(#bill)")];for(let n of e)n.inert=!0;vh.hidden=!1,vh.scrollTop=0,Ot("#closeBill").focus(),rs=()=>{t();for(let n of e)n.inert=!1;vh.hidden=!0,rs=void 0,di().focus()}}Ot("#bom").onclick=()=>Sf(ze.inspect().revision);Ot("#closeBill").onclick=()=>rs?.();var bf=Mf();ki.onchange=()=>{ki.matches&&(rs?.(),Ni.open&&Ni.close()),gc()};var pc=Ot("#file"),Ef=i=>{hi.textContent="Cannot open: "+(i instanceof Error?i.message:String(i)),_c.value=hi.textContent,ki.matches&&(Ot("#actions").textContent=hi.textContent)};function vc(i,t,e=!1){let n=Lc(i);ze.inspect().revision!==mc&&!confirm("Replace unsaved changes?")||(bf(),ze=n,ss=e,document.body.classList.toggle("linked",ss),Ot("#save").textContent=ss?"Save a copy":"Save",mc=ze.inspect().revision,document.title=t+" \xB7 Prof\xEDlar",Ot("#name").textContent=t.replace(/(?:\.design)?\.json$/i,"")||"Untitled",Oi.value=_c.value="",Xr.length=Wr=0,hi.textContent="Command result",Ot("#prompt details").removeAttribute("open"),bf=Mf())}Ot("#new").onclick=()=>{ui++,vc(Ec,"Untitled")};Ot("#open").onclick=()=>pc.click();pc.onchange=async()=>{let i=pc.files?.[0];if(pc.value="",!i)return;let t=++ui;try{let e=await i.text();t===ui&&vc(JSON.parse(e),i.name)}catch(e){t===ui&&Ef(e)}};Ot("#save").onclick=()=>{let i=document.createElement("a");i.download=Ot("#name").textContent+".design.json",i.href=URL.createObjectURL(new Blob([JSON.stringify(ze.document,null,2)+`
`],{type:"application/json"})),i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4),mc=ze.inspect().revision,hi.textContent=`Download started \xB7 ${i.download}`,ss&&(ss=!1,document.body.classList.remove("linked"),Ot("#save").textContent="Save"),gc(),di().focus()};var Ni=Ot("#links"),Ac=Ot("#links textarea"),bh=Ot("#links [role=alert]");Ot("#link").onclick=async()=>{Ac.value=bh.textContent="";try{Ac.value=await ff(ze.document)}catch(i){bh.textContent=String(i)}ki.matches||(Ni.showModal(),Ac.select())};Ot("#cancelLink").onclick=()=>Ni.close();Ni.onsubmit=async i=>{i.preventDefault();let t=++ui;try{let e=await mh(Ac.value.trim());if(!Ni.open||t!==ui)return;vc(e,"Linked drawing",!0),Ni.close(),di().focus()}catch(e){bh.textContent=String(e)}};async function Cf(){if(!location.hash)return;let i=location.href;if(history.replaceState(null,"",location.pathname+location.search),document.querySelector("dialog[open]")||rs)return;let t=++ui;try{let e=await mh(i);t===ui&&vc(e,"Linked drawing",!0)}catch(e){t===ui&&Ef(e)}}window.addEventListener("hashchange",Cf);Cf();is.addEventListener("inspectionviewchange",()=>ze.publish());for(let[i,t]of Object.entries(Js))Ot("#verbs").append(new Option(t,i));Ot("#prompt").onsubmit=i=>{i.preventDefault();let t=Oi.value.trim();if(!t)return;Xr.push(t),Wr=Xr.length;let e=yn.run(t);_c.value=JSON.stringify(e,null,2),e.ok?e.effect!=="commit"&&(hi.textContent=`r${e.revision} \xB7 ${t.split("{")[0].trim()||e.effect}`):hi.textContent=`${e.code}: ${e.message}`,e.ok&&e.bom?Sf(e.revision):Oi.select()};Oi.onkeydown=i=>{i.isComposing||(i.key==="Escape"?(i.preventDefault(),Oi.value="",Ot("#prompt details").removeAttribute("open"),di().focus()):["ArrowUp","ArrowDown"].includes(i.key)&&(i.preventDefault(),Wr=Math.max(0,Math.min(Xr.length,Wr+(i.key==="ArrowUp"?-1:1))),Oi.value=Xr[Wr]??""))};document.addEventListener("keydown",i=>{if(qs.open||Ni.open)return;if(rs){i.key==="Escape"&&rs();return}if(yc()||i.isComposing||i.defaultPrevented||i.altKey||i.target.closest("input,textarea,select,[contenteditable]"))return;let t=i.key.toLowerCase();if(i.ctrlKey||i.metaKey)if(t==="o"||t==="s")Ot(t==="o"?"#open":"#save").click();else{if(t!=="z")return;Ot(`[data-action=${i.shiftKey?"redo":"undo"}]`).click()}else if(t==="/")Oi.focus(),Oi.select();else if(t==="j"||t==="o")wf(t.toUpperCase());else if("vbli".includes(t))Ot(`[data-tool=${{v:"select",b:"bar",l:"guide",i:"measure"}[t]}]`).click();else return;i.preventDefault()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
