"use strict";(()=>{var $s={leg:40,web:5,width:30,reach:26,railBore:5.5,postBore:8.5,railAcross:10,postAcross:20};function Ti(o,t){return{rail:o,post:t,slots:[o===20?"6":"8\u201310",t===20?"6":"8\u201310"],provisional:!0,connects:"square end to side; one slot on each member",consumes:["corner","rail-nut","post-nut","rail-screw","post-screw"],loose:["nut translates along slot","corner pivots about loose screw"],tight:[],entry:{slide:"feed from open end",hammer:"drop in locally; turn not verified"},tighten:"square frame; hex key on both legs",cut:"butt to face; net length, no deduction",keyReach:60}}var bt="mixed.seat.U38.v1",Ht="geometry: nominal; hardware: verify on stock; load: unrated",pt={[bt]:{rail:20,post:40,provisional:!0,status:Ht,slots:["rail-s underside (6.4 mm mouth)","rail-l vertical face (10.2 mm mouth)"],connects:"Horizontal flush 20 end on a vertical 40 post; support from below",material:"EN AW-6082 T6 aluminium",angle:{width:38,down:60,out:40,web:5,root:5,postBore:9,postDrops:[24,48],railBore:5.5,reach:26,ledge:[-10,10]},interfaces:["2 \xD7 M8\xD716 through \xD89 to M8 sliders","1 \xD7 M5\xD710 through covered \xD85.5 to M5 hammer"],consumes:["corner","rail-nut","post-nut","rail-screw","post-screw","post-nut-low","post-screw-low"],parts:["U38-v1","hammer-s","slider","bolt-s","bolt-l","slider","bolt-l"],preload:[{role:"post-nut-low",part:"slider",host:"post",from:"top",orientation:"rib out"},{role:"post-nut",part:"slider",host:"post",from:"top",orientation:"rib out"},{role:"rail-nut",part:"hammer-s",host:"rail",from:"positive end",orientation:"crossways, boss down"}],verify:"Fit unverified: check end margins, threads, lift, tools, hands, surrounding hardware and clamp schedule on stock. No physical release.",loose:["Each free nut slides along its slot","M8 pair: vertical travel, spin limited by spacing","Supported rail: slide and yaw until restrained"],tight:[],tighten:"Brace and square; alternate M8s then M5. Placement by friction, no slip or moment rating.",cut:"Square butt to post face; no deduction",entry:{slide:"End-feed two M8 sliders from above, lower first. Feed M5 hammer crossways from rail end; no turn.",hammer:"Forbidden"},keyReach:170},large:Ti(40,40),mixed:{...Ti(20,40),angle:$s,material:"aluminium",interfaces:["M5 through 5.5 into slot-6 hammer nut","M8 through 8.5 into large-slot hammer nut"],budget:["Al 40x40x5 offset","M5 hammer?","M8 hammer?","M5 screw?","M8 screw?"],verify:"Test both hands; end-feed hammer nuts unless face turn confirmed; check reach and clamp."},small:Ti(20,20)},Ke={attach:{connects:"11.7 plain bore to M12 centre",consumes:["castor","M12 through bolt; length unknown"],loose:["rotate about bolt"],tight:["swivel","wheel roll unless braked"],entry:"bolt through kingpin; verify head access",cut:"none",provisional:!0},support:{connects:"lower end to floor datum; receiver unknown",consumes:["unresolved foot assembly"],loose:["height allowance"],tight:["retention unknown"],entry:"before standing post; verify mount",cut:"subtract support from overall height",provisional:!0}};var it=[0,1,2];function H(o,t){if(!o)throw Error(t)}function he(o){return it.map(t=>o.axis===t?o.length:o.width)}function tt(o,t){return o.at[t]+he(o)[t]}function Nt(o,t,e){let n=it.map(S=>t.at[S]+he(t)[S]/2),i=t.axis,s=e.axis,r=o.start?1:-1,a=o.side;n[i]=o.start?t.at[i]:tt(t,i),n[s]=a>0?tt(t,s):t.at[s];let c=(S,b)=>{let B=[...n];return B[i]+=r*S,B[s]+=a*b,B},l=pt[o.recipe].keyReach,u=it.find(S=>S!==i&&S!==s),h=e.at[u]+e.width/2-n[u],d=(i+1)%3===s?1:-1,f=h*d*r*a>0?"A":"B",p=o.recipe===bt;p&&(n[i]=o.start?tt(e,i):e.at[i],n[u]=e.at[u]+20-Math.sign(h)*10);let m=p?pt[bt].angle.reach:o.recipe==="mixed"?pt.mixed.angle.reach:15,x=(S,b)=>{let B=c(S,b);return B[u]=e.at[u]+e.width/2,B},A=(S=0)=>c(m,S),g=(S=0,b=0)=>x(S,p?pt[bt].angle.postDrops[b]:m),v=[0,0,0];v[i]=r;let _=p?{heel:x(0,0),n:v,sign:Math.sign(-h*r*(i===0?1:-1)),M5:A(),M8:[g(),g(0,1)]}:void 0;function y(S){function b(B,E,T){return it.every(D=>D===E?Math.max(B[D],B[D]+T)>S.at[D]+1e-7&&Math.min(B[D],B[D]+T)<tt(S,D)-1e-7:B[D]>=S.at[D]&&B[D]<=tt(S,D))}return b(A(),s,a*l)||b(g(),i,r*l)}let w=[];if(o.recipe==="mixed"){let{leg:S,web:b,width:B,railAcross:E}=pt.mixed.angle,T=Math.sign(h);for(let[D,R]of[[S,b],[b,S]]){let C=c(0,0),P=c(D,R);C[u]-=T*E,P[u]=C[u]+T*B,w.push([C,P])}}return{shift:c,blocked:y,railFix:A,postFix:g,hand:f,webs:w,seat:_}}function Bi(o,t,e,n,i,s=1e-7){let r=it.every(a=>{if(a===t.axis)return e[a]>t.at[a]+1e-7&&e[a]<tt(t,a)-1e-7;let c=a===n?i>0?t.width:0:t.width/2;return Math.abs(e[a]-t.at[a]-c)<s});H(r,`${o}: fixing outside slot on ${t.id}`)}var zt={"rail-s":{name:"20 mm square rail",dim:{width:20,height:20,slot_width:6,slot_opening:6.4,core_bore:5,throat_depth:1.6,undercut_width:13.6,slot_depth:6}},"rail-l":{name:"40 mm square rail",dim:{width:40,height:40,slot_width:10,slot_opening:10.2,core_bore:9,throat_depth:4.5,undercut_width:21.6,slot_depth:13.2}},angle:{name:"Slotted corner bracket",dim:{width:17,leg:20,slot_width:5.5,slot_length:11.5,wall:3.5,slot_centre:11.3,tab_width:5.5,tab_height:1.1}},shield:{name:"Curved bracket cover",dim:{width:17,installed_leg_envelope:24,chord:33.9,rise:5.2,wall:1.4,clip_outer_span:13.7}},washer:{name:"Flat washer",dim:{OD:10,ID:5.3,thickness:1}},"bolt-s":{name:"M5 socket screw",dim:{major:5,under_head:10,head_diameter:8.5,head_height:5,hex_AF:4}},"bolt-l":{name:"M8 socket screw",dim:{major:8,under_head:16,head_diameter:13,head_height:8,hex_AF:6}},"hammer-s":{name:"K6 serrated nut",dim:{length:11.4,width:5.7,height:4.1,boss_height:1.1,boss_width:5.8,minor_bore:4.2}},"hammer-l":{name:"K10 serrated nut",dim:{length:19,width:10,height:8.5,boss_height:2.5,boss_width:9.8,minor_bore:6.8}},slider:{name:"K10 sliding nut",dim:{width:19.4,length:20,height:10.5,rib:9.7,rib_height:4,minor_bore:6.8}},shoe:{name:"Foot or caster plate",dim:{width:40,length:80,thickness:15,pitch:40,counterbore:16,through:9,counterbore_depth:9,centre_minor:10}},"pad-s":{name:"Metal levelling foot",dim:{base_diameter:40,total_height:80,nominal_stem:50,major:6,neck_height:24,stud_major:5.8}},"pad-l":{name:"Flared levelling foot",dim:{base_diameter:60,major:10,total_height:98,neck_height:34,stud_major:9.8}},castor:{name:"Braked twin caster",dim:{wheel_diameter:75,mount_height:100,mount_hole:11.7,tread_width:22,trail:28,tread_gap:3,bearing_ring:26.7,top_plate:57,swivel_offset:30,wheel_dia:75,overall_width:75,swing_radius:100}}};var xo={"rail-s":[{kind:"slot",width:"6"},{kind:"end",width:20,core:zt["rail-s"].dim.core_bore,tapped:!1}],"rail-l":[{kind:"slot",width:"8\u201310"},{kind:"end",width:40,core:zt["rail-l"].dim.core_bore,tapped:!1}],angle:[{kind:"slotted leg",verified:!1}],shield:[{kind:"clip",verified:!1}],washer:[{kind:"plain",diameter:zt.washer.dim.ID}],"bolt-s":[{kind:"male",thread:"M5"}],"bolt-l":[{kind:"male",thread:"M8"}],"hammer-s":[{kind:"nut",width:"6"},{kind:"female",thread:"M5",nominalOnly:!0}],"hammer-l":[{kind:"nut",width:"8\u201310"},{kind:"female",thread:"M8",nominalOnly:!0}],slider:[{kind:"nut",width:"8\u201310"},{kind:"female",thread:"M8",nominalOnly:!0}],shoe:[{kind:"female",thread:"M12"},{kind:"plain",diameter:zt.shoe.dim.through}],"pad-s":[{kind:"male",thread:"M6"}],"pad-l":[{kind:"male",thread:"M10"}],castor:[{kind:"plain",diameter:11.7,accepts:"M12"}]},mt=Object.fromEntries(Object.keys(zt).map(o=>[o,{...zt[o],ports:xo[o],provisional:!0,...o==="castor"?{brake:"wheels only"}:{}}]));function tr(o){let t=mt.shoe.ports[0],e=mt.castor.ports[0];return o==="shoe"&&t.kind==="female"&&e.kind==="plain"&&e.accepts===t.thread?[{part:"castor",provisional:mt.castor.provisional}]:[]}function $e(o){H(Array.isArray(o)&&o.length===3&&it.every(t=>Number.isFinite(o[t])),"invalid position")}function Bn(o){H(Number.isFinite(o)&&o>0,"invalid length")}function we(o){let t=o*10;return H(Number.isSafeInteger(t)&&t/10===o,"length and kerf require 0.1 mm increments"),t}function Wt(o,t){let e=["op",...t.split(" ")];["bar","board","plate","attach"].includes(o.op)&&"provisional"in o&&(H(o.provisional===!0,"provisional only"),e.push("provisional")),H(Object.keys(o).length===e.length&&e.every(n=>Object.hasOwn(o,n)),"invalid command fields")}function ue(o){H(o?.version===1&&Array.isArray(o.history)&&Object.keys(o).length===("provisional"in o?3:2)&&(!("provisional"in o)||o.provisional===!0),"invalid design");let t=[],e=[],n=[],i=[],s=[],r=[];function a(h){let d=t.find(S=>S.id===h.rail),f=t.find(S=>S.id===h.post);H(d&&f,"missing joint member "+h.id),H(typeof h.recipe=="string"&&Object.hasOwn(pt,h.recipe),"invalid recipe");let p=pt[h.recipe];H(p&&p.rail===d.width&&p.post===f.width&&d.axis!==f.axis,"wrong interfaces "+h.id);let m=h.recipe===bt,x=`U38 ${h.id} (${d.id} / ${f.id})`,A=m?.010000001:1e-7;m&&(H(f.axis===2&&d.axis!==2,x+": vertical post and horizontal rail required"),H(d.at[2]-60>=f.at[2]-1e-7&&tt(d,2)<=tt(f,2)+1e-7,x+": post must cover the full 60 mm seat and rail"),H(d.length>=28.85,x+": M5 footprint outside rail"));let g=d.axis,v=Math.abs(d.at[g]-tt(f,g))<A;H((v||Math.abs(tt(d,g)-f.at[g])<A)&&it.every(S=>S===g||d.at[S]>=f.at[S]-A&&tt(d,S)<=tt(f,S)+A),"no full butt contact "+(m?x:h.id));let _=it.find(S=>S!==g&&S!==f.axis),y=Math.abs(d.at[_]+d.width/2-f.at[_]-f.width/2);(h.recipe==="mixed"||h.recipe===bt)&&H(Math.abs(y-10)<A,(m?x+": ":"")+"flush offset must be 10 mm");let w=Nt({...h,start:v},d,f);Bi(h.id,d,w.railFix(),f.axis,h.side,A);for(let S of w.seat?.M8??[w.postFix()])Bi(h.id,f,S,d.axis,v?1:-1);return{start:v,offset:y,...w.seat?{seat:w.seat}:{}}}let c=3;for(let h of structuredClone(o.history).flat()){if(H(h&&typeof h=="object","invalid command"),h.op==="kerf"){Wt(h,"mm"),H(Number.isFinite(h.mm)&&h.mm>=0,"invalid kerf"),we(h.mm),c=h.mm;continue}H(typeof h.op=="string"&&["bar","move","resize","delete","joint","plate","attach","board","support"].includes(h.op),"unknown command"),H(typeof h.id=="string"&&/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(h.id),"invalid id");let d=t.find(f=>f.id===h.id);if(["move","resize","delete"].includes(h.op)||H(![...t,...r,...n,...e,...s,...i].some(f=>f.id===h.id),"duplicate id"),h.op==="plate"){Wt(h,"id at"),$e(h.at),n.push(h);continue}if(h.op==="board"){Wt(h,"id at size"),$e(h.at),$e(h.size),h.size.forEach(Bn),e.push(h);continue}if(h.op==="attach"){Wt(h,"id host part"),H(n.some(f=>f.id===h.host)&&tr("shoe").some(f=>f.part===h.part),"part not offered"),H(!i.some(f=>f.host===h.host),"centre occupied"),i.push(h);continue}if(h.op==="support"){Wt(h,"id host height provisional"),H(h.provisional===!0,"provisional only"),Bn(h.height),H(t.some(f=>f.id===h.host&&f.axis===2),"missing vertical host"),H(!s.some(f=>f.host===h.host),"foot occupied"),s.push(h);continue}if(h.op==="joint"){h.recipe===bt&&(H(h.entry==="slide"&&h.side===-1,`U38 ${h.id}: underside and end feed only`),H(!("status"in h)||h.status===Ht,"invalid provisional status")),Wt(h,"id rail post recipe entry side provisional"+(h.recipe===bt&&"status"in h?" status":"")),H(h.provisional===!0,"provisional only"),H(h.entry==="slide"||h.entry==="hammer","invalid entry"),H(h.side===1||h.side===-1,"invalid side"),H(t.some(f=>f.id===h.rail)&&t.some(f=>f.id===h.post),"missing joint member "+h.id),r.push(h);continue}h.op==="bar"?(Wt(h,"id axis at length width"),H(!d,"duplicate id"),$e(h.at),Bn(h.length),we(h.length),H(it.includes(h.axis),"invalid axis"),H([20,40].includes(h.width),"invalid width"),t.push(h)):(H(d,"unknown bar "+h.id),h.op==="delete"&&(Wt(h,"id"),t.splice(t.indexOf(d),1)),h.op==="resize"&&(Wt(h,"id length"),Bn(h.length),we(h.length),d.length=h.length),h.op==="move"&&(Wt(h,"id at"),$e(h.at),d.at=h.at))}let l=r.map(h=>({...h,...a(h)})),u=new Set(l.map(h=>`${h.rail}:${h.start}`));H(u.size===l.length,"end occupied");for(let h of s)H(t.some(d=>d.id===h.host&&d.axis===2),"missing support host");for(let[h,d]of t.entries())for(let f of t.slice(0,h))H(!it.every(p=>Math.min(tt(f,p),tt(d,p))-Math.max(f.at[p],d.at[p])>1e-7),`overlap: ${f.id} / ${d.id}`);return{bars:t,kerf:c,boards:e,plates:n,attachments:i,supports:s,joints:l}}var Pi=2e3;function er(o){let{bars:t,kerf:e}=ue(o),n=[],i=we(Pi),s=we(e),r=[],a=t.map(l=>({...l,ticks:we(l.length)}));a.sort((l,u)=>u.width-l.width||u.ticks-l.ticks);for(let{width:l,length:u,id:h,axis:d,ticks:f}of a){H(f<=i,`${d===2?"post":"bar"} longer than stock: ${h}, ${u} > ${Pi} mm`);let p=r.find(A=>A.width===l&&A.length===u);p?p.count++:r.push({width:l,length:u,count:1,provisional:!0});let m=n.find(A=>A.width===l&&A.offcut>=f);m||(m={width:l,pieces:[],offcut:i,sawdust:0,provisional:!0},n.push(m)),m.pieces.push({id:h,length:u}),m.offcut-=f;let x=Math.min(s,m.offcut);m.sawdust+=x,m.offcut-=x}let c=n.map(l=>({...l,offcut:l.offcut/10,sawdust:l.sawdust/10}));return{cuts:r,stock:c,stockLength:Pi,kerf:e,provisional:!0}}var nr=["U38-v1","M5 hammer","M8 slider","M5\xD710","M8\xD716"];function Pn(o,t){let{heel:e,n,M5:i,M8:s}=t,{width:r,down:a,out:c,web:l}=pt[bt].angle,u=mt.slider.dim,h=mt["hammer-s"].dim,d=mt["bolt-l"].dim,f=mt["bolt-s"].dim;function p(m,x,A,g,v,[_,y,w]){let S=[A[0]+g*n[0],A[1]+g*n[1],A[2]+v],b=n[0]?[_,y,w]:[y,_,w];return{id:o+":"+m,kind:x,centre:S,size:b}}return[p("corner","U38-v1",e,c/2,-a/2,[c,r,a]),p("rail-nut","M5 hammer",i,0,.5+h.height/2,[h.width,h.length,h.height]),p("rail-screw","M5\xD710",i,0,-l-f.head_height/2,[f.head_diameter,f.head_diameter,f.head_height]),...s.flatMap((m,x)=>{let A=x?"-low":"";return[p("post-nut"+A,"M8 slider",m,-.5-u.height/2,0,[u.height,u.width,u.length]),p("post-screw"+A,"M8\xD716",m,l+d.head_height/2,0,[d.head_height,d.head_diameter,d.head_diameter])]})]}var Di=1e-7,ir=(o,t)=>it.every(e=>Math.min(o.hi[e],t.hi[e])-Math.max(o.lo[e],t.lo[e])>Di);function tn(o,t,e){return{id:o,lo:t,hi:it.map(n=>t[n]+e[n])}}function vo(o,t,e,n,i,s){if(Math.min(o[t]+Math.max(e,n),s.hi[t])-Math.max(o[t]+Math.min(e,n),s.lo[t])<=Di)return!1;let r=it.map(a=>a===t?0:Math.max(s.lo[a]-o[a],0,o[a]-s.hi[a]));return Math.hypot(...r)<i-Di}function sr(o,t){let{bars:e,joints:n,boards:i,supports:s,attachments:r,plates:a}=o,c=n.filter(p=>p.seat);if(!c.length)return;let l=p=>e.find(m=>m.id===p),u=i.map(p=>tn(p.id,p.at,p.size)),h=[...t,...e.map(p=>tn(p.id,p.at,he(p)))];for(let p of s){let{at:[m,x,A],width:g}=l(p.host);h.push(tn(p.id,[m,x,A-p.height],[g,g,p.height]))}for(let p of r){let[m,x,A]=a.find(v=>v.id===p.host).at,g=mt.castor.dim.mount_height;h.push(tn(p.id,[m+20-37.5,x+40-37.5,A-g],[75,75,g]))}let d=c.map(p=>{let[m,...x]=Pn(p.id,p.seat);function A(g){let v=it.map(_=>g.centre[_]-g.size[_]/2);return tn(g.id,v,g.size)}for(let g of x.filter(v=>v.id.includes("-nut"))){let v=A(g),_=g.kind==="M8 slider"?p.post:p.rail;for(let y of[...h,...u])if(y.id!==_&&ir(v,y))throw Error(`hardware overlap: ${g.id} / ${y.id}`)}return{...A(m),id:p.id}});for(let[p,m]of d.entries())for(let x of[...d.slice(p+1),...h,...u])if(ir(m,x))throw Error(`hardware overlap: ${m.id} / ${x.id}`);for(let p of c){let _=function(y,w,S,b,B,E,T){for(let D of v){let R=(C,P,k)=>vo(y,w,C*S,P*S,k,D);if(R(5,E,T)||R(B,B+100,5)||R(B+100,B+170,16))throw Error(`U38 ${p.id}: ${b} access blocked by ${D.id}`)}};var f=_;let m=l(p.rail);if(m.length===80&&c.some(y=>y!==p&&y.rail===p.rail))throw Error(`U38 ${p.id}: zero gap on ${m.id}; check fit and tool access`);let{M5:x,M8:A,n:g}=p.seat,v=[...h,...d.filter(y=>y.id!==p.id)];for(let y of A)_(y,m.axis,g[m.axis],"M8",13,29,6.5);_(x,2,-1,"M5",10,20,4.25)}}function rr(o){let t=ue(o),{bars:e,joints:n,boards:i,plates:s,supports:r,attachments:a}=t,c=[];function l(A,g,v){let _=it.map(w=>Math.min(g[w],v[w])),y=it.map(w=>Math.max(g[w],v[w]));c.push({id:A,lo:_,hi:y})}let u=new Map;function h(A,g,v,_){let y=u.get(g)??[];y.push({id:A.id,mm:v,half:_,slide:A.entry==="slide"}),u.set(g,y)}let d=new Map;function f(A,g,v,..._){d.set(A,{id:A,text:g,add:v,after:_,provisional:!0})}for(let A of e)f(A.id+":seat",`${n.some(g=>g.seat&&g.rail===A.id)?"Stage on bench":"Place"} ${A.id} (${A.width} square \xD7 ${A.length} mm)`,[A.id]);let p=(A,g)=>d.get(g).after.push(A);for(let A of n){let g=e.find(C=>C.id===A.rail),v=e.find(C=>C.id===A.post),_=pt[A.recipe],y=_.consumes.map(C=>A.id+":"+C),w=[g.id+":seat",v.id+":seat"],S=A.id+":insert",b=A.id+":lock",B=A.entry==="slide",E=Nt(A,g,v);h(A,`${g.id}:${v.axis}:${A.side}`,E.railFix()[g.axis],A.seat?2.85:0);for(let C of A.seat?.M8??[E.postFix()])h(A,`${v.id}:${g.axis}:${A.start?1:-1}`,C[v.axis],A.seat?10:0);let T=C=>Number(C.toFixed(5)),D=A.seat;if(f(S,D?`${A.id} \xB7 U38: ${v.id} from top, slide M8s rib out to ${T(D.M8[1][2]-v.at[2])} then ${T(D.M8[0][2]-v.at[2])} mm from bottom. Hold with stops. End-feed M5 hammer crossways, boss down, from high end of ${g.id} to ${T(D.M5[g.axis]-g.at[g.axis])} mm from low end.`:`${A.id}: ${_.entry[A.entry]} on ${g.id} and ${v.id}`,D?pt[bt].preload.map(C=>A.id+":"+C.role):y.slice(1,3),...B?[]:w),B)for(let C of[g,v]){p(S,C.id+":seat");for(let P of e){let k=C.axis;P!==C&&(Math.abs(tt(P,k)-C.at[k])<1e-7||Math.abs(P.at[k]-tt(C,k))<1e-7)&&it.every(N=>N===k||tt(P,N)>C.at[N]&&P.at[N]<tt(C,N))&&p(S,P.id+":seat")}}if(D){f(A.id+":mount",`${A.id}: brace ${v.id}; start both M8s loose on U38, remove stops`,[y[0],y[6],y[4]],S,...w);let C=g.id+":lower";d.has(C)||f(C,`Lower preloaded ${g.id} onto its seats without force; keep supported`,[],g.id+":seat"),p(A.id+":mount",C),f(A.id+":loose",`${A.id}: start M5 from below in the covered hole only; allow slide and yaw`,[y[3]],C),f(b,`${A.id}: alternate M8s then tighten M5 to approved schedule only; recheck and mark. ${Ht}`,[],"square");continue}for(let[C,P]of E.webs)l(A.id,C,P);let R=A.recipe==="mixed"?`Al offset ${E.hand}: M5 into rail, M8 into post`:`${A.recipe} corner`;f(A.id+":loose",`${A.id}: loosely fit ${R} on ${g.id} / ${v.id}`,[y[0],...y.slice(3)],S,...w),f(b,`${A.id}: tighten with hex key; verify both approaches`,[],"square");for(let C of e.filter(E.blocked))p(b,C.id+":seat")}for(let[A,g]of u){if(!g.some(_=>_.half))continue;g.sort((_,y)=>_.mm-y.mm);let v;for(let[_,y]of g.entries()){let w=g[_-1];if(w&&w.mm+w.half>y.mm-y.half+1e-7)throw Error(`U38 ${w.id} / ${y.id}: nuts overlap in ${A}`);y.slide&&(v&&v!==y.id&&p(v+":insert",y.id+":insert"),v=y.id)}}if(n.some(A=>A.seat)){let A=_=>e.find(y=>y.id===_.rail).at[2],g=n.filter(_=>e.some(y=>y.id===_.post&&y.axis===2)),v=[...new Set(g.map(A))].sort((_,y)=>_-y);for(let[_,y]of v.entries())if(_){let w=g.filter(S=>A(S)===v[_-1]);for(let S of g.filter(b=>A(b)===y))for(let b of w)p(b.id+":loose",S.id+(S.seat?":mount":":loose"))}}n.length&&f("square","Square the loose frame; compare diagonals",[],...n.map(A=>A.id+":loose"));for(let A of s){let{width:g,length:v,thickness:_}=mt.shoe.dim,[y,w,S]=A.at;l(A.id,A.at,[y+g,w+v,S+_]),f(A.id+":plate",`Stage plate ${A.id}`,[A.id])}for(let A of a)f(A.id+":attach",`${A.id}: ${Ke.attach.entry} on ${A.host}`,[A.id,A.id+":bolt"],A.host+":plate");for(let A of r)f(A.id+":support",`${A.host}: ${Ke.support.entry} (${A.height} mm)`,[A.id],...n.filter(g=>g.entry==="slide"&&[g.post,g.rail].includes(A.host)).map(g=>g.id+":insert")),p(A.id+":support",A.host+":seat");for(let A of i)f(A.id+":panel",`Lay ${A.id}, ${A.size.join(" \xD7 ")} mm`,[A.id],...e.map(g=>g.id+":seat"),...n.map(g=>g.id+":lock"));sr(t,c);let m=new Map;for(let A of n)if(A.seat){let g=m.get(A.rail)??[];g.push(A.id),m.set(A.rail,g)}let x=[];for(;d.size;){let A=[...d.values()].filter(_=>_.after.every(y=>!d.has(y))),g=A.find(_=>_.id.endsWith(":insert")&&!_.after.some(y=>y.endsWith(":seat"))),v=g?[g]:A.filter(_=>!_.id.endsWith(":mount"));if(!g)for(let[_,y]of m){let w=y.map(b=>b+":mount");if(!w.every(b=>A.some(B=>B.id===b)))continue;let S=[...w,_+":lower",...y.map(b=>b+":loose")];v.push(...S.map(b=>d.get(b))),m.delete(_)}if(!v.length){let _=[...d.values()].flatMap(y=>y.after.filter(w=>d.has(w)&&w.endsWith(":lock")&&y.id.endsWith(":seat")).map(w=>`${w} requires key access before ${y.id}`));throw Error("no assembly order: "+(_.length?_.join("; "):[...d.keys()].join(", ")))}for(let _ of v){if(_.after.some(y=>d.has(y)))throw Error("missing prerequisite for "+_.id);d.delete(_.id),x.push(_)}}for(let[A,g]of c.entries())for(let v of c.slice(A+1))if(g.id!==v.id&&it.every(_=>Math.min(g.hi[_],v.hi[_])-Math.max(g.lo[_],v.lo[_])>1e-7))throw Error(`hardware overlap: ${g.id} / ${v.id}`);return x}var yo=new Set(nr);function Mo(o){let t=[];for(let{kind:e,group:n}of o){let i=t.find(s=>s.group===n&&s.kind===e);i?i.count++:t.push({kind:e,group:n,count:1,provisional:!0,...yo.has(e)?{status:Ht}:{}})}return t}function or(o){let t=er(o),e=rr(o),n=ue(o),i=[],s=d=>n.bars.find(f=>f.id===d);function r(d,f,p,m,x="hardware"){i.push({id:d,kind:f,centre:p,size:m,group:x,provisional:!0})}let a=(d,f)=>it.map(p=>d[p]+f[p]/2);for(let d of n.bars)r(d.id,`${d.width}x${d.width}`,a(d.at,he(d)),he(d),"bar");for(let d of n.boards)r(d.id,"birch ply "+d.size.join("x"),a(d.at,d.size),d.size,"board");for(let d of n.supports){let f=s(d.host),[p,m,x]=f.at;r(d.id,"foot assembly?",[p+f.width/2,m+f.width/2,x-d.height/2],[f.width,f.width,d.height])}for(let d of n.joints){if(d.seat){for(let w of Pn(d.id,d.seat))r(w.id,w.kind,w.centre,w.size);continue}let{shift:f,railFix:p,postFix:m,hand:x}=Nt(d,s(d.rail),s(d.post)),[A,g,v,_,y]=pt[d.recipe].consumes.map(w=>d.id+":"+w);if(d.recipe==="mixed"){let[w,S,b,B,E]=pt.mixed.budget,{web:T}=pt.mixed.angle;r(A,`${w} ${x}?`,f(5,5),[10,10,10]),r(g,S,p(-3),[4,4,4]),r(v,b,m(-7),[6,6,6]),r(_,B,p(T+mt["bolt-s"].dim.head_height/2),[5,5,5]),r(y,E,m(T+mt["bolt-l"].dim.head_height/2),[8,8,8]);continue}r(A,d.recipe+" corner?",f(6,6),[10,10,10]),r(g,"nut?",p(-2),[4,4,4]),r(v,"nut?",m(-2),[4,4,4]),r(_,"screw?",p(4),[5,5,5]),r(y,"screw?",m(4),[5,5,5])}let{width:c,length:l,thickness:u}=mt.shoe.dim;for(let d of n.plates)r(d.id,"shoe",a(d.at,[c,l,u]),[c,l,u]);for(let d of n.attachments){let[f,p,m]=n.plates.find(A=>A.id===d.host).at,x=mt.castor.dim.mount_height;r(d.id,"castor",[f+c/2,p+l/2,m-x/2],[75,75,x]),r(d.id+":bolt","M12 bolt?",[f+c/2,p+l/2,m],[12,12,12])}let h=Mo(i);return{...t,members:n.bars.map(d=>({...d,provisional:!0})),steps:e,items:i,bom:h,hardware:h.filter(d=>d.group==="hardware"),boards:i.filter(d=>d.group==="board"),joints:n.joints,recipes:pt,mounts:Ke,status:"PROVISIONAL: layout envelopes and hardware symbols only; not cleared for fabrication"+(n.joints.some(d=>d.seat)?"; "+Ht:"")}}var Ii=[["left","right"],["front","back"],["bottom","top"]];function Ri(o,t,e,n){return{...o,face:Ii[t][e>0?1:0],from:Ii[o.axis][0],mm:Number((n[o.axis]-o.at[o.axis]).toFixed(6))}}function ar(o,t){let[e,n,i]=o.at,[s,r,a]=o.size,c=t.filter(l=>l.axis===2&&l.at[1]<n+r&&tt(l,1)>n&&l.at[2]<i+a&&tt(l,2)>i);return c.some(l=>Math.abs(tt(l,0)-e)<1e-7)&&c.some(l=>Math.abs(l.at[0]-e-s)<1e-7)?`${s} mm between posts, no nominal clearance.`:""}function lr(o){let t=or(o),e=ue(o),n=new Map(t.items.map(l=>[l.id,l])),i=new Map(e.bars.map(l=>[l.id,l])),s=new Map(t.joints.map(l=>[l.id,l])),r=[];for(let l of t.steps){let[u,h="square"]=l.id.split(":"),d=h==="mount"||h==="lower"?"loose":h,f=h==="lower"?t.joints.find(v=>v.seat&&v.rail===u):s.get(u),p=i.get(f?.rail??u),m=JSON.stringify([d,p?.at[2]??n.get(u)?.centre[2],p?.width,p?.axis===2,f?.entry,f?.recipe,f?.side]),x=r.at(-1),A=f?.seat&&d==="loose",g=x&&(A?h==="mount"&&x.actions.filter(v=>v.id.endsWith(":loose")).length>=13:x.actions.length>=(f?14:7));(!x||x.key!==m||g)&&(x={phase:d,key:m,actions:[],tray:[]},r.push(x)),x.actions.push(l);for(let v of l.add){let _=n.get(v);H(_,"Unknown or repeated pick: "+v),n.delete(v);let y=x.tray.find(({parts:[w]})=>w.kind===_.kind&&w.group===_.group&&i.get(w.id)?.length===i.get(v)?.length);y?(y.parts.push(_),y.count++):x.tray.push({parts:[_],count:1})}}H(!n.size,"Unscheduled parts: "+[...n.keys()].join(", ")),H(r.length,"Add a part before opening the guide.");let a=new Map,c=r.map(l=>{let u=l.actions.filter(_=>!_.id.endsWith(":mount")&&!_.id.endsWith(":lower")).map(_=>_.id.split(":")[0]),h=u.flatMap(_=>{let y=l.phase==="square"?void 0:s.get(_);if(!y)return[];let w=i.get(y.rail),S=i.get(y.post),b=Nt(y,w,S),B=3-w.axis-S.axis,E=Ii[B],T=y.recipe==="mixed"||y.seat?E[w.at[B]>S.at[B]+10?1:0]:"";return[{joint:y,flush:T,hand:y.recipe==="mixed"?b.hand:"",rail:Ri(w,S.axis,y.side,b.railFix()),post:Ri(S,w.axis,y.start?1:-1,b.postFix()),lower:y.seat?Ri(S,w.axis,y.start?1:-1,y.seat.M8[1]):void 0}]}),d=h[0]?.joint,f=d&&t.recipes[d.recipe],p=d?.recipe==="mixed"?"M5 on the rail, M8 on the post.":"Stop until nut, screw and slot sizes are confirmed.";function m(){let _=!0;for(let{rail:S,post:b,lower:B}of h)for(let E of B?[S,B,b]:[S,b]){let T=E.id+":"+E.face,D=a.get(T)??-1/0;E.mm<=D&&(_=!1),a.set(T,Math.max(D,E.mm))}let w=h.every(S=>S.post.axis===2)?"For posts, feed from the top. For rails, feed from the end opposite the measuring end.":"Feed from the end opposite the measuring end.";return _?w+(d.seat?" Hold with removable stops.":" Tape the nuts in place."):"Stop and check the feed path. A nut may already block this slot."}let[x,A,g,v]=(()=>{if(d?.seat){if(l.phase==="insert")return["Load the U38 slots","Rule \xB7 stops","Mark the slots. Load two M8 sliders per seat, lower first, ribs out. End-feed each M5 hammer nut crossways, boss down. Check both lips; do not turn it.",m()];if(l.phase==="loose")return["Fit the U38 seats","Hex keys \xB7 clamps","Brace the posts. Leave both M8s loose on each seat. Remove slider stops. Lower the rail without force. Start one M5 per seat from below in the covered hole only.","Seats slide vertically. Support the rails against slide and yaw until square."];if(l.phase==="lock")return["Lock the U38 seats","Hex keys \xB7 square","Use an approved tightening schedule. Alternate the two M8s, then tighten the M5. Recheck and mark each joint.","No motion intended. Friction holds the setting. Stop if it slips; keep external bracing."]}switch(l.phase){case"insert":return d.entry==="hammer"?["Drop in the nuts","Rule \xB7 tape","Drop one nut into each marked slot only if it can turn and seat under both lips. "+p,"Stop if the turn is blocked. End feeding needs a different order."]:["Load the slots","Rule \xB7 tape","Mark both slots in each row. Slide one nut per mark in from an open end while the bars are loose. "+p,m()];case"seat":return i.get(u[0])?.axis===2?["Brace the uprights","Level \xB7 clamps","Locate each bottom end on the layout. Use independent supports to hold the uprights plumb.","Brace against tipping in both directions. Never leave loose posts standing alone."]:["Set out the bars","Rule \xB7 clamps","Arrange this set flat on the bench. Check the labels and gaps. Z is the final height of the underside.","Keep each set separate and supported until its joints are fitted."];case"loose":return["Fit the brackets","Hex keys \xB7 clamps","Support one rail at a time. Butt it to the post, start both screws and leave them loose. "+p,f.loose.length?"Nuts can slide and brackets can pivot. Keep the braces on.":"Check for play."];case"square":return["Square the frame","Tape measure \xB7 square","Check each corner with a square. Compare both diagonals of each rectangular bay. Adjust until they match, then clamp.","All corners are still loose. Keep the braces on."];case"lock":return["Tighten both legs","Hex keys \xB7 tape measure","Check key access on both legs. Tighten both screws at each listed corner in stages. Recheck the diagonals.",f.tight.length?f.tight.join(", "):"Expect no motion at these joints. Stop if a bracket slips."];case"support":return["Match the feet","Rule \xB7 square","Pair each foot with the bottom of its post before standing it up. Stop until the receiver and height are verified.","Foot retention is unknown. Do not rely on the feet for stability."];case"plate":return["Lay out the plates","Rule","Position each plate flat. The centre hole takes the castor bolt; check the separate frame fixing.","Keep the plates supported. Frame fixings are not included."];case"attach":return["Match the castors","Spanner \xB7 gauge","Check the through bolt and head access before attaching each castor to its plate. Confirm the bore and thread first.","After tightening: "+t.mounts.attach.tight.join("; ")+"."];case"panel":return["Position the boards","Tape measure","Check clearance into the opening and bearing on both sides. Lay each board flat only if it fits without force.",[...Array.from(new Set(e.boards.filter(_=>u.includes(_.id)).map(_=>ar(_,e.bars)))).filter(Boolean).map(_=>e.boards.filter(y=>u.includes(y.id)&&ar(y,e.bars)===_).map(y=>y.id).join(", ")+": "+_),"No fixing is specified. Keep the boards unloaded."].filter(Boolean).join(" ")];default:throw Error("Unknown operation: "+l.phase)}})();return{...l,title:x,tool:A,action:g,motion:v,pairs:h,ids:u}});return{plan:t,state:e,pages:c}}var Rr=1;var Ir=3,Ts=0,Fr=1;var Ur=1;var Lr=100;var Or=204,Nr=205;var ss=0,rs=1,os=2,ti=3,as=4,ls=5,cs=6,hs=7,Bs=0,zr=1,kr=2;var Ps=1,Ds=2,Rs=3,Is=4,Fs=5,Us=6,Ls=7;var Os=300,Vr=301,Ns=302;var Gr=306,us=1e3,on=1001,ds=1002;var Hr=1006;var Wr=1008;var Qr=1009;var Xr=1015;var Yr=1023;var hn=2300,ei=2301,Jn=2302,fs=2303,ps=2400,As=2401,ms=2402;var zs="",Lt="srgb",gs="srgb-linear",_s="linear",Kn="srgb";var $n=7680;var jr=519;var ks=35044;var He=2e3,xs=2001;function So(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function wo(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function vs(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var cr={},Xe=null;function ys(...o){let t="THREE."+o.shift();Xe?Xe("log",t,...o):console.log(t,...o)}function qr(o){let t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=o[1];e&&e.isStackTrace?o[0]+=" "+e.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function lt(...o){o=qr(o);let t="THREE."+o.shift();if(Xe)Xe("warn",t,...o);else{let e=o[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...o)}}function st(...o){o=qr(o);let t="THREE."+o.shift();if(Xe)Xe("error",t,...o);else{let e=o[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...o)}}function We(...o){let t=o.join(" ");t in cr||(cr[t]=!0,lt(...o))}var bo={[ss]:rs,[os]:cs,[as]:hs,[ti]:ls,[rs]:ss,[cs]:os,[hs]:as,[ls]:ti},ge=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},_t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eu=Math.PI/180,Eo=180/Math.PI;function se(){let o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_t[o&255]+_t[o>>8&255]+_t[o>>16&255]+_t[o>>24&255]+"-"+_t[t&255]+_t[t>>8&255]+"-"+_t[t>>16&15|64]+_t[t>>24&255]+"-"+_t[e&63|128]+_t[e>>8&255]+"-"+_t[e>>16&255]+_t[e>>24&255]+_t[n&255]+_t[n>>8&255]+_t[n>>16&255]+_t[n>>24&255]).toLowerCase()}function X(o,t,e){return Math.max(t,Math.min(e,o))}function Co(o,t){return(o%t+t)%t}function Fi(o,t,e){return(1-e)*o+e*t}function Xt(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:case Uint8ClampedArray:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var O=class o{static{o.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=X(this.x,t.x,e.x),this.y=X(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=X(this.x,t,e),this.y=X(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(X(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3],d=s[r+0],f=s[r+1],p=s[r+2],m=s[r+3];if(h!==m||c!==d||l!==f||u!==p){let x=c*d+l*f+u*p+h*m;x<0&&(d=-d,f=-f,p=-p,m=-m,x=-x);let A=1-a;if(x<.9995){let g=Math.acos(x),v=Math.sin(g);A=Math.sin(A*g)/v,a=Math.sin(a*g)/v,c=c*A+d*a,l=l*A+f*a,u=u*A+p*a,h=h*A+m*a}else{c=c*A+d*a,l=l*A+f*a,u=u*A+p*a,h=h*A+m*a;let g=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=g,l*=g,u*=g,h*=g}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=s[r],d=s[r+1],f=s[r+2],p=s[r+3];return t[e]=a*p+u*h+c*f-l*d,t[e+1]=c*p+u*d+l*h-a*f,t[e+2]=l*p+u*f+a*d-c*h,t[e+3]=u*p-a*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(s/2),d=c(n/2),f=c(i/2),p=c(s/2);switch(r){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(X(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+i*l-s*c,this._y=i*u+r*c+s*a-n*l,this._z=s*u+r*l+n*c-i*a,this._w=r*u-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,r=-r,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+s*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class o{static{o.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hr.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*i-a*n),u=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+c*l+r*h-a*u,this.y=n+c*u+a*l-s*h,this.z=i+c*h+s*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=X(this.x,t.x,e.x),this.y=X(this.y,t.y,e.y),this.z=X(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=X(this.x,t,e),this.y=X(this.y,t,e),this.z=X(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ui.copy(this).projectOnVector(t),this.sub(Ui)}reflect(t){return this.sub(Ui.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(X(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ui=new M,hr=new jt,W=class o{static{o.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l)}set(t,e,n,i,s,r,a,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],m=i[0],x=i[3],A=i[6],g=i[1],v=i[4],_=i[7],y=i[2],w=i[5],S=i[8];return s[0]=r*m+a*g+c*y,s[3]=r*x+a*v+c*w,s[6]=r*A+a*_+c*S,s[1]=l*m+u*g+h*y,s[4]=l*x+u*v+h*w,s[7]=l*A+u*_+h*S,s[2]=d*m+f*g+p*y,s[5]=d*x+f*v+p*w,s[8]=d*A+f*_+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*s*u+n*a*c+i*s*l-i*r*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*r-a*l,d=a*c-u*s,f=l*s-r*c,p=e*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*l-u*n)*m,t[2]=(a*n-i*r)*m,t[3]=d*m,t[4]=(u*e-i*c)*m,t[5]=(i*s-a*e)*m,t[6]=f*m,t[7]=(n*c-l*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-i*l,i*c,-i*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return We("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Li.makeScale(t,e)),this}rotate(t){return We("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Li.makeRotation(-t)),this}translate(t,e){return We("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Li.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Li=new W,ur=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dr=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function To(){let o={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Kn&&(i.r=re(i.r),i.g=re(i.g),i.b=re(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Kn&&(i.r=Qe(i.r),i.g=Qe(i.g),i.b=Qe(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zs?_s:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return We("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return We("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[gs]:{primaries:t,whitePoint:n,transfer:_s,toXYZ:ur,fromXYZ:dr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:t,whitePoint:n,transfer:Kn,toXYZ:ur,fromXYZ:dr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),o}var Ut=To();function re(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Qe(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Re,ni=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Re===void 0&&(Re=vs("canvas")),Re.width=t.width,Re.height=t.height;let i=Re.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Re}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=re(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(re(e[n]/255)*255):e[n]=re(e[n]);return{data:e,width:t.width,height:t.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bo=0,ii=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bo++}),this.uuid=se(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Oi(i[r].image)):s.push(Oi(i[r]))}else s=Oi(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Oi(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?ni.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Po=0,Ni=new M,Ye=class o extends ge{constructor(t=o.DEFAULT_IMAGE,e=o.DEFAULT_MAPPING,n=on,i=on,s=Hr,r=Wr,a=Yr,c=Qr,l=o.DEFAULT_ANISOTROPY,u=zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Po++}),this.uuid=se(),this.name="",this.source=new ii(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new O(0,0),this.repeat=new O(1,1),this.center=new O(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ni).x}get height(){return this.source.getSize(Ni).y}get depth(){return this.source.getSize(Ni).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){lt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Os)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case on:t.x=t.x<0?0:1;break;case ds:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case on:t.y=t.y<0?0:1;break;case ds:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Os;Ye.DEFAULT_ANISOTROPY=1;var je=class o{static{o.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],m=c[2],x=c[6],A=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+x)<.1&&Math.abs(l+f+A-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(f+1)/2,y=(A+1)/2,w=(u+d)/4,S=(h+m)/4,b=(p+x)/4;return v>_&&v>y?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=w/n,s=S/n):_>y?_<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(_),n=w/i,s=b/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=S/s,i=b/s),this.set(n,i,s,e),this}let g=Math.sqrt((x-p)*(x-p)+(h-m)*(h-m)+(d-u)*(d-u));return Math.abs(g)<.001&&(g=1),this.x=(x-p)/g,this.y=(h-m)/g,this.z=(d-u)/g,this.w=Math.acos((l+f+A-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=X(this.x,t.x,e.x),this.y=X(this.y,t.y,e.y),this.z=X(this.z,t.z,e.z),this.w=X(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=X(this.x,t,e),this.y=X(this.y,t,e),this.z=X(this.z,t,e),this.w=X(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(X(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var gt=class o{static{o.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,c,l,u,h,d,f,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,l,u,h,d,f,p,m,x)}set(t,e,n,i,s,r,a,c,l,u,h,d,f,p,m,x){let A=this.elements;return A[0]=t,A[4]=e,A[8]=n,A[12]=i,A[1]=s,A[5]=r,A[9]=a,A[13]=c,A[2]=l,A[6]=u,A[10]=h,A[14]=d,A[3]=f,A[7]=p,A[11]=m,A[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ie.setFromMatrixColumn(t,0).length(),s=1/Ie.setFromMatrixColumn(t,1).length(),r=1/Ie.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*u,f=r*h,p=a*u,m=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+p*l,e[5]=d-m*l,e[9]=-a*c,e[2]=m-d*l,e[6]=p+f*l,e[10]=r*c}else if(t.order==="YXZ"){let d=c*u,f=c*h,p=l*u,m=l*h;e[0]=d+m*a,e[4]=p*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=f*a-p,e[6]=m+d*a,e[10]=r*c}else if(t.order==="ZXY"){let d=c*u,f=c*h,p=l*u,m=l*h;e[0]=d-m*a,e[4]=-r*h,e[8]=p+f*a,e[1]=f+p*a,e[5]=r*u,e[9]=m-d*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){let d=r*u,f=r*h,p=a*u,m=a*h;e[0]=c*u,e[4]=p*l-f,e[8]=d*l+m,e[1]=c*h,e[5]=m*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){let d=r*c,f=r*l,p=a*c,m=a*l;e[0]=c*u,e[4]=m-d*h,e[8]=p*h+f,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=f*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=r*c,f=r*l,p=a*c,m=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+m,e[5]=r*u,e[9]=f*h-p,e[2]=p*h-f,e[6]=a*u,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Do,t,Ro)}lookAt(t,e,n){let i=this.elements;return Bt.subVectors(t,e),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),de.crossVectors(n,Bt),de.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),de.crossVectors(n,Bt)),de.normalize(),Dn.crossVectors(Bt,de),i[0]=de.x,i[4]=Dn.x,i[8]=Bt.x,i[1]=de.y,i[5]=Dn.y,i[9]=Bt.y,i[2]=de.z,i[6]=Dn.z,i[10]=Bt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],m=n[6],x=n[10],A=n[14],g=n[3],v=n[7],_=n[11],y=n[15],w=i[0],S=i[4],b=i[8],B=i[12],E=i[1],T=i[5],D=i[9],R=i[13],C=i[2],P=i[6],k=i[10],N=i[14],G=i[3],q=i[7],j=i[11],Z=i[15];return s[0]=r*w+a*E+c*C+l*G,s[4]=r*S+a*T+c*P+l*q,s[8]=r*b+a*D+c*k+l*j,s[12]=r*B+a*R+c*N+l*Z,s[1]=u*w+h*E+d*C+f*G,s[5]=u*S+h*T+d*P+f*q,s[9]=u*b+h*D+d*k+f*j,s[13]=u*B+h*R+d*N+f*Z,s[2]=p*w+m*E+x*C+A*G,s[6]=p*S+m*T+x*P+A*q,s[10]=p*b+m*D+x*k+A*j,s[14]=p*B+m*R+x*N+A*Z,s[3]=g*w+v*E+_*C+y*G,s[7]=g*S+v*T+_*P+y*q,s[11]=g*b+v*D+_*k+y*j,s[15]=g*B+v*R+_*N+y*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],p=t[3],m=t[7],x=t[11],A=t[15],g=c*f-l*d,v=a*f-l*h,_=a*d-c*h,y=r*f-l*u,w=r*d-c*u,S=r*h-a*u;return e*(m*g-x*v+A*_)-n*(p*g-x*y+A*w)+i*(p*v-m*y+A*S)-s*(p*_-m*w+x*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(r*u-a*l)-n*(s*u-a*c)+i*(s*l-r*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],p=t[12],m=t[13],x=t[14],A=t[15],g=e*a-n*r,v=e*c-i*r,_=e*l-s*r,y=n*c-i*a,w=n*l-s*a,S=i*l-s*c,b=u*m-h*p,B=u*x-d*p,E=u*A-f*p,T=h*x-d*m,D=h*A-f*m,R=d*A-f*x,C=g*R-v*D+_*T+y*E-w*B+S*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=(a*R-c*D+l*T)*P,t[1]=(i*D-n*R-s*T)*P,t[2]=(m*S-x*w+A*y)*P,t[3]=(d*w-h*S-f*y)*P,t[4]=(c*E-r*R-l*B)*P,t[5]=(e*R-i*E+s*B)*P,t[6]=(x*_-p*S-A*v)*P,t[7]=(u*S-d*_+f*v)*P,t[8]=(r*D-a*E+l*b)*P,t[9]=(n*E-e*D-s*b)*P,t[10]=(p*w-m*_+A*g)*P,t[11]=(h*_-u*w-f*g)*P,t[12]=(a*B-r*T-c*b)*P,t[13]=(e*T-n*B+i*b)*P,t[14]=(m*v-p*y-x*g)*P,t[15]=(u*y-h*v+d*g)*P,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,l=s*r,u=s*a;return this.set(l*r+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*r,0,l*c-i*a,u*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,l=s+s,u=r+r,h=a+a,d=s*l,f=s*u,p=s*h,m=r*u,x=r*h,A=a*h,g=c*l,v=c*u,_=c*h,y=n.x,w=n.y,S=n.z;return i[0]=(1-(m+A))*y,i[1]=(f+_)*y,i[2]=(p-v)*y,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+A))*w,i[6]=(x+g)*w,i[7]=0,i[8]=(p+v)*S,i[9]=(x-g)*S,i[10]=(1-(d+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Ie.set(i[0],i[1],i[2]).length(),a=Ie.set(i[4],i[5],i[6]).length(),c=Ie.set(i[8],i[9],i[10]).length();s<0&&(r=-r),kt.copy(this);let l=1/r,u=1/a,h=1/c;return kt.elements[0]*=l,kt.elements[1]*=l,kt.elements[2]*=l,kt.elements[4]*=u,kt.elements[5]*=u,kt.elements[6]*=u,kt.elements[8]*=h,kt.elements[9]*=h,kt.elements[10]*=h,e.setFromRotationMatrix(kt),n.x=r,n.y=a,n.z=c,this}makePerspective(t,e,n,i,s,r,a=He,c=!1){let l=this.elements,u=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,m;if(c)p=s/(r-s),m=r*s/(r-s);else if(a===He)p=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===xs)p=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=He,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,m;if(c)p=1/(r-s),m=r/(r-s);else if(a===He)p=-2/(r-s),m=-(r+s)/(r-s);else if(a===xs)p=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ie=new M,kt=new gt,Do=new M(0,0,0),Ro=new M(1,1,1),de=new M,Dn=new M,Bt=new M,fr=new gt,pr=new jt,_e=class o{constructor(t=0,e=0,n=0,i=o.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(X(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-X(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(X(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-X(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(X(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-X(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pr.setFromEuler(this),this.setFromQuaternion(pr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_e.DEFAULT_ORDER="XYZ";var si=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Io=0,Ar=new M,Fe=new jt,$t=new gt,Rn=new M,en=new M,Fo=new M,Uo=new jt,mr=new M(1,0,0),gr=new M(0,1,0),_r=new M(0,0,1),xr={type:"added"},Lo={type:"removed"},Ue={type:"childadded",child:null},zi={type:"childremoved",child:null},qt=class o extends ge{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Io++}),this.uuid=se(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let t=new M,e=new _e,n=new jt,i=new M(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gt},normalMatrix:{value:new W}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new si,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fe.setFromAxisAngle(t,e),this.quaternion.multiply(Fe),this}rotateOnWorldAxis(t,e){return Fe.setFromAxisAngle(t,e),this.quaternion.premultiply(Fe),this}rotateX(t){return this.rotateOnAxis(mr,t)}rotateY(t){return this.rotateOnAxis(gr,t)}rotateZ(t){return this.rotateOnAxis(_r,t)}translateOnAxis(t,e){return Ar.copy(t).applyQuaternion(this.quaternion),this.position.add(Ar.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mr,t)}translateY(t){return this.translateOnAxis(gr,t)}translateZ(t){return this.translateOnAxis(_r,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($t.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rn.copy(t):Rn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),en.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$t.lookAt(en,Rn,this.up):$t.lookAt(Rn,en,this.up),this.quaternion.setFromRotationMatrix($t),i&&($t.extractRotation(i.matrixWorld),Fe.setFromRotationMatrix($t),this.quaternion.premultiply(Fe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(st("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xr),Ue.child=t,this.dispatchEvent(Ue),Ue.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lo),zi.child=t,this.dispatchEvent(zi),zi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$t.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$t.multiply(t.parent.matrixWorld)),t.applyMatrix4($t),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xr),Ue.child=t,this.dispatchEvent(Ue),Ue.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,t,Fo),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,Uo,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qt.DEFAULT_UP=new M(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fe={h:0,s:0,l:0},In={h:0,s:0,l:0};function ki(o,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?o+(t-o)*6*e:e<1/2?t:e<2/3?o+(t-o)*6*(2/3-e):o}var ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Lt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ut.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ut.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ut.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ut.workingColorSpace){if(t=Co(t,1),e=X(e,0,1),n=X(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ki(r,s,t+1/3),this.g=ki(r,s,t),this.b=ki(r,s,t-1/3)}return Ut.colorSpaceToWorking(this,i),this}setStyle(t,e=Lt){function n(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:lt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Lt){let n=Zr[t.toLowerCase()];return n!==void 0?this.setHex(n,e):lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=re(t.r),this.g=re(t.g),this.b=re(t.b),this}copyLinearToSRGB(t){return this.r=Qe(t.r),this.g=Qe(t.g),this.b=Qe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Lt){return Ut.workingToColorSpace(xt.copy(this),t),Math.round(X(xt.r*255,0,255))*65536+Math.round(X(xt.g*255,0,255))*256+Math.round(X(xt.b*255,0,255))}getHexString(t=Lt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ut.workingColorSpace){Ut.workingToColorSpace(xt.copy(this),e);let n=xt.r,i=xt.g,s=xt.b,r=Math.max(n,i,s),a=Math.min(n,i,s),c,l,u=(a+r)/2;if(a===r)c=0,l=0;else{let h=r-a;switch(l=u<=.5?h/(r+a):h/(2-r-a),r){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Ut.workingColorSpace){return Ut.workingToColorSpace(xt.copy(this),e),t.r=xt.r,t.g=xt.g,t.b=xt.b,t}getStyle(t=Lt){Ut.workingToColorSpace(xt.copy(this),t);let e=xt.r,n=xt.g,i=xt.b;return t!==Lt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fe),this.setHSL(fe.h+t,fe.s+e,fe.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fe),t.getHSL(In);let n=Fi(fe.h,In.h,e),i=Fi(fe.s,In.s,e),s=Fi(fe.l,In.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xt=new ct;ct.NAMES=Zr;var un=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _e,this.environmentIntensity=1,this.environmentRotation=new _e,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vt=new M,te=new M,Vi=new M,ee=new M,Le=new M,Oe=new M,vr=new M,Gi=new M,Hi=new M,Wi=new M,Qi=new je,Xi=new je,Yi=new je,me=class o{constructor(t=new M,e=new M,n=new M){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Vt.subVectors(t,e),i.cross(Vt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Vt.subVectors(i,e),te.subVectors(n,e),Vi.subVectors(t,e);let r=Vt.dot(Vt),a=Vt.dot(te),c=Vt.dot(Vi),l=te.dot(te),u=te.dot(Vi),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,p=(r*u-a*c)*d;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ee)===null?!1:ee.x>=0&&ee.y>=0&&ee.x+ee.y<=1}static getInterpolation(t,e,n,i,s,r,a,c){return this.getBarycoord(t,e,n,i,ee)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ee.x),c.addScaledVector(r,ee.y),c.addScaledVector(a,ee.z),c)}static getInterpolatedAttribute(t,e,n,i,s,r){return Qi.setScalar(0),Xi.setScalar(0),Yi.setScalar(0),Qi.fromBufferAttribute(t,e),Xi.fromBufferAttribute(t,n),Yi.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Qi,s.x),r.addScaledVector(Xi,s.y),r.addScaledVector(Yi,s.z),r}static isFrontFacing(t,e,n,i){return Vt.subVectors(n,e),te.subVectors(t,e),Vt.cross(te).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vt.subVectors(this.c,this.b),te.subVectors(this.a,this.b),Vt.cross(te).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return o.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return o.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return o.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return o.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return o.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;Le.subVectors(i,n),Oe.subVectors(s,n),Gi.subVectors(t,n);let c=Le.dot(Gi),l=Oe.dot(Gi);if(c<=0&&l<=0)return e.copy(n);Hi.subVectors(t,i);let u=Le.dot(Hi),h=Oe.dot(Hi);if(u>=0&&h<=u)return e.copy(i);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),e.copy(n).addScaledVector(Le,r);Wi.subVectors(t,s);let f=Le.dot(Wi),p=Oe.dot(Wi);if(p>=0&&f<=p)return e.copy(s);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Oe,a);let x=u*p-f*h;if(x<=0&&h-u>=0&&f-p>=0)return vr.subVectors(s,i),a=(h-u)/(h-u+(f-p)),e.copy(i).addScaledVector(vr,a);let A=1/(x+m+d);return r=m*A,a=d*A,e.copy(n).addScaledVector(Le,r).addScaledVector(Oe,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xe=class{constructor(t=new M(1/0,1/0,1/0),e=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Gt):Gt.fromBufferAttribute(s,r),Gt.applyMatrix4(t.matrixWorld),this.expandByPoint(Gt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fn.copy(n.boundingBox)),Fn.applyMatrix4(t.matrixWorld),this.union(Fn)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gt),Gt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nn),Un.subVectors(this.max,nn),Ne.subVectors(t.a,nn),ze.subVectors(t.b,nn),ke.subVectors(t.c,nn),pe.subVectors(ze,Ne),Ae.subVectors(ke,ze),be.subVectors(Ne,ke);let e=[0,-pe.z,pe.y,0,-Ae.z,Ae.y,0,-be.z,be.y,pe.z,0,-pe.x,Ae.z,0,-Ae.x,be.z,0,-be.x,-pe.y,pe.x,0,-Ae.y,Ae.x,0,-be.y,be.x,0];return!ji(e,Ne,ze,ke,Un)||(e=[1,0,0,0,1,0,0,0,1],!ji(e,Ne,ze,ke,Un))?!1:(Ln.crossVectors(pe,Ae),e=[Ln.x,Ln.y,Ln.z],ji(e,Ne,ze,ke,Un))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ne[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ne[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ne[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ne[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ne[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ne[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ne[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ne[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ne),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ne=[new M,new M,new M,new M,new M,new M,new M,new M],Gt=new M,Fn=new xe,Ne=new M,ze=new M,ke=new M,pe=new M,Ae=new M,be=new M,nn=new M,Un=new M,Ln=new M,Ee=new M;function ji(o,t,e,n,i){for(let s=0,r=o.length-3;s<=r;s+=3){Ee.fromArray(o,s);let a=i.x*Math.abs(Ee.x)+i.y*Math.abs(Ee.y)+i.z*Math.abs(Ee.z),c=t.dot(Ee),l=e.dot(Ee),u=n.dot(Ee);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var dt=new M,On=new O,Oo=0,Yt=class extends ge{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Oo++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ks,this.updateRanges=[],this.gpuType=Xr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix3(t),this.setXY(e,On.x,On.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dt.fromBufferAttribute(this,e),dt.applyMatrix3(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dt.fromBufferAttribute(this,e),dt.applyMatrix4(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dt.fromBufferAttribute(this,e),dt.applyNormalMatrix(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dt.fromBufferAttribute(this,e),dt.transformDirection(t),this.setXYZ(e,dt.x,dt.y,dt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xt(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xt(e,this.array)),e}setX(t,e){return this.normalized&&(e=$(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xt(e,this.array)),e}setY(t,e){return this.normalized&&(e=$(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xt(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xt(e,this.array)),e}setW(t,e){return this.normalized&&(e=$(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$(e,this.array),n=$(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$(e,this.array),n=$(n,this.array),i=$(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=$(e,this.array),n=$(n,this.array),i=$(i,this.array),s=$(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ri=class extends Yt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oi=class extends Yt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends Yt{constructor(t,e,n){super(new Float32Array(t),e,n)}},No=new xe,sn=new M,qi=new M,dn=class{constructor(t=new M,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):No.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sn.subVectors(t,this.center);let e=sn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(sn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sn.copy(t.center).add(qi)),this.expandByPoint(sn.copy(t.center).sub(qi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zo=0,Ft=new gt,Zi=new qt,Ve=new M,Pt=new xe,rn=new xe,At=new M,oe=class o extends ge{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zo++}),this.uuid=se(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(So(t)?oi:ri)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new W().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ft.makeRotationFromQuaternion(t),this.applyMatrix4(Ft),this}rotateX(t){return Ft.makeRotationX(t),this.applyMatrix4(Ft),this}rotateY(t){return Ft.makeRotationY(t),this.applyMatrix4(Ft),this}rotateZ(t){return Ft.makeRotationZ(t),this.applyMatrix4(Ft),this}translate(t,e,n){return Ft.makeTranslation(t,e,n),this.applyMatrix4(Ft),this}scale(t,e,n){return Ft.makeScale(t,e,n),this.applyMatrix4(Ft),this}lookAt(t){return Zi.lookAt(t),Zi.updateMatrix(),this.applyMatrix4(Zi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ve).negate(),this.translate(Ve.x,Ve.y,Ve.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Pt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Pt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Pt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Pt.min),this.boundingBox.expandByPoint(Pt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(t){let n=this.boundingSphere.center;if(Pt.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];rn.setFromBufferAttribute(a),this.morphTargetsRelative?(At.addVectors(Pt.min,rn.min),Pt.expandByPoint(At),At.addVectors(Pt.max,rn.max),Pt.expandByPoint(At)):(Pt.expandByPoint(rn.min),Pt.expandByPoint(rn.max))}Pt.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)At.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(At));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)At.fromBufferAttribute(a,l),c&&(Ve.fromBufferAttribute(t,l),At.add(Ve)),i=Math.max(i,n.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],c=[];for(let b=0;b<n.count;b++)a[b]=new M,c[b]=new M;let l=new M,u=new M,h=new M,d=new O,f=new O,p=new O,m=new M,x=new M;function A(b,B,E){l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,B),h.fromBufferAttribute(n,E),d.fromBufferAttribute(s,b),f.fromBufferAttribute(s,B),p.fromBufferAttribute(s,E),u.sub(l),h.sub(l),f.sub(d),p.sub(d);let T=1/(f.x*p.y-p.x*f.y);isFinite(T)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(T),x.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(T),a[b].add(m),a[B].add(m),a[E].add(m),c[b].add(x),c[B].add(x),c[E].add(x))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let b=0,B=g.length;b<B;++b){let E=g[b],T=E.start,D=E.count;for(let R=T,C=T+D;R<C;R+=3)A(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new M,_=new M,y=new M,w=new M;function S(b){y.fromBufferAttribute(i,b),w.copy(y);let B=a[b];v.copy(B),v.sub(y.multiplyScalar(y.dot(B))).normalize(),_.crossVectors(w,B);let T=_.dot(c[b])<0?-1:1;r.setXYZW(b,v.x,v.y,v.z,T)}for(let b=0,B=g.length;b<B;++b){let E=g[b],T=E.start,D=E.count;for(let R=T,C=T+D;R<C;R+=3)S(t.getX(R+0)),S(t.getX(R+1)),S(t.getX(R+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new M,s=new M,r=new M,a=new M,c=new M,l=new M,u=new M,h=new M;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),m=t.getX(d+1),x=t.getX(d+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),u.subVectors(r,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)At.fromBufferAttribute(t,e),At.normalize(),t.setXYZ(e,At.x,At.y,At.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let m=0,x=c.length;m<x;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*u;for(let A=0;A<u;A++)d[p++]=l[f++]}return new Yt(d,u,h)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new o,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let s=t.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,u=r.length;l<u;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ks,this.updateRanges=[],this.version=0,this.uuid=se()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=se()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=se()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},vt=new M,pn=class o{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vt.fromBufferAttribute(this,e),vt.applyMatrix4(t),this.setXYZ(e,vt.x,vt.y,vt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vt.fromBufferAttribute(this,e),vt.applyNormalMatrix(t),this.setXYZ(e,vt.x,vt.y,vt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vt.fromBufferAttribute(this,e),vt.transformDirection(t),this.setXYZ(e,vt.x,vt.y,vt.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xt(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=$(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xt(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xt(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xt(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xt(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=$(e,this.array),n=$(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=$(e,this.array),n=$(n,this.array),i=$(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$(e,this.array),n=$(n,this.array),i=$(i,this.array),s=$(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ys("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Yt(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new o(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ys("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ji=new M,ko=new M,Vo=new W,ai=class{constructor(t=new M(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ji.subVectors(n,e).cross(ko.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ji),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vo.getNormalMatrix(t),i=this.coplanarPoint(Ji).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Go=0,li=class extends ge{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Go++}),this.uuid=se(),this.name="",this.type="Material",this.blending=Ur,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Or,this.blendDst=Nr,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$n,this.stencilZFail=$n,this.stencilZPass=$n,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){lt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let c=s[a];delete c.metadata,r.push(c)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ai().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new O().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new O().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ie=new M,Ki=new M,Nn=new M,zn=new M,ci=class{constructor(t=new M,e=new M(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ie)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ie.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ie.copy(this.origin).addScaledVector(this.direction,e),ie.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ki.copy(t).add(e).multiplyScalar(.5),Nn.copy(e).sub(t).normalize(),zn.copy(this.origin).sub(Ki);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Nn),a=zn.dot(this.direction),c=-zn.dot(Nn),l=zn.lengthSq(),u=Math.abs(1-r*r),h,d,f,p;if(u>0)if(h=r*c-a,d=r*a-c,p=s*u,h>=0)if(d>=-p)if(d<=p){let m=1/u;h*=m,d*=m,f=h*(h+r*d+2*a)+d*(r*h+d+2*c)+l}else d=s,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ki).addScaledVector(Nn,d),f}intersectSphere(t,e){if(t.radius<0)return null;ie.subVectors(t.center,this.origin);let n=ie.dot(this.direction),i=ie.dot(ie)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),u>=0?(s=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ie)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=t.x-r.x,d=t.y-r.y,f=t.z-r.z,p=e.x-r.x,m=e.y-r.y,x=e.z-r.z,A=n.x-r.x,g=n.y-r.y,v=n.z-r.z,_=Math.abs(c),y=Math.abs(l),w=Math.abs(u),S,b,B,E,T,D,R,C,P,k,N,G;if(_>=y&&_>=w?(B=c,D=h,P=p,G=A,c>=0?(S=l,b=u,E=d,T=f,R=m,C=x,k=g,N=v):(S=u,b=l,E=f,T=d,R=x,C=m,k=v,N=g)):y>=w?(B=l,D=d,P=m,G=g,l>=0?(S=u,b=c,E=f,T=h,R=x,C=p,k=v,N=A):(S=c,b=u,E=h,T=f,R=p,C=x,k=A,N=v)):(B=u,D=f,P=x,G=v,u>=0?(S=c,b=l,E=h,T=d,R=p,C=m,k=A,N=g):(S=l,b=c,E=d,T=h,R=m,C=p,k=g,N=A)),B===0)return null;let q=S/B,j=b/B,Z=1/B,rt=E-q*D,K=T-j*D,ht=R-q*P,It=C-j*P,Mt=k-q*G,Jt=N-j*G,St=Mt*It-Jt*ht,ut=rt*Jt-K*Mt,wt=ht*K-It*rt;if(i){if(St<0||ut<0||wt<0)return null}else if((St<0||ut<0||wt<0)&&(St>0||ut>0||wt>0))return null;let ce=St+ut+wt;if(ce===0)return null;let Et=Z*(St*D+ut*P+wt*G);return(ce>0?Et<0:Et>0)?null:this.at(Et/ce,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hi=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _e,this.combine=Bs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yr=new gt,Ce=new ci,kn=new dn,Mr=new M,Vn=new M,Gn=new M,Hn=new M,$i=new M,Wn=new M,Sr=new M,Qn=new M,An=class extends qt{constructor(t=new oe,e=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Wn.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&($i.fromBufferAttribute(h,t),r?Wn.addScaledVector($i,u):Wn.addScaledVector($i.sub(e),u))}e.add(Wn)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kn.copy(n.boundingSphere),kn.applyMatrix4(s),Ce.copy(t.ray).recast(t.near),!(kn.containsPoint(Ce.origin)===!1&&(Ce.intersectSphere(kn,Mr)===null||Ce.origin.distanceToSquared(Mr)>(t.far-t.near)**2))&&(yr.copy(s).invert(),Ce.copy(t.ray).applyMatrix4(yr),!(n.boundingBox!==null&&Ce.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ce)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let x=d[p],A=r[x.materialIndex],g=Math.max(x.start,f.start),v=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let _=g,y=v;_<y;_+=3){let w=a.getX(_),S=a.getX(_+1),b=a.getX(_+2);i=Xn(this,A,t,n,l,u,h,w,S,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let x=p,A=m;x<A;x+=3){let g=a.getX(x),v=a.getX(x+1),_=a.getX(x+2);i=Xn(this,r,t,n,l,u,h,g,v,_),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let p=0,m=d.length;p<m;p++){let x=d[p],A=r[x.materialIndex],g=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let _=g,y=v;_<y;_+=3){let w=_,S=_+1,b=_+2;i=Xn(this,A,t,n,l,u,h,w,S,b),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let x=p,A=m;x<A;x+=3){let g=x,v=x+1,_=x+2;i=Xn(this,r,t,n,l,u,h,g,v,_),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Ho(o,t,e,n,i,s,r,a){let c;if(t.side===Fr?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,t.side===Ts,a),c===null)return null;Qn.copy(a),Qn.applyMatrix4(o.matrixWorld);let l=e.ray.origin.distanceTo(Qn);return l<e.near||l>e.far?null:{distance:l,point:Qn.clone(),object:o}}function Xn(o,t,e,n,i,s,r,a,c,l){o.getVertexPosition(a,Vn),o.getVertexPosition(c,Gn),o.getVertexPosition(l,Hn);let u=Ho(o,t,e,n,Vn,Gn,Hn,Sr);if(u){let h=new M;me.getBarycoord(Sr,Vn,Gn,Hn,h),i&&(u.uv=me.getInterpolatedAttribute(i,a,c,l,h,new O)),s&&(u.uv1=me.getInterpolatedAttribute(s,a,c,l,h,new O)),r&&(u.normal=me.getInterpolatedAttribute(r,a,c,l,h,new M),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new M,materialIndex:0};me.getNormal(Vn,Gn,Hn,d.normal),u.face=d,u.barycoord=h}return u}var mn=class o extends oe{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(h,2));function p(m,x,A,g,v,_,y,w,S,b,B){let E=_/S,T=y/b,D=_/2,R=y/2,C=w/2,P=S+1,k=b+1,N=0,G=0,q=new M;for(let j=0;j<k;j++){let Z=j*T-R;for(let rt=0;rt<P;rt++){let K=rt*E-D;q[m]=K*g,q[x]=Z*v,q[A]=C,l.push(q.x,q.y,q.z),q[m]=0,q[x]=0,q[A]=w>0?1:-1,u.push(q.x,q.y,q.z),h.push(rt/S),h.push(1-j/b),N+=1}}for(let j=0;j<b;j++)for(let Z=0;Z<S;Z++){let rt=d+Z+P*j,K=d+Z+P*(j+1),ht=d+(Z+1)+P*(j+1),It=d+(Z+1)+P*j;c.push(rt,K,It),c.push(K,ht,It),G+=6}a.addGroup(f,G,B),f+=G,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gn=class o extends oe{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,m=[],x=n/2,A=0;g(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function g(){let _=new M,y=new M,w=0,S=(e-t)/n;for(let b=0;b<=s;b++){let B=[],E=b/s,T=E*(e-t)+t;for(let D=0;D<=i;D++){let R=D/i,C=R*c+a,P=Math.sin(C),k=Math.cos(C);y.x=T*P,y.y=-E*n+x,y.z=T*k,h.push(y.x,y.y,y.z),_.set(P,S,k).normalize(),d.push(_.x,_.y,_.z),f.push(R,1-E),B.push(p++)}m.push(B)}for(let b=0;b<i;b++)for(let B=0;B<s;B++){let E=m[B][b],T=m[B+1][b],D=m[B+1][b+1],R=m[B][b+1];(t>0||B!==0)&&(u.push(E,T,R),w+=3),(e>0||B!==s-1)&&(u.push(T,D,R),w+=3)}l.addGroup(A,w,0),A+=w}function v(_){let y=p,w=new O,S=new M,b=0,B=_===!0?t:e,E=_===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,x*E,0),d.push(0,E,0),f.push(.5,.5),p++;let T=p;for(let D=0;D<=i;D++){let C=D/i*c+a,P=Math.cos(C),k=Math.sin(C);S.x=B*k,S.y=x*E,S.z=B*P,h.push(S.x,S.y,S.z),d.push(0,E,0),w.x=P*.5+.5,w.y=k*.5*E+.5,f.push(w.x,w.y),p++}for(let D=0;D<i;D++){let R=y+D,C=T+D;_===!0?u.push(C,C+1,R):u.push(C+1,C,R),b+=3}l.addGroup(A,b,_===!0?1:2),A+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;e?r=e:r=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===r)return i/(s-1);let u=n[i],d=n[i+1]-u,f=(r-u)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let r=this.getPoint(i),a=this.getPoint(s),c=e||(r.isVector2?new O:new M);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new M,i=[],s=[],r=[],a=new M,c=new gt;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new M)}s[0]=new M,r[0]=new M;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(X(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(X(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qe=class extends Dt{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new O){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(r?s=0:s=i),this.aClockwise===!0&&!r&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ui=class extends qe{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Vs(){let o=0,t=0,e=0,n=0;function i(s,r,a,c){o=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,l){i(r,a,l*(a-s),l*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,l,u,h){let d=(r-s)/l-(a-s)/(l+u)+(a-r)/u,f=(a-r)/u-(c-r)/(u+h)+(c-a)/h;d*=u,f*=u,i(r,a,d,f)},calc:function(s){let r=s*s,a=r*s;return o+t*s+e*r+n*a}}}var wr=new M,br=new M,ts=new Vs,es=new Vs,ns=new Vs,di=class extends Dt{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new M){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%s]:(br.subVectors(i[0],i[1]).add(i[0]),l=br);let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(wr.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=wr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),ts.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,m,x),es.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,m,x),ns.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,m,x)}else this.curveType==="catmullrom"&&(ts.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),es.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),ns.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(ts.calc(c),es.calc(c),ns.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new M().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Er(o,t,e,n,i){let s=(n-t)*.5,r=(i-e)*.5,a=o*o,c=o*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*o+e}function Wo(o,t){let e=1-o;return e*e*t}function Qo(o,t){return 2*(1-o)*o*t}function Xo(o,t){return o*o*t}function ln(o,t,e,n){return Wo(o,t)+Qo(o,e)+Xo(o,n)}function Yo(o,t){let e=1-o;return e*e*e*t}function jo(o,t){let e=1-o;return 3*e*e*o*t}function qo(o,t){return 3*(1-o)*o*o*t}function Zo(o,t){return o*o*o*t}function cn(o,t,e,n,i){return Yo(o,t)+jo(o,e)+qo(o,n)+Zo(o,i)}var _n=class extends Dt{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(cn(t,i.x,s.x,r.x,a.x),cn(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fi=class extends Dt{constructor(t=new M,e=new M,n=new M,i=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new M){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(cn(t,i.x,s.x,r.x,a.x),cn(t,i.y,s.y,r.y,a.y),cn(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xn=class extends Dt{constructor(t=new O,e=new O){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pi=class extends Dt{constructor(t=new M,e=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new M){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new M){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vn=class extends Dt{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ln(t,i.x,s.x,r.x),ln(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ai=class extends Dt{constructor(t=new M,e=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new M){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(ln(t,i.x,s.x,r.x),ln(t,i.y,s.y,r.y),ln(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yn=class extends Dt{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new O){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,c=i[r===0?r:r-1],l=i[r],u=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Er(a,c.x,l.x,u.x,h.x),Er(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this}},Ms=Object.freeze({__proto__:null,ArcCurve:ui,CatmullRomCurve3:di,CubicBezierCurve:_n,CubicBezierCurve3:fi,EllipseCurve:qe,LineCurve:xn,LineCurve3:pi,QuadraticBezierCurve:vn,QuadraticBezierCurve3:Ai,SplineCurve:yn}),mi=class extends Dt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ms[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ms[i.type]().fromJSON(i))}return this}},Be=class extends mi{constructor(t){super(),this.type="Path",this.currentPoint=new O,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xn(this.currentPoint.clone(),new O(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new vn(this.currentPoint.clone(),new O(t,e),new O(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new _n(this.currentPoint.clone(),new O(t,e),new O(n,i),new O(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yn(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,s,r,a,c),this}absellipse(t,e,n,i,s,r,a,c){let l=new qe(t,e,n,i,s,r,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ze=class extends Be{constructor(t){super(t),this.uuid=se(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Be().fromJSON(i))}return this}};function Jo(o,t,e=2){let n=t&&t.length,i=n?t[0]*e:o.length,s=Jr(o,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let a,c,l;if(n&&(s=na(o,t,s,e)),o.length>80*e){a=o[0],c=o[1];let u=a,h=c;for(let d=e;d<i;d+=e){let f=o[d],p=o[d+1];f<a&&(a=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Mn(s,r,e,a,c,l,0),r}function Jr(o,t,e,n,i){let s;if(i===fa(o,t,e,n)>0)for(let r=t;r<e;r+=n)s=Cr(r/n|0,o[r],o[r+1],s);else for(let r=e-n;r>=t;r-=n)s=Cr(r/n|0,o[r],o[r+1],s);return s&&Je(s,s.next)&&(wn(s),s=s.next),s}function Pe(o,t){if(!o)return o;t||(t=o);let e=o,n;do if(n=!1,!e.steiner&&(Je(e,e.next)||at(e.prev,e,e.next)===0)){if(wn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mn(o,t,e,n,i,s,r){if(!o)return;!r&&s&&aa(o,n,i,s);let a=o;for(;o.prev!==o.next;){let c=o.prev,l=o.next;if(s?$o(o,n,i,s):Ko(o)){t.push(c.i,o.i,l.i),wn(o),o=l.next,a=l.next;continue}if(o=l,o===a){r?r===1?(o=ta(Pe(o),t),Mn(o,t,e,n,i,s,2)):r===2&&ea(o,t,e,n,i,s):Mn(Pe(o),t,e,n,i,s,1);break}}}function Ko(o){let t=o.prev,e=o,n=o.next;if(at(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(i,s,r),h=Math.min(a,c,l),d=Math.max(i,s,r),f=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&an(i,a,s,c,r,l,p.x,p.y)&&at(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $o(o,t,e,n){let i=o.prev,s=o,r=o.next;if(at(i,s,r)>=0)return!1;let a=i.x,c=s.x,l=r.x,u=i.y,h=s.y,d=r.y,f=Math.min(a,c,l),p=Math.min(u,h,d),m=Math.max(a,c,l),x=Math.max(u,h,d),A=Ss(f,p,t,e,n),g=Ss(m,x,t,e,n),v=o.prevZ,_=o.nextZ;for(;v&&v.z>=A&&_&&_.z<=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=x&&v!==i&&v!==r&&an(a,u,c,h,l,d,v.x,v.y)&&at(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=m&&_.y>=p&&_.y<=x&&_!==i&&_!==r&&an(a,u,c,h,l,d,_.x,_.y)&&at(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=A;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=x&&v!==i&&v!==r&&an(a,u,c,h,l,d,v.x,v.y)&&at(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=g;){if(_.x>=f&&_.x<=m&&_.y>=p&&_.y<=x&&_!==i&&_!==r&&an(a,u,c,h,l,d,_.x,_.y)&&at(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ta(o,t){let e=o;do{let n=e.prev,i=e.next.next;!Je(n,i)&&$r(n,e,e.next,i)&&Sn(n,i)&&Sn(i,n)&&(t.push(n.i,e.i,i.i),wn(e),wn(e.next),e=o=i),e=e.next}while(e!==o);return Pe(e)}function ea(o,t,e,n,i,s){let r=o;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&ha(r,a)){let c=to(r,a);r=Pe(r,r.next),c=Pe(c,c.next),Mn(r,t,e,n,i,s,0),Mn(c,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==o)}function na(o,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s]*n,c=s<r-1?t[s+1]*n:o.length,l=Jr(o,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(ca(l))}i.sort(ia);for(let s=0;s<i.length;s++)e=sa(i[s],e);return e}function ia(o,t){let e=o.x-t.x;if(e===0&&(e=o.y-t.y,e===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function sa(o,t){let e=ra(o,t);if(!e)return t;let n=to(e,o);return Pe(n,n.next),Pe(e,e.next)}function ra(o,t){let e=t,n=o.x,i=o.y,s=-1/0,r;if(Je(o,e))return e;do{if(Je(o,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,c=r.x,l=r.y,u=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Kr(i<l?n:s,i,c,l,i<l?s:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);Sn(e,o)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&oa(r,e)))&&(r=e,u=h)}e=e.next}while(e!==a);return r}function oa(o,t){return at(o.prev,o,t.prev)<0&&at(t.next,o,o.next)<0}function aa(o,t,e,n){let i=o;do i.z===0&&(i.z=Ss(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==o);i.prevZ.nextZ=null,i.prevZ=null,la(i)}function la(o){let t,e=1;do{let n=o,i;o=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let l=0;l<e&&(a++,r=r.nextZ,!!r);l++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),s?s.nextZ=i:o=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return o}function Ss(o,t,e,n,i){return o=(o-e)*i|0,t=(t-n)*i|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,o|t<<1}function ca(o){let t=o,e=o;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==o);return e}function Kr(o,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(o-r)*(s-a)&&(o-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function an(o,t,e,n,i,s,r,a){return!(o===r&&t===a)&&Kr(o,t,e,n,i,s,r,a)}function ha(o,t){return o.next.i!==t.i&&o.prev.i!==t.i&&!ua(o,t)&&(Sn(o,t)&&Sn(t,o)&&da(o,t)&&(at(o.prev,o,t.prev)||at(o,t.prev,t))||Je(o,t)&&at(o.prev,o,o.next)>0&&at(t.prev,t,t.next)>0)}function at(o,t,e){return(t.y-o.y)*(e.x-t.x)-(t.x-o.x)*(e.y-t.y)}function Je(o,t){return o.x===t.x&&o.y===t.y}function $r(o,t,e,n){let i=jn(at(o,t,e)),s=jn(at(o,t,n)),r=jn(at(e,n,o)),a=jn(at(e,n,t));return!!(i!==s&&r!==a||i===0&&Yn(o,e,t)||s===0&&Yn(o,n,t)||r===0&&Yn(e,o,n)||a===0&&Yn(e,t,n))}function Yn(o,t,e){return t.x<=Math.max(o.x,e.x)&&t.x>=Math.min(o.x,e.x)&&t.y<=Math.max(o.y,e.y)&&t.y>=Math.min(o.y,e.y)}function jn(o){return o>0?1:o<0?-1:0}function ua(o,t){let e=o;do{if(e.i!==o.i&&e.next.i!==o.i&&e.i!==t.i&&e.next.i!==t.i&&$r(e,e.next,o,t))return!0;e=e.next}while(e!==o);return!1}function Sn(o,t){return at(o.prev,o,o.next)<0?at(o,t,o.next)>=0&&at(o,o.prev,t)>=0:at(o,t,o.prev)<0||at(o,o.next,t)<0}function da(o,t){let e=o,n=!1,i=(o.x+t.x)/2,s=(o.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==o);return n}function to(o,t){let e=ws(o.i,o.x,o.y),n=ws(t.i,t.x,t.y),i=o.next,s=t.prev;return o.next=t,t.prev=o,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Cr(o,t,e,n){let i=ws(o,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wn(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function ws(o,t,e){return{i:o,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fa(o,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(o[r]-o[s])*(o[s+1]+o[r+1]),r=s;return i}var bs=class{static triangulate(t,e,n=2){return Jo(t,e,n)}},Te=class o{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return o.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Tr(t),Br(n,t);let r=t.length;e.forEach(Tr);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,Br(n,e[c]);let a=bs.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Tr(o){let t=o.length;t>2&&o[t-1].equals(o[0])&&o.pop()}function Br(o,t){for(let e=0;e<t.length;e++)o.push(t[e].x),o.push(t[e].y)}var bn=class o extends oe{constructor(t=new Ze([new O(.5,.5),new O(-.5,.5),new O(-.5,-.5),new O(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];r(l)}this.setAttribute("position",new Ot(i,3)),this.setAttribute("uv",new Ot(s,2)),this.computeVertexNormals();function r(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,A=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:pa,v,_=!1,y,w,S,b;if(A){v=A.getSpacedPoints(u),_=!0,d=!1;let I=A.isCatmullRomCurve3?A.closed:!1;y=A.computeFrenetFrames(u,I),w=new M,S=new M,b=new M}d||(x=0,f=0,p=0,m=0);let B=a.extractPoints(l),E=B.shape,T=B.holes;if(!Te.isClockWise(E)){E=E.reverse();for(let I=0,U=T.length;I<U;I++){let L=T[I];Te.isClockWise(L)&&(T[I]=L.reverse())}}function R(I){let L=10000000000000001e-36,V=I[0];for(let z=1;z<=I.length;z++){let J=z%I.length,Q=I[J],nt=Q.x-V.x,ot=Q.y-V.y,ft=nt*nt+ot*ot,Ct=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(V.x),Math.abs(V.y)),Se=L*Ct*Ct;if(ft<=Se){I.splice(J,1),z--;continue}V=Q}}R(E),T.forEach(R);let C=T.length,P=E;for(let I=0;I<C;I++){let U=T[I];E=E.concat(U)}function k(I,U,L){return U||st("ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(U,L)}let N=E.length;function G(I,U,L){let V,z,J,Q=I.x-U.x,nt=I.y-U.y,ot=L.x-I.x,ft=L.y-I.y,Ct=Q*Q+nt*nt,Se=Q*ft-nt*ot;if(Math.abs(Se)>Number.EPSILON){let Tt=Math.sqrt(Ct),js=Math.sqrt(ot*ot+ft*ft),qs=U.x-nt/Tt,Zs=U.y+Q/Tt,go=L.x-ft/js,_o=L.y+ot/js,Js=((go-qs)*ft-(_o-Zs)*ot)/(Q*ft-nt*ot);V=qs+Q*Js-I.x,z=Zs+nt*Js-I.y;let Ks=V*V+z*z;if(Ks<=2)return new O(V,z);J=Math.sqrt(Ks/2)}else{let Tt=!1;Q>Number.EPSILON?ot>Number.EPSILON&&(Tt=!0):Q<-Number.EPSILON?ot<-Number.EPSILON&&(Tt=!0):Math.sign(nt)===Math.sign(ft)&&(Tt=!0),Tt?(V=-nt,z=Q,J=Math.sqrt(Ct)):(V=Q,z=nt,J=Math.sqrt(Ct/2))}return new O(V/J,z/J)}let q=[];for(let I=0,U=P.length,L=U-1,V=I+1;I<U;I++,L++,V++)L===U&&(L=0),V===U&&(V=0),q[I]=G(P[I],P[L],P[V]);let j=[],Z,rt=q.concat();for(let I=0,U=C;I<U;I++){let L=T[I];Z=[];for(let V=0,z=L.length,J=z-1,Q=V+1;V<z;V++,J++,Q++)J===z&&(J=0),Q===z&&(Q=0),Z[V]=G(L[V],L[J],L[Q]);j.push(Z),rt=rt.concat(Z)}let K;if(x===0)K=Te.triangulateShape(P,T);else{let I=[],U=[];for(let L=0;L<x;L++){let V=L/x,z=f*Math.cos(V*Math.PI/2),J=p*Math.sin(V*Math.PI/2)+m;for(let Q=0,nt=P.length;Q<nt;Q++){let ot=k(P[Q],q[Q],J);ut(ot.x,ot.y,-z),V===0&&I.push(ot)}for(let Q=0,nt=C;Q<nt;Q++){let ot=T[Q];Z=j[Q];let ft=[];for(let Ct=0,Se=ot.length;Ct<Se;Ct++){let Tt=k(ot[Ct],Z[Ct],J);ut(Tt.x,Tt.y,-z),V===0&&ft.push(Tt)}V===0&&U.push(ft)}}K=Te.triangulateShape(I,U)}let ht=K.length,It=p+m;for(let I=0;I<N;I++){let U=d?k(E[I],rt[I],It):E[I];_?(S.copy(y.normals[0]).multiplyScalar(U.x),w.copy(y.binormals[0]).multiplyScalar(U.y),b.copy(v[0]).add(S).add(w),ut(b.x,b.y,b.z)):ut(U.x,U.y,0)}for(let I=1;I<=u;I++)for(let U=0;U<N;U++){let L=d?k(E[U],rt[U],It):E[U];_?(S.copy(y.normals[I]).multiplyScalar(L.x),w.copy(y.binormals[I]).multiplyScalar(L.y),b.copy(v[I]).add(S).add(w),ut(b.x,b.y,b.z)):ut(L.x,L.y,h/u*I)}for(let I=x-1;I>=0;I--){let U=I/x,L=f*Math.cos(U*Math.PI/2),V=p*Math.sin(U*Math.PI/2)+m;for(let z=0,J=P.length;z<J;z++){let Q=k(P[z],q[z],V);ut(Q.x,Q.y,h+L)}for(let z=0,J=T.length;z<J;z++){let Q=T[z];Z=j[z];for(let nt=0,ot=Q.length;nt<ot;nt++){let ft=k(Q[nt],Z[nt],V);_?ut(ft.x,ft.y+v[u-1].y,v[u-1].x+L):ut(ft.x,ft.y,h+L)}}}Mt(),Jt();function Mt(){let I=i.length/3;if(d){let U=0,L=N*U;for(let V=0;V<ht;V++){let z=K[V];wt(z[2]+L,z[1]+L,z[0]+L)}U=u+x*2,L=N*U;for(let V=0;V<ht;V++){let z=K[V];wt(z[0]+L,z[1]+L,z[2]+L)}}else{for(let U=0;U<ht;U++){let L=K[U];wt(L[2],L[1],L[0])}for(let U=0;U<ht;U++){let L=K[U];wt(L[0]+N*u,L[1]+N*u,L[2]+N*u)}}n.addGroup(I,i.length/3-I,0)}function Jt(){let I=i.length/3,U=0;St(P,U),U+=P.length;for(let L=0,V=T.length;L<V;L++){let z=T[L];St(z,U),U+=z.length}n.addGroup(I,i.length/3-I,1)}function St(I,U){let L=I.length;for(;--L>=0;){let V=L,z=L-1;z<0&&(z=I.length-1);for(let J=0,Q=u+x*2;J<Q;J++){let nt=N*J,ot=N*(J+1),ft=U+V+nt,Ct=U+z+nt,Se=U+z+ot,Tt=U+V+ot;ce(ft,Ct,Se,Tt)}}}function ut(I,U,L){c.push(I),c.push(U),c.push(L)}function wt(I,U,L){Et(I),Et(U),Et(L);let V=i.length/3,z=g.generateTopUV(n,i,V-3,V-2,V-1);Kt(z[0]),Kt(z[1]),Kt(z[2])}function ce(I,U,L,V){Et(I),Et(U),Et(V),Et(U),Et(L),Et(V);let z=i.length/3,J=g.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);Kt(J[0]),Kt(J[1]),Kt(J[3]),Kt(J[1]),Kt(J[2]),Kt(J[3])}function Et(I){i.push(c[I*3+0]),i.push(c[I*3+1]),i.push(c[I*3+2])}function Kt(I){s.push(I.x),s.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Aa(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ms[i.type]().fromJSON(i)),new o(n,t.options)}},pa={generateTopUV:function(o,t,e,n,i){let s=t[e*3],r=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new O(s,r),new O(a,c),new O(l,u)]},generateSideWallUV:function(o,t,e,n,i,s){let r=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],m=t[s*3],x=t[s*3+1],A=t[s*3+2];return Math.abs(a-u)<Math.abs(r-l)?[new O(r,1-c),new O(l,1-h),new O(d,1-p),new O(m,1-A)]:[new O(a,1-c),new O(u,1-h),new O(f,1-p),new O(x,1-A)]}};function Aa(o,t,e){if(e.shapes=[],Array.isArray(o))for(let n=0,i=o.length;n<i;n++){let s=o[n];e.shapes.push(s.uuid)}else e.shapes.push(o.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function eo(o){let t={};for(let e in o){t[e]={};for(let n in o[e]){let i=o[e][n];if(Pr(i))i.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Pr(i[0])){let s=[];for(let r=0,a=i.length;r<a;r++)s[r]=i[r].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yt(o){let t={};for(let e=0;e<o.length;e++){let n=eo(o[e]);for(let i in n)t[i]=n[i]}return t}function Pr(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Ge(o,t){return!o||o.constructor===t?o:typeof t.BYTES_PER_ELEMENT=="number"?new t(o):Array.prototype.slice.call(o)}function is(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}var ve=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gi=class extends ve{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case As:s=t,a=2*e-n;break;case ms:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case As:r=t,c=2*n-e;break;case ms:r=1,c=n+i[1]-i[0];break;default:r=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=r*u}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),m=p*p,x=m*p,A=-d*x+2*d*m-d*p,g=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*x+(1.5+f)*m+.5*p,_=f*x-f*m;for(let y=0;y!==a;++y)s[y]=A*r[u+y]+g*r[l+y]+v*r[c+y]+_*r[h+y];return s}},_i=class extends ve{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[c+d]*u;return s}},xi=class extends ve{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},vi=class extends ve{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-e)/(i-e),m=1-p;for(let x=0;x!==a;++x)s[x]=r[l+x]*m+r[c+x]*p;return s}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let m=r[l+p],x=r[c+p],A=f*d+p*2,g=h[A],v=h[A+1],_=t*d+p*2,y=u[_],w=u[_+1],S=ga(n,e,g,y,i);s[p]=no(S,m,v,w,x)}return s}};function no(o,t,e,n,i){let s=1-o;return s*s*s*t+3*s*s*o*e+3*s*o*o*n+o*o*o*i}function ma(o,t,e,n,i){let s=1-o;return 3*s*s*(e-t)+6*s*o*(n-e)+3*o*o*(i-n)}function ga(o,t,e,n,i){let s=(o-t)/(i-t);for(let r=0;r<8;r++){let a=no(s,t,e,n,i)-o;if(Math.abs(a)<1e-10)break;let c=ma(s,t,e,n,i);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Rt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ge(e,this.TimeBufferType),this.values=Ge(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ge(t.times,Array),values:Ge(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),is(t.settings)&&(n.settings={inTangents:Ge(t.settings.inTangents,Array),outTangents:Ge(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _i(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vi(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case hn:e=this.InterpolantFactoryMethodDiscrete;break;case ei:e=this.InterpolantFactoryMethodLinear;break;case Jn:e=this.InterpolantFactoryMethodSmooth;break;case fs:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hn;case this.InterpolantFactoryMethodLinear:return ei;case this.InterpolantFactoryMethodSmooth:return Jn;case this.InterpolantFactoryMethodBezier:return fs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;is(this.settings)&&(Dr(this.settings.inTangents,t),Dr(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(st("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){st("KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(i!==void 0&&wo(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Jn,s=t.length-1,r=1;for(let a=1;a<s;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(i)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[d+p]||m!==e[f+p]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];let h=a*n,d=r*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,is(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Dr(o,t){for(let e=0,n=o.length;e!==n;e+=2)o[e]*=t}Rt.prototype.ValueTypeName="";Rt.prototype.TimeBufferType=Float32Array;Rt.prototype.ValueBufferType=Float32Array;Rt.prototype.DefaultInterpolation=ei;var ye=class extends Rt{constructor(t,e,n){super(t,e,n)}};ye.prototype.ValueTypeName="bool";ye.prototype.ValueBufferType=Array;ye.prototype.DefaultInterpolation=hn;ye.prototype.InterpolantFactoryMethodLinear=void 0;ye.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Rt{constructor(t,e,n,i){super(t,e,n,i)}};yi.prototype.ValueTypeName="color";var Mi=class extends Rt{constructor(t,e,n,i){super(t,e,n,i)}};Mi.prototype.ValueTypeName="number";var Si=class extends ve{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let u=l+a;l!==u;l+=4)jt.slerpFlat(s,0,r,l-a,r,l,c);return s}},En=class extends Rt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Si(this.times,this.values,this.getValueSize(),t)}};En.prototype.ValueTypeName="quaternion";En.prototype.InterpolantFactoryMethodSmooth=void 0;var Me=class extends Rt{constructor(t,e,n){super(t,e,n)}};Me.prototype.ValueTypeName="string";Me.prototype.ValueBufferType=Array;Me.prototype.DefaultInterpolation=hn;Me.prototype.InterpolantFactoryMethodLinear=void 0;Me.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Rt{constructor(t,e,n,i){super(t,e,n,i)}};wi.prototype.ValueTypeName="vector";var bi=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,r,a),s=!0},this.itemEnd=function(u){r++,i.onProgress!==void 0&&i.onProgress(u,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},io=new bi,Ei=class{constructor(t){this.manager=t!==void 0?t:io,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var qn=new M,Zn=new jt,Qt=new M,Ci=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=He,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qn,Zn,Qt),Qt.x===1&&Qt.y===1&&Qt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qn,Zn,Qt.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(qn,Zn,Qt),Qt.x===1&&Qt.y===1&&Qt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qn,Zn,Qt.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var Cn=class extends Ci{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Gs="\\[\\]\\.:\\/",_a=new RegExp("["+Gs+"]","g"),Hs="[^"+Gs+"]",xa="[^"+Gs.replace("\\.","")+"]",va=/((?:WC+[\/:])*)/.source.replace("WC",Hs),ya=/(WCOD+)?/.source.replace("WCOD",xa),Ma=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hs),Sa=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hs),wa=new RegExp("^"+va+ya+Ma+Sa+"$"),ba=["material","materials","bones","map"],Es=class{constructor(t,e,n){let i=n||et.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},et=class o{constructor(t,e,n){this.path=e,this.parsedPath=n||o.parseTrackName(e),this.node=o.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new o.Composite(t,e,n):new o(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_a,"")}static parseTrackName(t){let e=wa.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ba.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=o.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=Es;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nu=new Float32Array(1);var Cs=class o{static{o.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");var Ea=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ca=`#ifdef USE_ALPHAHASH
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
#endif`,Ta=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ba=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Da=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ra=`#ifdef USE_AOMAP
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
#endif`,Ia=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fa=`#ifdef USE_BATCHING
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
#endif`,Ua=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,La=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oa=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Na=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,za=`#ifdef USE_IRIDESCENCE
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
#endif`,ka=`#ifdef USE_BUMPMAP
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
#endif`,Va=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ga=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ha=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wa=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xa=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ya=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ja=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qa=`#define PI 3.141592653589793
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
} // validated`,Za=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ja=`vec3 transformedNormal = objectNormal;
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
#endif`,Ka=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$a=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,el=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nl="gl_FragColor = linearToOutputTexel( gl_FragColor );",il=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sl=`#ifdef USE_ENVMAP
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
#endif`,rl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ol=`#ifdef USE_ENVMAP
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
#endif`,al=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ll=`#ifdef USE_ENVMAP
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
#endif`,cl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ul=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fl=`#ifdef USE_GRADIENTMAP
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
}`,pl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Al=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ml=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_l=`#ifdef USE_ENVMAP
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
#endif`,xl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ml=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sl=`PhysicalMaterial material;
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
#endif`,wl=`uniform sampler2D dfgLUT;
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
}`,bl=`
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
#endif`,El=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tl=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Bl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Il=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ul=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ll=`#if defined( USE_POINTS_UV )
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
#endif`,Ol=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kl=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gl=`#ifdef USE_MORPHTARGETS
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
#endif`,Hl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ql=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ql=`#ifdef USE_NORMALMAP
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
#endif`,Zl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$l=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tc=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ec=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ic=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ac=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cc=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uc=`float getShadowMask() {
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
}`,dc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fc=`#ifdef USE_SKINNING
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
#endif`,pc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ac=`#ifdef USE_SKINNING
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
#endif`,mc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_c=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vc=`#ifdef USE_TRANSMISSION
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
#endif`,yc=`#ifdef USE_TRANSMISSION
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
#endif`,Mc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ec=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cc=`uniform sampler2D t2D;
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
}`,Tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rc=`#include <common>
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
}`,Ic=`#if DEPTH_PACKING == 3200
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
}`,Fc=`#define DISTANCE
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
}`,Uc=`#define DISTANCE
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
}`,Lc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nc=`uniform float scale;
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
}`,zc=`uniform vec3 diffuse;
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
}`,kc=`#include <common>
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
}`,Vc=`uniform vec3 diffuse;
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
}`,Gc=`#define LAMBERT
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
}`,Hc=`#define LAMBERT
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
}`,Wc=`#define MATCAP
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
}`,Qc=`#define MATCAP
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
}`,Xc=`#define NORMAL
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
}`,Yc=`#define NORMAL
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
}`,jc=`#define PHONG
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
}`,qc=`#define PHONG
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
}`,Zc=`#define STANDARD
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
}`,Jc=`#define STANDARD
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
}`,Kc=`#define TOON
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
}`,$c=`#define TOON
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
}`,th=`uniform float size;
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
}`,eh=`uniform vec3 diffuse;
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
}`,nh=`#include <common>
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
}`,ih=`uniform vec3 color;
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
}`,sh=`uniform float rotation;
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
}`,rh=`uniform vec3 diffuse;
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
}`,Y={alphahash_fragment:Ea,alphahash_pars_fragment:Ca,alphamap_fragment:Ta,alphamap_pars_fragment:Ba,alphatest_fragment:Pa,alphatest_pars_fragment:Da,aomap_fragment:Ra,aomap_pars_fragment:Ia,batching_pars_vertex:Fa,batching_vertex:Ua,begin_vertex:La,beginnormal_vertex:Oa,bsdfs:Na,iridescence_fragment:za,bumpmap_pars_fragment:ka,clipping_planes_fragment:Va,clipping_planes_pars_fragment:Ga,clipping_planes_pars_vertex:Ha,clipping_planes_vertex:Wa,color_fragment:Qa,color_pars_fragment:Xa,color_pars_vertex:Ya,color_vertex:ja,common:qa,cube_uv_reflection_fragment:Za,defaultnormal_vertex:Ja,displacementmap_pars_vertex:Ka,displacementmap_vertex:$a,emissivemap_fragment:tl,emissivemap_pars_fragment:el,colorspace_fragment:nl,colorspace_pars_fragment:il,envmap_fragment:sl,envmap_common_pars_fragment:rl,envmap_pars_fragment:ol,envmap_pars_vertex:al,envmap_physical_pars_fragment:_l,envmap_vertex:ll,fog_vertex:cl,fog_pars_vertex:hl,fog_fragment:ul,fog_pars_fragment:dl,gradientmap_pars_fragment:fl,lightmap_pars_fragment:pl,lights_lambert_fragment:Al,lights_lambert_pars_fragment:ml,lights_pars_begin:gl,lights_toon_fragment:xl,lights_toon_pars_fragment:vl,lights_phong_fragment:yl,lights_phong_pars_fragment:Ml,lights_physical_fragment:Sl,lights_physical_pars_fragment:wl,lights_fragment_begin:bl,lights_fragment_maps:El,lights_fragment_end:Cl,lightprobes_pars_fragment:Tl,logdepthbuf_fragment:Bl,logdepthbuf_pars_fragment:Pl,logdepthbuf_pars_vertex:Dl,logdepthbuf_vertex:Rl,map_fragment:Il,map_pars_fragment:Fl,map_particle_fragment:Ul,map_particle_pars_fragment:Ll,metalnessmap_fragment:Ol,metalnessmap_pars_fragment:Nl,morphinstance_vertex:zl,morphcolor_vertex:kl,morphnormal_vertex:Vl,morphtarget_pars_vertex:Gl,morphtarget_vertex:Hl,normal_fragment_begin:Wl,normal_fragment_maps:Ql,normal_pars_fragment:Xl,normal_pars_vertex:Yl,normal_vertex:jl,normalmap_pars_fragment:ql,clearcoat_normal_fragment_begin:Zl,clearcoat_normal_fragment_maps:Jl,clearcoat_pars_fragment:Kl,iridescence_pars_fragment:$l,opaque_fragment:tc,packing:ec,premultiplied_alpha_fragment:nc,project_vertex:ic,dithering_fragment:sc,dithering_pars_fragment:rc,roughnessmap_fragment:oc,roughnessmap_pars_fragment:ac,shadowmap_pars_fragment:lc,shadowmap_pars_vertex:cc,shadowmap_vertex:hc,shadowmask_pars_fragment:uc,skinbase_vertex:dc,skinning_pars_vertex:fc,skinning_vertex:pc,skinnormal_vertex:Ac,specularmap_fragment:mc,specularmap_pars_fragment:gc,tonemapping_fragment:_c,tonemapping_pars_fragment:xc,transmission_fragment:vc,transmission_pars_fragment:yc,uv_pars_fragment:Mc,uv_pars_vertex:Sc,uv_vertex:wc,worldpos_vertex:bc,background_vert:Ec,background_frag:Cc,backgroundCube_vert:Tc,backgroundCube_frag:Bc,cube_vert:Pc,cube_frag:Dc,depth_vert:Rc,depth_frag:Ic,distance_vert:Fc,distance_frag:Uc,equirect_vert:Lc,equirect_frag:Oc,linedashed_vert:Nc,linedashed_frag:zc,meshbasic_vert:kc,meshbasic_frag:Vc,meshlambert_vert:Gc,meshlambert_frag:Hc,meshmatcap_vert:Wc,meshmatcap_frag:Qc,meshnormal_vert:Xc,meshnormal_frag:Yc,meshphong_vert:jc,meshphong_frag:qc,meshphysical_vert:Zc,meshphysical_frag:Jc,meshtoon_vert:Kc,meshtoon_frag:$c,points_vert:th,points_frag:eh,shadow_vert:nh,shadow_frag:ih,sprite_vert:sh,sprite_frag:rh},F={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new O(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new M},probesMax:{value:new M},probesResolution:{value:new M}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new O(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},so={basic:{uniforms:yt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:yt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:yt([F.common,F.specularmap,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.fog,F.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:yt([F.common,F.envmap,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.roughnessmap,F.metalnessmap,F.fog,F.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:yt([F.common,F.aomap,F.lightmap,F.emissivemap,F.bumpmap,F.normalmap,F.displacementmap,F.gradientmap,F.fog,F.lights,{emissive:{value:new ct(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:yt([F.common,F.bumpmap,F.normalmap,F.displacementmap,F.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:yt([F.points,F.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:yt([F.common,F.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:yt([F.common,F.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:yt([F.common,F.bumpmap,F.normalmap,F.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:yt([F.sprite,F.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:yt([F.common,F.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:yt([F.lights,F.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};so.physical={uniforms:yt([so.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new O(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new O},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new O},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var oh=new W;oh.set(-1,0,0,0,1,0,0,0,1);var jm={[Ps]:"LINEAR_TONE_MAPPING",[Ds]:"REINHARD_TONE_MAPPING",[Rs]:"CINEON_TONE_MAPPING",[Is]:"ACES_FILMIC_TONE_MAPPING",[Us]:"AGX_TONE_MAPPING",[Ls]:"NEUTRAL_TONE_MAPPING",[Fs]:"CUSTOM_TONE_MAPPING"};var qm=new Float32Array(16),Zm=new Float32Array(9),Jm=new Float32Array(4);var Km={[Ps]:"Linear",[Ds]:"Reinhard",[Rs]:"Cineon",[Is]:"ACESFilmic",[Us]:"AgX",[Ls]:"Neutral",[Fs]:"Custom"};var $m={[Rr]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};var tg={[Vr]:"ENVMAP_TYPE_CUBE",[Ns]:"ENVMAP_TYPE_CUBE",[Gr]:"ENVMAP_TYPE_CUBE_UV"};var eg={[Ns]:"ENVMAP_MODE_REFRACTION"};var ng={[Bs]:"ENVMAP_BLENDING_MULTIPLY",[zr]:"ENVMAP_BLENDING_MIX",[kr]:"ENVMAP_BLENDING_ADD"};var ah=new W;ah.set(-1,0,0,0,1,0,0,0,1);var ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var ro="AAAAAAAAAADjpZu8AAAAAAAAAADjpZs8CtcjPQAAAADjpZs8CtcjPQAAAADjpZu8H4XrPAAAAAAK1yM8m4HrPAAAAAB/RCI8EnfrPAAAAABysiA8h2XrPAAAAABgIR88/0zrPAAAAADFkR08gS3rPAAAAAAgBBw8GAfrPAAAAADreBo8z9nqPAAAAACi8Bg8tqXqPAAAAAC/axc822rqPAAAAAC86hU8USnqPAAAAAARbhQ8LeHpPAAAAAA09hI8hpLpPAAAAACagxE8cz3pPAAAAAC4FhA8D+LoPAAAAAD/rw48d4DoPAAAAADfTw08yhjoPAAAAADG9gs8J6vnPAAAAAAfpQo8sDfnPAAAAABUWwk8i77mPAAAAADLGQg83D/mPAAAAADp4AY8y7vlPAAAAAAQsQU8gTLlPAAAAACeigQ8KqTkPAAAAADvbQM88RDkPAAAAABcWwI8BHnjPAAAAAA6UwE8k9ziPAAAAADcVQA8zzviPAAAAAAix/476ZbhPAAAAABJ+fw7Fu7gPAAAAAC9Qvs7iUHgPAAAAAAGpPk7eZHfPAAAAACnHfg7Hd7ePAAAAAAYsPY7rCfePAAAAADNW/U7X27dPAAAAAAuIfQ7cbLcPAAAAACfAPM7G/TbPAAAAAB4+vE7mTPbPAAAAAAND/E7KHHaPAAAAAClPvA7A63ZPAAAAACEie87aefYPAAAAADf7+47liDYPAAAAADpce47yVjXPAAAAADID+47QJDWPAAAAACaye07OcfVPAAAAAB2n+079P3UPAAAAABoke07rjTUPAAAAAB2n+07qGvTPAAAAACaye07HqPSPAAAAADID+47UdvRPAAAAADpce47fhTRPAAAAADf7+475E7QPAAAAACEie87v4rPPAAAAAClPvA7TsjOPAAAAAAND/E7zQfOPAAAAAB4+vE7d0nNPAAAAACfAPM7iI3MPAAAAAAuIfQ7PNTLPAAAAADNW/U7yx3LPAAAAAAYsPY7bmrKPAAAAACnHfg7XrrJPAAAAAAGpPk70g3JPAAAAAC9Qvs7/mTIPAAAAABJ+fw7GMDHPAAAAAAix/47VB/HPAAAAADcVQA844LGPAAAAAA6UwE89+rFPAAAAABcWwI8vlfFPAAAAADvbQM8ZsnEPAAAAACeigQ8HEDEPAAAAAAQsQU8DLzDPAAAAADp4AY8XT3DPAAAAADLGQg8N8TCPAAAAABUWwk8wVDCPAAAAAAfpQo8HuPBPAAAAADG9gs8cHvBPAAAAADfTw082BnBPAAAAAD/rw48db7APAAAAAC4FhA8YmnAPAAAAACagxE8uhrAPAAAAAA09hI8ltK/PAAAAAARbhQ8DZG/PAAAAAC86hU8Mla/PAAAAAC/axc8GCK/PAAAAACi8Bg8z/S+PAAAAADreBo8Zs6+PAAAAAAgBBw86a6+PAAAAADFkR08YZa+PAAAAABgIR881YS+PAAAAABysiA8THq+PAAAAAB/RCI8yXa+PAAAAAAK1yM8THq+PAAAAACVaSU81YS+PAAAAACi+yY8YZa+PAAAAAC1jCg86a6+PAAAAABPHCo8Zs6+PAAAAAD1qSs8z/S+PAAAAAAqNS08GCK/PAAAAABzvS48Mla/PAAAAABVQjA8DZG/PAAAAABZwzE8ltK/PAAAAAAEQDM8uhrAPAAAAADhtzQ8YmnAPAAAAAB6KjY8db7APAAAAABclzc82BnBPAAAAAAV/jg8cHvBPAAAAAA1Xjo8HuPBPAAAAABPtzs8wVDCPAAAAAD1CD08N8TCPAAAAADBUj48XT3DPAAAAABJlD88DLzDPAAAAAArzUA8HEDEPAAAAAAE/UE8ZsnEPAAAAAB3I0M8vlfFPAAAAAAmQEQ89+rFPAAAAAC5UkU844LGPAAAAADbWkY8VB/HPAAAAAA5WEc8GMDHPAAAAACESkg8/mTIPAAAAABwMUk80g3JPAAAAAC2DEo8XrrJPAAAAAAR3Eo8bmrKPAAAAABBn0s8yx3LPAAAAAAIVkw8PNTLPAAAAAAuAE08iI3MPAAAAAB9nU08d0nNPAAAAADFLU48zQfOPAAAAADYsE48TsjOPAAAAACOJk88v4rPPAAAAADCjk885E7QPAAAAABT6U88fhTRPAAAAAAlNlA8UdvRPAAAAAAgdVA8HqPSPAAAAAAxplA8qGvTPAAAAABHyVA8rjTUPAAAAABZ3lA89P3UPAAAAABg5VA8OcfVPAAAAABZ3lA8QJDWPAAAAABHyVA8yVjXPAAAAAAxplA8liDYPAAAAAAgdVA8aefYPAAAAAAlNlA8A63ZPAAAAABT6U88KHHaPAAAAADCjk88mTPbPAAAAACOJk88G/TbPAAAAADYsE48cbLcPAAAAADFLU48X27dPAAAAAB9nU08rCfePAAAAAAuAE08Hd7ePAAAAAAIVkw8eZHfPAAAAABBn0s8iUHgPAAAAAAR3Eo8Fu7gPAAAAAC2DEo86ZbhPAAAAABwMUk8zzviPAAAAACESkg8k9ziPAAAAAA5WEc8BHnjPAAAAADbWkY88RDkPAAAAAC5UkU8KqTkPAAAAAAmQEQ8gTLlPAAAAAB3I0M8y7vlPAAAAAAE/UE83D/mPAAAAAArzUA8i77mPAAAAABJlD88sDfnPAAAAADBUj48J6vnPAAAAAD1CD08yhjoPAAAAABPtzs8d4DoPAAAAAA1Xjo8D+LoPAAAAAAV/jg8cz3pPAAAAABclzc8hpLpPAAAAAB6KjY8LeHpPAAAAADhtzQ8USnqPAAAAAAEQDM822rqPAAAAABZwzE8tqXqPAAAAABVQjA8z9nqPAAAAABzvS48GAfrPAAAAAAqNS08gS3rPAAAAAD1qSs8/0zrPAAAAABPHCo8h2XrPAAAAAC1jCg8EnfrPAAAAACi+yY8m4HrPAAAAACVaSU8H4XrPAAAAAAK1yO8m4HrPAAAAACVaSW8EnfrPAAAAACi+ya8h2XrPAAAAAC1jCi8/0zrPAAAAABPHCq8gS3rPAAAAAD1qSu8GAfrPAAAAAAqNS28z9nqPAAAAABzvS68tqXqPAAAAABVQjC822rqPAAAAABZwzG8USnqPAAAAAAEQDO8LeHpPAAAAADhtzS8hpLpPAAAAAB6Kja8cz3pPAAAAABclze8D+LoPAAAAAAV/ji8d4DoPAAAAAA1Xjq8yhjoPAAAAABPtzu8J6vnPAAAAAD1CD28sDfnPAAAAADBUj68i77mPAAAAABJlD+83D/mPAAAAAArzUC8y7vlPAAAAAAE/UG8gTLlPAAAAAB3I0O8KqTkPAAAAAAmQES88RDkPAAAAAC5UkW8BHnjPAAAAADbWka8k9ziPAAAAAA5WEe8zzviPAAAAACESki86ZbhPAAAAABwMUm8Fu7gPAAAAAC2DEq8iUHgPAAAAAAR3Eq8eZHfPAAAAABBn0u8Hd7ePAAAAAAIVky8rCfePAAAAAAuAE28X27dPAAAAAB9nU28cbLcPAAAAADFLU68G/TbPAAAAADYsE68mTPbPAAAAACOJk+8KHHaPAAAAADCjk+8A63ZPAAAAABT6U+8aefYPAAAAAAlNlC8liDYPAAAAAAgdVC8yVjXPAAAAAAxplC8QJDWPAAAAABHyVC8OcfVPAAAAABZ3lC89P3UPAAAAABg5VC8rjTUPAAAAABZ3lC8qGvTPAAAAABHyVC8HqPSPAAAAAAxplC8UdvRPAAAAAAgdVC8fhTRPAAAAAAlNlC85E7QPAAAAABT6U+8v4rPPAAAAADCjk+8TsjOPAAAAACOJk+8zQfOPAAAAADYsE68d0nNPAAAAADFLU68iI3MPAAAAAB9nU28PNTLPAAAAAAuAE28yx3LPAAAAAAIVky8bmrKPAAAAABBn0u8XrrJPAAAAAAR3Eq80g3JPAAAAAC2DEq8/mTIPAAAAABwMUm8GMDHPAAAAACESki8VB/HPAAAAAA5WEe844LGPAAAAADbWka89+rFPAAAAAC5UkW8vlfFPAAAAAAmQES8ZsnEPAAAAAB3I0O8HEDEPAAAAAAE/UG8DLzDPAAAAAArzUC8XT3DPAAAAABJlD+8N8TCPAAAAADBUj68wVDCPAAAAAD1CD28HuPBPAAAAABPtzu8cHvBPAAAAAA1Xjq82BnBPAAAAAAV/ji8db7APAAAAABclze8YmnAPAAAAAB6Kja8uhrAPAAAAADhtzS8ltK/PAAAAAAEQDO8DZG/PAAAAABZwzG8Mla/PAAAAABVQjC8GCK/PAAAAABzvS68z/S+PAAAAAAqNS28Zs6+PAAAAAD1qSu86a6+PAAAAABPHCq8YZa+PAAAAAC1jCi81YS+PAAAAACi+ya8THq+PAAAAACVaSW8yXa+PAAAAAAK1yO8THq+PAAAAAB/RCK81YS+PAAAAABysiC8YZa+PAAAAABgIR+86a6+PAAAAADFkR28Zs6+PAAAAAAgBBy8z/S+PAAAAADreBq8GCK/PAAAAACi8Bi8Mla/PAAAAAC/axe8DZG/PAAAAAC86hW8ltK/PAAAAAARbhS8uhrAPAAAAAA09hK8YmnAPAAAAACagxG8db7APAAAAAC4FhC82BnBPAAAAAD/rw68cHvBPAAAAADfTw28HuPBPAAAAADG9gu8wVDCPAAAAAAfpQq8N8TCPAAAAABUWwm8XT3DPAAAAADLGQi8DLzDPAAAAADp4Aa8HEDEPAAAAAAQsQW8ZsnEPAAAAACeigS8vlfFPAAAAADvbQO89+rFPAAAAABcWwK844LGPAAAAAA6UwG8VB/HPAAAAADcVQC8GMDHPAAAAAAix/67/mTIPAAAAABJ+fy70g3JPAAAAAC9Qvu7XrrJPAAAAAAGpPm7bmrKPAAAAACnHfi7yx3LPAAAAAAYsPa7PNTLPAAAAADNW/W7iI3MPAAAAAAuIfS7d0nNPAAAAACfAPO7zQfOPAAAAAB4+vG7TsjOPAAAAAAND/G7v4rPPAAAAAClPvC75E7QPAAAAACEie+7fhTRPAAAAADf7+67UdvRPAAAAADpce67HqPSPAAAAADID+67qGvTPAAAAACaye27rjTUPAAAAAB2n+279P3UPAAAAABoke27OcfVPAAAAAB2n+27QJDWPAAAAACaye27yVjXPAAAAADID+67liDYPAAAAADpce67aefYPAAAAADf7+67A63ZPAAAAACEie+7KHHaPAAAAAClPvC7mTPbPAAAAAAND/G7G/TbPAAAAAB4+vG7cbLcPAAAAACfAPO7X27dPAAAAAAuIfS7rCfePAAAAADNW/W7Hd7ePAAAAAAYsPa7eZHfPAAAAACnHfi7iUHgPAAAAAAGpPm7Fu7gPAAAAAC9Qvu76ZbhPAAAAABJ+fy7zzviPAAAAAAix/67k9ziPAAAAADcVQC8BHnjPAAAAAA6UwG88RDkPAAAAABcWwK8KqTkPAAAAADvbQO8gTLlPAAAAACeigS8y7vlPAAAAAAQsQW83D/mPAAAAADp4Aa8i77mPAAAAADLGQi8sDfnPAAAAABUWwm8J6vnPAAAAAAfpQq8yhjoPAAAAADG9gu8d4DoPAAAAADfTw28D+LoPAAAAAD/rw68cz3pPAAAAAC4FhC8hpLpPAAAAACagxG8LeHpPAAAAAA09hK8USnqPAAAAAARbhS822rqPAAAAAC86hW8tqXqPAAAAAC/axe8z9nqPAAAAACi8Bi8GAfrPAAAAADreBq8gS3rPAAAAAAgBBy8/0zrPAAAAADFkR28h2XrPAAAAABgIR+8EnfrPAAAAABysiC8m4HrPAAAAAB/RCK8AAAAAI/Cdb3jpZu8AAAAAI/Cdb3jpZs8AAAAAA4tMr1Dp6KhAAAAAO4vMr0urSQ5AAAAAI04Mr2Ak6Q5AAAAAOhGMr0UnfY5AAAAAPpaMr3fLCQ6AAAAAL50Mr3+10w6AAAAACuUMr06Q3U6AAAAADi5Mr38sI46AAAAANnjMr3Zk6I6AAAAAAAUM70BRLY6AAAAAJ9JM71Qu8k6AAAAAKWEM72089w6AAAAAADFM70t5+86AAAAAJsKNL3qRwE7AAAAAGFVNL3rcwo7AAAAADqlNL28dBM7AAAAAA76NL2RRxw7AAAAAMJTNb2n6SQ7AAAAADqyNb1NWC07AAAAAFkVNr3jkDU7AAAAAP98Nr3XkD07AAAAAA3pNr2rVUU7AAAAAGFZN73z3Ew7AAAAANfNN71WJFQ7AAAAAEtGOL2OKVs7AAAAAJjCOL1r6mE7AAAAAJhCOb3SZGg7AAAAACHGOb29lm47AAAAAAtNOr0+fnQ7AAAAAC3XOr19GXo7AAAAAFpkO727Zn87AAAAAGf0O70oMoI7AAAAACeHPL1XiIQ7AAAAAGwcPb0wtYY7AAAAAAi0Pb0FuIg7AAAAAMtNPr01kIo7AAAAAIbpPr0uPYw7AAAAAAeHP71qvo07AAAAAB4mQL1wE487AAAAAJnGQL3WO5A7AAAAAEZoQb0/N5E7AAAAAPIKQr1eBZI7AAAAAGyuQr3ypZI7AAAAAH9SQ73IGJM7AAAAAPn2Q72+XZM7AAAAAKabRL28dJM7AAAAAFNARb2+XZM7AAAAAM3kRb3IGJM7AAAAAOCIRr3ypZI7AAAAAFksR71eBZI7AAAAAAbPR70/N5E7AAAAALNwSL3WO5A7AAAAAC4RSb1wE487AAAAAEWwSb1qvo07AAAAAMZNSr0uPYw7AAAAAIDpSr01kIo7AAAAAESDS70FuIg7AAAAAN8aTL0wtYY7AAAAACWwTL1XiIQ7AAAAAOVCTb0oMoI7AAAAAPLSTb27Zn87AAAAAB9gTr19GXo7AAAAAEDqTr0+fnQ7AAAAACtxT729lm47AAAAALT0T73SZGg7AAAAALN0UL1r6mE7AAAAAAHxUL2OKVs7AAAAAHVpUb1WJFQ7AAAAAOvdUb3z3Ew7AAAAAD9OUr2rVUU7AAAAAE26Ur3XkD07AAAAAPMhU73jkDU7AAAAABKFU71NWC07AAAAAIrjU72n6SQ7AAAAAD49VL2RRxw7AAAAABKSVL28dBM7AAAAAOvhVL3rcwo7AAAAALEsVb3qRwE7AAAAAExyVb0t5+86AAAAAKayVb2089w6AAAAAK3tVb1Qu8k6AAAAAEwjVr0BRLY6AAAAAHNTVr3Zk6I6AAAAABR+Vr38sI46AAAAACGjVr06Q3U6AAAAAI7CVr3+10w6AAAAAFLcVr3fLCQ6AAAAAGTwVr0UnfY5AAAAAL/+Vr2Ak6Q5AAAAAF4HV70urSQ5AAAAAD0KV72CX46jAAAAAF4HV70urSS5AAAAAL/+Vr2Ak6S5AAAAAGTwVr0Unfa5AAAAAFLcVr3fLCS6AAAAAI7CVr3+10y6AAAAACGjVr06Q3W6AAAAABR+Vr38sI66AAAAAHNTVr3Zk6K6AAAAAEwjVr0BRLa6AAAAAK3tVb1Qu8m6AAAAAKayVb2089y6AAAAAExyVb0t5++6AAAAALEsVb3qRwG7AAAAAOvhVL3rcwq7AAAAABKSVL28dBO7AAAAAD49VL2RRxy7AAAAAIrjU72n6SS7AAAAABKFU71NWC27AAAAAPMhU73jkDW7AAAAAE26Ur3XkD27AAAAAD9OUr2rVUW7AAAAAOvdUb3z3Ey7AAAAAHVpUb1WJFS7AAAAAAHxUL2OKVu7AAAAALN0UL1r6mG7AAAAALT0T73SZGi7AAAAACtxT729lm67AAAAAEDqTr0+fnS7AAAAAB9gTr19GXq7AAAAAPLSTb27Zn+7AAAAAOVCTb0oMoK7AAAAACWwTL1XiIS7AAAAAN8aTL0wtYa7AAAAAESDS70FuIi7AAAAAIDpSr01kIq7AAAAAMZNSr0uPYy7AAAAAEWwSb1qvo27AAAAAC4RSb1wE4+7AAAAALNwSL3WO5C7AAAAAAbPR70/N5G7AAAAAFksR71eBZK7AAAAAOCIRr3ypZK7AAAAAM3kRb3IGJO7AAAAAFNARb2+XZO7AAAAAKabRL28dJO7AAAAAPn2Q72+XZO7AAAAAH9SQ73IGJO7AAAAAGyuQr3ypZK7AAAAAPIKQr1eBZK7AAAAAEZoQb0/N5G7AAAAAJnGQL3WO5C7AAAAAB4mQL1wE4+7AAAAAAeHP71qvo27AAAAAIbpPr0uPYy7AAAAAMtNPr01kIq7AAAAAAi0Pb0FuIi7AAAAAGwcPb0wtYa7AAAAACeHPL1XiIS7AAAAAGf0O70oMoK7AAAAAFpkO727Zn+7AAAAAC3XOr19GXq7AAAAAAtNOr0+fnS7AAAAACHGOb29lm67AAAAAJhCOb3SZGi7AAAAAJjCOL1r6mG7AAAAAEtGOL2OKVu7AAAAANfNN71WJFS7AAAAAGFZN73z3Ey7AAAAAA3pNr2rVUW7AAAAAP98Nr3XkD27AAAAAFkVNr3jkDW7AAAAADqyNb1NWC27AAAAAMJTNb2n6SS7AAAAAA76NL2RRxy7AAAAADqlNL28dBO7AAAAAGFVNL3rcwq7AAAAAJsKNL3qRwG7AAAAAADFM70t5++6AAAAAKWEM72089y6AAAAAJ9JM71Qu8m6AAAAAAAUM70BRLa6AAAAANnjMr3Zk6K6AAAAADi5Mr38sI66AAAAACuUMr06Q3W6AAAAAL50Mr3+10y6AAAAAPpaMr3fLCS6AAAAAOhGMr0Unfa5AAAAAI04Mr2Ak6S5AAAAAO4vMr0urSS5AAAAAHe+n7xDp6KhAAAAADbEn7wurSQ5AAAAAHTVn7yAk6Q5AAAAACnyn7wUnfY5AAAAAE4aoLzfLCQ6AAAAANZNoLz+10w6AAAAALCMoLw6Q3U6AAAAAMrWoLz8sI46AAAAAAssobzZk6I6AAAAAFqMobwBRLY6AAAAAJn3obxQu8k6AAAAAKVtory089w6AAAAAFruorwt5+86AAAAAJB5o7zqRwE7AAAAABwPpLzrcwo7AAAAAM+upLy8dBM7AAAAAHZYpbyRRxw7AAAAAN4Lpryn6SQ7AAAAAM7IprxNWC07AAAAAAyPp7zjkDU7AAAAAFheqLzXkD07AAAAAHQ2qbyrVUU7AAAAABsXqrzz3Ew7AAAAAAcAq7xWJFQ7AAAAAPDwq7yOKVs7AAAAAIvprLxr6mE7AAAAAIrprbzSZGg7AAAAAJzwrry9lm47AAAAAHH+r7w+fnQ7AAAAALQSsbx9GXo7AAAAAA4tsry7Zn87AAAAAClNs7woMoI7AAAAAKlytLxXiIQ7AAAAADOdtbwwtYY7AAAAAGvMtrwFuIg7AAAAAPH/t7w1kIo7AAAAAGY3ubwuPYw7AAAAAGhyurxqvo07AAAAAJawu7xwE487AAAAAIzxvLzWO5A7AAAAAOY0vrw/N5E7AAAAAD96v7xeBZI7AAAAADLBwLzypZI7AAAAAFgJwrzIGJM7AAAAAExSw7y+XZM7AAAAAKabxLy8dJM7AAAAAADlxby+XZM7AAAAAPQtx7zIGJM7AAAAABp2yLzypZI7AAAAAA29ybxeBZI7AAAAAGYCy7w/N5E7AAAAAMBFzLzWO5A7AAAAALaGzbxwE487AAAAAOPEzrxqvo07AAAAAOb/z7wuPYw7AAAAAFs30bw1kIo7AAAAAOFq0rwFuIg7AAAAABma07wwtYY7AAAAAKPE1LxXiIQ7AAAAACPq1bwoMoI7AAAAAD0K17y7Zn87AAAAAJgk2Lx9GXo7AAAAANs42bw+fnQ7AAAAALBG2ry9lm47AAAAAMJN27zSZGg7AAAAAMFN3Lxr6mE7AAAAAFtG3byOKVs7AAAAAEQ33rxWJFQ7AAAAADEg37zz3Ew7AAAAANgA4LyrVUU7AAAAAPPY4LzXkD07AAAAAECo4bzjkDU7AAAAAH5u4rxNWC07AAAAAG4r47yn6SQ7AAAAANXe47yRRxw7AAAAAH2I5Ly8dBM7AAAAADAo5bzrcwo7AAAAALy95bzqRwE7AAAAAPJI5rwt5+86AAAAAKfJ5ry089w6AAAAALM/57xQu8k6AAAAAPGq57wBRLY6AAAAAEAL6LzZk6I6AAAAAIJg6Lz8sI46AAAAAJuq6Lw6Q3U6AAAAAHbp6Lz+10w6AAAAAP0c6bzfLCQ6AAAAACJF6bwUnfY5AAAAANhh6byAk6Q5AAAAABVz6bwurSQ5AAAAANV46byCX46jAAAAABVz6bwurSS5AAAAANhh6byAk6S5AAAAACJF6bwUnfa5AAAAAP0c6bzfLCS6AAAAAHbp6Lz+10y6AAAAAJuq6Lw6Q3W6AAAAAIJg6Lz8sI66AAAAAEAL6LzZk6K6AAAAAPGq57wBRLa6AAAAALM/57xQu8m6AAAAAKfJ5ry089y6AAAAAPJI5rwt5++6AAAAALy95bzqRwG7AAAAADAo5bzrcwq7AAAAAH2I5Ly8dBO7AAAAANXe47yRRxy7AAAAAG4r47yn6SS7AAAAAH5u4rxNWC27AAAAAECo4bzjkDW7AAAAAPPY4LzXkD27AAAAANgA4LyrVUW7AAAAADEg37zz3Ey7AAAAAEQ33rxWJFS7AAAAAFtG3byOKVu7AAAAAMFN3Lxr6mG7AAAAAMJN27zSZGi7AAAAALBG2ry9lm67AAAAANs42bw+fnS7AAAAAJgk2Lx9GXq7AAAAAD0K17y7Zn+7AAAAACPq1bwoMoK7AAAAAKPE1LxXiIS7AAAAABma07wwtYa7AAAAAOFq0rwFuIi7AAAAAFs30bw1kIq7AAAAAOb/z7wuPYy7AAAAAOPEzrxqvo27AAAAALaGzbxwE4+7AAAAAMBFzLzWO5C7AAAAAGYCy7w/N5G7AAAAAA29ybxeBZK7AAAAABp2yLzypZK7AAAAAPQtx7zIGJO7AAAAAADlxby+XZO7AAAAAKabxLy8dJO7AAAAAExSw7y+XZO7AAAAAFgJwrzIGJO7AAAAADLBwLzypZK7AAAAAD96v7xeBZK7AAAAAOY0vrw/N5G7AAAAAIzxvLzWO5C7AAAAAJawu7xwE4+7AAAAAGhyurxqvo27AAAAAGY3ubwuPYy7AAAAAPH/t7w1kIq7AAAAAGvMtrwFuIi7AAAAADOdtbwwtYa7AAAAAKlytLxXiIS7AAAAAClNs7woMoK7AAAAAA4tsry7Zn+7AAAAALQSsbx9GXq7AAAAAHH+r7w+fnS7AAAAAJzwrry9lm67AAAAAIrprbzSZGi7AAAAAIvprLxr6mG7AAAAAPDwq7yOKVu7AAAAAAcAq7xWJFS7AAAAABsXqrzz3Ey7AAAAAHQ2qbyrVUW7AAAAAFheqLzXkD27AAAAAAyPp7zjkDW7AAAAAM7IprxNWC27AAAAAN4Lpryn6SS7AAAAAHZYpbyRRxy7AAAAAM+upLy8dBO7AAAAABwPpLzrcwq7AAAAAJB5o7zqRwG7AAAAAFruorwt5++6AAAAAKVtory089y6AAAAAJn3obxQu8m6AAAAAFqMobwBRLa6AAAAAAssobzZk6K6AAAAAMrWoLz8sI66AAAAALCMoLw6Q3W6AAAAANZNoLz+10y6AAAAAE4aoLzfLCS6AAAAACnyn7wUnfa5AAAAAHTVn7yAk6S5AAAAADbEn7wurSS5CtcjPQrXo7vjpZu8CtcjPArXo7vjpZu8JfsgPJfwo7vjpZu8JCAePDY9pLvjpZu860YbPM+8pLvjpZu8XnAYPDpvpbvjpZu8YJ0VPEBUprvjpZu80c4SPJlrp7vjpZu8kgUQPO20qLvjpZu8gUINPNgvqrvjpZu8fIYKPOHbq7vjpZu8XNIHPIS4rbvjpZu8+CYFPCzFr7vjpZu8KIUCPDUBsrvjpZu8dtv/O+1rtLvjpZu8BMP6O5MEt7vjpZu8j8L1O1jKubvjpZu8qNvwO128vLvjpZu81A/sO7nZv7vjpZu8lGDnO3Mhw7vjpZu8Xs/iO4OSxrvjpZu8nV3eO9kryrvjpZu8tQzaO1TszbvjpZu8/93VO8jS0bvjpZu8yNLRO//d1bvjpZu8VOzNO7UM2rvjpZu82SvKO51d3rvjpZu8g5LGO17P4rvjpZu8cyHDO5Rg57vjpZu8udm/O9QP7LvjpZu8Xby8O6jb8LvjpZu8WMq5O4/C9bvjpZu8kwS3OwTD+rvjpZu87Wu0O3bb/7vjpZu8NQGyOyiFArzjpZu8LMWvO/gmBbzjpZu8hLitO1zSB7zjpZu84durO3yGCrzjpZu82C+qO4FCDbzjpZu87bSoO5IFELzjpZu8mWunO9HOErzjpZu8QFSmO2CdFbzjpZu8Om+lO15wGLzjpZu8z7ykO+tGG7zjpZu8Nj2kOyQgHrzjpZu8l/CjOyX7ILzjpZu8CtejOwrXI7zjpZu8CtejO4/Cdb3jpZu8CtcjPQrXo7vjpZs8CtcjPArXo7vjpZs8JfsgPJfwo7vjpZs8JCAePDY9pLvjpZs860YbPM+8pLvjpZs8XnAYPDpvpbvjpZs8YJ0VPEBUprvjpZs80c4SPJlrp7vjpZs8kgUQPO20qLvjpZs8gUINPNgvqrvjpZs8fIYKPOHbq7vjpZs8XNIHPIS4rbvjpZs8+CYFPCzFr7vjpZs8KIUCPDUBsrvjpZs8dtv/O+1rtLvjpZs8BMP6O5MEt7vjpZs8j8L1O1jKubvjpZs8qNvwO128vLvjpZs81A/sO7nZv7vjpZs8lGDnO3Mhw7vjpZs8Xs/iO4OSxrvjpZs8nV3eO9kryrvjpZs8tQzaO1TszbvjpZs8/93VO8jS0bvjpZs8yNLRO//d1bvjpZs8VOzNO7UM2rvjpZs82SvKO51d3rvjpZs8g5LGO17P4rvjpZs8cyHDO5Rg57vjpZs8udm/O9QP7LvjpZs8Xby8O6jb8LvjpZs8WMq5O4/C9bvjpZs8kwS3OwTD+rvjpZs87Wu0O3bb/7vjpZs8NQGyOyiFArzjpZs8LMWvO/gmBbzjpZs8hLitO1zSB7zjpZs84durO3yGCrzjpZs82C+qO4FCDbzjpZs87bSoO5IFELzjpZs8mWunO9HOErzjpZs8QFSmO2CdFbzjpZs8Om+lO15wGLzjpZs8z7ykO+tGG7zjpZs8Nj2kOyQgHrzjpZs8l/CjOyX7ILzjpZs8CtejOwrXI7zjpZs8CtejO4/Cdb3jpZs8H4XrPArXo7sK1yM8m4HrPArXo7t/RCI8EnfrPArXo7tysiA8h2XrPArXo7tgIR88/0zrPArXo7vFkR08gS3rPArXo7sgBBw8GAfrPArXo7vreBo8z9nqPArXo7ui8Bg8tqXqPArXo7u/axc822rqPArXo7u86hU8USnqPArXo7sRbhQ8LeHpPArXo7s09hI8hpLpPArXo7uagxE8cz3pPArXo7u4FhA8D+LoPArXo7v/rw48d4DoPArXo7vfTw08yhjoPArXo7vG9gs8J6vnPArXo7sfpQo8sDfnPArXo7tUWwk8i77mPArXo7vLGQg83D/mPArXo7vp4AY8y7vlPArXo7sQsQU8gTLlPArXo7ueigQ8KqTkPArXo7vvbQM88RDkPArXo7tcWwI8BHnjPArXo7s6UwE8k9ziPArXo7vcVQA8zzviPArXo7six/476ZbhPArXo7tJ+fw7Fu7gPArXo7u9Qvs7iUHgPArXo7sGpPk7eZHfPArXo7unHfg7Hd7ePArXo7sYsPY7rCfePArXo7vNW/U7X27dPArXo7suIfQ7cbLcPArXo7ufAPM7G/TbPArXo7t4+vE7mTPbPArXo7sND/E7KHHaPArXo7ulPvA7A63ZPArXo7uEie87aefYPArXo7vf7+47liDYPArXo7vpce47yVjXPArXo7vID+47QJDWPArXo7uaye07OcfVPArXo7t2n+079P3UPArXo7toke07rjTUPArXo7t2n+07qGvTPArXo7uaye07HqPSPArXo7vID+47UdvRPArXo7vpce47fhTRPArXo7vf7+475E7QPArXo7uEie87v4rPPArXo7ulPvA7TsjOPArXo7sND/E7zQfOPArXo7t4+vE7d0nNPArXo7ufAPM7iI3MPArXo7suIfQ7PNTLPArXo7vNW/U7yx3LPArXo7sYsPY7bmrKPArXo7unHfg7XrrJPArXo7sGpPk70g3JPArXo7u9Qvs7/mTIPArXo7tJ+fw7GMDHPArXo7six/47VB/HPArXo7vcVQA844LGPArXo7s6UwE89+rFPArXo7tcWwI8vlfFPArXo7vvbQM8ZsnEPArXo7ueigQ8HEDEPArXo7sQsQU8DLzDPArXo7vp4AY8XT3DPArXo7vLGQg8N8TCPArXo7tUWwk8wVDCPArXo7sfpQo8HuPBPArXo7vG9gs8cHvBPArXo7vfTw082BnBPArXo7v/rw48db7APArXo7u4FhA8YmnAPArXo7uagxE8uhrAPArXo7s09hI8ltK/PArXo7sRbhQ8DZG/PArXo7u86hU8Mla/PArXo7u/axc8GCK/PArXo7ui8Bg8z/S+PArXo7vreBo8Zs6+PArXo7sgBBw86a6+PArXo7vFkR08YZa+PArXo7tgIR881YS+PArXo7tysiA8THq+PArXo7t/RCI8yXa+PArXo7sK1yM8THq+PArXo7uVaSU81YS+PArXo7ui+yY8YZa+PArXo7u1jCg86a6+PArXo7tPHCo8Zs6+PArXo7v1qSs8z/S+PArXo7sqNS08GCK/PArXo7tzvS48Mla/PArXo7tVQjA8DZG/PArXo7tZwzE8ltK/PArXo7sEQDM8uhrAPArXo7vhtzQ8YmnAPArXo7t6KjY8db7APArXo7tclzc82BnBPArXo7sV/jg8cHvBPArXo7s1Xjo8HuPBPArXo7tPtzs8wVDCPArXo7v1CD08N8TCPArXo7vBUj48XT3DPArXo7tJlD88DLzDPArXo7srzUA8HEDEPArXo7sE/UE8ZsnEPArXo7t3I0M8vlfFPArXo7smQEQ89+rFPArXo7u5UkU844LGPArXo7vbWkY8VB/HPArXo7s5WEc8GMDHPArXo7uESkg8/mTIPArXo7twMUk80g3JPArXo7u2DEo8XrrJPArXo7sR3Eo8bmrKPArXo7tBn0s8yx3LPArXo7sIVkw8PNTLPArXo7suAE08iI3MPArXo7t9nU08d0nNPArXo7vFLU48zQfOPArXo7vYsE48TsjOPArXo7uOJk88v4rPPArXo7vCjk885E7QPArXo7tT6U88fhTRPArXo7slNlA8UdvRPArXo7sgdVA8HqPSPArXo7sxplA8qGvTPArXo7tHyVA8rjTUPArXo7tZ3lA89P3UPArXo7tg5VA8OcfVPArXo7tZ3lA8QJDWPArXo7tHyVA8yVjXPArXo7sxplA8liDYPArXo7sgdVA8aefYPArXo7slNlA8A63ZPArXo7tT6U88KHHaPArXo7vCjk88mTPbPArXo7uOJk88G/TbPArXo7vYsE48cbLcPArXo7vFLU48X27dPArXo7t9nU08rCfePArXo7suAE08Hd7ePArXo7sIVkw8eZHfPArXo7tBn0s8iUHgPArXo7sR3Eo8Fu7gPArXo7u2DEo86ZbhPArXo7twMUk8zzviPArXo7uESkg8k9ziPArXo7s5WEc8BHnjPArXo7vbWkY88RDkPArXo7u5UkU8KqTkPArXo7smQEQ8gTLlPArXo7t3I0M8y7vlPArXo7sE/UE83D/mPArXo7srzUA8i77mPArXo7tJlD88sDfnPArXo7vBUj48J6vnPArXo7v1CD08yhjoPArXo7tPtzs8d4DoPArXo7s1Xjo8D+LoPArXo7sV/jg8cz3pPArXo7tclzc8hpLpPArXo7t6KjY8LeHpPArXo7vhtzQ8USnqPArXo7sEQDM822rqPArXo7tZwzE8tqXqPArXo7tVQjA8z9nqPArXo7tzvS48GAfrPArXo7sqNS08gS3rPArXo7v1qSs8/0zrPArXo7tPHCo8h2XrPArXo7u1jCg8EnfrPArXo7ui+yY8m4HrPArXo7uVaSU8H4XrPArXo7sK1yO8m4HrPArXo7uVaSW8EnfrPArXo7ui+ya8h2XrPArXo7u1jCi8/0zrPArXo7tPHCq8gS3rPArXo7v1qSu8GAfrPArXo7sqNS28z9nqPArXo7tzvS68tqXqPArXo7tVQjC822rqPArXo7tZwzG8USnqPArXo7sEQDO8LeHpPArXo7vhtzS8hpLpPArXo7t6Kja8cz3pPArXo7tclze8D+LoPArXo7sV/ji8d4DoPArXo7s1Xjq8yhjoPArXo7tPtzu8J6vnPArXo7v1CD28sDfnPArXo7vBUj68i77mPArXo7tJlD+83D/mPArXo7srzUC8y7vlPArXo7sE/UG8gTLlPArXo7t3I0O8KqTkPArXo7smQES88RDkPArXo7u5UkW8BHnjPArXo7vbWka8k9ziPArXo7s5WEe8zzviPArXo7uESki86ZbhPArXo7twMUm8Fu7gPArXo7u2DEq8iUHgPArXo7sR3Eq8eZHfPArXo7tBn0u8Hd7ePArXo7sIVky8rCfePArXo7suAE28X27dPArXo7t9nU28cbLcPArXo7vFLU68G/TbPArXo7vYsE68mTPbPArXo7uOJk+8KHHaPArXo7vCjk+8A63ZPArXo7tT6U+8aefYPArXo7slNlC8liDYPArXo7sgdVC8yVjXPArXo7sxplC8QJDWPArXo7tHyVC8OcfVPArXo7tZ3lC89P3UPArXo7tg5VC8rjTUPArXo7tZ3lC8qGvTPArXo7tHyVC8HqPSPArXo7sxplC8UdvRPArXo7sgdVC8fhTRPArXo7slNlC85E7QPArXo7tT6U+8v4rPPArXo7vCjk+8TsjOPArXo7uOJk+8zQfOPArXo7vYsE68d0nNPArXo7vFLU68iI3MPArXo7t9nU28PNTLPArXo7suAE28yx3LPArXo7sIVky8bmrKPArXo7tBn0u8XrrJPArXo7sR3Eq80g3JPArXo7u2DEq8/mTIPArXo7twMUm8GMDHPArXo7uESki8VB/HPArXo7s5WEe844LGPArXo7vbWka89+rFPArXo7u5UkW8vlfFPArXo7smQES8ZsnEPArXo7t3I0O8HEDEPArXo7sE/UG8DLzDPArXo7srzUC8XT3DPArXo7tJlD+8N8TCPArXo7vBUj68wVDCPArXo7v1CD28HuPBPArXo7tPtzu8cHvBPArXo7s1Xjq82BnBPArXo7sV/ji8db7APArXo7tclze8YmnAPArXo7t6Kja8uhrAPArXo7vhtzS8ltK/PArXo7sEQDO8DZG/PArXo7tZwzG8Mla/PArXo7tVQjC8GCK/PArXo7tzvS68z/S+PArXo7sqNS28Zs6+PArXo7v1qSu86a6+PArXo7tPHCq8YZa+PArXo7u1jCi81YS+PArXo7ui+ya8THq+PArXo7uVaSW8yXa+PArXo7sK1yO8THq+PArXo7t/RCK81YS+PArXo7tysiC8YZa+PArXo7tgIR+86a6+PArXo7vFkR28Zs6+PArXo7sgBBy8z/S+PArXo7vreBq8GCK/PArXo7ui8Bi8Mla/PArXo7u/axe8DZG/PArXo7u86hW8ltK/PArXo7sRbhS8uhrAPArXo7s09hK8YmnAPArXo7uagxG8db7APArXo7u4FhC82BnBPArXo7v/rw68cHvBPArXo7vfTw28HuPBPArXo7vG9gu8wVDCPArXo7sfpQq8N8TCPArXo7tUWwm8XT3DPArXo7vLGQi8DLzDPArXo7vp4Aa8HEDEPArXo7sQsQW8ZsnEPArXo7ueigS8vlfFPArXo7vvbQO89+rFPArXo7tcWwK844LGPArXo7s6UwG8VB/HPArXo7vcVQC8GMDHPArXo7six/67/mTIPArXo7tJ+fy70g3JPArXo7u9Qvu7XrrJPArXo7sGpPm7bmrKPArXo7unHfi7yx3LPArXo7sYsPa7PNTLPArXo7vNW/W7iI3MPArXo7suIfS7d0nNPArXo7ufAPO7zQfOPArXo7t4+vG7TsjOPArXo7sND/G7v4rPPArXo7ulPvC75E7QPArXo7uEie+7fhTRPArXo7vf7+67UdvRPArXo7vpce67HqPSPArXo7vID+67qGvTPArXo7uaye27rjTUPArXo7t2n+279P3UPArXo7toke27OcfVPArXo7t2n+27QJDWPArXo7uaye27yVjXPArXo7vID+67liDYPArXo7vpce67aefYPArXo7vf7+67A63ZPArXo7uEie+7KHHaPArXo7ulPvC7mTPbPArXo7sND/G7G/TbPArXo7t4+vG7cbLcPArXo7ufAPO7X27dPArXo7suIfS7rCfePArXo7vNW/W7Hd7ePArXo7sYsPa7eZHfPArXo7unHfi7iUHgPArXo7sGpPm7Fu7gPArXo7u9Qvu76ZbhPArXo7tJ+fy7zzviPArXo7six/67k9ziPArXo7vcVQC8BHnjPArXo7s6UwG88RDkPArXo7tcWwK8KqTkPArXo7vvbQO8gTLlPArXo7ueigS8y7vlPArXo7sQsQW83D/mPArXo7vp4Aa8i77mPArXo7vLGQi8sDfnPArXo7tUWwm8J6vnPArXo7sfpQq8yhjoPArXo7vG9gu8d4DoPArXo7vfTw28D+LoPArXo7v/rw68cz3pPArXo7u4FhC8hpLpPArXo7uagxG8LeHpPArXo7s09hK8USnqPArXo7sRbhS822rqPArXo7u86hW8tqXqPArXo7u/axe8z9nqPArXo7ui8Bi8GAfrPArXo7vreBq8gS3rPArXo7sgBBy8/0zrPArXo7vFkR28h2XrPArXo7tgIR+8EnfrPArXo7tysiC8m4HrPArXo7t/RCK8CtejOw4tMr1Dp6KhCtejO+4vMr0urSQ5CtejO404Mr2Ak6Q5CtejO+hGMr0UnfY5CtejO/paMr3fLCQ6CtejO750Mr3+10w6CtejOyuUMr06Q3U6CtejOzi5Mr38sI46CtejO9njMr3Zk6I6CtejOwAUM70BRLY6CtejO59JM71Qu8k6CtejO6WEM72089w6CtejOwDFM70t5+86CtejO5sKNL3qRwE7CtejO2FVNL3rcwo7CtejOzqlNL28dBM7CtejOw76NL2RRxw7CtejO8JTNb2n6SQ7CtejOzqyNb1NWC07CtejO1kVNr3jkDU7CtejO/98Nr3XkD07CtejOw3pNr2rVUU7CtejO2FZN73z3Ew7CtejO9fNN71WJFQ7CtejO0tGOL2OKVs7CtejO5jCOL1r6mE7CtejO5hCOb3SZGg7CtejOyHGOb29lm47CtejOwtNOr0+fnQ7CtejOy3XOr19GXo7CtejO1pkO727Zn87CtejO2f0O70oMoI7CtejOyeHPL1XiIQ7CtejO2wcPb0wtYY7CtejOwi0Pb0FuIg7CtejO8tNPr01kIo7CtejO4bpPr0uPYw7CtejOweHP71qvo07CtejOx4mQL1wE487CtejO5nGQL3WO5A7CtejO0ZoQb0/N5E7CtejO/IKQr1eBZI7CtejO2yuQr3ypZI7CtejO39SQ73IGJM7CtejO/n2Q72+XZM7CtejO6abRL28dJM7CtejO1NARb2+XZM7CtejO83kRb3IGJM7CtejO+CIRr3ypZI7CtejO1ksR71eBZI7CtejOwbPR70/N5E7CtejO7NwSL3WO5A7CtejOy4RSb1wE487CtejO0WwSb1qvo07CtejO8ZNSr0uPYw7CtejO4DpSr01kIo7CtejO0SDS70FuIg7CtejO98aTL0wtYY7CtejOyWwTL1XiIQ7CtejO+VCTb0oMoI7CtejO/LSTb27Zn87CtejOx9gTr19GXo7CtejO0DqTr0+fnQ7CtejOytxT729lm47CtejO7T0T73SZGg7CtejO7N0UL1r6mE7CtejOwHxUL2OKVs7CtejO3VpUb1WJFQ7CtejO+vdUb3z3Ew7CtejOz9OUr2rVUU7CtejO026Ur3XkD07CtejO/MhU73jkDU7CtejOxKFU71NWC07CtejO4rjU72n6SQ7CtejOz49VL2RRxw7CtejOxKSVL28dBM7CtejO+vhVL3rcwo7CtejO7EsVb3qRwE7CtejO0xyVb0t5+86CtejO6ayVb2089w6CtejO63tVb1Qu8k6CtejO0wjVr0BRLY6CtejO3NTVr3Zk6I6CtejOxR+Vr38sI46CtejOyGjVr06Q3U6CtejO47CVr3+10w6CtejO1LcVr3fLCQ6CtejO2TwVr0UnfY5CtejO7/+Vr2Ak6Q5CtejO14HV70urSQ5CtejOz0KV72CX46jCtejO14HV70urSS5CtejO7/+Vr2Ak6S5CtejO2TwVr0Unfa5CtejO1LcVr3fLCS6CtejO47CVr3+10y6CtejOyGjVr06Q3W6CtejOxR+Vr38sI66CtejO3NTVr3Zk6K6CtejO0wjVr0BRLa6CtejO63tVb1Qu8m6CtejO6ayVb2089y6CtejO0xyVb0t5++6CtejO7EsVb3qRwG7CtejO+vhVL3rcwq7CtejOxKSVL28dBO7CtejOz49VL2RRxy7CtejO4rjU72n6SS7CtejOxKFU71NWC27CtejO/MhU73jkDW7CtejO026Ur3XkD27CtejOz9OUr2rVUW7CtejO+vdUb3z3Ey7CtejO3VpUb1WJFS7CtejOwHxUL2OKVu7CtejO7N0UL1r6mG7CtejO7T0T73SZGi7CtejOytxT729lm67CtejO0DqTr0+fnS7CtejOx9gTr19GXq7CtejO/LSTb27Zn+7CtejO+VCTb0oMoK7CtejOyWwTL1XiIS7CtejO98aTL0wtYa7CtejO0SDS70FuIi7CtejO4DpSr01kIq7CtejO8ZNSr0uPYy7CtejO0WwSb1qvo27CtejOy4RSb1wE4+7CtejO7NwSL3WO5C7CtejOwbPR70/N5G7CtejO1ksR71eBZK7CtejO+CIRr3ypZK7CtejO83kRb3IGJO7CtejO1NARb2+XZO7CtejO6abRL28dJO7CtejO/n2Q72+XZO7CtejO39SQ73IGJO7CtejO2yuQr3ypZK7CtejO/IKQr1eBZK7CtejO0ZoQb0/N5G7CtejO5nGQL3WO5C7CtejOx4mQL1wE4+7CtejOweHP71qvo27CtejO4bpPr0uPYy7CtejO8tNPr01kIq7CtejOwi0Pb0FuIi7CtejO2wcPb0wtYa7CtejOyeHPL1XiIS7CtejO2f0O70oMoK7CtejO1pkO727Zn+7CtejOy3XOr19GXq7CtejOwtNOr0+fnS7CtejOyHGOb29lm67CtejO5hCOb3SZGi7CtejO5jCOL1r6mG7CtejO0tGOL2OKVu7CtejO9fNN71WJFS7CtejO2FZN73z3Ey7CtejOw3pNr2rVUW7CtejO/98Nr3XkD27CtejO1kVNr3jkDW7CtejOzqyNb1NWC27CtejO8JTNb2n6SS7CtejOw76NL2RRxy7CtejOzqlNL28dBO7CtejO2FVNL3rcwq7CtejO5sKNL3qRwG7CtejOwDFM70t5++6CtejO6WEM72089y6CtejO59JM71Qu8m6CtejOwAUM70BRLa6CtejO9njMr3Zk6K6CtejOzi5Mr38sI66CtejOyuUMr06Q3W6CtejO750Mr3+10y6CtejO/paMr3fLCS6CtejO+hGMr0Unfa5CtejO404Mr2Ak6S5CtejO+4vMr0urSS5CtejO3e+n7xDp6KhCtejOzbEn7wurSQ5CtejO3TVn7yAk6Q5CtejOynyn7wUnfY5CtejO04aoLzfLCQ6CtejO9ZNoLz+10w6CtejO7CMoLw6Q3U6CtejO8rWoLz8sI46CtejOwssobzZk6I6CtejO1qMobwBRLY6CtejO5n3obxQu8k6CtejO6Vtory089w6CtejO1ruorwt5+86CtejO5B5o7zqRwE7CtejOxwPpLzrcwo7CtejO8+upLy8dBM7CtejO3ZYpbyRRxw7CtejO94Lpryn6SQ7CtejO87IprxNWC07CtejOwyPp7zjkDU7CtejO1heqLzXkD07CtejO3Q2qbyrVUU7CtejOxsXqrzz3Ew7CtejOwcAq7xWJFQ7CtejO/Dwq7yOKVs7CtejO4vprLxr6mE7CtejO4rprbzSZGg7CtejO5zwrry9lm47CtejO3H+r7w+fnQ7CtejO7QSsbx9GXo7CtejOw4tsry7Zn87CtejOylNs7woMoI7CtejO6lytLxXiIQ7CtejOzOdtbwwtYY7CtejO2vMtrwFuIg7CtejO/H/t7w1kIo7CtejO2Y3ubwuPYw7CtejO2hyurxqvo07CtejO5awu7xwE487CtejO4zxvLzWO5A7CtejO+Y0vrw/N5E7CtejOz96v7xeBZI7CtejOzLBwLzypZI7CtejO1gJwrzIGJM7CtejO0xSw7y+XZM7CtejO6abxLy8dJM7CtejOwDlxby+XZM7CtejO/Qtx7zIGJM7CtejOxp2yLzypZI7CtejOw29ybxeBZI7CtejO2YCy7w/N5E7CtejO8BFzLzWO5A7CtejO7aGzbxwE487CtejO+PEzrxqvo07CtejO+b/z7wuPYw7CtejO1s30bw1kIo7CtejO+Fq0rwFuIg7CtejOxma07wwtYY7CtejO6PE1LxXiIQ7CtejOyPq1bwoMoI7CtejOz0K17y7Zn87CtejO5gk2Lx9GXo7CtejO9s42bw+fnQ7CtejO7BG2ry9lm47CtejO8JN27zSZGg7CtejO8FN3Lxr6mE7CtejO1tG3byOKVs7CtejO0Q33rxWJFQ7CtejOzEg37zz3Ew7CtejO9gA4LyrVUU7CtejO/PY4LzXkD07CtejO0Co4bzjkDU7CtejO35u4rxNWC07CtejO24r47yn6SQ7CtejO9Xe47yRRxw7CtejO32I5Ly8dBM7CtejOzAo5bzrcwo7CtejO7y95bzqRwE7CtejO/JI5rwt5+86CtejO6fJ5ry089w6CtejO7M/57xQu8k6CtejO/Gq57wBRLY6CtejO0AL6LzZk6I6CtejO4Jg6Lz8sI46CtejO5uq6Lw6Q3U6CtejO3bp6Lz+10w6CtejO/0c6bzfLCQ6CtejOyJF6bwUnfY5CtejO9hh6byAk6Q5CtejOxVz6bwurSQ5CtejO9V46byCX46jCtejOxVz6bwurSS5CtejO9hh6byAk6S5CtejOyJF6bwUnfa5CtejO/0c6bzfLCS6CtejO3bp6Lz+10y6CtejO5uq6Lw6Q3W6CtejO4Jg6Lz8sI66CtejO0AL6LzZk6K6CtejO/Gq57wBRLa6CtejO7M/57xQu8m6CtejO6fJ5ry089y6CtejO/JI5rwt5++6CtejO7y95bzqRwG7CtejOzAo5bzrcwq7CtejO32I5Ly8dBO7CtejO9Xe47yRRxy7CtejO24r47yn6SS7CtejO35u4rxNWC27CtejO0Co4bzjkDW7CtejO/PY4LzXkD27CtejO9gA4LyrVUW7CtejOzEg37zz3Ey7CtejO0Q33rxWJFS7CtejO1tG3byOKVu7CtejO8FN3Lxr6mG7CtejO8JN27zSZGi7CtejO7BG2ry9lm67CtejO9s42bw+fnS7CtejO5gk2Lx9GXq7CtejOz0K17y7Zn+7CtejOyPq1bwoMoK7CtejO6PE1LxXiIS7CtejOxma07wwtYa7CtejO+Fq0rwFuIi7CtejO1s30bw1kIq7CtejO+b/z7wuPYy7CtejO+PEzrxqvo27CtejO7aGzbxwE4+7CtejO8BFzLzWO5C7CtejO2YCy7w/N5G7CtejOw29ybxeBZK7CtejOxp2yLzypZK7CtejO/Qtx7zIGJO7CtejOwDlxby+XZO7CtejO6abxLy8dJO7CtejO0xSw7y+XZO7CtejO1gJwrzIGJO7CtejOzLBwLzypZK7CtejOz96v7xeBZK7CtejO+Y0vrw/N5G7CtejO4zxvLzWO5C7CtejO5awu7xwE4+7CtejO2hyurxqvo27CtejO2Y3ubwuPYy7CtejO/H/t7w1kIq7CtejO2vMtrwFuIi7CtejOzOdtbwwtYa7CtejO6lytLxXiIS7CtejOylNs7woMoK7CtejOw4tsry7Zn+7CtejO7QSsbx9GXq7CtejO3H+r7w+fnS7CtejO5zwrry9lm67CtejO4rprbzSZGi7CtejO4vprLxr6mG7CtejO/Dwq7yOKVu7CtejOwcAq7xWJFS7CtejOxsXqrzz3Ey7CtejO3Q2qbyrVUW7CtejO1heqLzXkD27CtejOwyPp7zjkDW7CtejO87IprxNWC27CtejO94Lpryn6SS7CtejO3ZYpbyRRxy7CtejO8+upLy8dBO7CtejOxwPpLzrcwq7CtejO5B5o7zqRwG7CtejO1ruorwt5++6CtejO6Vtory089y6CtejO5n3obxQu8m6CtejO1qMobwBRLa6CtejOwssobzZk6K6CtejO8rWoLz8sI66CtejO7CMoLw6Q3W6CtejO9ZNoLz+10y6CtejO04aoLzfLCS6CtejOynyn7wUnfa5CtejO3TVn7yAk6S5CtejOzbEn7wurSS5dQB0AAEAdgB1AAEAcwABAHQAdwB2AAEAcgABAHMAcQABAHIAeAB3AAEAcAABAHEAeQB4AAEAbwABAHAAegB5AAEAewB6AAEAbgABAG8AbQABAG4AfAB7AAEAbAABAG0AfQB8AAEAfgB9AAEAawABAGwAagABAGsAfwB+AAEAaQABAGoAgAB/AAEAaAABAGkAgQCAAAEAggCBAAEAZwABAGgAZgABAGcAgwCCAAEAZQABAGYAhACDAAEAhQCEAAEAZAABAGUAhgCFAAEAYwABAGQAYgABAGMAYQABAGIAYAABAGEAXwABAGAAXgABAF8AXQABAF4AXAABAF0AWwABAFwAWgABAFsAWQABAFoAWAABAFkAVwABAFgAVgABAFcAVQABAFYAVAABAFUAUwABAFQAUgABAFMAUQABAFIAAgAFAAQAAgAGAAUAAgAHAAYAAgAIAAcAAgAJAAgAAgAKAAkAAgALAAoAAgAMAAsAAgANAAwAAgAOAA0AAgAPAA4AAgAQAA8AAgARABAAAgCGAAEAAgCHAIYAAgCIAIcAAgCJAIgAAgCKAIkAAgCLAIoAAgCMAIsAAgCNAIwAAgCOAI0AAgCPAI4AAgCQAI8AAgCRAJAAAgCSAJEAAgCTAJIAAgCUAJMAAgCVAJQAAgCWAJUAAgCXAJYAAgCYAJcAAgCZAJgAAgCaAJkAAgCbAJoAAgCcAJsAAgCdAJwAAgCeAJ0AAgCfAJ4AAgCgAJ8AAgChAKAAAgCiAKEAAgCjAKIAAgCkAKMAAgClAKQAAgCmAKUAAgCnAKYAAgCoAKcAAgCpAKgAAgCqAKkAAgCrAKoAAgCsAKsAAgCtAKwAAgCuAK0AAgCvAK4AAgCwAK8AAgCxALAAAgCyALEAAgCzALIAAgC0ALMAAgC1ALQAAgC2ALUAAgC3ALYAAgAEALcAKAFHACkBKAFIAEcAKAFJAEgAJwFJACgBKgEpAUcAKgFHAEYAJgFJACcBJgFKAEkAKwEqAUYAKwFGAEUAJQFKACYBJQFLAEoALAErAUUALAFEAEMALAFFAEQAJAFLACUBJAFMAEsALQEsAUMALQFDAEIAIwFMACQBIwFNAEwALgEtAUIAIgFNACMBIgFOAE0ALwFBAEAALwFCAEEALwEuAUIAIQFOACIBIQFPAE4AMAEvAUAAIAFQAE8AIAFPACEBMQEwAUAAMQE/AD4AMQFAAD8AHwEAAAEAHwEBAFEAHwFQACABHwFRAFAAMgExAT4AHgEAAB8BMwE+AD0AMwEyAT4AHQEAAB4BNAE9ADwANAEzAT0AHAEAAB0BNQE8ADsANQE0ATwAGwEAABwBNgE1ATsANgE6ADkANgE7ADoAGgEAABsBNwE2ATkAGQEAABoBOAE3ATkAOAE4ADcAOAE5ADgAGAEAABkBOQE4ATcAFwEAABgBOgE5ATcAOgE3ADYAOwE1ADQAOwE2ADUAOwE6ATYAFgEAABcBFQEAABYBPAE7ATQAFAEAABUBPQE8ATQAPQEzADIAPQE0ADMAEwEAABQBPgE9ATIAPgEyADEAEgEAABMBPwE+ATEAPwExADAAEQEAABIBQAE/ATAAQAEwAC8AQQFAAS8AQQEvAC4AEAEAABEBDwEAABABQgFBAS4AQgEuAC0AQwFCAS0ADgEAAA8BRAFDAS0ARAEtACwADQEAAA4BRQEsACsARQFEASwADAEAAA0BRgFFASsARgErACoACwEAAAwBRwFGASoARwEpACgARwEqACkACgEAAAsBSAFHASgACQEAAAoBSQEnACYASQEoACcASQFIASgACAEAAAkBSgFJASYABwEAAAgBSwFKASYASwElACQASwEmACUABgEAAAcBTAFLASQABQEAAAYBTQFMASQATQEkACMABAEAAAUBTgEiACEATgEjACIATgFNASMAAwEAAAQBTwFOASEAAgEAAAMBUAEgAB8AUAEhACAAUAFPASEAAQEAAAIBUQFQAR8AAAEAAAEBUgFRAR8AUgEfAB4A/wAAAAABUwFSAR4AUwEdABwAUwEeAB0A/gAAAP8AVAFTARwA/QAAAP4AVQEbABoAVQEcABsAVQFUARwA/AAAAP0AVgFVARoA+wAAAPwAVwFWARoAVwEZABgAVwEaABkA+gAAAPsAWAFXARgA+QAAAPoAWQFYARgAWQEXABYAWQEYABcA+AAAAPkAWgFZARYAWgEWABUA9wAAAPgAWwFaARUA9gAAAPcAXAFbARUAXAEUABMAXAEVABQA9QAAAPYAXQFcARMA9AAAAPUAXgFdARMAXgESABEAXgETABIA8wAAAPQAXwERAAIAXwFeAREA8gAAAPMA8QAAAPIA8AAAAPEA7wAAAPAA7gAAAO8AAwDKAMkAAwDLAMoAAwDMAMsAAwDNAMwAAwDOAM0AAwDPAM4AAwDQAM8AAwDRANAAAwDSANEAAwDTANIAAwDUANMAAwDVANQAAwDWANUAAwDXANYAAwDYANcAAwDZANgAAwDaANkAAwDbANoAAwDcANsAAwDdANwAAwDeAN0AAwDfAN4AAwDgAN8AAwDhAOAAAwDiAOEAAwDjAOIAAwDkAOMAAwDlAOQAAwDmAOUAAwDnAOYAAwBfAQIAAwBgAV8BAwBhAWABAwBiAWEBAwBjAWIBAwBkAWMBAwBlAWQBAwBmAWUBAwBnAWYBAwBoAWcBAwBpAWgBAwBqAWkBAwBrAWoBAwC4AGsBAwC5ALgAAwC6ALkAAwC7ALoAAwC8ALsAAwC9ALwAAwC+AL0AAwC/AL4AAwDAAL8AAwDBAMAAAwDCAMEAAwDDAMIAAwDEAMMAAwDFAMQAAwDGAMUAAwDHAMYAAwDIAMcAAwDJAMgAAwAAAOcA5wAAAOgA6AAAAOkA6QAAAOoA6gAAAOsA6wAAAOwA7AAAAO0A7QAAAO4AsgFtAbEBsAGxAW0BswFtAbIBrwGwAW0BtAFtAbMBrgGvAW0BtQFtAbQBrQGuAW0BtgFtAbUBrAGtAW0BtwFtAbYBqwGsAW0BuAFtAbcBqgGrAW0BuQFtAbgBqQGqAW0BugFtAbkBqAGpAW0BuwFtAboBpwGoAW0BvAFtAbsBpgGnAW0BvQFtAbwBpQGmAW0BvgFtAb0BpAGlAW0BvwFtAb4BowGkAW0BwAFtAb8BogGjAW0BwQFtAcABoQGiAW0BwgFtAcEBoAGhAW0BwwFtAcIBnwGgAW0BxAFtAcMBngGfAW0BxQFtAcQBnQGeAW0BxgFtAcUBnAGdAW0BxwFtAcYBmwGcAW0ByAFtAccBmgGbAW0BmQGaAW0BmAGZAW0BlwGYAW0BlgGXAW0BlQGWAW0BlAGVAW0BkwGUAW0BkgGTAW0BkQGSAW0BkAGRAW0BjwGQAW0BbAHOAc8BbAHPAdABbAHQAdEBbAHRAdIBbAHSAdMBbAHTAdQBbAHUAdUBbAHVAdYBbAHWAdcBbAHXAdgBbAHYAdkBbAHZAdoBbAHaAdsBbAHbAdwBbAHcAd0BbAHdAd4BbAHeAd8BbAHfAeABbAHgAeEBbAHhAeIBbAHiAeMBbAHjAeQBbAHkAeUBbAHlAeYBbAHmAecBbAHnAegBbAHoAekBbAHpAeoBbAHqAesBbAHrAewBbAHsAe0BbAHtAe4BbAHuAe8BbAHvAfABbAHwAfEBbAHxAfIBbAHyAfMBbAHzAfQBbAH0AfUBbAH1AfYBbAH2AfcBbAH3AfgBbAH4AfkBbAH5AfoBbAH6AfsBbAH7AfwBbAH8Af0BbAH9Af4BbAH+Af8BbAH/AQACbAEAAgECbAFtAcgBbAHIAckBbAHJAcoBbAHKAcsBbAHLAcwBbAHMAc0BbAHNAc4BZgKEAYUBZgKFAWUCZwKEAWYCZwKCAYMBZwKDAYQBZAKFAYYBZAJlAoUBYwKGAYcBYwJkAoYBaAKCAWcCaQKCAWgCaQKBAYIBYgKHAYgBYgKIAYkBYgJjAocBYQJiAokBagKBAWkCagJ/AYABagKAAYEBYAKJAYoBYAJhAokBawJ/AWoCbAJ9AX4BbAJ+AX8BbAJ/AWsCXwKKAYsBXwJgAooBXgKLAYwBXgJfAosBbQJ8AX0BbQJ9AWwCXQKMAY0BXQKNAY4BXQJeAowBbgJ8AW0CXAKOAY8BXAJdAo4BbwJ7AXwBbwJ8AW4CWwJcAo8BWwKPAW0BcAJ6AXsBcAJ7AW8CWgJbAm0BcQJ5AXoBcQJ6AXACWQJaAm0BcgJ5AXECcgJ3AXgBcgJ4AXkBWAJZAm0BcwJ2AXcBcwJ3AXICVwJYAm0BdAJ2AXMCVgJXAm0BdQJ1AXYBdQJ2AXQCVQJWAm0BdgJ0AXUBdgJ1AXUCVAJVAm0BdwJzAXQBdwJ0AXYCUwJUAm0BeAJxAXIBeAJyAXMBeAJzAXcCeQJxAXgCegJvAXABegJwAXEBegJxAXkCewJvAXoCfAJuAW8BfAJvAXsCfAIhAm4BfQIhAnwCfgIhAn0CfgIgAiECfwIgAn4CfwIfAiACgAIfAn8CgAIeAh8CgQIeAoACgQIdAh4CggIdAoECggIcAh0CgwIcAoICgwIbAhwChAIbAoMChAIaAhsChQIaAoQChQIZAhoChgIZAoUChgIYAhkChwIYAoYChwIWAhcChwIXAhgCiAIWAocCiQIWAogCiQIUAhUCiQIVAhYCigIUAokCiwITAhQCiwIUAooCjAITAosCjAISAhMCjQISAowCjQIRAhICjgIQAhECjgIRAo0CjwIQAo4CjwIPAhACkAIPAo8CkAIOAg8CkQIMAg0CkQINAg4CkQIOApACkgIMApECkwILAgwCkwIMApIClAIKAgsClAILApMClQIKApQClQIJAgoClgIJApUClgIIAgkClwIIApYClwIHAggCmAIHApcCmAIGAgcCmQIGApgCmQIFAgYCmgIFApkCmgIEAgUCmwIEApoCmwIDAgQCnAIDApsCnAICAgMCnQICApwCnQIBAgICnQJsAQECngJsAZ0CnwJsAZ4CoAJsAZ8CoQJsAaACogJsAaECowJsAaICpAJsAaMCpQJsAaQCAQAzAjQCAQA0AjUCAQA1AjYCAQA2AjcCAQA3AjgCAQA4AjkCAQA5AjoCAQA6AjsCAQA7AjwCAQA8Aj0CAQA9Aj4CAQA+Aj8CAQA/AkACAQBAAkECAQBBAkICAQBCAkMCAQBDAkQCAQBEAkUCAQBFAkYCAQBGAkcCAQBHAkgCAQBIAkkCAQBJAkoCAQBKAksCAQBLAkwCAQBMAk0CAQBNAk4CAQBOAk8CAQBPAlACAQBQAlECAQBRAlICAQBSAlMCAQAiAiMCAQAjAiQCAQAkAiUCAQAlAiYCAQAmAicCAQAnAigCAQAoAikCAQApAioCAQAqAisCAQArAiwCAQAsAi0CAQAtAi4CAQAuAi8CAQAvAjACAQAwAjECAQBTAm0BAQAxAjICAQAyAjMCAAClAqYCAACmAqcCAACnAqgCAACoAqkCAACpAqoCAACqAqsCAACrAqwCAACsAq0CAACtAq4CAACuAq8CAACvArACAACwArECAACxArICAACyArMCAACzArQCAAC0ArUCAAC1ArYCAAC2ArcCAAC3ArgCAAC4ArkCAAC5AroCAAC6ArsCAAC7ArwCAAC8Ar0CAAC9Ar4CAAC+Ar8CAAC/AsACAADAAsECAADBAsICAADCAsMCAADDAsQCAADEAsUCAADFAsYCAADGAscCAADHAsgCAADIAskCAADJAsoCAADKAssCAADLAswCAADMAs0CAADNAs4CAADOAs8CAADPAtACAADQAtECAADRAtICAADSAtMCAADTAtQCAADUAtUCAADVAiICAAAiAgEAAABsAaUCBAMFA2wBAADuAu8CAADvAvACAADwAvECAADxAvICAADyAvMCAADzAvQCAAD0AvUCAAD1AvYCAAD2AvcCAAD3AvgCAAD4AvkCAAD5AvoCAAD6AvsCAAD7AvwCAAD8Av0CAAD9Av4CAAD+Av8CAAD/AgADAAAAAwEDAAABAwIDAAACAwMDAAADAwQDAAAEA2wB7QLuAgAA7ALtAgAA6wLsAgAA6gLrAgAA6QLqAgAA6ALpAgAA5wLoAgAA5gLnAgAA5QLmAgAA5ALlAgAA4wLkAgAA4gLjAgAA4QLiAgAA4ALhAgAA3wLgAgAA3gLfAgAA3QLeAgAA3ALdAgAA2wLcAgAA2gLbAgAA2QLaAgAA2ALZAgAA1wLYAgAAAwDWAtcCAwDXAgAANANtATUDAQAfAx4DAQAgAx8DAQAhAyADAQAiAyEDAQAjAyIDAQAkAyMDAQAlAyQDAQAmAyUDAQAnAyYDAQAoAycDAQApAygDAQAqAykDAQArAyoDAQAsAysDAQAtAywDAQAuAy0DAQAvAy4DAQAwAy8DAQAxAzADAQAyAzEDAQAzAzIDAQA0AzMDAQBtATQDHQMBAB4DHAMBAB0DGwMBABwDGgMBABsDGQMBABoDGAMBABkDFwMBABgDFgMBABcDFQMBABYDFAMBABUDEwMBABQDEgMBABMDEQMBABIDEAMBABEDDwMBABADDgMBAA8DDQMBAA4DDAMBAA0DCwMBAAwDCgMBAAsDCQMBAAoDCAMBAAkDBwMBAAgDAgAHAwYDAgABAAcD1gIDAAIA1gICAAYDBQA2AwQABQA3AzYDBgA3AwUABgA4AzcDBwA4AwYABwA5AzgDCAA5AwcACAA6AzkDCQA6AwgACQA7AzoDCQA8AzsDCgA8AwkACwA9AzwDCwA8AwoADAA+Az0DDAA9AwsADQA/Az4DDQA+AwwADgA/Aw0ADgBAAz8DDgBBA0ADDwBBAw4AEABBAw8AEABCA0EDEQBCAxAAEQBDA0IDEgBDAxEAEgBEA0MDEwBEAxIAEwBFA0QDFABFAxMAFABGA0UDFQBGAxQAFQBHA0YDFgBHAxUAFgBIA0cDFwBIAxYAFwBJA0gDGABJAxcAGABKA0kDGQBLA0oDGQBKAxgAGgBMA0sDGgBLAxkAGwBNA0wDGwBMAxoAHABOA00DHABNAxsAHQBPA04DHQBOAxwAHgBQA08DHgBPAx0AHwBRA1ADHwBQAx4AIABSA1EDIABRAx8AIQBTA1IDIQBSAyAAIgBUA1MDIgBTAyEAIwBVA1QDIwBUAyIAJABWA1UDJABVAyMAJQBXA1YDJQBWAyQAJgBYA1cDJgBXAyUAJwBZA1gDJwBaA1kDJwBYAyYAKABaAycAKQBaAygAKQBbA1oDKgBbAykAKgBcA1sDKwBdA1wDKwBcAyoALABeA10DLABdAysALQBfA14DLQBgA18DLQBeAywALgBhA2ADLgBgAy0ALwBhAy4AMABiA2EDMABjA2IDMABhAy8AMQBkA2MDMQBjAzAAMgBkAzEAMwBlA2QDMwBkAzIANABmA2UDNABlAzMANQBnA2YDNQBmAzQANgBoA2cDNgBnAzUANwBpA2gDNwBqA2kDNwBoAzYAOABrA2oDOABqAzcAOQBrAzgAOgBsA2sDOgBtA2wDOgBrAzkAOwBtAzoAPABuA20DPABtAzsAPQBvA24DPQBwA28DPQBuAzwAPgBwAz0APwBxA3ADPwBwAz4AQAByA3EDQABzA3IDQABxAz8AQQBzA0AAQQB0A3MDQgB0A0EAQwB0A0IAQwB1A3QDRAB1A0MARAB2A3UDRAB3A3YDRQB3A0QARgB3A0UARgB4A3cDRgB5A3gDRwB5A0YASAB5A0cASAB6A3kDSQB6A0gASQB7A3oDSgB7A0kASgB8A3sDSwB8A0oASwB9A3wDSwB+A30DTAB+A0sATQB/A34DTQB+A0wATgCAA38DTgB/A00ATwCBA4ADTwCAA04AUACCA4EDUACBA08AUQCDA4IDUQCCA1AAUgCEA4MDUgCDA1EAUwCFA4QDUwCGA4UDUwCEA1IAVACHA4YDVACGA1MAVQCHA1QAVgCIA4cDVgCJA4gDVgCHA1UAVwCJA1YAWACKA4kDWACJA1cAWQCKA1gAWQCLA4oDWgCLA1kAWgCMA4sDWwCMA1oAWwCNA4wDXACNA1sAXACOA40DXACPA44DXQCPA1wAXgCPA10AXgCQA48DXwCQA14AXwCRA5ADYACRA18AYACSA5EDYQCSA2AAYQCTA5IDYgCTA2EAYgCUA5MDYwCUA2IAYwCVA5QDYwCWA5UDZACWA2MAZQCWA2QAZQCXA5YDZgCXA2UAZgCYA5cDZwCYA2YAZwCZA5gDaACZA2cAaACaA5kDaQCaA2gAaQCbA5oDaQCcA5sDagCcA2kAawCcA2oAawCdA5wDbACdA2sAbACeA50DbQCeA2wAbQCfA54DbgCfA20AbgCgA58DbwChA6ADbwCgA24AcACiA6EDcAChA28AcQCjA6IDcQCiA3AAcgCkA6MDcgClA6QDcgCjA3EAcwClA3IAdAClA3MAdACmA6UDdQCmA3QAdQCnA6YDdQCoA6cDdgCoA3UAdwCoA3YAdwCpA6gDdwCqA6kDeACqA3cAeQCqA3gAeQCrA6oDegCrA3kAegCsA6sDewCsA3oAewCtA6wDfACtA3sAfACuA60DfQCwA68DfQCuA3wAfQCvA64DfgCwA30AfwCxA7ADfwCyA7EDfwCwA34AgACyA38AgQCzA7IDgQCyA4AAggC0A7MDggC1A7QDggCzA4EAgwC2A7UDgwC1A4IAhAC2A4MAhQC3A7YDhQC2A4QAhgC4A7cDhgC3A4UAhwC5A7gDhwC4A4YAiAC6A7kDiAC5A4cAiQC7A7oDiQC6A4gAigC8A7sDigC9A7wDigC7A4kAiwC+A70DiwC9A4oAjAC+A4sAjQC/A74DjQDAA78DjQC+A4wAjgDAA40AjwDAA44AjwDBA8ADkADBA48AkADCA8EDkADDA8IDkQDDA5AAkgDEA8MDkgDDA5EAkwDFA8QDkwDEA5IAlADGA8UDlADHA8YDlADFA5MAlQDIA8cDlQDHA5QAlgDIA5UAlwDJA8gDlwDKA8kDlwDIA5YAmADKA5cAmADLA8oDmQDLA5gAmgDMA8sDmgDNA8wDmgDLA5kAmwDNA5oAnADOA80DnADNA5sAnQDPA84DnQDOA5wAngDQA88DngDPA50AnwDRA9ADnwDQA54AoADSA9EDoADRA58AoQDTA9IDoQDSA6AAogDUA9MDogDVA9QDogDTA6EAowDVA6IApADWA9UDpADVA6MApQDWA6QApQDXA9YDpQDYA9cDpgDYA6UApwDYA6YApwDZA9gDpwDaA9kDqADaA6cAqQDaA6gAqQDbA9oDqgDbA6kAqgDcA9sDqgDdA9wDqwDdA6oArADdA6sArADeA90DrQDeA6wArQDfA94DrgDfA60ArgDgA98DrwDgA64ArwDhA+ADsADhA68AsADiA+EDsQDjA+IDsQDiA7AAsgDkA+MDsgDjA7EAswDlA+QDswDmA+UDswDkA7IAtADmA7MAtQDnA+YDtQDoA+cDtQDmA7QAtgDoA7UAtwDpA+gDtwDoA7YABAA2A+kDBADpA7cAuQDqA7gAuQDrA+oDugDrA7kAugDsA+sDuwDsA7oAuwDtA+wDvADtA7sAvADuA+0DvQDuA7wAvQDvA+4DvQDwA+8DvgDwA70AvwDxA/ADvwDwA74AwADyA/EDwADxA78AwQDzA/IDwQDyA8AAwgDzA8EAwgD0A/MDwgD1A/QDwwD1A8IAxAD1A8MAxAD2A/UDxQD2A8QAxQD3A/YDxgD3A8UAxgD4A/cDxwD4A8YAxwD5A/gDyAD5A8cAyAD6A/kDyQD6A8gAyQD7A/oDygD7A8kAygD8A/sDywD8A8oAywD9A/wDzAD9A8sAzAD+A/0DzQD/A/4DzQD+A8wAzgAABP8DzgD/A80AzwABBAAEzwAABM4A0AACBAEE0AABBM8A0QADBAIE0QACBNAA0gAEBAME0gADBNEA0wAFBAQE0wAEBNIA1AAGBAUE1AAFBNMA1QAHBAYE1QAGBNQA1gAIBAcE1gAHBNUA1wAJBAgE1wAIBNYA2AAKBAkE2AAJBNcA2QALBAoE2QAKBNgA2gAMBAsE2gALBNkA2wANBAwE2wAOBA0E2wAMBNoA3AAOBNsA3QAOBNwA3QAPBA4E3gAPBN0A3gAQBA8E3wARBBAE3wAQBN4A4AASBBEE4AARBN8A4QATBBIE4QAUBBME4QASBOAA4gAVBBQE4gAUBOEA4wAVBOIA5AAWBBUE5AAXBBYE5AAVBOMA5QAYBBcE5QAXBOQA5gAYBOUA5wAZBBgE5wAYBOYA6AAaBBkE6AAZBOcA6QAbBBoE6QAaBOgA6gAcBBsE6gAbBOkA6wAdBBwE6wAeBB0E6wAcBOoA7AAfBB4E7AAeBOsA7QAfBOwA7gAgBB8E7gAhBCAE7gAfBO0A7wAhBO4A8AAiBCEE8AAhBO8A8QAjBCIE8QAkBCME8QAiBPAA8gAkBPEA8wAlBCQE8wAkBPIA9AAmBCUE9AAnBCYE9AAlBPMA9QAnBPQA9QAoBCcE9gAoBPUA9wAoBPYA9wApBCgE+AApBPcA+AAqBCkE+AArBCoE+QArBPgA+gArBPkA+gAsBCsE+gAtBCwE+wAtBPoA/AAtBPsA/AAuBC0E/QAuBPwA/QAvBC4E/gAvBP0A/gAwBC8E/wAwBP4A/wAxBDAE/wAyBDEEAAEyBP8AAQEzBDIEAQEyBAABAgE0BDMEAgEzBAEBAwE1BDQEAwE0BAIBBAE2BDUEBAE1BAMBBQE3BDYEBQE2BAQBBgE4BDcEBgE3BAUBBwE5BDgEBwE6BDkEBwE4BAYBCAE7BDoECAE6BAcBCQE7BAgBCgE8BDsECgE9BDwECgE7BAkBCwE9BAoBDAE+BD0EDAE9BAsBDQE+BAwBDQE/BD4EDgE/BA0BDgFABD8EDwFABA4BDwFBBEAEEAFBBA8BEAFCBEEEEAFDBEIEEQFDBBABEgFDBBEBEgFEBEMEEwFEBBIBEwFFBEQEFAFFBBMBFAFGBEUEFQFGBBQBFQFHBEYEFgFHBBUBFgFIBEcEFwFIBBYBFwFJBEgEFwFKBEkEGAFKBBcBGQFKBBgBGQFLBEoEGgFLBBkBGgFMBEsEGwFMBBoBGwFNBEwEHAFNBBsBHAFOBE0EHQFOBBwBHQFPBE4EHQFQBE8EHgFQBB0BHwFQBB4BHwFRBFAEIAFRBB8BIAFSBFEEIQFSBCABIQFTBFIEIgFTBCEBIgFUBFMEIwFVBFQEIwFUBCIBJAFWBFUEJAFVBCMBJQFXBFYEJQFWBCQBJgFYBFcEJgFZBFgEJgFXBCUBJwFZBCYBKAFZBCcBKAFaBFkEKQFaBCgBKQFbBFoEKQFcBFsEKgFcBCkBKwFcBCoBKwFdBFwEKwFeBF0ELAFeBCsBLQFeBCwBLQFfBF4ELgFfBC0BLgFgBF8ELwFgBC4BLwFhBGAEMAFhBC8BMAFiBGEEMQFkBGMEMQFiBDABMQFjBGIEMgFkBDEBMwFlBGQEMwFmBGUEMwFkBDIBNAFmBDMBNQFnBGYENQFmBDQBNgFoBGcENgFpBGgENgFnBDUBNwFqBGkENwFpBDYBOAFqBDcBOQFrBGoEOQFqBDgBOgFsBGsEOgFrBDkBOwFtBGwEOwFsBDoBPAFuBG0EPAFtBDsBPQFvBG4EPQFuBDwBPgFwBG8EPgFxBHAEPgFvBD0BPwFyBHEEPwFxBD4BQAFyBD8BQQFzBHIEQQF0BHMEQQFyBEABQgF0BEEBQwF0BEIBQwF1BHQERAF1BEMBRAF2BHUERAF3BHYERQF3BEQBRgF4BHcERgF3BEUBRwF5BHgERwF4BEYBSAF6BHkESAF7BHoESAF5BEcBSQF8BHsESQF7BEgBSgF8BEkBSwF9BHwESwF+BH0ESwF8BEoBTAF+BEsBTAF/BH4ETQF/BEwBTgGABH8ETgGBBIAETgF/BE0BTwGBBE4BUAGCBIEEUAGBBE8BUQGDBIIEUQGCBFABUgGEBIMEUgGDBFEBUwGFBIQEUwGEBFIBVAGGBIUEVAGFBFMBVQGHBIYEVQGGBFQBVgGIBIcEVgGJBIgEVgGHBFUBVwGJBFYBWAGKBIkEWAGJBFcBWQGKBFgBWQGLBIoEWQGMBIsEWgGMBFkBWwGMBFoBWwGNBIwEWwGOBI0EXAGOBFsBXQGOBFwBXQGPBI4EXgGPBF0BXgGQBI8EXgGRBJAEXwGRBF4BYAGRBF8BYAGSBJEEYQGSBGABYQGTBJIEYgGTBGEBYgGUBJMEYwGUBGIBYwGVBJQEZAGVBGMBZAGWBJUEZQGXBJYEZQGWBGQBZgGYBJcEZgGXBGUBZwGZBJgEZwGaBJkEZwGYBGYBaAGaBGcBaQGbBJoEaQGcBJsEaQGaBGgBagGcBGkBawGdBJwEawGcBGoBuADqA50EuACdBGsBbAEFAzUDbAE1A20BnwRuAZ4EnwRvAW4BoARvAZ8EoARwAW8BoQRwAaAEoQRxAXABogRxAaEEogRyAXEBowRyAaIEowRzAXIBowR0AXMBpAR0AaMEpQR1AXQBpQR0AaQEpgR2AXUBpgR1AaUEpwR3AXYBpwR2AaYEqAR3AacEqAR4AXcBqAR5AXgBqQR5AagEqgR5AakEqgR6AXkBqwR6AaoEqwR7AXoBrAR7AasErAR8AXsBrQR8AawErQR9AXwBrgR9Aa0ErgR+AX0BrwR+Aa4ErwR/AX4BsAR/Aa8EsASAAX8BsQSAAbAEsQSBAYABsgSBAbEEsgSCAYEBswSDAYIBswSCAbIEtASEAYMBtASDAbMEtQSFAYQBtQSEAbQEtgSGAYUBtgSFAbUEtwSHAYYBtwSGAbYEuASIAYcBuASHAbcEuQSJAYgBuQSIAbgEugSKAYkBugSJAbkEuwSLAYoBuwSKAboEvASMAYsBvASLAbsEvQSNAYwBvQSMAbwEvgSOAY0BvgSNAb0EvwSPAY4BvwSOAb4EwASQAY8BwASPAb8EwQSRAZABwQSSAZEBwQSQAcAEwgSSAcEEwwSSAcIEwwSTAZIBxASTAcMExASUAZMBxQSVAZQBxQSUAcQExgSWAZUBxgSVAcUExwSXAZYBxwSYAZcBxwSWAcYEyASZAZgByASYAccEyQSZAcgEygSaAZkBygSbAZoBygSZAckEywScAZsBywSbAcoEzAScAcsEzQSdAZwBzQScAcwEzgSeAZ0BzgSdAc0EzwSfAZ4BzwSeAc4E0ASgAZ8B0ASfAc8E0QShAaAB0QSiAaEB0QSgAdAE0gSjAaIB0gSiAdEE0wSjAdIE1ASkAaMB1ASlAaQB1ASjAdME1QSlAdQE1gSmAaUB1gSlAdUE1wSnAaYB1wSoAacB1wSmAdYE2ASoAdcE2QSpAagB2QSoAdgE2gSqAakB2gSrAaoB2gSpAdkE2wSrAdoE2wSsAasB3ASsAdsE3QSsAdwE3QStAawB3gStAd0E3gSuAa0B3gSvAa4B3wSvAd4E4ASvAd8E4ASwAa8B4ASxAbAB4QSxAeAE4gSxAeEE4gSyAbEB4wSyAeIE4wSzAbIB5ASzAeME5AS0AbMB5QS0AeQE5QS1AbQB5QS2AbUB5gS2AeUE5wS3AbYB5wS2AeYE6AS4AbcB6AS3AecE6QS5AbgB6QS4AegE6gS6AbkB6gS5AekE6wS7AboB6wS6AeoE7AS8AbsB7AS7AesE7QS9AbwB7QS+Ab0B7QS8AewE7gS/Ab4B7gS+Ae0E7wS/Ae4E8ATAAb8B8ATBAcAB8AS/Ae8E8QTBAfAE8gTCAcEB8gTBAfEE8wTCAfIE8wTDAcIB9ATDAfME9ATEAcMB9QTEAfQE9QTFAcQB9gTFAfUE9gTGAcUB9gTHAcYB9wTHAfYE+ATHAfcE+ATIAccB+QTIAfgE+QTJAcgB+gTJAfkE+gTKAckB+wTKAfoE+wTLAcoB/ATLAfsE/ATMAcsB/QTMAfwE/QTNAcwB/QTOAc0B/gTOAf0E/wTOAf4E/wTPAc4BAAXPAf8EAAXQAc8BAQXQAQAFAQXRAdABAgXRAQEFAgXSAdEBAwXSAQIFAwXTAdIBAwXUAdMBBAXUAQMFBQXUAQQFBQXVAdQBBgXVAQUFBgXWAdUBBwXWAQYFBwXXAdYBCAXXAQcFCAXYAdcBCQXZAdgBCQXYAQgFCgXaAdkBCgXZAQkFCwXbAdoBCwXaAQoFDAXcAdsBDAXdAdwBDAXbAQsFDQXdAQwFDgXdAQ0FDgXeAd0BDwXeAQ4FDwXfAd4BDwXgAd8BEAXgAQ8FEQXgARAFEQXhAeABEQXiAeEBEgXiAREFEwXiARIFEwXjAeIBFAXjARMFFAXkAeMBFQXkARQFFQXlAeQBFgXlARUFFgXmAeUBFwXoAecBFwXmARYFFwXnAeYBGAXoARcFGQXpAegBGQXqAekBGQXoARgFGgXqARkFGwXrAeoBGwXqARoFHAXsAesBHAXtAewBHAXrARsFHQXuAe0BHQXtARwFHgXuAR0FHwXvAe4BHwXuAR4FIAXwAe8BIAXvAR8FIQXxAfABIQXwASAFIgXyAfEBIgXxASEFIwXzAfIBIwXyASIFJAX0AfMBJAX1AfQBJAXzASMFJQX2AfUBJQX1ASQFJgX2ASUFJwX3AfYBJwX4AfcBJwX2ASYFKAX4AScFKQX4ASgFKQX5AfgBKgX5ASkFKgX6AfkBKgX7AfoBKwX7ASoFLAX8AfsBLAX7ASsFLQX9AfwBLQX8ASwFLgX+Af0BLgX/Af4BLgX9AS0FLwUAAv8BLwX/AS4FMAUAAi8FMQUBAgACMQUCAgECMQUAAjAFMgUCAjEFMgUDAgICMwUDAjIFNAUEAgMCNAUFAgQCNAUDAjMFNQUFAjQFNgUGAgUCNgUFAjUFNwUHAgYCNwUGAjYFOAUIAgcCOAUHAjcFOQUJAggCOQUIAjgFOgUKAgkCOgUJAjkFOwULAgoCOwUKAjoFPAUMAgsCPAUNAgwCPAULAjsFPQUNAjwFPgUOAg0CPgUNAj0FPwUOAj4FPwUPAg4CPwUQAg8CQAUQAj8FQQUQAkAFQQURAhACQQUSAhECQgUSAkEFQwUSAkIFQwUTAhICRAUTAkMFRAUUAhMCRAUVAhQCRQUVAkQFRgUVAkUFRgUWAhUCRwUWAkYFRwUXAhYCSAUXAkcFSAUYAhcCSQUYAkgFSQUZAhgCSgUZAkkFSgUaAhkCSwUbAhoCSwUaAkoFTAUcAhsCTAUbAksFTQUdAhwCTQUeAh0CTQUcAkwFTgUeAk0FTwUfAh4CTwUgAh8CTwUeAk4FUAUgAk8FUQUhAiACUQUgAlAFngRuASECngQhAlEFUwUiAlIFUwUjAiICVAUjAlMFVAUkAiMCVQUkAlQFVQUlAiQCVgUlAlUFVgUmAiUCVwUmAlYFVwUnAiYCVwUoAicCWAUoAlcFWQUpAigCWQUoAlgFWgUqAikCWgUpAlkFWwUrAioCWwUqAloFXAUrAlsFXAUsAisCXAUtAiwCXQUtAlwFXgUtAl0FXgUuAi0CXwUuAl4FXwUvAi4CYAUvAl8FYAUwAi8CYQUwAmAFYQUxAjACYgUxAmEFYgUyAjECYwUyAmIFYwUzAjICZAUzAmMFZAU0AjMCZQU0AmQFZQU1AjQCZgU1AmUFZgU2AjUCZwU3AjYCZwU2AmYFaAU4AjcCaAU3AmcFaQU5AjgCaQU4AmgFagU6AjkCagU5AmkFawU7AjoCawU6AmoFbAU8AjsCbAU7AmsFbQU9AjwCbQU8AmwFbgU+Aj0CbgU9Am0FbwU/Aj4CbwU+Am4FcAVAAj8CcAU/Am8FcQVBAkACcQVAAnAFcgVCAkECcgVBAnEFcwVDAkICcwVCAnIFdAVEAkMCdAVDAnMFdQVFAkQCdQVGAkUCdQVEAnQFdgVGAnUFdwVGAnYFdwVHAkYCeAVHAncFeAVIAkcCeQVJAkgCeQVIAngFegVKAkkCegVJAnkFewVLAkoCewVMAksCewVKAnoFfAVNAkwCfAVMAnsFfQVNAnwFfgVOAk0CfgVPAk4CfgVNAn0FfwVQAk8CfwVPAn4FgAVQAn8FgQVRAlACgQVQAoAFggVSAlECggVRAoEFgwVTAlICgwVSAoIFhAVUAlMChAVTAoMFhQVVAlQChQVWAlUChQVUAoQFhgVXAlYChgVWAoUFhwVXAoYFiAVYAlcCiAVZAlgCiAVXAocFiQVZAogFigVaAlkCigVZAokFiwVbAloCiwVcAlsCiwVaAooFjAVcAosFjQVdAlwCjQVcAowFjgVeAl0CjgVfAl4CjgVdAo0FjwVfAo4FjwVgAl8CkAVgAo8FkQVgApAFkQVhAmACkgVhApEFkgViAmECkgVjAmICkwVjApIFlAVjApMFlAVkAmMClAVlAmQClQVlApQFlgVlApUFlgVmAmUClwVmApYFlwVnAmYCmAVnApcFmAVoAmcCmQVoApgFmQVpAmgCmQVqAmkCmgVqApkFmwVrAmoCmwVqApoFnAVsAmsCnAVrApsFnQVtAmwCnQVsApwFngVuAm0CngVtAp0FnwVvAm4CnwVuAp4FoAVwAm8CoAVvAp8FoQVxAnACoQVyAnECoQVwAqAFogVzAnICogVyAqEFowVzAqIFpAV0AnMCpAV1AnQCpAVzAqMFpQV1AqQFpgV2AnUCpgV1AqUFpwV2AqYFpwV3AnYCqAV3AqcFqAV4AncCqQV4AqgFqQV5AngCqgV5AqkFqgV6AnkCqgV7AnoCqwV7AqoFrAV7AqsFrAV8AnsCrQV8AqwFrQV9AnwCrgV9Aq0FrgV+An0CrwV+Aq4FrwV/An4CsAV/Aq8FsAWAAn8CsQWAArAFsQWBAoACsQWCAoECsgWCArEFswWCArIFswWDAoICtAWDArMFtAWEAoMCtQWEArQFtQWFAoQCtgWFArUFtgWGAoUCtwWGArYFtwWHAoYCtwWIAocCuAWIArcFuQWIArgFuQWJAogCugWJArkFugWKAokCuwWKAroFuwWLAooCvAWLArsFvAWMAosCvQWNAowCvQWMArwFvgWOAo0CvgWNAr0FvwWPAo4CvwWOAr4FwAWQAo8CwAWRApACwAWPAr8FwQWRAsAFwgWRAsEFwgWSApECwwWSAsIFwwWTApICwwWUApMCxAWUAsMFxQWUAsQFxQWVApQCxQWWApUCxgWWAsUFxwWWAsYFxwWXApYCyAWXAscFyAWYApcCyQWYAsgFyQWZApgCygWZAskFygWaApkCywWcApsCywWaAsoFywWbApoCzAWcAssFzQWdApwCzQWeAp0CzQWcAswFzgWeAs0FzwWfAp4CzwWeAs4F0AWgAp8C0AWhAqAC0AWfAs8F0QWiAqEC0QWhAtAF0gWiAtEF0wWjAqIC0wWiAtIF1AWkAqMC1AWjAtMF1QWlAqQC1QWkAtQF1gWmAqUC1gWlAtUF1wWnAqYC1wWmAtYF2AWoAqcC2AWpAqgC2AWnAtcF2QWqAqkC2QWpAtgF2gWqAtkF2wWrAqoC2wWsAqsC2wWqAtoF3AWsAtsF3QWsAtwF3QWtAqwC3gWtAt0F3gWuAq0C3gWvAq4C3wWvAt4F4AWwAq8C4AWvAt8F4QWxArAC4QWwAuAF4gWyArEC4gWzArIC4gWxAuEF4wW0ArMC4wWzAuIF5AW0AuMF5QW1ArQC5QW2ArUC5QW0AuQF5gW2AuUF5gW3ArYC5wW3AuYF6AW4ArcC6AW5ArgC6AW3AucF6QW5AugF6gW6ArkC6gW5AukF6wW7AroC6wW6AuoF7AW8ArsC7AW7AusF7QW9ArwC7QW8AuwF7gW+Ar0C7gW9Au0F7wW/Ar4C7wW+Au4F8AXAAr8C8AXBAsAC8AW/Au8F8QXBAvAF8gXCAsEC8gXBAvEF8wXCAvIF8wXDAsIC8wXEAsMC9AXEAvMF9QXEAvQF9QXFAsQC9QXGAsUC9gXGAvUF9wXGAvYF9wXHAsYC+AXHAvcF+AXIAscC+AXJAsgC+QXJAvgF+gXJAvkF+gXKAskC+wXKAvoF+wXLAsoC/AXLAvsF/AXMAssC/QXMAvwF/QXNAswC/gXNAv0F/gXOAs0C/wXPAs4C/wXOAv4FAAbQAs8CAAbPAv8FAQbRAtACAQbSAtECAQbQAgAGAgbSAgEGAwbTAtICAwbUAtMCAwbSAgIGBAbUAgMGBQbVAtQCBQbUAgQGUgUiAtUCUgXVAgUG0wPUAwYD1QMGA9QD0gPTAwYD1gMGA9UD0QPSAwYD1wMGA9YD0APRAwYD2AMGA9cDzwPQAwYD2QMGA9gDzgPPAwYD2gMGA9kDzQPOAwYD2wMGA9oDzAPNAwYD3AMGA9sDywPMAwYD3QMGA9wDygPLAwYD3gMGA90DyQPKAwYD3wMGA94DyAPJAwYD4AMGA98DxwPIAwYD4QMGA+ADxgPHAwYD4gMGA+EDxQPGAwYD4wMGA+IDxAPFAwYD5AMGA+MDwwPEAwYD5QMGA+QDwgPDAwYD5gMGA+UDwQPCAwYD5wMGA+YDwAPBAwYD6AMGA+cDvwPAAwYD6QMGA+gDvgO/AwYDNgMGA+kDvQO+AwYDNwMGAzYDvAO9AwYDOAMGAzcDOQMGAzgDOgMGAzkDOwMGAzoDPAMGAzsDPQMGAzwDPgMGAz0DPwMGAz4DQAMGAz8DQQMGA0ADQgMGA0EDQwMGA0IDBwOWA5cDBwOXA5gDBwOYA5kDBwOZA5oDBwOaA5sDBwObA5wDBwOcA50DBwOdA54DBwOeA58DBwOfA6ADBwOgA6EDBwOhA6IDBwOiA6MDBwOjA6QDBwOkA6UDBwOlA6YDBwOmA6cDBwOnA6gDBwOoA6kDBwOpA6oDBwOqA6sDBwOrA6wDBwOsA60DBwOtA64DBwOuA68DBwOvA7ADBwOwA7EDBwOxA7IDBwOyA7MDBwOzA7QDBwO0A7UDBwO1A7YDBwO2A7cDBwO3A7gDBwO4A7kDBwO5A7oDBwO6A7sDBwO7A7wDBwO8AwYDBwODA4QDBwOEA4UDBwOFA4YDBwOGA4cDBwOHA4gDBwOIA4kDBwOJA4oDBwOKA4sDBwOLA4wDBwOMA40DBwONA44DBwOOA48DBwOPA5ADBwOQA5EDBwORA5IDBwOSA5MDBwOTA5QDBwOUA5UDBwOVA5YDiARLA0wDhwSIBEwDhwRMA00DhwRNA04DiQRKA0sDiQRLA4gEhgSHBE4DigRKA4kEhQROA08DhQSGBE4DiwRJA0oDiwRKA4oEhARPA1ADhASFBE8DjARHA0gDjARIA0kDjARJA4sEgwSEBFADgwRQA1EDjQRHA4wEggRRA1IDggRSA1MDggSDBFEDjgRGA0cDjgRHA40EgQSCBFMDjwREA0UDjwRFA0YDjwRGA44EgARTA1QDgARUA1UDgASBBFMDkAREA48EfwSABFUDkQTWAgYDkQQGA0MDkQRDA0QDkQREA5AEfgR/BFUDfgRVA1YDkgTWApEEfQR+BFYDfQRWA1cDfQRXA1gDkwTWApIEfAR9BFgDlATWApMEewR8BFgDewRYA1kDewRZA1oDlQTWApQEegR7BFoDlgTWApUEeQRaA1sDeQR6BFoDlwTWApYEeARbA1wDeAR5BFsDmATWApcEdwRcA10DdwR4BFwDmQTWApgEdgRdA14DdgReA18DdgR3BF0DmgTWApkEdQRfA2ADdQR2BF8DmwTWApoEdAR1BGADnATWApsEcwRgA2EDcwR0BGADnQTWApwEcgRhA2IDcgRzBGED6gPWAp0EcQRiA2MDcQRyBGID6wPWAuoDcARxBGMDcARjA2QDcARkA2UD7APWAusDbwRlA2YDbwRwBGUD7QPWAuwDbgRvBGYD7gPWAu0DbQRuBGYDbQRmA2cDbARnA2gDbARoA2kDbARtBGcD7wPWAu4D8APWAu8DawRsBGkDawRpA2oD8QPWAvADagRrBGoDaQRqA2sDaQRqBGoD8gPWAvEDaARpBGsDaARrA2wD8wPWAvIDZwRoBGwDZwRsA20D9APWAvMDZgRtA24DZgRuA28DZgRnBG0D9QPWAvQDZQRmBG8D9gPWAvUDZARlBG8DZARvA3AD9wPWAvYDYwRwA3EDYwRkBHAD+APWAvcDYgRjBHEDYgRxA3ID+QPWAvgDYQRiBHIDYQRyA3MD+gPWAvkDYARzA3QDYAR0A3UDYARhBHMD+wPWAvoDXwRgBHUD/APWAvsDXgR1A3YDXgRfBHUD/QPWAvwDXQR2A3cDXQReBHYD/gPWAv0DXARdBHcDXAR3A3gD/wPWAv4DWwR4A3kDWwRcBHgDAATWAv8DWgR5A3oDWgRbBHkDAQTWAgAEWQR6A3sDWQRaBHoDAgTWAgEEWARZBHsDWAR7A3wDAwTWAgIEVwR8A30DVwR9A34DVwRYBHwDBATWAgMEVgRXBH4DBQTWAgQEVQRWBH4DVQR+A38DBgTWAgUEVARVBH8DVAR/A4ADBwTWAgYEUwRUBIADUwSAA4EDUwSBA4IDCATWAgcEUgRTBIIDUgSCA4MDCQTWAggEUQRSBIMDCgTWAgkECwTWAgoEDATWAgsEDQTWAgwEDgTWAg0EDwTWAg4EEATWAg8EEQTWAhAEEgTWAhEEEwTWAhIEFATWAhMEFQTWAhQEFgTWAhUEFwTWAhYEGATWAhcE1wLWAhgE1wIYBBkE1wIZBBoE1wIaBBsE1wIbBBwE1wIcBB0E1wIdBB4E1wIeBB8E1wJRBIMD1wIfBCAE1wIgBCEE1wIhBCIE1wIiBCME1wIjBCQE1wIkBCUE1wIlBCYE1wImBCcE1wInBCgE1wIoBCkE1wIpBCoE1wIqBCsE1wIrBCwE1wIsBC0E1wItBC4E1wIuBC8E1wIvBDAE1wIwBDEE1wIxBDIE1wIyBDME1wIzBDQE1wI0BDUE1wI1BDYE1wI2BDcE1wI3BDgE1wI4BDkE1wI5BDoE1wI6BDsE1wI7BDwE1wI8BD0E1wI9BD4E1wI+BD8E1wI/BEAE1wJABEEE1wJBBEIE1wJCBEME1wJDBEQE1wJEBEUE1wJFBEYE1wJGBEcE1wJHBEgE1wJIBEkE1wJJBEoE1wJKBEsE1wJLBEwE1wJMBE0E1wJNBE4E1wJOBE8E1wJPBFAE1wJQBFEE1wKDAwcD2ALXAgcD2AIHAwgD2QIIAwkD2QLYAggD2gIJAwoD2gLZAgkD2wIKAwsD2wLaAgoD3AILAwwD3ALbAgsD3QIMAw0D3QLcAgwD3gINAw4D3gLdAg0D3wIOAw8D3wLeAg4D4AIPAxAD4ALfAg8D4QIQAxED4QIRAxID4QLgAhAD4gLhAhID4gISAxMD4wLiAhMD5AITAxQD5ALjAhMD5QIUAxUD5QLkAhQD5gIVAxYD5gIWAxcD5gLlAhUD5wLmAhcD6AIXAxgD6AIYAxkD6ALnAhcD6QIZAxoD6QLoAhkD6gLpAhoD6wIaAxsD6wIbAxwD6wLqAhoD7ALrAhwD7QIcAx0D7QLsAhwD7gIdAx4D7gIeAx8D7gLtAh0D7wLuAh8D8AIfAyAD8ALvAh8D8QIgAyED8QLwAiAD8gLxAiED8gIhAyID8wLyAiID8wIiAyMD8wIjAyQD9ALzAiQD9QL0AiQD9QIkAyUD9gL1AiUD9gIlAyYD9wL2AiYD9wImAycD+AL3AicD+AInAygD+AIoAykD+QL4AikD+gL5AikD+gIpAyoD+wIqAysD+wL6AioD/AIrAywD/AIsAy0D/AL7AisD/QL8Ai0D/gItAy4D/gL9Ai0D/wIuAy8D/wL+Ai4DAAMvAzADAAP/Ai8DAQMwAzEDAQMAAzADAgMxAzIDAgMyAzMDAgMBAzEDAwMCAzMDBAMzAzQDBAMDAzMDaAU0A2kFagVpBTQDZwU0A2gFZgU0A2cFawVqBTQDZQU0A2YFbAVrBTQDbQVsBTQDZAU0A2UFYwU0A2QFbgVtBTQDYgU0A2MFbwVuBTQDYQU0A2IFcAVvBTQDYAU0A2EFcQVwBTQDXwU0A2AFcgVxBTQDcwVyBTQDXgU0A18FXQU0A14FdAVzBTQDdQV0BTQDXAU0A10FWwU0A1wFdgV1BTQDWgU0A1sFdwV2BTQDWQU0A1oFeAV3BTQDWAU0A1kFeQV4BTQDegV5BTQDVwU0A1gFVgU0A1cFewV6BTQDVQU0A1YFfAV7BTQDfQV8BTQDVAU0A1UFUwU0A1QFfgV9BTQDUgU0A1MFfwV+BTQDgAV/BTQDgQWABTQDggWBBTQDgwWCBTQDhAWDBTQDhQWEBTQDhgWFBTQDhwWGBTQDiAWHBTQDiQWIBTQDBAPXBdYFBAPYBdcFBAPZBdgFBAPaBdkFBAPbBdoFBAPcBdsFBAPdBdwFBAPeBd0FBAPfBd4FBAPgBd8FBAPhBeAFBAPiBeEFBAPjBeIFBAPkBeMFBAPlBeQFBAM0A1IFBAPmBeUFBAPnBeYFBAPoBecFBAPpBegFBAPqBekFBAPrBeoFBAPsBesFBAPtBewFBAPuBe0FBAPvBe4FBAPwBe8FBAPxBfAFBAPyBfEFBAPzBfIFBAP0BfMFBAP1BfQFBAP2BfUFBAP3BfYFBAP4BfcFBAP5BfgFBAP6BfkFBAP7BfoFBAP8BfsFBAP9BfwFBAP+Bf0FBAP/Bf4FBAMABv8FBAMBBgAGBAMCBgEGBAMDBgIGBAMEBgMGBAMFBgQGBANSBQUG1QUEA9YF1AUEA9UF0wUEA9QF0gUEA9MF0QUEA9IF0AUEA9EFzwUEA9AFNQOKBYkFNQOLBYoFNQOJBTQDtASWBZUFtQS0BJUFswSWBbQEswSXBZYFtgSVBZQFtgS1BJUFsgSXBbMEsgSYBZcFtwS2BJQFtwSTBZIFtwSUBZMFsQSYBbIEsQSZBZgFuAS3BJIFuASSBZEFsASZBbEEsASaBZkFuQS4BJEFrwSaBbAErwSbBZoFugS5BJEFugSRBZAFrgSbBa8ErgScBZsFrgSdBZwFuwS6BJAFuwSPBY4FuwSQBY8FrQSdBa4EvAS7BI4FrASdBa0ErASeBZ0FvQS8BI4FvQSOBY0FvgSMBYsFvgSNBYwFvgS9BI0FqwSeBawEqwSfBZ4FqgSfBasEqgSgBZ8FvwS+BIsFvwSLBTUDqQShBaAFqQSgBaoEwAS/BDUDqAShBakEqASiBaEFwQTABDUDpwSiBagEpwSjBaIFwgTBBDUDpgSjBacEpgSkBaMFwwTCBDUDpQSkBaYEpQSlBaQFxATDBDUDpASlBaUEpASmBaUFpASnBaYFxQTEBDUDowSnBaQExgTFBDUDogSoBacFogSpBagFogSnBaMExwTGBDUDoQSpBaIEyATHBDUDoASpBaEEoASqBakFyQTIBDUDnwSrBaoFnwSqBaAEygTJBDUDngSrBZ8EngSsBasFywTKBDUDzATLBDUDUQWtBawFUQWuBa0FUQWsBZ4EzQTMBDUDUAWuBVEFzgTNBDUDTwWuBVAFTwWvBa4FzwTOBDUDTgWvBU8FTgWwBa8FTgWxBbAF0ATPBDUDTQWxBU4FTQWyBbEF0QTQBDUDTAWzBbIFTAWyBU0F0gTRBDUDSwW0BbMFSwWzBUwF0wTSBDUDSgW1BbQFSgW0BUsF1ATTBDUDSQW1BUoF1QTUBDUDSAW2BbUFSAW3BbYFSAW1BUkF1gTVBDUDRwW3BUgF1wTWBDUDRgW4BbcFRgW3BUcF2ATXBDUDRQW4BUYFRQW5BbgFRQW6BbkF2QTYBDUDRAW6BUUF2gTZBDUDQwW7BboFQwW8BbsFQwW6BUQF2wTaBDUDQgW8BUMF3ATbBDUDQQW9BbwFQQW+Bb0FQQW8BUIF3QTcBDUDQAW/Bb4FQAW+BUEF3gTdBDUDPwW/BUAF3wTeBDUDPgXABb8FPgW/BT8F4ATfBDUDPQXBBcAFPQXCBcEFPQXABT4F4QTgBDUDPAXCBT0F4gThBDUDOwXCBTwFOwXDBcIFOwXEBcMF4wTiBDUDOgXEBTsFOgXFBcQF5ATjBDUDOQXFBToF5QTkBDUDOAXFBTkFOAXGBcUF5gTlBDUDNwXHBcYFNwXGBTgF5wTmBDUDNgXHBTcFNgXIBccF6ATnBDUDNQXJBcgFNQXIBTYF6QToBDUDNAXJBTUFNAXKBckF6gTpBDUDMwXLBcoFMwXMBcsFMwXKBTQF6wTqBDUDMgXNBcwFMgXMBTMF7ATrBDUDMQXNBTIF7QTsBDUD7gTtBDUD7wTuBDUD8ATvBDUD8QTwBDUD8gTxBDUD8wTyBDUD9ATzBDUD9QT0BDUD9gT1BDUD9wT2BDUD+AT3BDUDBQMVBRQFBQMWBRUFBQMXBRYFBQMYBRcFBQMZBRgFBQMaBRkFBQMbBRoFBQMcBRsFBQMdBRwFBQMeBR0FBQMfBR4FBQMgBR8FBQMhBSAFBQMiBSEFBQMjBSIFBQMkBSMFBQMlBSQFBQMmBSUFBQMnBSYFBQMoBScFBQMpBSgFBQMqBSkFBQMrBSoFBQMsBSsFBQMtBSwFBQMuBS0FBQMvBS4FBQPOBc0FBQMwBS8FBQPPBc4FBQMxBTAFBQPNBTEFBQP5BPgEBQP6BPkEBQP7BPoEBQP8BPsEBQMEA88FBQP9BPwEBQP+BP0EBQP/BP4EBQMABf8EBQMBBQAFBQMCBQEFBQMDBQIFBQMEBQMFBQMFBQQFBQMGBQUFBQMHBQYFBQMIBQcFBQMJBQgFBQMKBQkFBQMLBQoFBQMMBQsFBQMNBQwFBQMOBQ0FBQP4BDUDBQMPBQ4FBQMQBQ8FBQMRBRAFBQMSBREFBQMTBRIFBQMUBRMF";var Ws;function oo(){if(Ws)return Ws;let o=Uint8Array.from(atob(ro),i=>i.charCodeAt(0)).buffer,t=new Float32Array(o,0,1542*3),e=new Uint16Array(o,t.byteLength),n=new Float32Array(e.length*6);for(let i=0;i<e.length;i+=3){let[s,r,a]=[i,i+1,i+2].map(A=>t.subarray(e[A]*3,e[A]*3+3)),[c,l,u]=r.map((A,g)=>A-s[g]),[h,d,f]=a.map((A,g)=>A-s[g]),p=[l*f-u*d,u*h-c*f,c*d-l*h],m=Math.hypot(...p),x=p.map(A=>A/m);for(let[A,g]of[s,r,a].entries())n.set(g,6*(i+A)),n.set(x,6*(i+A)+3)}return Ws=n}function ao(o,t,e){let n=o*t,i=new Uint8ClampedArray(n*4),s=new Uint32Array(i.buffer),r=new Uint32Array(n),a=new Float32Array(n).fill(-1/0),c=[""],l=new Map,u=(A,g,v)=>255<<24|v<<16|g<<8|A,h=e?u(15,24,30):u(39,52,61),d={metal:e?[80,103,117,202,214,217]:[109,131,143,246,249,246],work:[179,66,16,255,193,83],focus:[186,86,31,255,221,151],slot:[23,36,46,89,108,117],black:[12,19,26,43,55,61],panel:[142,155,151,244,244,230]},f=new M(.29,.78,-.42).normalize();function p(A,g,v,_,y,w,S){let b=g.x-A.x,B=g.y-A.y,E=v.x-A.x,T=v.y-A.y,D=b*T-B*E;if(D>=-1e-7)return;let R=new M().subVectors(g,A).cross(new M().subVectors(v,A)).normalize(),C=Math.min(1,Math.max(0,.47+.52*R.dot(f))),[P,k,N,G,q,j]=d[y],Z=u(P+C*(G-P),k+C*(q-k),N+C*(j-N)),rt=Math.max(w,Math.ceil(Math.min(A.x,g.x,v.x))),K=Math.min(S-1,Math.floor(Math.max(A.x,g.x,v.x))),ht=Math.max(0,Math.ceil(Math.min(A.y,g.y,v.y))),It=Math.min(t-1,Math.floor(Math.max(A.y,g.y,v.y)));for(let Mt=ht;Mt<=It;Mt++)for(let Jt=rt,St=Mt*o+rt;Jt<=K;Jt++,St++){let ut=((Jt-A.x)*T-(Mt-A.y)*E)/D;if(ut<-1e-7||ut>1.0000001)continue;let wt=((Mt-A.y)*b-(Jt-A.x)*B)/D;if(wt<-1e-7||ut+wt>1.0000001)continue;let ce=A.z+ut*(g.z-A.z)+wt*(v.z-A.z);a[St]<ce&&(a[St]=ce,r[St]=_,s[St]=Z)}}function m(A,g,v,_,y=.06){let w=new Cn;w.up.set(0,0,1),w.position.copy(g).normalize(),w.lookAt(0,0,0),w.updateMatrixWorld(),A.updateMatrixWorld();let S=[],b=1/0,B=-1/0,E=1/0,T=-1/0;A.traverse(R=>{if(!R.isMesh)return;let C=new gt().multiplyMatrices(w.matrixWorldInverse,R.matrixWorld),P=[],k=R.geometry.attributes.position;for(let N=0;N<k.count;N++){let G=new M().fromBufferAttribute(k,N).applyMatrix4(C);b=Math.min(b,G.x),B=Math.max(B,G.x),E=Math.min(E,G.y),T=Math.max(T,G.y),P.push(G)}S.push({points:P,index:R.geometry.index?.array,number:c.push(R.name)-1,tone:R.userData.tone})});let D=(1-2*y)*Math.min((_-v)/(B-b),t/(T-E));for(let{points:R,index:C,number:P,tone:k}of S){for(let G of R)G.x=(G.x-(b+B)/2)*D+(v+_)/2,G.y=((E+T)/2-G.y)*D+t/2,G.z*=D;let N=G=>R[C?C[G]:G];for(let G=0;G<(C?.length??R.length);G+=3)p(N(G),N(G+1),N(G+2),P,k,v,_)}return R=>{let C=R.clone().applyMatrix4(w.matrixWorldInverse);return{x:(C.x-(b+B)/2)*D+(v+_)/2,y:((E+T)/2-C.y)*D+t/2}}}function x(){let A=new Uint32Array(c.length);for(let g=o+1;g<n-o-1;g++)r[g]&&(A[r[g]]++,(r[g-1]!==r[g]||r[g-o]!==r[g]||a[g]-a[g+1]>5||a[g]-a[g+o]>5)&&(s[g]=h));return A.forEach((g,v)=>{g&&l.set(c[v],(l.get(c[v])||0)+g)}),{rgba:i,visible:l}}return{paint:m,finish:x}}var De=(o,t=1)=>new M().setComponent(o,t),Zt=o=>new M(...o),lh=new mn,ae=new Map;function ch(o,t){let e=o+":"+t;if(ae.has(e))return ae.get(e);let n=zt[o===20?"rail-s":"rail-l"].dim,i=new Ze,s=o/2,r=n.slot_opening/2,a=.7;for(let l=0;l<4;l++){let u=[[-s+a,-s],[-r,-s],[-r,-s+r],[r,-s+r],[r,-s],[s-a,-s]];for(let[h,d]of u){for(let f=0;f<l;f++)[h,d]=[-d,h];!i.curves.length&&l===0&&h===-s+a?i.moveTo(h,d):i.lineTo(h,d)}}if(i.closePath(),t){let l=new Be;l.absarc(0,0,n.core_bore/2,0,2*Math.PI,!0),i.holes.push(l)}let c=new bn(i,{depth:1,bevelEnabled:!1,curveSegments:12}).translate(0,0,-.5);return ae.set(e,c),c}function lo(){let o=new un;function t(s,r,a,c,l){let u=new An(r,null);return u.name=s,u.userData.tone=l,u.position.copy(a),u.scale.set(...c),o.add(u),u}function e(s,r,a,c){return t(s,lh,r,a,c)}function n(s,r,a,c,l,u,h=36,d=c){let f=[c,l,h,d].join("/");return ae.has(f)||ae.set(f,new gn(d,c,l,h)),t(s,ae.get(f),r.clone().addScaledVector(a,l/2),[1,1,1],u).quaternion.setFromUnitVectors(De(1),a),r.clone().addScaledVector(a,l)}function i(s,r,a,c,l=!1){let{id:u,width:h,axis:d}=s;if(t(u,ch(h,l),r,[1,1,a],c).quaternion.setFromUnitVectors(De(2),De(d)),!!l)for(let p of[0,1,2].filter(m=>m!==d))for(let m of[-1,1]){let x=zt[h===20?"rail-s":"rail-l"].dim.slot_opening,A=r.clone().addScaledVector(De(p,m),(h-x)/2+.04),g=[x,x,x];g[d]=a-.04,g[p]=.08,e(u,A,g,"slot")}}return{scene:o,bar:i,round:n,block:e,add:t}}function hh(o,t,e,n,i,s){let{joint:r,rail:a,post:c}=t,{scene:l,bar:u,round:h,block:d,add:f}=lo(),p=Nt(r,a,c),m=Zt(p.shift(0,0)),x=a.axis,A=c.axis,g=3-x-A,v=r.start?1:-1,_=r.side,y=r.recipe==="mixed"||!!r.seat,w=n==="insert",S=De(x,v),b=De(A,_),B=De(g,p.postFix()[g]>p.railFix()[g]?-1:1),E=S.clone().multiplyScalar(.63).addScaledVector(b,.6).addScaledVector(B,1),T=w&&r.entry==="slide"?18:0;for(let C of[a,c]){let P=C===a?86:70,k=Math.max(C.at[C.axis],m.getComponent(C.axis)-P),N=Math.min(C.at[C.axis]+C.length,m.getComponent(C.axis)+P),G=Zt(C.at).addScalar(C.width/2).setComponent(C.axis,(k+N)/2);C===a&&G.addScaledVector(S,T),u(C,G,N-k,"metal",!0)}let{angle:D}=e.plan.recipes.mixed,R=y?D.web:3.5;if(!w&&r.seat){if(!ae.has("U38")){let P=new fn(oo(),6);ae.set("U38",new oe().setAttribute("position",new pn(P,3,0)))}f(r.id+":corner",ae.get("U38"),Zt(r.seat.heel),[1e3,1e3,1e3],n==="lock"?"metal":"work").rotation.set(Math.PI/2,0,Math.atan2(r.seat.n[1],r.seat.n[0]),"ZXY")}else if(!w){let C=y?D.leg:24,P=y?D.width:17,k=m.clone().addScaledVector(B,y?D.railAcross-P/2:0);for(let[N,G,q]of[[C,R,0],[R,C-R,R]]){let j=[P,P,P];j[x]=N,j[A]=G,d(r.id+":corner",k.clone().addScaledVector(S,N/2).addScaledVector(b,q+G/2),j,n==="lock"?"metal":"work")}}for(let[C,P,k,N,G,q=""]of[[a,b,A,p.railFix(),"rail"],[c,S,x,p.postFix(),"post"],...r.seat?[[c,S,x,r.seat.M8[1],"post","-low"]]:[]]){let j=Zt(N),Z=C.width===20,rt=r.id+":"+G+(w?"-nut":"-screw")+q;if(w){C===a&&j.addScaledVector(S,T);let K=Z?5.7:9.8,ht=[K,K,K];ht[C.axis]=r.seat?Z?5.7:20:Z?11:17,r.seat&&(ht[g]=Z?11.4:9.7),ht[k]=K/2,d(rt,j.clone().addScaledVector(P,-K/4),ht,"work"),h(rt,j,P,K*.36,.1,"black")}else{let K=zt[Z?"bolt-s":"bolt-l"].dim,ht=y?K.head_diameter/2:4.5,It=y?K.head_height:4,Mt=h(rt,j.addScaledVector(P,R),P,ht,It-.55,"focus");Mt=h(rt,Mt,P,ht,.55,"work",36,ht-.6),h(rt,Mt,P,y?K.hex_AF/Math.sqrt(3):2.4,.08,"black",6)}}o.paint(l,E,i,s,.045)}function co(o,t,e,n,i=0,s=!1){let r=o.pages[t],{phase:a,pairs:c,ids:l}=r,u=ao(e,n,s),{scene:h,bar:d,block:f}=lo(),p=new Set(r.actions.flatMap(E=>E.add)),m=new Set(o.pages.slice(0,t+1).flatMap(E=>E.actions.flatMap(T=>T.add))),x=new Set(c.map(E=>E.rail.id)),A=new Set(c.map(E=>E.post.id)),g=new Map(o.state.bars.map(E=>[E.id,E])),v=a==="insert"&&c[0].joint.entry==="slide",_=new Set(o.plan.joints.filter(E=>m.has(E.id+":corner")).flatMap(E=>[E.rail,E.post])),y=new Set(o.plan.joints.map(E=>E.rail).filter(E=>!_.has(E))),w=new Set(o.state.supports.filter(E=>p.has(E.id)).map(E=>E.host));for(let E of o.plan.items){let{id:T,group:D,size:R,centre:C}=E,P=x.has(T)||A.has(T);if(a==="support"){if(w.has(T)){let N=g.get(T),G=Math.min(N.length,N.width*3);d(N,Zt(C).setZ(N.at[2]+G/2),G,"metal",!0);continue}if(!p.has(T))continue}else if(v?!P:!m.has(T))continue;if(!p.has(T)&&!P&&y.has(T))continue;let k=p.has(T)||x.has(T)?"work":"metal";if(D==="bar"){let N=g.get(T);d(N,Zt(C),N.length,k)}else D==="board"?f(T,Zt(C),R,p.has(T)?"work":"panel"):T.includes(":")?(T.endsWith(":corner")||T.endsWith(":bolt"))&&f(T,Zt(C),R,l.includes(T.split(":")[0])?"work":k):f(T,Zt(C),R,k)}let S=c.length?Math.round(e*.47):e,b=u.paint(h,new M(.51,-1,.55),0,S,.08),B;if(c.length){let E=c[i];B=b(Zt(Nt(E.joint,E.rail,E.post).shift(0,0))),hh(u,E,o,a,S,e)}return{...u.finish(),locator:B}}var le=o=>String(o).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),Tn=o=>String(o+1).padStart(2,"0"),uo=o=>Number(o.toFixed(5)),uh=["right","back","up"],dh=new Map([["U38-v1","U38 \xB7 38 mm slice of L60\xD740\xD75"],["nut?","Slot nut \xB7 check thread"],["screw?","Screw \xB7 check thread"],["large corner?","40 / 40 bracket"],["small corner?","20 / 20 bracket"],["foot assembly?","Foot assembly"],["shoe","Castor plate"],["castor","Castor"]]);function fh(o,t){return t.tray.map(({count:e,parts:n})=>{let{kind:i,group:s,id:r}=n[0],a=o.state.bars.find(u=>u.id===r),c=a?`${a.width} \xD7 ${a.width} \xB7 ${a.length} mm`:dh.get(i)??i.replace("?","").replace("hammer","hammer nut").replaceAll("x","\xD7").replace("Al 40\xD740\xD75 offset","Offset bracket 40\xD740\xD75 \xB7"),l=s!=="hardware"?`<code>${n.map(u=>le(u.id)).join(" \xB7 ")}</code>`:"";return`<li><b>${e}\xD7</b><div>${le(c)}${l}</div></li>`}).join("")||"<li>No new parts</li>"}function ph(o,t){let{pairs:e,phase:n}=t;if(!e.length)return"";let i=[],s=c=>[...new Set(c)],r=s(e.map(c=>c.post.id)).map(c=>o.state.bars.find(l=>l.id===c)),a=s(e.map(c=>c.rail.id)).map(c=>o.state.bars.find(l=>l.id===c));if(n==="insert"){let c=l=>s(l.map(u=>u.length)).map(u=>`${u} mm: ${l.filter(h=>h.length===u).map(h=>h.id).join(" \xB7 ")}`).join("; ");i.push("Mark each cut label and reference end first."),i.push(`Rails ${c(a)}. Posts ${c(r)}.`)}if(r.every(c=>c.axis===2)){let c=s(r.map(l=>l.at[1])).sort((l,u)=>l-u);c.length===2&&c.every(l=>{let u=r.filter(h=>h.at[1]===l);return s(u.map(h=>h.at[0])).length===u.length})&&i.push("Posts from left to right: "+c.map((l,u)=>(u?"Back: ":"Front: ")+r.filter(h=>h.at[1]===l).sort((h,d)=>h.at[0]-d.at[0]).map(h=>h.id).join(" \xB7 ")).join(". ")+".")}if(n==="loose"){let c=s(e.map(l=>o.pages.findIndex(u=>u.phase==="insert"&&u.ids.includes(l.joint.id))));i.push(`Use the nuts from ${c.map(l=>"step "+Tn(l)).join(", ")}. ${e[0].lower?"":"Remove the tape as you go."}`)}if(e[0].flush&&n!=="insert"){let c=s(e.map(l=>l.flush));i.push("Keep these edges flush with the posts: "+c.map(l=>l+" "+s(e.filter(u=>u.flush===l).map(u=>u.rail.id)).join(", ")).join("; ")+"."),e[0].hand&&i.push("One M8 per bracket. Lay the M5 leg flat on the bench pointing towards you, M8 leg upright. M8 hole left of M5 = A; right = B.")}return i.map(c=>`<p class="note">${le(c)}</p>`).join("")}function Ah(o,t){let{phase:e,ids:n,pairs:i}=t;if(i.length){let d=e!=="insert"&&i[0].hand,f=(p,m)=>`<span><b>${le(p.id)}</b> ${p.face}<small>${m?m.mm+" / ":""}${p.mm} from ${p.from}</small></span>`;return`<h2>Slot centres <span>mm from named end</span></h2>
      <p class="note">${i[0].lower?"Post: lower / upper M8, measured without feet.":"Exclude feet."} Use frame left and right even when the view turns.<span class="pickhint"> Select a row to inspect that joint.</span></p>
      ${ph(o,t)}
      <div class="pair cols"><span>Rail \xB7 face</span><span>Post \xB7 face</span><span>${d?"Hand":"No."}</span></div>`+i.map(({rail:p,post:m,lower:x,hand:A},g)=>`<button class="pair" data-pair="${g}" aria-pressed="${g===0}">${f(p)}${f(m,x)}<strong>${d?A:Tn(g)}</strong></button>`).join("")}if(e==="square")return"<h2>Before tightening</h2><ol><li>Support the frame and check the foot heights.</li><li>Check the front, back and side faces for twist. Measure between matching corner points.</li><li>Hold the frame square. Make sure the key reaches every screw.</li></ol>";let{bars:s,boards:r,plates:a,supports:c,attachments:l}=o.state,u={seat:s,panel:r,plate:a,support:c,attach:l}[e],h=e==="support"||e==="attach";return`<h2>${h?"Mounting points":"Position"} <span>${h?"":"mm"}</span></h2>`+(h?"":'<p class="note">Measure to the lower front-left corner from the layout origin. X runs right, Y runs back, Z runs up.</p>')+`<table><thead><tr><th>Label</th>${h?"<th>Fits to</th><th>"+(e==="support"?"Height":"Mount")+"</th>":"<th>X</th><th>Y</th><th>Z</th>"+(e==="seat"?"<th>Runs</th>":"")}</tr></thead><tbody>`+n.map(d=>{let f=u.find(p=>p.id===d);return`<tr><th>${le(d)}</th>`+(h?`<td>${le(f.host)}</td><td>${f.height?f.height+" mm":"Centre"}</td>`:f.at.map(p=>`<td>${uo(p)}</td>`).join("")+(e==="seat"?`<td>${uh[f.axis]}</td>`:""))+"</tr>"}).join("")+"</tbody></table>"}function fo(o,t){return o?`${o.rail.face==="bottom"?"View from below":o.rail.face==="top"?"View from above":"Detail"} \xB7 ${le(o.rail.id)} / ${le(o.post.id)}${t!=="insert"&&o.hand?" \xB7 "+o.hand:""}`:""}function ho(o,t){let e=o.pages[t],n=e.pairs[0],i=n?.rail??o.state.bars.find(c=>c.id===e.ids[0]),s=o.state.supports.some(c=>{let l=o.state.bars.find(u=>u.id===c.host);return Math.abs(l.at[2]-c.height)<1e-7}),r=i?`${n?"Rail bottom":i.axis===2?"Base":"Underside"} \xB7 Z ${uo(i.at[2])} mm ${s?"from floor":"from origin"}`:"",a=n?`${n.rail.width} \xD7 ${n.rail.width} to ${n.post.width} \xD7 ${n.post.width} mm`:"Layout";return`<div class="lead"><h1>${e.title}</h1><span>${r}</span></div>
    <div class="layout ${n?"with-joint":"full"}"><section class="instruction">
    <figure class="iso-plate"><div class="platehead"><b>Fig. ${Tn(t)}</b><span>${a} \xB7 Provisional</span></div>
    <canvas width="1440" height="740" role="img"></canvas>
    <figcaption><span>${n?"Front right":"Front right \xB7 temporary supports omitted"}</span><b>${fo(n,e.phase)}</b></figcaption></figure>
    <div class="action"><h2>Tools <span>${e.tool}</span></h2><p>${e.action}</p><p class="motion">${e.motion}</p></div>
    <h2>Parts tray</h2><ul>${fh(o,e)}</ul>
    </section><section class="positions">${Ah(o,e)}</section></div>
    <footer>Planning only. ${n?.lower?"U38 \xB7 "+Ht+".":"Verify fit and stability."} Do not cut stock or put weight on the frame.</footer>`}function Qs(o,t,e,n,i){let s=o.querySelector("canvas"),r=s.getContext("2d"),{rgba:a,locator:c}=co(t,e,s.width,s.height,n,i);r.putImageData(new ImageData(a,s.width,s.height),0,0);let l=t.pages[e],u=l.pairs[n];c&&(r.beginPath(),r.arc(c.x,c.y,34,0,2*Math.PI),r.strokeStyle=i?"#17232b":"#fffcf6",r.lineWidth=13,r.stroke(),r.strokeStyle=i?"#ffb451":"#b0440d",r.lineWidth=6,r.stroke(),o.querySelector("figcaption b").innerHTML=fo(u,l.phase),o.querySelectorAll("[data-pair]").forEach((h,d)=>h.setAttribute("aria-pressed",String(n===d)))),s.setAttribute("aria-label",`${l.title}. ${u?`${u.rail.id}, ${u.rail.face} slot to ${u.post.id}, ${u.post.face} slot`:l.ids.join(", ")}. Provisional.`)}function po(o,{design:t,title:e="Assembly",dark:n=!1}){let i=lr(t),s=i.pages.length,r=0,a=0;document.title=`${e} \xB7 Prof\xEDlar`,o.className="assembly";let c=`<strong>Prof\xEDlar</strong><span>${le(e)}</span>`;o.innerHTML=`<div class="screen"><header>${c}<button data-theme></button><button data-print>Print / PDF</button></header>
  <nav><button data-prev>Back</button><output aria-live="polite"></output><input type="range" min="1" max="${s}" value="1" aria-label="Assembly step"><button data-next>Next</button></nav>
  <main></main></div><div class="sheets"></div>`;let l=A=>o.querySelector(A),u=l("main"),h=l("input"),d=l(".sheets");function f(){o.classList.toggle("dark",n),l("[data-theme]").textContent=n?"Light":"Dark",Qs(u,i,r,a,n)}function p(A){r=Math.max(0,Math.min(s-1,A)),a=0,h.value=String(r+1),l("output").textContent=`${Tn(r)} / ${String(s).padStart(2,"0")}`,l("[data-prev]").disabled=r===0,l("[data-next]").disabled=r===s-1,u.innerHTML=ho(i,r),f(),l("header").getBoundingClientRect().bottom<0&&o.scrollIntoView({block:"start"})}h.oninput=()=>p(h.valueAsNumber-1),l("[data-prev]").onclick=()=>p(r-1),l("[data-next]").onclick=()=>p(r+1),l("[data-theme]").onclick=()=>{n=!n,f()},u.onclick=A=>{let g=A.target.closest("[data-pair]");g&&(a=Number(g.dataset.pair),Qs(u,i,r,a,n),u.querySelector("figure").getBoundingClientRect().top<0&&u.querySelector("figure").scrollIntoView({block:"center"}))};function m(){d.children.length||i.pages.forEach((A,g)=>{let v=document.createElement("article");v.innerHTML=`<header>${c}<b>${Tn(g)} / ${s}</b></header>`+ho(i,g),d.append(v),Qs(v,i,g,0,!1)})}let x=()=>d.replaceChildren();return window.addEventListener("beforeprint",m),window.addEventListener("afterprint",x),l("[data-print]").onclick=()=>{m(),window.print()},p(0),()=>{window.removeEventListener("beforeprint",m),window.removeEventListener("afterprint",x),o.replaceChildren(),o.classList.remove("assembly","dark")}}var Ys=document.getElementById("job"),Xs=Ys.querySelector("input"),Ao=Ys.querySelector("[role=alert]");function mo(o){try{po(Ys,{design:o})}catch(t){Ao.textContent=String(t)}}Xs.onchange=async()=>{let o=Xs.files[0];if(o){Xs.value="";try{mo(JSON.parse(await o.text()))}catch{Ao.textContent="Open a saved Prof\xEDlar design (.json)."}}};window.frameElement?.drawing&&mo(window.frameElement.drawing);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
