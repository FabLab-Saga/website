"use strict";(()=>{var yi={"rail-s":{name:"20 mm square rail",dim:{width:20,height:20,slot_width:6,slot_opening:6.4,core_bore:5,throat_depth:1.6,undercut_width:13.6,slot_depth:6}},"rail-l":{name:"40 mm square rail",dim:{width:40,height:40,slot_width:10,slot_opening:10.2,core_bore:9,throat_depth:4.5,undercut_width:21.6,slot_depth:13.2}},angle:{name:"Slotted corner bracket",dim:{width:17,leg:20,slot_width:5.5,slot_length:11.5,wall:3.5,slot_centre:11.3,tab_width:5.5,tab_height:1.1}},shield:{name:"Curved bracket cover",dim:{width:17,installed_leg_envelope:24,chord:33.9,rise:5.2,wall:1.4,clip_outer_span:13.7}},washer:{name:"Flat washer",dim:{OD:10,ID:5.3,thickness:1}},"bolt-s":{name:"M5 socket screw",dim:{major:5,under_head:10,head_diameter:8.5,head_height:5,hex_AF:4}},"bolt-l":{name:"M8 socket screw",dim:{major:8,under_head:16,head_diameter:13,head_height:8,hex_AF:6}},"hammer-s":{name:"K6 serrated nut",dim:{length:11.4,width:5.7,height:4.1,boss_height:1.1,boss_width:5.8,minor_bore:4.2}},"hammer-l":{name:"K10 serrated nut",dim:{length:19,width:10,height:8.5,boss_height:2.5,boss_width:9.8,minor_bore:6.8}},slider:{name:"K10 sliding nut",dim:{width:19.4,length:20,height:10.5,rib:9.7,rib_height:4,minor_bore:6.8}},shoe:{name:"Foot or caster plate",dim:{width:40,length:80,thickness:15,pitch:40,counterbore:16,through:9,counterbore_depth:9,centre_minor:10}},"pad-s":{name:"Metal levelling foot",dim:{base_diameter:40,total_height:80,nominal_stem:50,major:6,neck_height:24,stud_major:5.8}},"pad-l":{name:"Flared levelling foot",dim:{base_diameter:60,major:10,total_height:98,neck_height:34,stud_major:9.8}},castor:{name:"Braked twin caster",dim:{wheel_diameter:75,mount_height:100,mount_hole:11.7,tread_width:22,trail:28,tread_gap:3,bearing_ring:26.7,top_plate:57,swivel_offset:30,wheel_dia:75,overall_width:75,swing_radius:100}}};var Ou={"rail-s":[{kind:"slot",width:"6"},{kind:"end",width:20,core:yi["rail-s"].dim.core_bore,tapped:!1}],"rail-l":[{kind:"slot",width:"8\u201310"},{kind:"end",width:40,core:yi["rail-l"].dim.core_bore,tapped:!1}],angle:[{kind:"slotted leg",verified:!1}],shield:[{kind:"clip",verified:!1}],washer:[{kind:"plain",diameter:yi.washer.dim.ID}],"bolt-s":[{kind:"male",thread:"M5"}],"bolt-l":[{kind:"male",thread:"M8"}],"hammer-s":[{kind:"nut",width:"6"},{kind:"female",thread:"M5",nominalOnly:!0}],"hammer-l":[{kind:"nut",width:"8\u201310"},{kind:"female",thread:"M8",nominalOnly:!0}],slider:[{kind:"nut",width:"8\u201310"},{kind:"female",thread:"M8",nominalOnly:!0}],shoe:[{kind:"female",thread:"M12"},{kind:"plain",diameter:yi.shoe.dim.through}],"pad-s":[{kind:"male",thread:"M6"}],"pad-l":[{kind:"male",thread:"M10"}],castor:[{kind:"plain",diameter:11.7,accepts:"M12"}]},Se=Object.fromEntries(Object.keys(yi).map(i=>[i,{...yi[i],ports:Ou[i],provisional:!0,...i==="castor"?{brake:"wheels only"}:{}}]));function Ar(i){let t=Se.shoe.ports[0],e=Se.castor.ports[0];return i==="shoe"&&t.kind==="female"&&e.kind==="plain"&&e.accepts===t.thread?[{part:"castor",provisional:Se.castor.provisional}]:[]}var _c={leg:40,web:5,width:30,reach:26,railBore:5.5,postBore:8.5,railAcross:10,postAcross:20};function Ta(i,t){return{rail:i,post:t,slots:[i===20?"6":"8\u201310",t===20?"6":"8\u201310"],provisional:!0,connects:"square end to side; one slot on each member",consumes:["corner","rail-nut","post-nut","rail-screw","post-screw"],loose:["nut translates along slot","corner pivots about loose screw"],tight:[],entry:{slide:"feed from open end",hammer:"drop in locally; turn not verified"},tighten:"square frame; hex key on both legs",cut:"butt to face; net length, no deduction",keyReach:60}}var xe="mixed.seat.U38.v1",Qe="geometry: nominal; hardware: verify on stock; load: unrated",ue={[xe]:{rail:20,post:40,provisional:!0,status:Qe,slots:["rail-s underside (6.4 mm mouth)","rail-l vertical face (10.2 mm mouth)"],connects:"Horizontal flush 20 end on a vertical 40 post; support from below",material:"EN AW-6082 T6 aluminium",angle:{width:38,down:60,out:40,web:5,root:5,postBore:9,postDrops:[24,48],railBore:5.5,reach:26,ledge:[-10,10]},interfaces:["2 \xD7 M8\xD716 through \xD89 to M8 sliders","1 \xD7 M5\xD710 through covered \xD85.5 to M5 hammer"],consumes:["corner","rail-nut","post-nut","rail-screw","post-screw","post-nut-low","post-screw-low"],parts:["U38-v1","hammer-s","slider","bolt-s","bolt-l","slider","bolt-l"],preload:[{role:"post-nut-low",part:"slider",host:"post",from:"top",orientation:"rib out"},{role:"post-nut",part:"slider",host:"post",from:"top",orientation:"rib out"},{role:"rail-nut",part:"hammer-s",host:"rail",from:"positive end",orientation:"crossways, boss down"}],verify:"Fit unverified: check end margins, threads, lift, tools, hands, surrounding hardware and clamp schedule on stock. No physical release.",loose:["Each free nut slides along its slot","M8 pair: vertical travel, spin limited by spacing","Supported rail: slide and yaw until restrained"],tight:[],tighten:"Brace and square; alternate M8s then M5. Placement by friction, no slip or moment rating.",cut:"Square butt to post face; no deduction",entry:{slide:"End-feed two M8 sliders from above, lower first. Feed M5 hammer crossways from rail end; no turn.",hammer:"Forbidden"},keyReach:170},large:Ta(40,40),mixed:{...Ta(20,40),angle:_c,material:"aluminium",interfaces:["M5 through 5.5 into slot-6 hammer nut","M8 through 8.5 into large-slot hammer nut"],budget:["Al 40x40x5 offset","M5 hammer?","M8 hammer?","M5 screw?","M8 screw?"],verify:"Test both hands; end-feed hammer nuts unless face turn confirmed; check reach and clamp."},small:Ta(20,20)},vs={attach:{connects:"11.7 plain bore to M12 centre",consumes:["castor","M12 through bolt; length unknown"],loose:["rotate about bolt"],tight:["swivel","wheel roll unless braked"],entry:"bolt through kingpin; verify head access",cut:"none",provisional:!0},support:{connects:"lower end to floor datum; receiver unknown",consumes:["unresolved foot assembly"],loose:["height allowance"],tight:["retention unknown"],entry:"before standing post; verify mount",cut:"subtract support from overall height",provisional:!0}};var Yt=[0,1,2];function Nt(i,t){if(!i)throw Error(t)}function pn(i){return Yt.map(t=>i.axis===t?i.length:i.width)}function re(i,t){return i.at[t]+pn(i)[t]}function $n(i,t,e){let n=Yt.map(E=>t.at[E]+pn(t)[E]/2),s=t.axis,r=e.axis,o=i.start?1:-1,a=i.side;n[s]=i.start?t.at[s]:re(t,s),n[r]=a>0?re(t,r):t.at[r];let c=(E,_)=>{let b=[...n];return b[s]+=o*E,b[r]+=a*_,b},l=ue[i.recipe].keyReach,f=Yt.find(E=>E!==s&&E!==r),d=e.at[f]+e.width/2-n[f],h=(s+1)%3===r?1:-1,p=d*h*o*a>0?"A":"B",m=i.recipe===xe;m&&(n[s]=i.start?re(e,s):e.at[s],n[f]=e.at[f]+20-Math.sign(d)*10);let v=m?ue[xe].angle.reach:i.recipe==="mixed"?ue.mixed.angle.reach:15,A=(E,_)=>{let b=c(E,_);return b[f]=e.at[f]+e.width/2,b},u=(E=0)=>c(v,E),M=(E=0,_=0)=>A(E,m?ue[xe].angle.postDrops[_]:v),T=[0,0,0];T[s]=o;let y=m?{heel:A(0,0),n:T,sign:Math.sign(-d*o*(s===0?1:-1)),M5:u(),M8:[M(),M(0,1)]}:void 0;function S(E){function _(b,B,R){return Yt.every(L=>L===B?Math.max(b[L],b[L]+R)>E.at[L]+1e-7&&Math.min(b[L],b[L]+R)<re(E,L)-1e-7:b[L]>=E.at[L]&&b[L]<=re(E,L))}return _(u(),r,a*l)||_(M(),s,o*l)}let w=[];if(i.recipe==="mixed"){let{leg:E,web:_,width:b,railAcross:B}=ue.mixed.angle,R=Math.sign(d);for(let[L,G]of[[E,_],[_,E]]){let P=c(0,0),k=c(L,G);P[f]-=R*B,k[f]=P[f]+R*b,w.push([P,k])}}return{shift:c,blocked:S,railFix:u,postFix:M,hand:p,webs:w,seat:y}}function Pa(i,t,e,n,s,r=1e-7){let o=Yt.every(a=>{if(a===t.axis)return e[a]>t.at[a]+1e-7&&e[a]<re(t,a)-1e-7;let c=a===n?s>0?t.width:0:t.width/2;return Math.abs(e[a]-t.at[a]-c)<r});Nt(o,`${i}: fixing outside slot on ${t.id}`)}var Ba={version:1,provisional:!0,history:[]};function Ms(i){Nt(Array.isArray(i)&&i.length===3&&Yt.every(t=>Number.isFinite(i[t])),"invalid position")}function mr(i){Nt(Number.isFinite(i)&&i>0,"invalid length")}function vi(i){let t=i*10;return Nt(Number.isSafeInteger(t)&&t/10===i,"length and kerf require 0.1 mm increments"),t}function Bn(i,t){let e=["op",...t.split(" ")];["bar","board","plate","attach"].includes(i.op)&&"provisional"in i&&(Nt(i.provisional===!0,"provisional only"),e.push("provisional")),Nt(Object.keys(i).length===e.length&&e.every(n=>Object.hasOwn(i,n)),"invalid command fields")}function Ue(i){Nt(i?.version===1&&Array.isArray(i.history)&&Object.keys(i).length===("provisional"in i?3:2)&&(!("provisional"in i)||i.provisional===!0),"invalid design");let t=[],e=[],n=[],s=[],r=[],o=[];function a(d){let h=t.find(E=>E.id===d.rail),p=t.find(E=>E.id===d.post);Nt(h&&p,"missing joint member "+d.id),Nt(typeof d.recipe=="string"&&Object.hasOwn(ue,d.recipe),"invalid recipe");let m=ue[d.recipe];Nt(m&&m.rail===h.width&&m.post===p.width&&h.axis!==p.axis,"wrong interfaces "+d.id);let v=d.recipe===xe,A=`U38 ${d.id} (${h.id} / ${p.id})`,u=v?.010000001:1e-7;v&&(Nt(p.axis===2&&h.axis!==2,A+": vertical post and horizontal rail required"),Nt(h.at[2]-60>=p.at[2]-1e-7&&re(h,2)<=re(p,2)+1e-7,A+": post must cover the full 60 mm seat and rail"),Nt(h.length>=28.85,A+": M5 footprint outside rail"));let M=h.axis,T=Math.abs(h.at[M]-re(p,M))<u;Nt((T||Math.abs(re(h,M)-p.at[M])<u)&&Yt.every(E=>E===M||h.at[E]>=p.at[E]-u&&re(h,E)<=re(p,E)+u),"no full butt contact "+(v?A:d.id));let y=Yt.find(E=>E!==M&&E!==p.axis),S=Math.abs(h.at[y]+h.width/2-p.at[y]-p.width/2);(d.recipe==="mixed"||d.recipe===xe)&&Nt(Math.abs(S-10)<u,(v?A+": ":"")+"flush offset must be 10 mm");let w=$n({...d,start:T},h,p);Pa(d.id,h,w.railFix(),p.axis,d.side,u);for(let E of w.seat?.M8??[w.postFix()])Pa(d.id,p,E,h.axis,T?1:-1);return{start:T,offset:S,...w.seat?{seat:w.seat}:{}}}let c=3;for(let d of structuredClone(i.history).flat()){if(Nt(d&&typeof d=="object","invalid command"),d.op==="kerf"){Bn(d,"mm"),Nt(Number.isFinite(d.mm)&&d.mm>=0,"invalid kerf"),vi(d.mm),c=d.mm;continue}Nt(typeof d.op=="string"&&["bar","move","resize","delete","joint","plate","attach","board","support"].includes(d.op),"unknown command"),Nt(typeof d.id=="string"&&/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(d.id),"invalid id");let h=t.find(p=>p.id===d.id);if(["move","resize","delete"].includes(d.op)||Nt(![...t,...o,...n,...e,...r,...s].some(p=>p.id===d.id),"duplicate id"),d.op==="plate"){Bn(d,"id at"),Ms(d.at),n.push(d);continue}if(d.op==="board"){Bn(d,"id at size"),Ms(d.at),Ms(d.size),d.size.forEach(mr),e.push(d);continue}if(d.op==="attach"){Bn(d,"id host part"),Nt(n.some(p=>p.id===d.host)&&Ar("shoe").some(p=>p.part===d.part),"part not offered"),Nt(!s.some(p=>p.host===d.host),"centre occupied"),s.push(d);continue}if(d.op==="support"){Bn(d,"id host height provisional"),Nt(d.provisional===!0,"provisional only"),mr(d.height),Nt(t.some(p=>p.id===d.host&&p.axis===2),"missing vertical host"),Nt(!r.some(p=>p.host===d.host),"foot occupied"),r.push(d);continue}if(d.op==="joint"){d.recipe===xe&&(Nt(d.entry==="slide"&&d.side===-1,`U38 ${d.id}: underside and end feed only`),Nt(!("status"in d)||d.status===Qe,"invalid provisional status")),Bn(d,"id rail post recipe entry side provisional"+(d.recipe===xe&&"status"in d?" status":"")),Nt(d.provisional===!0,"provisional only"),Nt(d.entry==="slide"||d.entry==="hammer","invalid entry"),Nt(d.side===1||d.side===-1,"invalid side"),Nt(t.some(p=>p.id===d.rail)&&t.some(p=>p.id===d.post),"missing joint member "+d.id),o.push(d);continue}d.op==="bar"?(Bn(d,"id axis at length width"),Nt(!h,"duplicate id"),Ms(d.at),mr(d.length),vi(d.length),Nt(Yt.includes(d.axis),"invalid axis"),Nt([20,40].includes(d.width),"invalid width"),t.push(d)):(Nt(h,"unknown bar "+d.id),d.op==="delete"&&(Bn(d,"id"),t.splice(t.indexOf(h),1)),d.op==="resize"&&(Bn(d,"id length"),mr(d.length),vi(d.length),h.length=d.length),d.op==="move"&&(Bn(d,"id at"),Ms(d.at),h.at=d.at))}let l=o.map(d=>({...d,...a(d)})),f=new Set(l.map(d=>`${d.rail}:${d.start}`));Nt(f.size===l.length,"end occupied");for(let d of r)Nt(t.some(h=>h.id===d.host&&h.axis===2),"missing support host");for(let[d,h]of t.entries())for(let p of t.slice(0,d))Nt(!Yt.every(m=>Math.min(re(p,m),re(h,m))-Math.max(p.at[m],h.at[m])>1e-7),`overlap: ${p.id} / ${h.id}`);return{bars:t,kerf:c,boards:e,plates:n,attachments:s,supports:r,joints:l}}function Ni(i,t){let e=[...i.history],n=[];for(let o of Array.isArray(t)?t:[t])Nt(o&&typeof o=="object"&&!Array.isArray(o),"invalid command"),o.op==="undo"?(Nt(Object.keys(o).length===1&&n.length===0&&e.length>0,"invalid undo: undo before adding commands"),e.pop()):n.push(o);n.length>1&&n.some(o=>["move","resize","delete"].includes(o.op))?e.push(n):e.push(...n);let s={version:i.version,history:e};Ue(s);let r=structuredClone(s);r.provisional=!0;for(let o of r.history.flat())o.op==="joint"&&o.recipe===xe?o.status=Qe:(o.op==="bar"||o.op==="board"||o.op==="plate"||o.op==="attach")&&(o.provisional=!0);return r}var xc=["U38-v1","M5 hammer","M8 slider","M5\xD710","M8\xD716"];function gr(i,t){let{heel:e,n,M5:s,M8:r}=t,{width:o,down:a,out:c,web:l}=ue[xe].angle,f=Se.slider.dim,d=Se["hammer-s"].dim,h=Se["bolt-l"].dim,p=Se["bolt-s"].dim;function m(v,A,u,M,T,[y,S,w]){let E=[u[0]+M*n[0],u[1]+M*n[1],u[2]+T],_=n[0]?[y,S,w]:[S,y,w];return{id:i+":"+v,kind:A,centre:E,size:_}}return[m("corner","U38-v1",e,c/2,-a/2,[c,o,a]),m("rail-nut","M5 hammer",s,0,.5+d.height/2,[d.width,d.length,d.height]),m("rail-screw","M5\xD710",s,0,-l-p.head_height/2,[p.head_diameter,p.head_diameter,p.head_height]),...r.flatMap((v,A)=>{let u=A?"-low":"";return[m("post-nut"+u,"M8 slider",v,-.5-f.height/2,0,[f.height,f.width,f.length]),m("post-screw"+u,"M8\xD716",v,l+h.head_height/2,0,[h.head_height,h.head_diameter,h.head_diameter])]})]}var Da=1e-7,yc=(i,t)=>Yt.every(e=>Math.min(i.hi[e],t.hi[e])-Math.max(i.lo[e],t.lo[e])>Da);function Ss(i,t,e){return{id:i,lo:t,hi:Yt.map(n=>t[n]+e[n])}}function Nu(i,t,e,n,s,r){if(Math.min(i[t]+Math.max(e,n),r.hi[t])-Math.max(i[t]+Math.min(e,n),r.lo[t])<=Da)return!1;let o=Yt.map(a=>a===t?0:Math.max(r.lo[a]-i[a],0,i[a]-r.hi[a]));return Math.hypot(...o)<s-Da}function vc(i,t){let{bars:e,joints:n,boards:s,supports:r,attachments:o,plates:a}=i,c=n.filter(m=>m.seat);if(!c.length)return;let l=m=>e.find(v=>v.id===m),f=s.map(m=>Ss(m.id,m.at,m.size)),d=[...t,...e.map(m=>Ss(m.id,m.at,pn(m)))];for(let m of r){let{at:[v,A,u],width:M}=l(m.host);d.push(Ss(m.id,[v,A,u-m.height],[M,M,m.height]))}for(let m of o){let[v,A,u]=a.find(T=>T.id===m.host).at,M=Se.castor.dim.mount_height;d.push(Ss(m.id,[v+20-37.5,A+40-37.5,u-M],[75,75,M]))}let h=c.map(m=>{let[v,...A]=gr(m.id,m.seat);function u(M){let T=Yt.map(y=>M.centre[y]-M.size[y]/2);return Ss(M.id,T,M.size)}for(let M of A.filter(T=>T.id.includes("-nut"))){let T=u(M),y=M.kind==="M8 slider"?m.post:m.rail;for(let S of[...d,...f])if(S.id!==y&&yc(T,S))throw Error(`hardware overlap: ${M.id} / ${S.id}`)}return{...u(v),id:m.id}});for(let[m,v]of h.entries())for(let A of[...h.slice(m+1),...d,...f])if(yc(v,A))throw Error(`hardware overlap: ${v.id} / ${A.id}`);for(let m of c){let y=function(S,w,E,_,b,B,R){for(let L of T){let G=(P,k,Q)=>Nu(S,w,P*E,k*E,Q,L);if(G(5,B,R)||G(b,b+100,5)||G(b+100,b+170,16))throw Error(`U38 ${m.id}: ${_} access blocked by ${L.id}`)}};var p=y;let v=l(m.rail);if(v.length===80&&c.some(S=>S!==m&&S.rail===m.rail))throw Error(`U38 ${m.id}: zero gap on ${v.id}; check fit and tool access`);let{M5:A,M8:u,n:M}=m.seat,T=[...d,...h.filter(S=>S.id!==m.id)];for(let S of u)y(S,v.axis,M[v.axis],"M8",13,29,6.5);y(A,2,-1,"M5",10,20,4.25)}}function ki(i){let t=Ue(i),{bars:e,joints:n,boards:s,plates:r,supports:o,attachments:a}=t,c=[];function l(u,M,T){let y=Yt.map(w=>Math.min(M[w],T[w])),S=Yt.map(w=>Math.max(M[w],T[w]));c.push({id:u,lo:y,hi:S})}let f=new Map;function d(u,M,T,y){let S=f.get(M)??[];S.push({id:u.id,mm:T,half:y,slide:u.entry==="slide"}),f.set(M,S)}let h=new Map;function p(u,M,T,...y){h.set(u,{id:u,text:M,add:T,after:y,provisional:!0})}for(let u of e)p(u.id+":seat",`${n.some(M=>M.seat&&M.rail===u.id)?"Stage on bench":"Place"} ${u.id} (${u.width} square \xD7 ${u.length} mm)`,[u.id]);let m=(u,M)=>h.get(M).after.push(u);for(let u of n){let M=e.find(P=>P.id===u.rail),T=e.find(P=>P.id===u.post),y=ue[u.recipe],S=y.consumes.map(P=>u.id+":"+P),w=[M.id+":seat",T.id+":seat"],E=u.id+":insert",_=u.id+":lock",b=u.entry==="slide",B=$n(u,M,T);d(u,`${M.id}:${T.axis}:${u.side}`,B.railFix()[M.axis],u.seat?2.85:0);for(let P of u.seat?.M8??[B.postFix()])d(u,`${T.id}:${M.axis}:${u.start?1:-1}`,P[T.axis],u.seat?10:0);let R=P=>Number(P.toFixed(5)),L=u.seat;if(p(E,L?`${u.id} \xB7 U38: ${T.id} from top, slide M8s rib out to ${R(L.M8[1][2]-T.at[2])} then ${R(L.M8[0][2]-T.at[2])} mm from bottom. Hold with stops. End-feed M5 hammer crossways, boss down, from high end of ${M.id} to ${R(L.M5[M.axis]-M.at[M.axis])} mm from low end.`:`${u.id}: ${y.entry[u.entry]} on ${M.id} and ${T.id}`,L?ue[xe].preload.map(P=>u.id+":"+P.role):S.slice(1,3),...b?[]:w),b)for(let P of[M,T]){m(E,P.id+":seat");for(let k of e){let Q=P.axis;k!==P&&(Math.abs(re(k,Q)-P.at[Q])<1e-7||Math.abs(k.at[Q]-re(P,Q))<1e-7)&&Yt.every(j=>j===Q||re(k,j)>P.at[j]&&k.at[j]<re(P,j))&&m(E,k.id+":seat")}}if(L){p(u.id+":mount",`${u.id}: brace ${T.id}; start both M8s loose on U38, remove stops`,[S[0],S[6],S[4]],E,...w);let P=M.id+":lower";h.has(P)||p(P,`Lower preloaded ${M.id} onto its seats without force; keep supported`,[],M.id+":seat"),m(u.id+":mount",P),p(u.id+":loose",`${u.id}: start M5 from below in the covered hole only; allow slide and yaw`,[S[3]],P),p(_,`${u.id}: alternate M8s then tighten M5 to approved schedule only; recheck and mark. ${Qe}`,[],"square");continue}for(let[P,k]of B.webs)l(u.id,P,k);let G=u.recipe==="mixed"?`Al offset ${B.hand}: M5 into rail, M8 into post`:`${u.recipe} corner`;p(u.id+":loose",`${u.id}: loosely fit ${G} on ${M.id} / ${T.id}`,[S[0],...S.slice(3)],E,...w),p(_,`${u.id}: tighten with hex key; verify both approaches`,[],"square");for(let P of e.filter(B.blocked))m(_,P.id+":seat")}for(let[u,M]of f){if(!M.some(y=>y.half))continue;M.sort((y,S)=>y.mm-S.mm);let T;for(let[y,S]of M.entries()){let w=M[y-1];if(w&&w.mm+w.half>S.mm-S.half+1e-7)throw Error(`U38 ${w.id} / ${S.id}: nuts overlap in ${u}`);S.slide&&(T&&T!==S.id&&m(T+":insert",S.id+":insert"),T=S.id)}}if(n.some(u=>u.seat)){let u=y=>e.find(S=>S.id===y.rail).at[2],M=n.filter(y=>e.some(S=>S.id===y.post&&S.axis===2)),T=[...new Set(M.map(u))].sort((y,S)=>y-S);for(let[y,S]of T.entries())if(y){let w=M.filter(E=>u(E)===T[y-1]);for(let E of M.filter(_=>u(_)===S))for(let _ of w)m(_.id+":loose",E.id+(E.seat?":mount":":loose"))}}n.length&&p("square","Square the loose frame; compare diagonals",[],...n.map(u=>u.id+":loose"));for(let u of r){let{width:M,length:T,thickness:y}=Se.shoe.dim,[S,w,E]=u.at;l(u.id,u.at,[S+M,w+T,E+y]),p(u.id+":plate",`Stage plate ${u.id}`,[u.id])}for(let u of a)p(u.id+":attach",`${u.id}: ${vs.attach.entry} on ${u.host}`,[u.id,u.id+":bolt"],u.host+":plate");for(let u of o)p(u.id+":support",`${u.host}: ${vs.support.entry} (${u.height} mm)`,[u.id],...n.filter(M=>M.entry==="slide"&&[M.post,M.rail].includes(u.host)).map(M=>M.id+":insert")),m(u.id+":support",u.host+":seat");for(let u of s)p(u.id+":panel",`Lay ${u.id}, ${u.size.join(" \xD7 ")} mm`,[u.id],...e.map(M=>M.id+":seat"),...n.map(M=>M.id+":lock"));vc(t,c);let v=new Map;for(let u of n)if(u.seat){let M=v.get(u.rail)??[];M.push(u.id),v.set(u.rail,M)}let A=[];for(;h.size;){let u=[...h.values()].filter(y=>y.after.every(S=>!h.has(S))),M=u.find(y=>y.id.endsWith(":insert")&&!y.after.some(S=>S.endsWith(":seat"))),T=M?[M]:u.filter(y=>!y.id.endsWith(":mount"));if(!M)for(let[y,S]of v){let w=S.map(_=>_+":mount");if(!w.every(_=>u.some(b=>b.id===_)))continue;let E=[...w,y+":lower",...S.map(_=>_+":loose")];T.push(...E.map(_=>h.get(_))),v.delete(y)}if(!T.length){let y=[...h.values()].flatMap(S=>S.after.filter(w=>h.has(w)&&w.endsWith(":lock")&&S.id.endsWith(":seat")).map(w=>`${w} requires key access before ${S.id}`));throw Error("no assembly order: "+(y.length?y.join("; "):[...h.keys()].join(", ")))}for(let y of T){if(y.after.some(S=>h.has(S)))throw Error("missing prerequisite for "+y.id);h.delete(y.id),A.push(y)}}for(let[u,M]of c.entries())for(let T of c.slice(u+1))if(M.id!==T.id&&Yt.every(y=>Math.min(M.hi[y],T.hi[y])-Math.max(M.lo[y],T.lo[y])>1e-7))throw Error(`hardware overlap: ${M.id} / ${T.id}`);return A}var Ra=2e3;function _r(i){let{bars:t,kerf:e}=Ue(i),n=[],s=vi(Ra),r=vi(e),o=[],a=t.map(l=>({...l,ticks:vi(l.length)}));a.sort((l,f)=>f.width-l.width||f.ticks-l.ticks);for(let{width:l,length:f,id:d,axis:h,ticks:p}of a){Nt(p<=s,`${h===2?"post":"bar"} longer than stock: ${d}, ${f} > ${Ra} mm`);let m=o.find(u=>u.width===l&&u.length===f);m?m.count++:o.push({width:l,length:f,count:1,provisional:!0});let v=n.find(u=>u.width===l&&u.offcut>=p);v||(v={width:l,pieces:[],offcut:s,sawdust:0,provisional:!0},n.push(v)),v.pieces.push({id:d,length:f}),v.offcut-=p;let A=Math.min(r,v.offcut);v.sawdust+=A,v.offcut-=A}let c=n.map(l=>({...l,offcut:l.offcut/10,sawdust:l.sawdust/10}));return{cuts:o,stock:c,stockLength:Ra,kerf:e,provisional:!0}}var ku=new Set(xc);function zu(i){let t=[];for(let{kind:e,group:n}of i){let s=t.find(r=>r.group===n&&r.kind===e);s?s.count++:t.push({kind:e,group:n,count:1,provisional:!0,...ku.has(e)?{status:Qe}:{}})}return t}function Mc(i){let t=_r(i),e=ki(i),n=Ue(i),s=[],r=h=>n.bars.find(p=>p.id===h);function o(h,p,m,v,A="hardware"){s.push({id:h,kind:p,centre:m,size:v,group:A,provisional:!0})}let a=(h,p)=>Yt.map(m=>h[m]+p[m]/2);for(let h of n.bars)o(h.id,`${h.width}x${h.width}`,a(h.at,pn(h)),pn(h),"bar");for(let h of n.boards)o(h.id,"birch ply "+h.size.join("x"),a(h.at,h.size),h.size,"board");for(let h of n.supports){let p=r(h.host),[m,v,A]=p.at;o(h.id,"foot assembly?",[m+p.width/2,v+p.width/2,A-h.height/2],[p.width,p.width,h.height])}for(let h of n.joints){if(h.seat){for(let w of gr(h.id,h.seat))o(w.id,w.kind,w.centre,w.size);continue}let{shift:p,railFix:m,postFix:v,hand:A}=$n(h,r(h.rail),r(h.post)),[u,M,T,y,S]=ue[h.recipe].consumes.map(w=>h.id+":"+w);if(h.recipe==="mixed"){let[w,E,_,b,B]=ue.mixed.budget,{web:R}=ue.mixed.angle;o(u,`${w} ${A}?`,p(5,5),[10,10,10]),o(M,E,m(-3),[4,4,4]),o(T,_,v(-7),[6,6,6]),o(y,b,m(R+Se["bolt-s"].dim.head_height/2),[5,5,5]),o(S,B,v(R+Se["bolt-l"].dim.head_height/2),[8,8,8]);continue}o(u,h.recipe+" corner?",p(6,6),[10,10,10]),o(M,"nut?",m(-2),[4,4,4]),o(T,"nut?",v(-2),[4,4,4]),o(y,"screw?",m(4),[5,5,5]),o(S,"screw?",v(4),[5,5,5])}let{width:c,length:l,thickness:f}=Se.shoe.dim;for(let h of n.plates)o(h.id,"shoe",a(h.at,[c,l,f]),[c,l,f]);for(let h of n.attachments){let[p,m,v]=n.plates.find(u=>u.id===h.host).at,A=Se.castor.dim.mount_height;o(h.id,"castor",[p+c/2,m+l/2,v-A/2],[75,75,A]),o(h.id+":bolt","M12 bolt?",[p+c/2,m+l/2,v],[12,12,12])}let d=zu(s);return{...t,members:n.bars.map(h=>({...h,provisional:!0})),steps:e,items:s,bom:d,hardware:d.filter(h=>h.group==="hardware"),boards:s.filter(h=>h.group==="board"),joints:n.joints,recipes:ue,mounts:vs,status:"PROVISIONAL: layout envelopes and hardware symbols only; not cleared for fabrication"+(n.joints.some(h=>h.seat)?"; "+Qe:"")}}var Mi=(i,t)=>`${i} ${t}${i===1?"":"s"}`,Sc=i=>i.map(t=>`<tr><td>${t.kind}</td><td>${t.count}</td></tr>`).join(""),Ia="<small>Provisional</small>";function wc(i){return`<h2>Hardware ${Ia}</h2>
    <p>${i.joints.some(t=>t.seat)?"U38 \xB7 "+Qe:"Check fits and fasteners before ordering."}</p>
    ${i.hardware.length?`<table><thead><tr><th>Item</th><th>Qty</th></tr></thead><tbody>${Sc(i.hardware)}</tbody></table>`:"<p>No hardware</p>"}
    ${i.boards.length?`<h3>Panels (mm)</h3><table>${Sc(i.bom.filter(t=>t.group==="board"))}</table>`:""}`}function bc(i){return`<h2>Assembly order ${Ia}</h2>
    <p>${i.length} actions \xB7 Check access with the actual tools.</p>
    <ol>${i.map(t=>`<li>${t.text}</li>`).join("")}</ol>`}function Ec(i){return`<h2>Cut list ${Ia}</h2>
    <p>${Mi(i.cuts.reduce((t,e)=>t+e.count,0),"cut")} \xB7 ${Mi(i.stock.length,"stock length")}</p>
    <form class="kerf"><label>Kerf (mm)<input id="kerf" type="number" required min="0" step="0.1" value="${i.kerf}"></label><button disabled>Set kerf</button></form>
    <table><thead><tr><th>Profile</th><th>Cut (mm)</th><th>Qty</th></tr></thead><tbody>${i.cuts.map(t=>`<tr><td>${t.width} \xD7 ${t.width}</td><td>${t.length}</td><td>${t.count}</td></tr>`).join("")}</tbody></table>
    <h3>Stock \xB7 ${i.stock.length} \xD7 ${i.stockLength} mm</h3>
    ${i.stock.map((t,e)=>`<section class="stick"><div><strong>${e+1} \xB7 ${t.width} \xD7 ${t.width}</strong> <span>${t.offcut} mm left</span></div>
    <div class="strip">${t.pieces.map(n=>`<i style="width:${n.length/i.stockLength*100}%"></i>`).join("")}</div>
    ${t.pieces.map(n=>`${n.id} (${n.length})`).join(" + ")}<p>${t.sawdust} mm saw loss</p></section>`).join("")}`}var di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},eh=0,ul=1,nh=2;var $s=1,ih=2,ds=3,pi=0,We=1,Fn=2,Un=0,fs=1,dl=2,fl=3,pl=4,sh=5;var Di=100,rh=101,oh=102,ah=103,lh=104,ch=200,hh=201,uh=202,dh=203,Al=204,ml=205,fh=206,ph=207,Ah=208,mh=209,gh=210,_h=211,xh=212,yh=213,vh=214,Xr=0,Qr=1,Yr=2,es=3,jr=4,qr=5,Zr=6,Jr=7,Eo=0,Mh=1,Sh=2,Mn=0,gl=1,_l=2,xl=3,yl=4,vl=5,Ml=6,Sl=7;var wl=300,Ai=301,Ri=302,Co=303,To=304,tr=306,Kr=1e3,Rn=1001,$r=1002,Pe=1003,wh=1004;var er=1005;var Re=1006,Po=1007;var mi=1008;var Ze=1009,bl=1010,El=1011,ps=1012,Bo=1013,Sn=1014,wn=1015,bn=1016,Do=1017,Ro=1018,As=1020,Cl=35902,Tl=35899,Pl=1021,Bl=1022,hn=1023,In=1026,gi=1027,Dl=1028,Io=1029,_i=1030,Fo=1031;var Uo=1033,nr=33776,ir=33777,sr=33778,rr=33779,Lo=35840,Oo=35841,No=35842,ko=35843,zo=36196,Vo=37492,Go=37496,Ho=37488,Wo=37489,or=37490,Xo=37491,Qo=37808,Yo=37809,jo=37810,qo=37811,Zo=37812,Jo=37813,Ko=37814,$o=37815,ta=37816,ea=37817,na=37818,ia=37819,sa=37820,ra=37821,oa=36492,aa=36494,la=36495,ca=36283,ha=36284,ar=36285,ua=36286;var Bs=2300,to=2301,Hr=2302,il=2303,sl=2400,rl=2401,ol=2402;var bh=3200;var da=0,Eh=1,qn="",tn="srgb",Ds="srgb-linear",Rs="linear",Kt="srgb";var Wr=7680;var Ch=519,Th=512,Ph=513,Bh=514,fa=515,Dh=516,Rh=517,pa=518,Ih=519,Rl=35044;var Il="300 es",xn=2e3,ns=2001;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fh(){let i=Is("canvas");return i.style.display="block",i}var Cc={},is=null;function Fs(...i){let t="THREE."+i.shift();is?is("log",t,...i):console.log(t,...i)}function Uh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=Uh(i);let t="THREE."+i.shift();if(is)is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ft(...i){i=Uh(i);let t="THREE."+i.shift();if(is)is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ci(...i){let t=i.join(" ");t in Cc||(Cc[t]=!0,Pt(...i))}function Lh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Oh={[Xr]:Qr,[Yr]:Zr,[jr]:Jr,[es]:qr,[Qr]:Xr,[Zr]:Yr,[Jr]:jr,[qr]:es},yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tc=1234567,$i=Math.PI/180,ss=180/Math.PI;function Xn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function Fl(i,t){return(i%t+t)%t}function Hu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function Xu(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function Qu(i,t=1){return t-Math.abs(Fl(i,t*2)-t)}function Yu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zu(i,t){return i+Math.random()*(t-i)}function Ju(i){return i*(.5-Math.random())}function Ku(i){i!==void 0&&(Tc=i);let t=Tc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $u(i){return i*$i}function td(i){return i*ss}function ed(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function nd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),f=o((t+n)/2),d=r((t-n)/2),h=o((t-n)/2),p=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*f,c*d,c*h,a*l);break;case"YZY":i.set(c*h,a*f,c*d,a*l);break;case"ZXZ":i.set(c*d,c*h,a*f,a*l);break;case"XZX":i.set(a*f,c*m,c*p,a*l);break;case"YXY":i.set(c*p,a*f,c*m,a*l);break;case"ZYZ":i.set(c*m,c*p,a*f,a*l);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Ul={DEG2RAD:$i,RAD2DEG:ss,generateUUID:Xn,clamp:Wt,euclideanModulo:Fl,mapLinear:Hu,inverseLerp:Wu,lerp:Ps,damp:Xu,pingpong:Qu,smoothstep:Yu,smootherstep:ju,randInt:qu,randFloat:Zu,randFloatSpread:Ju,seededRandom:Ku,degToRad:$u,radToDeg:td,isPowerOfTwo:ed,ceilPowerOfTwo:nd,floorPowerOfTwo:id,setQuaternionFromProperEuler:sd,normalize:ee,denormalize:_n},Dt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],h=r[o+0],p=r[o+1],m=r[o+2],v=r[o+3];if(d!==v||c!==h||l!==p||f!==m){let A=c*h+l*p+f*m+d*v;A<0&&(h=-h,p=-p,m=-m,v=-v,A=-A);let u=1-a;if(A<.9995){let M=Math.acos(A),T=Math.sin(M);u=Math.sin(u*M)/T,a=Math.sin(a*M)/T,c=c*u+h*a,l=l*u+p*a,f=f*u+m*a,d=d*u+v*a}else{c=c*u+h*a,l=l*u+p*a,f=f*u+m*a,d=d*u+v*a;let M=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=M,l*=M,f*=M,d*=M}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=r[o],h=r[o+1],p=r[o+2],m=r[o+3];return t[e]=a*m+f*d+c*p-l*h,t[e+1]=c*m+f*h+l*d-a*p,t[e+2]=l*m+f*p+a*h-c*d,t[e+3]=f*m-a*d-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),d=a(r/2),h=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=h*f*d+l*p*m,this._y=l*p*d-h*f*m,this._z=l*f*m+h*p*d,this._w=l*f*d-h*p*m;break;case"YXZ":this._x=h*f*d+l*p*m,this._y=l*p*d-h*f*m,this._z=l*f*m-h*p*d,this._w=l*f*d+h*p*m;break;case"ZXY":this._x=h*f*d-l*p*m,this._y=l*p*d+h*f*m,this._z=l*f*m+h*p*d,this._w=l*f*d-h*p*m;break;case"ZYX":this._x=h*f*d-l*p*m,this._y=l*p*d+h*f*m,this._z=l*f*m-h*p*d,this._w=l*f*d+h*p*m;break;case"YZX":this._x=h*f*d+l*p*m,this._y=l*p*d+h*f*m,this._z=l*f*m-h*p*d,this._w=l*f*d-h*p*m;break;case"XZY":this._x=h*f*d-l*p*m,this._y=l*p*d-h*f*m,this._z=l*f*m+h*p*d,this._w=l*f*d+h*p*m;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],d=e[10],h=n+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(f-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),f=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*f,this.y=n+c*f+a*l-r*d,this.z=s+c*d+r*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new U,Pc=new sn,Ot=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],d=n[7],h=n[2],p=n[5],m=n[8],v=s[0],A=s[3],u=s[6],M=s[1],T=s[4],y=s[7],S=s[2],w=s[5],E=s[8];return r[0]=o*v+a*M+c*S,r[3]=o*A+a*T+c*w,r[6]=o*u+a*y+c*E,r[1]=l*v+f*M+d*S,r[4]=l*A+f*T+d*w,r[7]=l*u+f*y+d*E,r[2]=h*v+p*M+m*S,r[5]=h*A+p*T+m*w,r[8]=h*u+p*y+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=f*o-a*l,h=a*c-f*r,p=l*r-o*c,m=e*d+n*h+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=d*v,t[1]=(s*l-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ua=new Ot,Bc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?Rs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ci("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ci("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:t,whitePoint:n,transfer:Rs,toXYZ:Bc,fromXYZ:Dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:Bc,fromXYZ:Dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var jt=rd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zi,eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zi===void 0&&(zi=Is("canvas")),zi.width=t.width,zi.height=t.height;let s=zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},od=0,rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(La(s[o].image)):r.push(La(s[o]))}else r=La(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function La(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var ad=0,Oa=new U,je=class i extends yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Re,o=mi,a=hn,c=Ze,l=i.DEFAULT_ANISOTROPY,f=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Xn(),this.name="",this.source=new rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Kr:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case $r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Kr:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case $r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=wl;je.DEFAULT_ANISOTROPY=1;var Ae=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],f=c[4],d=c[8],h=c[1],p=c[5],m=c[9],v=c[2],A=c[6],u=c[10];if(Math.abs(f-h)<.01&&Math.abs(d-v)<.01&&Math.abs(m-A)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+v)<.1&&Math.abs(m+A)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,y=(p+1)/2,S=(u+1)/2,w=(f+h)/4,E=(d+v)/4,_=(m+A)/4;return T>y&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=E/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=E/r,s=_/r),this.set(n,s,r,e),this}let M=Math.sqrt((A-m)*(A-m)+(d-v)*(d-v)+(h-f)*(h-f));return Math.abs(M)<.001&&(M=1),this.x=(A-m)/M,this.y=(d-v)/M,this.z=(h-f)/M,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new je(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends no{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Us=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fe=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,f,d,h,p,m,v,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,f,d,h,p,m,v,A)}set(t,e,n,s,r,o,a,c,l,f,d,h,p,m,v,A){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=f,u[10]=d,u[14]=h,u[3]=p,u[7]=m,u[11]=v,u[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),o=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=o*f,p=o*d,m=a*f,v=a*d;e[0]=c*f,e[4]=-c*d,e[8]=l,e[1]=p+m*l,e[5]=h-v*l,e[9]=-a*c,e[2]=v-h*l,e[6]=m+p*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*f,p=c*d,m=l*f,v=l*d;e[0]=h+v*a,e[4]=m*a-p,e[8]=o*l,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=p*a-m,e[6]=v+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*f,p=c*d,m=l*f,v=l*d;e[0]=h-v*a,e[4]=-o*d,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*f,e[9]=v-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*f,p=o*d,m=a*f,v=a*d;e[0]=c*f,e[4]=m*l-p,e[8]=h*l+v,e[1]=c*d,e[5]=v*l+h,e[9]=p*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,p=o*l,m=a*c,v=a*l;e[0]=c*f,e[4]=v-h*d,e[8]=m*d+p,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=p*d+m,e[10]=h-v*d}else if(t.order==="XZY"){let h=o*c,p=o*l,m=a*c,v=a*l;e[0]=c*f,e[4]=-d,e[8]=l*f,e[1]=h*d+v,e[5]=o*f,e[9]=p*d-m,e[2]=m*d-p,e[6]=a*f,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,cd)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),ti.crossVectors(n,Ke),ti.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),ti.crossVectors(n,Ke)),ti.normalize(),xr.crossVectors(Ke,ti),s[0]=ti.x,s[4]=xr.x,s[8]=Ke.x,s[1]=ti.y,s[5]=xr.y,s[9]=Ke.y,s[2]=ti.z,s[6]=xr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],d=n[5],h=n[9],p=n[13],m=n[2],v=n[6],A=n[10],u=n[14],M=n[3],T=n[7],y=n[11],S=n[15],w=s[0],E=s[4],_=s[8],b=s[12],B=s[1],R=s[5],L=s[9],G=s[13],P=s[2],k=s[6],Q=s[10],j=s[14],et=s[3],N=s[7],Y=s[11],q=s[15];return r[0]=o*w+a*B+c*P+l*et,r[4]=o*E+a*R+c*k+l*N,r[8]=o*_+a*L+c*Q+l*Y,r[12]=o*b+a*G+c*j+l*q,r[1]=f*w+d*B+h*P+p*et,r[5]=f*E+d*R+h*k+p*N,r[9]=f*_+d*L+h*Q+p*Y,r[13]=f*b+d*G+h*j+p*q,r[2]=m*w+v*B+A*P+u*et,r[6]=m*E+v*R+A*k+u*N,r[10]=m*_+v*L+A*Q+u*Y,r[14]=m*b+v*G+A*j+u*q,r[3]=M*w+T*B+y*P+S*et,r[7]=M*E+T*R+y*k+S*N,r[11]=M*_+T*L+y*Q+S*Y,r[15]=M*b+T*G+y*j+S*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],d=t[6],h=t[10],p=t[14],m=t[3],v=t[7],A=t[11],u=t[15],M=c*p-l*h,T=a*p-l*d,y=a*h-c*d,S=o*p-l*f,w=o*h-c*f,E=o*d-a*f;return e*(v*M-A*T+u*y)-n*(m*M-A*S+u*w)+s*(m*T-v*S+u*E)-r*(m*y-v*w+A*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],f=t[10];return e*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],d=t[9],h=t[10],p=t[11],m=t[12],v=t[13],A=t[14],u=t[15],M=e*a-n*o,T=e*c-s*o,y=e*l-r*o,S=n*c-s*a,w=n*l-r*a,E=s*l-r*c,_=f*v-d*m,b=f*A-h*m,B=f*u-p*m,R=d*A-h*v,L=d*u-p*v,G=h*u-p*A,P=M*G-T*L+y*R+S*B-w*b+E*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/P;return t[0]=(a*G-c*L+l*R)*k,t[1]=(s*L-n*G-r*R)*k,t[2]=(v*E-A*w+u*S)*k,t[3]=(h*w-d*E-p*S)*k,t[4]=(c*B-o*G-l*b)*k,t[5]=(e*G-s*B+r*b)*k,t[6]=(A*y-m*E-u*T)*k,t[7]=(f*E-h*y+p*T)*k,t[8]=(o*L-a*B+l*_)*k,t[9]=(n*B-e*L-r*_)*k,t[10]=(m*w-v*y+u*M)*k,t[11]=(d*y-f*w-p*M)*k,t[12]=(a*b-o*R-c*_)*k,t[13]=(e*R-n*b+s*_)*k,t[14]=(v*T-m*S-A*M)*k,t[15]=(f*S-d*T+h*M)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,f=o+o,d=a+a,h=r*l,p=r*f,m=r*d,v=o*f,A=o*d,u=a*d,M=c*l,T=c*f,y=c*d,S=n.x,w=n.y,E=n.z;return s[0]=(1-(v+u))*S,s[1]=(p+y)*S,s[2]=(m-T)*S,s[3]=0,s[4]=(p-y)*w,s[5]=(1-(h+u))*w,s[6]=(A+M)*w,s[7]=0,s[8]=(m+T)*E,s[9]=(A-M)*E,s[10]=(1-(h+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Vi.set(s[0],s[1],s[2]).length(),a=Vi.set(s[4],s[5],s[6]).length(),c=Vi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),An.copy(this);let l=1/o,f=1/a,d=1/c;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,e.setFromRotationMatrix(An),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=xn,c=!1){let l=this.elements,f=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===xn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ns)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xn,c=!1){let l=this.elements,f=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===xn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===ns)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vi=new U,An=new fe,ld=new U(0,0,0),cd=new U(1,1,1),ti=new U,xr=new U,Ke=new U,Rc=new fe,Ic=new sn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hd=0,Fc=new U,Gi=new sn,Nn=new fe,yr=new U,ws=new U,ud=new U,dd=new sn,Uc=new U(1,0,0),Lc=new U(0,1,0),Oc=new U(0,0,1),Nc={type:"added"},fd={type:"removed"},Hi={type:"childadded",child:null},Na={type:"childremoved",child:null},Ne=class i extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Yn,n=new sn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Ot}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(Uc,t)}rotateY(t){return this.rotateOnAxis(Lc,t)}rotateZ(t){return this.rotateOnAxis(Oc,t)}translateOnAxis(t,e){return Fc.copy(t).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uc,t)}translateY(t){return this.translateOnAxis(Lc,t)}translateZ(t){return this.translateOnAxis(Oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ws,yr,this.up):Nn.lookAt(yr,ws,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),Na.child=t,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),d=o(t.shapes),h=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ne.DEFAULT_UP=new U(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},pd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let A=e.getJointPose(v,n),u=this._getHandJoint(l,v);A!==null&&(u.matrix.fromArray(A.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=A.radius),u.visible=A!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=f.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&h>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},vr={h:0,s:0,l:0};function ka(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Fl(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ka(o,r,t+1/3),this.g=ka(o,r,t),this.b=ka(o,r,t-1/3)}return jt.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=Nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return jt.workingToColorSpace(Oe.copy(this),t),Math.round(Wt(Oe.r*255,0,255))*65536+Math.round(Wt(Oe.g*255,0,255))*256+Math.round(Wt(Oe.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.workingToColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=f<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=jt.workingColorSpace){return jt.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=tn){jt.workingToColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(vr);let n=Ps(ei.h,vr.h,e),s=Ps(ei.s,vr.s,e),r=Ps(ei.l,vr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new Ht;Ht.NAMES=Nh;var Ls=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mn=new U,kn=new U,za=new U,zn=new U,Wi=new U,Xi=new U,kc=new U,Va=new U,Ga=new U,Ha=new U,Wa=new Ae,Xa=new Ae,Qa=new Ae,Hn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),kn.subVectors(n,e),za.subVectors(t,e);let o=mn.dot(mn),a=mn.dot(kn),c=mn.dot(za),l=kn.dot(kn),f=kn.dot(za),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(l*c-a*f)*h,m=(o*f-a*c)*h;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wa.setScalar(0),Xa.setScalar(0),Qa.setScalar(0),Wa.fromBufferAttribute(t,e),Xa.fromBufferAttribute(t,n),Qa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wa,r.x),o.addScaledVector(Xa,r.y),o.addScaledVector(Qa,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),kn.subVectors(t,e),mn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),mn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Wi.subVectors(s,n),Xi.subVectors(r,n),Va.subVectors(t,n);let c=Wi.dot(Va),l=Xi.dot(Va);if(c<=0&&l<=0)return e.copy(n);Ga.subVectors(t,s);let f=Wi.dot(Ga),d=Xi.dot(Ga);if(f>=0&&d<=f)return e.copy(s);let h=c*d-f*l;if(h<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(Wi,o);Ha.subVectors(t,r);let p=Wi.dot(Ha),m=Xi.dot(Ha);if(m>=0&&p<=m)return e.copy(r);let v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Xi,a);let A=f*m-p*d;if(A<=0&&d-f>=0&&p-m>=0)return kc.subVectors(r,s),a=(d-f)/(d-f+(p-m)),e.copy(s).addScaledVector(kc,a);let u=1/(A+v+h);return o=v*u,a=h*u,e.copy(n).addScaledVector(Wi,o).addScaledVector(Xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),Sr.subVectors(this.max,bs),Qi.subVectors(t.a,bs),Yi.subVectors(t.b,bs),ji.subVectors(t.c,bs),ni.subVectors(Yi,Qi),ii.subVectors(ji,Yi),Si.subVectors(Qi,ji);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Si.z,Si.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Si.z,0,-Si.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Si.y,Si.x,0];return!Ya(e,Qi,Yi,ji,Sr)||(e=[1,0,0,0,1,0,0,0,1],!Ya(e,Qi,Yi,ji,Sr))?!1:(wr.crossVectors(ni,ii),e=[wr.x,wr.y,wr.z],Ya(e,Qi,Yi,ji,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new U,new U,new U,new U,new U,new U,new U,new U],gn=new U,Mr=new vn,Qi=new U,Yi=new U,ji=new U,ni=new U,ii=new U,Si=new U,bs=new U,Sr=new U,wr=new U,wi=new U;function Ya(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wi.fromArray(i,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=t.dot(wi),l=e.dot(wi),f=n.dot(wi);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var Me=new U,br=new Dt,Ad=0,nn=class extends yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Os=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ns=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var De=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},md=new vn,Es=new U,ja=new U,Ti=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);let e=Es.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(ja)),this.expandByPoint(Es.copy(t.center).sub(ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gd=0,cn=new fe,qa=new Ne,qi=new U,$e=new vn,Cs=new vn,Te=new U,Ge=class i extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?Ns:Os)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors($e.min,Cs.min),$e.expandByPoint(Te),Te.addVectors($e.max,Cs.max),$e.expandByPoint(Te)):($e.expandByPoint(Cs.min),$e.expandByPoint(Cs.max))}$e.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)Te.fromBufferAttribute(a,l),c&&(qi.fromBufferAttribute(t,l),Te.add(qi)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let _=0;_<n.count;_++)a[_]=new U,c[_]=new U;let l=new U,f=new U,d=new U,h=new Dt,p=new Dt,m=new Dt,v=new U,A=new U;function u(_,b,B){l.fromBufferAttribute(n,_),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,B),h.fromBufferAttribute(r,_),p.fromBufferAttribute(r,b),m.fromBufferAttribute(r,B),f.sub(l),d.sub(l),p.sub(h),m.sub(h);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(v.copy(f).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(R),A.copy(d).multiplyScalar(p.x).addScaledVector(f,-m.x).multiplyScalar(R),a[_].add(v),a[b].add(v),a[B].add(v),c[_].add(A),c[b].add(A),c[B].add(A))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,b=M.length;_<b;++_){let B=M[_],R=B.start,L=B.count;for(let G=R,P=R+L;G<P;G+=3)u(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let T=new U,y=new U,S=new U,w=new U;function E(_){S.fromBufferAttribute(s,_),w.copy(S);let b=a[_];T.copy(b),T.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(w,b);let R=y.dot(c[_])<0?-1:1;o.setXYZW(_,T.x,T.y,T.z,R)}for(let _=0,b=M.length;_<b;++_){let B=M[_],R=B.start,L=B.count;for(let G=R,P=R+L;G<P;G+=3)E(t.getX(G+0)),E(t.getX(G+1)),E(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,f=new U,d=new U;if(t)for(let h=0,p=t.count;h<p;h+=3){let m=t.getX(h+0),v=t.getX(h+1),A=t.getX(h+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,A),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,A),a.add(f),c.add(f),l.add(f),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(A,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,c){let l=a.array,f=a.itemSize,d=a.normalized,h=new l.constructor(c.length*f),p=0,m=0;for(let v=0,A=c.length;v<A;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*f;for(let u=0;u<f;u++)h[m++]=l[p++]}return new nn(h,f,d)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let f=0,d=l.length;f<d;f++){let h=l[f],p=t(h,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];f.push(p.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],d=r[l];for(let h=0,p=d.length;h<p;h++)f.push(d[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,f=o.length;l<f;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},Ve=new U,ls=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Fs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Fs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Za=new U,_d=new U,xd=new Ot,en=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Za.subVectors(n,e).cross(_d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xd.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yd=0,jn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=fs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=ml,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wr,this.stencilZFail=Wr,this.stencilZPass=Wr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new en().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gn=new U,Ja=new U,Er=new U,Cr=new U,ri=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ja.copy(t).add(e).multiplyScalar(.5),Er.copy(e).sub(t).normalize(),Cr.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Er),a=Cr.dot(this.direction),c=-Cr.dot(Er),l=Cr.lengthSq(),f=Math.abs(1-o*o),d,h,p,m;if(f>0)if(d=o*c-a,h=o*a-c,m=r*f,d>=0)if(h>=-m)if(h<=m){let v=1/f;d*=v,h*=v,p=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ja).addScaledVector(Er,h),p}intersectSphere(t,e){if(t.radius<0)return null;Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,d=t.x-o.x,h=t.y-o.y,p=t.z-o.z,m=e.x-o.x,v=e.y-o.y,A=e.z-o.z,u=n.x-o.x,M=n.y-o.y,T=n.z-o.z,y=Math.abs(c),S=Math.abs(l),w=Math.abs(f),E,_,b,B,R,L,G,P,k,Q,j,et;if(y>=S&&y>=w?(b=c,L=d,k=m,et=u,c>=0?(E=l,_=f,B=h,R=p,G=v,P=A,Q=M,j=T):(E=f,_=l,B=p,R=h,G=A,P=v,Q=T,j=M)):S>=w?(b=l,L=h,k=v,et=M,l>=0?(E=f,_=c,B=p,R=d,G=A,P=m,Q=T,j=u):(E=c,_=f,B=d,R=p,G=m,P=A,Q=u,j=T)):(b=f,L=p,k=A,et=T,f>=0?(E=c,_=l,B=d,R=h,G=m,P=v,Q=u,j=M):(E=l,_=c,B=h,R=d,G=v,P=m,Q=M,j=u)),b===0)return null;let N=E/b,Y=_/b,q=1/b,_t=B-N*L,dt=R-Y*L,Ut=G-N*k,rt=P-Y*k,Rt=Q-N*et,W=j-Y*et,J=Rt*rt-W*Ut,at=_t*W-dt*Rt,St=Ut*dt-rt*_t;if(s){if(J<0||at<0||St<0)return null}else if((J<0||at<0||St<0)&&(J>0||at>0||St>0))return null;let it=J+at+St;if(it===0)return null;let It=q*(J*L+at*k+St*et);return(it>0?It<0:It>0)?null:this.at(It/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zc=new fe,bi=new ri,Tr=new Ti,Vc=new U,Pr=new U,Br=new U,Dr=new U,Ka=new U,Rr=new U,Gc=new U,Ir=new U,He=class extends Ne{constructor(t=new Ge,e=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=a[c],d=r[c];f!==0&&(Ka.fromBufferAttribute(d,t),o?Rr.addScaledVector(Ka,f):Rr.addScaledVector(Ka.sub(e),f))}e.add(Rr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(Tr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Tr,Vc)===null||bi.origin.distanceToSquared(Vc)>(t.far-t.near)**2))&&(zc.copy(r).invert(),bi.copy(t.ray).applyMatrix4(zc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let A=h[m],u=o[A.materialIndex],M=Math.max(A.start,p.start),T=Math.min(a.count,Math.min(A.start+A.count,p.start+p.count));for(let y=M,S=T;y<S;y+=3){let w=a.getX(y),E=a.getX(y+1),_=a.getX(y+2);s=Fr(this,u,t,n,l,f,d,w,E,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let A=m,u=v;A<u;A+=3){let M=a.getX(A),T=a.getX(A+1),y=a.getX(A+2);s=Fr(this,o,t,n,l,f,d,M,T,y),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=h.length;m<v;m++){let A=h[m],u=o[A.materialIndex],M=Math.max(A.start,p.start),T=Math.min(c.count,Math.min(A.start+A.count,p.start+p.count));for(let y=M,S=T;y<S;y+=3){let w=y,E=y+1,_=y+2;s=Fr(this,u,t,n,l,f,d,w,E,_),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=A.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let A=m,u=v;A<u;A+=3){let M=A,T=A+1,y=A+2;s=Fr(this,o,t,n,l,f,d,M,T,y),s&&(s.faceIndex=Math.floor(A/3),e.push(s))}}}};function vd(i,t,e,n,s,r,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===pi,a),c===null)return null;Ir.copy(a),Ir.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ir);return l<e.near||l>e.far?null:{distance:l,point:Ir.clone(),object:i}}function Fr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Pr),i.getVertexPosition(c,Br),i.getVertexPosition(l,Dr);let f=vd(i,t,e,n,Pr,Br,Dr,Gc);if(f){let d=new U;Hn.getBarycoord(Gc,Pr,Br,Dr,d),s&&(f.uv=Hn.getInterpolatedAttribute(s,a,c,l,d,new Dt)),r&&(f.uv1=Hn.getInterpolatedAttribute(r,a,c,l,d,new Dt)),o&&(f.normal=Hn.getInterpolatedAttribute(o,a,c,l,d,new U),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new U,materialIndex:0};Hn.getNormal(Pr,Br,Dr,h.normal),f.face=h,f.barycoord=d}return f}var so=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Pe,f=Pe,d,h){super(null,o,a,c,l,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=new Ti,Md=new Dt(.5,.5),Ur=new U,cs=class{constructor(t=new en,e=new en,n=new en,s=new en,r=new en,o=new en){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],d=r[5],h=r[6],p=r[7],m=r[8],v=r[9],A=r[10],u=r[11],M=r[12],T=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-o,p-f,u-m,S-M).normalize(),s[1].setComponents(l+o,p+f,u+m,S+M).normalize(),s[2].setComponents(l+a,p+d,u+v,S+T).normalize(),s[3].setComponents(l-a,p-d,u-v,S-T).normalize(),n)s[4].setComponents(c,h,A,y).normalize(),s[5].setComponents(l-c,p-h,u-A,S-y).normalize();else if(s[4].setComponents(l-c,p-h,u-A,S-y).normalize(),e===xn)s[5].setComponents(l+c,p+h,u+A,S+y).normalize();else if(e===ns)s[5].setComponents(c,h,A,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=Md.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ur.x=s.normal.x>0?t.max.x:t.min.x,Ur.y=s.normal.y>0?t.max.y:t.min.y,Ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bi=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ro=new U,oo=new U,Hc=new fe,Ts=new ri,Lr=new Ti,$a=new U,Wc=new U,ao=class extends Ne{constructor(t=new Ge,e=new Bi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ro.fromBufferAttribute(e,s-1),oo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ro.distanceTo(oo);t.setAttribute("lineDistance",new De(n,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;Hc.copy(s).invert(),Ts.copy(t.ray).applyMatrix4(Hc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let p=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=p,A=m-1;v<A;v+=l){let u=f.getX(v),M=f.getX(v+1),T=Or(this,t,Ts,c,u,M,v);T&&e.push(T)}if(this.isLineLoop){let v=f.getX(m-1),A=f.getX(p),u=Or(this,t,Ts,c,v,A,m-1);u&&e.push(u)}}else{let p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=p,A=m-1;v<A;v+=l){let u=Or(this,t,Ts,c,v,v+1,v);u&&e.push(u)}if(this.isLineLoop){let v=Or(this,t,Ts,c,m-1,p,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Or(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ro.fromBufferAttribute(a,s),oo.fromBufferAttribute(a,r),e.distanceSqToSegment(ro,oo,$a,Wc)>n)return;$a.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($a);if(!(l<t.near||l>t.far))return{distance:l,point:Wc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xc=new U,Qc=new U,hs=class extends ao{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xc.fromBufferAttribute(e,s),Qc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xc.distanceTo(Qc);t.setAttribute("lineDistance",new De(n,1))}else Pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zs=class extends je{constructor(t=[],e=Ai,n,s,r,o,a,c,l,f){super(t,e,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var oi=class extends je{constructor(t,e,n=Sn,s,r,o,a=Pe,c=Pe,l,f=In,d=1){if(f!==In&&f!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lo=class extends oi{constructor(t,e=Sn,n=Ai,s,r,o=Pe,a=Pe,c,l=In){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vs=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ai=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],f=[],d=[],h=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function m(v,A,u,M,T,y,S,w,E,_,b){let B=y/E,R=S/_,L=y/2,G=S/2,P=w/2,k=E+1,Q=_+1,j=0,et=0,N=new U;for(let Y=0;Y<Q;Y++){let q=Y*R-G;for(let _t=0;_t<k;_t++){let dt=_t*B-L;N[v]=dt*M,N[A]=q*T,N[u]=P,l.push(N.x,N.y,N.z),N[v]=0,N[A]=0,N[u]=w>0?1:-1,f.push(N.x,N.y,N.z),d.push(_t/E),d.push(1-Y/_),j+=1}}for(let Y=0;Y<_;Y++)for(let q=0;q<E;q++){let _t=h+q+k*Y,dt=h+q+k*(Y+1),Ut=h+(q+1)+k*(Y+1),rt=h+(q+1)+k*Y;c.push(_t,dt,rt),c.push(dt,Ut,rt),et+=6}a.addGroup(p,et,b),p+=et,h+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Nr=new U,kr=new U,tl=new U,zr=new Hn,Gs=class extends Ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos($i*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],f=["a","b","c"],d=new Array(3),h={},p=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:v,b:A,c:u}=zr;if(v.fromBufferAttribute(a,l[0]),A.fromBufferAttribute(a,l[1]),u.fromBufferAttribute(a,l[2]),zr.getNormal(tl),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(A.x*s)},${Math.round(A.y*s)},${Math.round(A.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let T=(M+1)%3,y=d[M],S=d[T],w=zr[f[M]],E=zr[f[T]],_=`${y}_${S}`,b=`${S}_${y}`;b in h&&h[b]?(tl.dot(h[b].normal)<=r&&(p.push(w.x,w.y,w.z),p.push(E.x,E.y,E.z)),h[b]=null):_ in h||(h[_]={index0:l[M],index1:l[T],normal:tl.clone()})}}for(let m in h)if(h[m]){let{index0:v,index1:A}=h[m];Nr.fromBufferAttribute(a,v),kr.fromBufferAttribute(a,A),p.push(Nr.x,Nr.y,Nr.z),p.push(kr.x,kr.y,kr.z)}this.setAttribute("position",new De(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var Hs=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,d=t/a,h=e/c,p=[],m=[],v=[],A=[];for(let u=0;u<f;u++){let M=u*h-o;for(let T=0;T<l;T++){let y=T*d-r;m.push(y,-M,0),v.push(0,0,1),A.push(T/a),A.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<a;M++){let T=M+l*u,y=M+l*(u+1),S=M+1+l*(u+1),w=M+1+l*u;p.push(T,y,w),p.push(y,S,w)}this.setIndex(p),this.setAttribute("position",new De(m,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(A,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ii(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yc(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=Ii(i[e]);for(let s in n)t[s]=n[s]}return t}function Yc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ll(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var kh={clone:Ii,merge:ke},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ii(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},co=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ws=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Eo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ho=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},uo=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rl:r=t,a=2*e-n;break;case ol:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rl:o=t,c=2*n-e;break;case ol:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,A=v*m,u=-h*A+2*h*v-h*m,M=(1+h)*A+(-1.5-2*h)*v+(-.5+h)*m+1,T=(-1-p)*A+(1.5+p)*v+.5*m,y=p*A-p*v;for(let S=0;S!==a;++S)r[S]=u*o[f+S]+M*o[l+S]+T*o[c+S]+y*o[d+S];return r}},po=class extends li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*f;return r}},Ao=class extends li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},mo=class extends li{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this.inTangents,d=this.outTangents;if(!f||!d){let m=(n-e)/(s-e),v=1-m;for(let A=0;A!==a;++A)r[A]=o[l+A]*v+o[c+A]*m;return r}let h=a*2,p=t-1;for(let m=0;m!==a;++m){let v=o[l+m],A=o[c+m],u=p*h+m*2,M=d[u],T=d[u+1],y=t*h+m*2,S=f[y],w=f[y+1],E=Cd(n,e,M,S,s);r[m]=zh(E,v,T,w,A)}return r}};function zh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ed(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Cd(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=zh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Ed(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zi(e,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zi(t.times,Array),values:Zi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),el(t.settings)&&(n.settings={inTangents:Zi(t.settings.inTangents,Array),outTangents:Zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new mo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Bs:e=this.InterpolantFactoryMethodDiscrete;break;case to:e=this.InterpolantFactoryMethodLinear;break;case Hr:e=this.InterpolantFactoryMethodSmooth;break;case il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Hr;case this.InterpolantFactoryMethodBezier:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;el(this.settings)&&(jc(this.settings.inTangents,t),jc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ft("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Gu(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,h=d-n,p=d+n;for(let m=0;m!==n;++m){let v=e[d+m];if(v!==e[h+m]||v!==e[p+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=to;var ci=class extends on{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Bs;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};go.prototype.ValueTypeName="color";var _o=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="number";var xo=class extends li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let f=l+a;l!==f;l+=4)sn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xs=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends on{constructor(t,e,n){super(t,e,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Bs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="vector";var vo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vh=new vo,Mo=class{constructor(t){this.manager=t!==void 0?t:Vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var nl=new fe,qc=new U,Zc=new U,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Ze,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(qc),Zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ns||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vr=new U,Gr=new sn,Dn=new U,Ys=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vr,Gr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Gr,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Vr,Gr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Gr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},si=new U,Jc=new Dt,Kc=new Dt,Ye=class extends Ys{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($i*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ss*2*Math.atan(Math.tan($i*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,Kc),e.subVectors(Kc,Jc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($i*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ui=class extends Ys{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},al=class extends So{constructor(){super(new ui(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new al}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},qs=class extends Qs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ji=-90,Ki=1,wo=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Ji,Ki,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Ji,Ki,t,e);r.layers=this.layers,this.add(r);let o=new Ye(Ji,Ki,t,e);o.layers=this.layers,this.add(o);let a=new Ye(Ji,Ki,t,e);a.layers=this.layers,this.add(a);let c=new Ye(Ji,Ki,t,e);c.layers=this.layers,this.add(c);let l=new Ye(Ji,Ki,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let A=!1;t.isWebGLRenderer===!0?A=t.state.buffers.depth.getReversed():A=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),A&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},bo=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ol="\\[\\]\\.:\\/",Td=new RegExp("["+Ol+"]","g"),Nl="[^"+Ol+"]",Pd="[^"+Ol.replace("\\.","")+"]",Bd=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Dd=/(WCOD+)?/.source.replace("WCOD",Pd),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Fd=new RegExp("^"+Bd+Dd+Rd+Id+"$"),Ud=["material","materials","bones","map"],ll=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Td,"")}static parseTrackName(t){let e=Fd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ud.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=ll;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T0=new Float32Array(1);var $c=new fe,Zs=class{constructor(t,e,n=0,s=1/0){this.ray=new ri(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ft("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $c.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($c),this}intersectObject(t,e=!0,n=[]){return cl(t,this,n,e),n.sort(th),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)cl(t[s],this,n,e);return n.sort(th),n}};function th(i,t){return i.distance-t.distance}function cl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)cl(r[o],t,e,!0)}}var us=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var hl=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Js=class extends hs{constructor(t=10,e=10,n=4473924,s=8947848){n=new Ht(n),s=new Ht(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let h=0,p=0,m=-a;h<=e;h++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let v=h===r?n:s;v.toArray(l,p),p+=3,v.toArray(l,p),p+=3,v.toArray(l,p),p+=3,v.toArray(l,p),p+=3}let f=new Ge;f.setAttribute("position",new De(c,3)),f.setAttribute("color",new De(l,3));let d=new Bi({vertexColors:!0,toneMapped:!1});super(f,d),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Ks=class extends yn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function kl(i,t,e,n){let s=Ld(n);switch(e){case Pl:return i*t;case Dl:return i*t/s.components*s.byteLength;case Io:return i*t/s.components*s.byteLength;case _i:return i*t*2/s.components*s.byteLength;case Fo:return i*t*2/s.components*s.byteLength;case Bl:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Uo:return i*t*4/s.components*s.byteLength;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sr:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:case ko:return Math.max(i,16)*Math.max(t,8)/4;case Lo:case No:return Math.max(i,8)*Math.max(t,8)/2;case zo:case Vo:case Ho:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Go:case or:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oa:case aa:case la:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ca:case ha:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ar:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ld(i){switch(i){case Ze:case bl:return{byteLength:1,components:1};case ps:case El:case bn:return{byteLength:2,components:1};case Do:case Ro:return{byteLength:2,components:4};case Sn:case Bo:case wn:return{byteLength:4,components:1};case Cl:case Tl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function cu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nd(i){let t=new WeakMap;function e(a,c){let l=a.array,f=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,f),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let f=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,f);else{d.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<d.length;p++){let m=d[h],v=d[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,d[h]=v)}d.length=h+1;for(let p=0,m=d.length;p<m;p++){let v=d[p];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cf=`#define PI 3.141592653589793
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
} // validated`,hf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uf=`vec3 transformedNormal = objectNormal;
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
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ef=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Df=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rf=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Of=`PhysicalMaterial material;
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
#endif`,Nf=`uniform sampler2D dfgLUT;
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
}`,kf=`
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gf=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zf=`#if defined( USE_POINTS_UV )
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
#endif`,Jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bp=`float getShadowMask() {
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,qp=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,tA=`#include <common>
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
}`,eA=`uniform vec3 diffuse;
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
}`,nA=`#define LAMBERT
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
}`,iA=`#define LAMBERT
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
}`,sA=`#define MATCAP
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
}`,rA=`#define MATCAP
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
}`,oA=`#define NORMAL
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
}`,aA=`#define NORMAL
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
}`,lA=`#define PHONG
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
}`,cA=`#define PHONG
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
}`,hA=`#define STANDARD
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
}`,uA=`#define STANDARD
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
}`,dA=`#define TOON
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
}`,fA=`#define TOON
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
}`,pA=`uniform float size;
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
}`,AA=`uniform vec3 diffuse;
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
}`,mA=`#include <common>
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
}`,gA=`uniform vec3 color;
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
}`,_A=`uniform float rotation;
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
}`,xA=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:kd,alphahash_pars_fragment:zd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Hd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:Qd,batching_pars_vertex:Yd,batching_vertex:jd,begin_vertex:qd,beginnormal_vertex:Zd,bsdfs:Jd,iridescence_fragment:Kd,bumpmap_pars_fragment:$d,clipping_planes_fragment:tf,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:nf,clipping_planes_vertex:sf,color_fragment:rf,color_pars_fragment:of,color_pars_vertex:af,color_vertex:lf,common:cf,cube_uv_reflection_fragment:hf,defaultnormal_vertex:uf,displacementmap_pars_vertex:df,displacementmap_vertex:ff,emissivemap_fragment:pf,emissivemap_pars_fragment:Af,colorspace_fragment:mf,colorspace_pars_fragment:gf,envmap_fragment:_f,envmap_common_pars_fragment:xf,envmap_pars_fragment:yf,envmap_pars_vertex:vf,envmap_physical_pars_fragment:Rf,envmap_vertex:Mf,fog_vertex:Sf,fog_pars_vertex:wf,fog_fragment:bf,fog_pars_fragment:Ef,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Tf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Bf,lights_pars_begin:Df,lights_toon_fragment:If,lights_toon_pars_fragment:Ff,lights_phong_fragment:Uf,lights_phong_pars_fragment:Lf,lights_physical_fragment:Of,lights_physical_pars_fragment:Nf,lights_fragment_begin:kf,lights_fragment_maps:zf,lights_fragment_end:Vf,lightprobes_pars_fragment:Gf,logdepthbuf_fragment:Hf,logdepthbuf_pars_fragment:Wf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:Qf,map_fragment:Yf,map_pars_fragment:jf,map_particle_fragment:qf,map_particle_pars_fragment:Zf,metalnessmap_fragment:Jf,metalnessmap_pars_fragment:Kf,morphinstance_vertex:$f,morphcolor_vertex:tp,morphnormal_vertex:ep,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:sp,normal_fragment_maps:rp,normal_pars_fragment:op,normal_pars_vertex:ap,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:up,clearcoat_pars_fragment:dp,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:Ap,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:_p,dithering_pars_fragment:xp,roughnessmap_fragment:yp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:Sp,shadowmap_vertex:wp,shadowmask_pars_fragment:bp,skinbase_vertex:Ep,skinning_pars_vertex:Cp,skinning_vertex:Tp,skinnormal_vertex:Pp,specularmap_fragment:Bp,specularmap_pars_fragment:Dp,tonemapping_fragment:Rp,tonemapping_pars_fragment:Ip,transmission_fragment:Fp,transmission_pars_fragment:Up,uv_pars_fragment:Lp,uv_pars_vertex:Op,uv_vertex:Np,worldpos_vertex:kp,background_vert:zp,background_frag:Vp,backgroundCube_vert:Gp,backgroundCube_frag:Hp,cube_vert:Wp,cube_frag:Xp,depth_vert:Qp,depth_frag:Yp,distance_vert:jp,distance_frag:qp,equirect_vert:Zp,equirect_frag:Jp,linedashed_vert:Kp,linedashed_frag:$p,meshbasic_vert:tA,meshbasic_frag:eA,meshlambert_vert:nA,meshlambert_frag:iA,meshmatcap_vert:sA,meshmatcap_frag:rA,meshnormal_vert:oA,meshnormal_frag:aA,meshphong_vert:lA,meshphong_frag:cA,meshphysical_vert:hA,meshphysical_frag:uA,meshtoon_vert:dA,meshtoon_frag:fA,points_vert:pA,points_frag:AA,shadow_vert:mA,shadow_frag:gA,sprite_vert:_A,sprite_frag:xA},pt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},On={basic:{uniforms:ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ke([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ke([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ke([pt.points,pt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ke([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ke([pt.common,pt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ke([pt.sprite,pt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:ke([pt.common,pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:ke([pt.lights,pt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};On.physical={uniforms:ke([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Aa={r:0,b:0,g:0},yA=new fe,hu=new Ot;hu.set(-1,0,0,0,1,0,0,0,1);function vA(i,t,e,n,s,r){let o=new Ht(0),a=s===!0?0:1,c,l,f=null,d=0,h=null;function p(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let y=M.backgroundBlurriness>0;T=t.get(T,y)}return T}function m(M){let T=!1,y=p(M);y===null?A(o,a):y&&y.isColor&&(A(y,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,T){let y=p(T);y&&(y.isCubeTexture||y.mapping===tr)?(l===void 0&&(l=new He(new ai(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ii(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yA.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hu),l.material.toneMapped=jt.getTransfer(y.colorSpace)!==Kt,(f!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new He(new Hs(2,2),new rn({name:"BackgroundMaterial",uniforms:Ii(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=jt.getTransfer(y.colorSpace)!==Kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function A(M,T){M.getRGB(Aa,Ll(i)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,T,r)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,A(o,a)},render:m,addToRenderList:v,dispose:u}}function MA(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(R,L,G,P,k){let Q=!1,j=d(R,P,G,L);r!==j&&(r=j,l(r.object)),Q=p(R,P,G,k),Q&&m(R,P,G,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(R,L,G,P),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function f(R){return i.deleteVertexArray(R)}function d(R,L,G,P){let k=P.wireframe===!0,Q=n[L.id];Q===void 0&&(Q={},n[L.id]=Q);let j=R.isInstancedMesh===!0?R.id:0,et=Q[j];et===void 0&&(et={},Q[j]=et);let N=et[G.id];N===void 0&&(N={},et[G.id]=N);let Y=N[k];return Y===void 0&&(Y=h(c()),N[k]=Y),Y}function h(R){let L=[],G=[],P=[];for(let k=0;k<e;k++)L[k]=0,G[k]=0,P[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:P,object:R,attributes:{},index:null}}function p(R,L,G,P){let k=r.attributes,Q=L.attributes,j=0,et=G.getAttributes();for(let N in et)if(et[N].location>=0){let q=k[N],_t=Q[N];if(_t===void 0&&(N==="instanceMatrix"&&R.instanceMatrix&&(_t=R.instanceMatrix),N==="instanceColor"&&R.instanceColor&&(_t=R.instanceColor)),q===void 0||q.attribute!==_t||_t&&q.data!==_t.data)return!0;j++}return r.attributesNum!==j||r.index!==P}function m(R,L,G,P){let k={},Q=L.attributes,j=0,et=G.getAttributes();for(let N in et)if(et[N].location>=0){let q=Q[N];q===void 0&&(N==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),N==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));let _t={};_t.attribute=q,q&&q.data&&(_t.data=q.data),k[N]=_t,j++}r.attributes=k,r.attributesNum=j,r.index=P}function v(){let R=r.newAttributes;for(let L=0,G=R.length;L<G;L++)R[L]=0}function A(R){u(R,0)}function u(R,L){let G=r.newAttributes,P=r.enabledAttributes,k=r.attributeDivisors;G[R]=1,P[R]===0&&(i.enableVertexAttribArray(R),P[R]=1),k[R]!==L&&(i.vertexAttribDivisor(R,L),k[R]=L)}function M(){let R=r.newAttributes,L=r.enabledAttributes;for(let G=0,P=L.length;G<P;G++)L[G]!==R[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function T(R,L,G,P,k,Q,j){j===!0?i.vertexAttribIPointer(R,L,G,k,Q):i.vertexAttribPointer(R,L,G,P,k,Q)}function y(R,L,G,P){v();let k=P.attributes,Q=G.getAttributes(),j=L.defaultAttributeValues;for(let et in Q){let N=Q[et];if(N.location>=0){let Y=k[et];if(Y===void 0&&(et==="instanceMatrix"&&R.instanceMatrix&&(Y=R.instanceMatrix),et==="instanceColor"&&R.instanceColor&&(Y=R.instanceColor)),Y!==void 0){let q=Y.normalized,_t=Y.itemSize,dt=t.get(Y);if(dt===void 0)continue;let Ut=dt.buffer,rt=dt.type,Rt=dt.bytesPerElement,W=rt===i.INT||rt===i.UNSIGNED_INT||Y.gpuType===Bo;if(Y.isInterleavedBufferAttribute){let J=Y.data,at=J.stride,St=Y.offset;if(J.isInstancedInterleavedBuffer){for(let it=0;it<N.locationSize;it++)u(N.location+it,J.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let it=0;it<N.locationSize;it++)A(N.location+it);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let it=0;it<N.locationSize;it++)T(N.location+it,_t/N.locationSize,rt,q,at*Rt,(St+_t/N.locationSize*it)*Rt,W)}else{if(Y.isInstancedBufferAttribute){for(let J=0;J<N.locationSize;J++)u(N.location+J,Y.meshPerAttribute);R.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let J=0;J<N.locationSize;J++)A(N.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let J=0;J<N.locationSize;J++)T(N.location+J,_t/N.locationSize,rt,q,_t*Rt,_t/N.locationSize*J*Rt,W)}}else if(j!==void 0){let q=j[et];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(N.location,q);break;case 3:i.vertexAttrib3fv(N.location,q);break;case 4:i.vertexAttrib4fv(N.location,q);break;default:i.vertexAttrib1fv(N.location,q)}}}}M()}function S(){b();for(let R in n){let L=n[R];for(let G in L){let P=L[G];for(let k in P){let Q=P[k];for(let j in Q)f(Q[j].object),delete Q[j];delete P[k]}}delete n[R]}}function w(R){if(n[R.id]===void 0)return;let L=n[R.id];for(let G in L){let P=L[G];for(let k in P){let Q=P[k];for(let j in Q)f(Q[j].object),delete Q[j];delete P[k]}}delete n[R.id]}function E(R){for(let L in n){let G=n[L];for(let P in G){let k=G[P];if(k[R.id]===void 0)continue;let Q=k[R.id];for(let j in Q)f(Q[j].object),delete Q[j];delete k[R.id]}}}function _(R){for(let L in n){let G=n[L],P=R.isInstancedMesh===!0?R.id:0,k=G[P];if(k!==void 0){for(let Q in k){let j=k[Q];for(let et in j)f(j[et].object),delete j[et];delete k[Q]}delete G[P],Object.keys(G).length===0&&delete n[L]}}}function b(){B(),o=!0,r!==s&&(r=s,l(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:B,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:_,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:A,disableUnusedAttributes:M}}function SA(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),e.update(l,n,f))}function a(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let h=0;for(let p=0;p<f;p++)h+=l[p];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wA(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==hn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let _=E===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Ze&&E!==wn&&!_&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(Pt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),A=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:A,maxAttributes:u,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:y,maxSamples:S,samples:w}}function bA(i){let t=this,e=null,n=0,s=!1,r=!1,o=new en,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,p){let m=d.clippingPlanes,v=d.clipIntersection,A=d.clipShadows,u=i.get(d);if(!s||m===null||m.length===0||r&&!A)r?f(null):l();else{let M=r?0:n,T=M*4,y=u.clippingState||null;c.value=y,y=f(m,h,T,p);for(let S=0;S!==T;++S)y[S]=e[S];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,p,m){let v=d!==null?d.length:0,A=null;if(v!==0){if(A=c.value,m!==!0||A===null){let u=p+v*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(A===null||A.length<u)&&(A=new Float32Array(u));for(let T=0,y=p;T!==v;++T,y+=4)o.copy(d[T]).applyMatrix4(M,a),o.normal.toArray(A,y),A[y+3]=o.constant}c.value=A,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,A}}var gs=4,EA=6,CA=20,TA=256,lr=new ui,Gh=new Ht,zl=null,Vl=0,Gl=0,Hl=!1,PA=new U,Fi=new U,ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=PA}=r;zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(zl,Vl,Gl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,ms(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ai||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Re,minFilter:Re,generateMipmaps:!1,type:bn,format:hn,colorSpace:Ds,depthBuffer:!1},s=Hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=BA(r)),this._blurMaterial=RA(r,t,e),this._ggxMaterial=DA(r,t,e)}return s}_compileMaterial(t){let e=new He(new Ge,t);this._renderer.compile(e,lr)}_sceneToCubeUV(t,e,n,s,r){let c=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Gh),d.toneMapping=Mn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new He(new ai,new Pi({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,A=v.material,u=!1,M=t.background;M?M.isColor&&(A.color.copy(M),t.background=null,u=!0):(A.color.copy(Gh),u=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[T],r.y,r.z)):y===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[T]));let S=this._cubeSize;ms(s,y*S,T>2?S:0,S,S),d.setRenderTarget(s),u&&d.render(v,c),d.render(t,c)}d.toneMapping=p,d.autoClear=h,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ai||t.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ms(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),h=l*1.25,p=d*h,{_lodMax:m}=this,v=this._sizeLods[n],A=3*v*(n>m-gs?n-m+gs:0),u=4*(this._cubeSize-v);c.envMap.value=t.texture,c.roughness.value=p,c.mipInt.value=m-e,ms(r,A,u,3*v,2*v),s.setRenderTarget(r),s.render(a,lr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-n,ms(t,A,u,3*v,2*v),s.setRenderTarget(t),s.render(a,lr)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-n;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-gs?s-this._lodMax+gs:0),h=4*(this._cubeSize-f);ms(e,d,h,3*f,2*f),o.setRenderTarget(e),o.render(c,lr)}};function BA(i){let t=[],e=[],n=i,s=i-gs+1+EA;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),c=-a,l=1+a,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,h=6,p=3,m=new Float32Array(p*h*d),v=new Float32Array(p*h*d);for(let u=0;u<d;u++){let M=u%3*2/3-1,T=u>2?0:-1,y=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];m.set(y,p*h*u);for(let S=0;S<h;S++){let w=f[S*2]*2-1,E=f[S*2+1]*2-1;u===0?Fi.set(1,E,w):u===1?Fi.set(-w,1,-E):u===2?Fi.set(-w,E,1):u===3?Fi.set(-1,E,-w):u===4?Fi.set(-w,-1,E):Fi.set(w,E,-1),Fi.toArray(v,(u*h+S)*p)}}let A=new Ge;A.setAttribute("position",new nn(m,p)),A.setAttribute("outputDirection",new nn(v,p)),e.push(new He(A,null)),n>gs&&n--}return{lodMeshes:e,sizeLods:t}}function Hh(i,t,e){let n=new qe(i,t,e);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ms(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function DA(i,t,e){return new rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:TA,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ya(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function RA(i,t,e){return new rn({name:"SphericalGaussianBlur",defines:{SAMPLES:CA,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ya(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Wh(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ya(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Xh(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ya(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function ya(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var _a=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ii(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Un});r.uniforms.tEquirect.value=e;let o=new He(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=Re),new wo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function IA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===Co||p===To)if(t.has(h)){let m=t.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let v=new _a(m.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",l),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let p=h.mapping,m=p===Co||p===To,v=p===Ai||p===Ri;if(m||v){let A=e.get(h),u=A!==void 0?A.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return n===null&&(n=new ga(i)),A=m?n.fromEquirectangular(h,A):n.fromCubemap(h,A),A.texture.pmremVersion=h.pmremVersion,e.set(h,A),A.texture;if(A!==void 0)return A.texture;{let M=h.image;return m&&M&&M.height>0||v&&M&&c(M)?(n===null&&(n=new ga(i)),A=m?n.fromEquirectangular(h):n.fromCubemap(h),A.texture.pmremVersion=h.pmremVersion,e.set(h,A),h.addEventListener("dispose",f),A.texture):null}}}return h}function a(h,p){return p===Co?h.mapping=Ai:p===To&&(h.mapping=Ri),h}function c(h){let p=0,m=6;for(let v=0;v<m;v++)h[v]!==void 0&&p++;return p===m}function l(h){let p=h.target;p.removeEventListener("dispose",l);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function FA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ci("WebGLRenderer: "+n+" extension not supported."),s}}}function UA(i,t,e,n){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);h.removeEventListener("dispose",o),delete s[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER)}function l(d){let h=[],p=d.index,m=d.attributes.position,v=0;if(m===void 0)return;if(p!==null){let M=p.array;v=p.version;for(let T=0,y=M.length;T<y;T+=3){let S=M[T+0],w=M[T+1],E=M[T+2];h.push(S,w,w,E,E,S)}}else{let M=m.array;v=m.version;for(let T=0,y=M.length/3-1;T<y;T+=3){let S=T+0,w=T+1,E=T+2;h.push(S,w,w,E,E,S)}}let A=new(m.count>=65535?Ns:Os)(h,1);A.version=v;let u=r.get(d);u&&t.remove(u),r.set(d,A)}function f(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:f}}function LA(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),e.update(h,n,1)}function l(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*o,p),e.update(h,n,p))}function f(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let v=0;for(let A=0;A<p;A++)v+=h[A];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function OA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function NA(i,t,e){let n=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==d){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,A=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;p===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let y=a.attributes.position.count*T,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*S*4*d),E=new Us(w,y,S,d);E.type=wn,E.needsUpdate=!0;let _=T*4;for(let B=0;B<d;B++){let R=A[B],L=u[B],G=M[B],P=y*S*4*B;for(let k=0;k<R.count;k++){let Q=k*_;p===!0&&(s.fromBufferAttribute(R,k),w[P+Q+0]=s.x,w[P+Q+1]=s.y,w[P+Q+2]=s.z,w[P+Q+3]=0),m===!0&&(s.fromBufferAttribute(L,k),w[P+Q+4]=s.x,w[P+Q+5]=s.y,w[P+Q+6]=s.z,w[P+Q+7]=0),v===!0&&(s.fromBufferAttribute(G,k),w[P+Q+8]=s.x,w[P+Q+9]=s.y,w[P+Q+10]=s.z,w[P+Q+11]=G.itemSize===4?s.w:1)}}h={count:d,texture:E,size:new Dt(y,S)},n.set(a,h),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function kA(i,t,e,n,s){let r=new WeakMap;function o(l){let f=s.render.frame,d=l.geometry,h=t.get(l,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return h}function a(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var zA={[gl]:"LINEAR_TONE_MAPPING",[_l]:"REINHARD_TONE_MAPPING",[xl]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[Ml]:"AGX_TONE_MAPPING",[Sl]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};function VA(i,t,e,n,s,r){let o=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new Ge;l.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new He(l,f),h=new ui(-1,1,1,-1,0,1),p=null,m=null,v=!1,A,u=null,M=[],T=!1;this.setSize=function(y,S){o.setSize(y,S),a!==null&&a.setSize(y,S),c!==null&&c.setSize(y,S);for(let w=0;w<M.length;w++){let E=M[w];E.setSize&&E.setSize(y,S)}},this.setEffects=function(y){M=y,T=M.length>0&&M[0].isRenderPass===!0;let S=o.width,w=o.height;M.length>0&&a===null&&(a=new qe(S,w,{type:bn,depthBuffer:!1,stencilBuffer:!1}),c=new qe(S,w,{type:bn,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<M.length;E++){let _=M[E];_.setSize&&_.setSize(S,w)}},this.begin=function(y,S){if(v||y.toneMapping===Mn&&M.length===0)return!1;if(u=S,S!==null){let w=S.width,E=S.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return T===!1&&y.setRenderTarget(o),A=y.toneMapping,y.toneMapping=Mn,!0},this.hasRenderPass=function(){return T},this.end=function(y,S){y.toneMapping=A,v=!0;let w=o,E=a;for(let _=0;_<M.length;_++){let b=M[_];b.enabled!==!1&&(b.render(y,E,w,S),b.needsSwap!==!1&&(w=E,E=E===a?c:a))}if(p!==y.outputColorSpace||m!==y.toneMapping){p=y.outputColorSpace,m=y.toneMapping,f.defines={},jt.getTransfer(p)===Kt&&(f.defines.SRGB_TRANSFER="");let _=zA[m];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,y.setRenderTarget(u),y.render(d,h),u=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var uu=new je,Ql=new oi(1,1),du=new Us,fu=new io,pu=new zs,Qh=[],Yh=[],jh=new Float32Array(16),qh=new Float32Array(9),Zh=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Qh[s];if(r===void 0&&(r=new Float32Array(s),Qh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function va(i,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function GA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function HA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),be(e,t)}}function WA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),be(e,t)}}function XA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),be(e,t)}}function QA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),be(e,n)}}function YA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;qh.set(n),i.uniformMatrix3fv(this.addr,!1,qh),be(e,n)}}function jA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;jh.set(n),i.uniformMatrix4fv(this.addr,!1,jh),be(e,n)}}function qA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ZA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),be(e,t)}}function JA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),be(e,t)}}function KA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),be(e,t)}}function $A(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),be(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),be(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),be(e,t)}}function im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ql.compareFunction=e.isReversedDepthBuffer()?pa:fa,r=Ql):r=uu,e.setTexture2D(t||r,s)}function sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fu,s)}function rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pu,s)}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||du,s)}function am(i){switch(i){case 5126:return GA;case 35664:return HA;case 35665:return WA;case 35666:return XA;case 35674:return QA;case 35675:return YA;case 35676:return jA;case 5124:case 35670:return qA;case 35667:case 35671:return ZA;case 35668:case 35672:return JA;case 35669:case 35673:return KA;case 5125:return $A;case 36294:return tm;case 36295:return em;case 36296:return nm;case 35678:case 36198:case 36298:case 36306:case 35682:return im;case 35679:case 36299:case 36307:return sm;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return om}}function lm(i,t){i.uniform1fv(this.addr,t)}function cm(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function hm(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function um(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function dm(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fm(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pm(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Am(i,t){i.uniform1iv(this.addr,t)}function mm(i,t){i.uniform2iv(this.addr,t)}function gm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function xm(i,t){i.uniform1uiv(this.addr,t)}function ym(i,t){i.uniform2uiv(this.addr,t)}function vm(i,t){i.uniform3uiv(this.addr,t)}function Mm(i,t){i.uniform4uiv(this.addr,t)}function Sm(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ql:o=uu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function wm(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||fu,r[o])}function bm(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||pu,r[o])}function Em(i,t,e){let n=this.cache,s=t.length,r=va(e,s);we(n,r)||(i.uniform1iv(this.addr,r),be(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||du,r[o])}function Cm(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return Am;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return ym;case 36295:return vm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Em}}var Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=am(e.type)}},jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cm(e.type)}},ql=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function Jh(i,t){i.seq.push(t),i.map[t.id]=t}function Tm(i,t,e){let n=i.name,s=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),o=Wl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Jh(e,l===void 0?new Yl(a,i,t):new jl(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new ql(a),Jh(e,d)),e=d}}}var _s=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Tm(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pm=37297,Bm=0;function Dm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $h=new Ot;function Rm(i){jt._getMatrix($h,jt.workingColorSpace,i);let t=`mat3( ${$h.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case Rs:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Dm(i.getShaderSource(t),a)}else return r}function Im(i,t){let e=Rm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Fm={[gl]:"Linear",[_l]:"Reinhard",[xl]:"Cineon",[yl]:"ACESFilmic",[Ml]:"AgX",[Sl]:"Neutral",[vl]:"Custom"};function Um(i,t){let e=Fm[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ma=new U;function Lm(){jt.getLuminanceCoefficients(ma);let i=ma.x.toFixed(4),t=ma.y.toFixed(4),e=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function Nm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function km(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function hr(i){return i!==""}function eu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(zm,Gm)}var Vm=new Map;function Gm(i,t){let e=Gt[t];if(e===void 0){let n=Vm.get(t);if(n!==void 0)e=Gt[n],Pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Zl(e)}var Hm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(Hm,Wm)}function Wm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Xm={[$s]:"SHADOWMAP_TYPE_PCF",[ds]:"SHADOWMAP_TYPE_VSM"};function Qm(i){return Xm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ym={[Ai]:"ENVMAP_TYPE_CUBE",[Ri]:"ENVMAP_TYPE_CUBE",[tr]:"ENVMAP_TYPE_CUBE_UV"};function jm(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Ym[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var qm={[Ri]:"ENVMAP_MODE_REFRACTION"};function Zm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jm={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[Sh]:"ENVMAP_BLENDING_ADD"};function Km(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jm[i.combine]||"ENVMAP_BLENDING_NONE"}function $m(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Qm(e),l=jm(e),f=Zm(e),d=Km(e),h=$m(e),p=Om(e),m=Nm(r),v=s.createProgram(),A,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),A.length>0&&(A+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(hr).join(`
`),u.length>0&&(u+=`
`)):(A=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),u=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Mn?Um("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Im("linearToOutputTexel",e.outputColorSpace),Lm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),o=Zl(o),o=eu(o,e),o=nu(o,e),a=Zl(a),a=eu(a,e),a=nu(a,e),o=iu(o),a=iu(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,A=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,u=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let T=M+A+o,y=M+u+a,S=Kh(s,s.VERTEX_SHADER,T),w=Kh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,S),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(w)||"",k=L.trim(),Q=G.trim(),j=P.trim(),et=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,w);else{let Y=tu(s,S,"vertex"),q=tu(s,w,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Y+`
`+q)}else k!==""?Pt("WebGLProgram: Program Info Log:",k):(Q===""||j==="")&&(N=!1);N&&(R.diagnostics={runnable:et,programLog:k,vertexShader:{log:Q,prefix:A},fragmentShader:{log:j,prefix:u}})}s.deleteShader(S),s.deleteShader(w),_=new _s(s,v),b=km(s,v)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(v,Pm)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=w,this}var eg=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kl(t),e.set(t,n)),n}},Kl=class{constructor(t){this.id=eg++,this.code=t,this.usedTimes=0}};function ng(i){return i===_i||i===or||i===ar}function ig(i,t,e,n,s,r){let o=new os,a=new Jl,c=new Set,l=[],f=new Map,d=n.logarithmicDepthBuffer,h=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,b,B,R,L,G){let P=R.fog,k=L.geometry,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,et=t.get(_.envMap||Q,j),N=et&&et.mapping===tr?et.image.height:null,Y=p[_.type];_.precision!==null&&(h=n.getMaxPrecision(_.precision),h!==_.precision&&Pt("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_t=q!==void 0?q.length:0,dt=0;k.morphAttributes.position!==void 0&&(dt=1),k.morphAttributes.normal!==void 0&&(dt=2),k.morphAttributes.color!==void 0&&(dt=3);let Ut,rt,Rt,W;if(Y){let le=On[Y];Ut=le.vertexShader,rt=le.fragmentShader}else{Ut=_.vertexShader,rt=_.fragmentShader;let le=a.getVertexShaderStage(_),Zt=a.getFragmentShaderStage(_);a.update(_,le,Zt),Rt=le.id,W=Zt.id}let J=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),St=L.isInstancedMesh===!0,it=L.isBatchedMesh===!0,It=!!_.map,oe=!!_.matcap,Lt=!!et,zt=!!_.aoMap,$t=!!_.lightMap,Qt=!!_.bumpMap&&_.wireframe===!1,pe=!!_.normalMap,Ce=!!_.displacementMap,Xe=!!_.emissiveMap,me=!!_.metalnessMap,ye=!!_.roughnessMap,F=_.anisotropy>0,Ie=_.clearcoat>0,te=_.dispersion>0,C=_.retroreflectivity>0,g=_.iridescence>0,O=_.sheen>0,H=_.transmission>0,Z=F&&!!_.anisotropyMap,st=Ie&&!!_.clearcoatMap,ot=Ie&&!!_.clearcoatNormalMap,K=Ie&&!!_.clearcoatRoughnessMap,tt=g&&!!_.iridescenceMap,lt=g&&!!_.iridescenceThicknessMap,Et=O&&!!_.sheenColorMap,ft=O&&!!_.sheenRoughnessMap,ct=!!_.specularMap,Ct=!!_.specularColorMap,Bt=!!_.specularIntensityMap,kt=H&&!!_.transmissionMap,I=H&&!!_.thicknessMap,ht=!!_.gradientMap,$=!!_.alphaMap,ut=_.alphaTest>0,gt=!!_.alphaHash,nt=!!_.extensions,Tt=Mn;_.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let wt={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:Ut,fragmentShader:rt,defines:_.defines,customVertexShaderID:Rt,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:it,batchingColor:it&&L._colorsTexture!==null,instancing:St,instancingColor:St&&L.instanceColor!==null,instancingMorph:St&&L.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:It,matcap:oe,envMap:Lt,envMapMode:Lt&&et.mapping,envMapCubeUVHeight:N,aoMap:zt,lightMap:$t,bumpMap:Qt,normalMap:pe,displacementMap:Ce,emissiveMap:Xe,normalMapObjectSpace:pe&&_.normalMapType===Eh,normalMapTangentSpace:pe&&_.normalMapType===da,packedNormalMap:pe&&_.normalMapType===da&&ng(_.normalMap.format),metalnessMap:me,roughnessMap:ye,anisotropy:F,anisotropyMap:Z,clearcoat:Ie,clearcoatMap:st,clearcoatNormalMap:ot,clearcoatRoughnessMap:K,dispersion:te,retroreflection:C,iridescence:g,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:O,sheenColorMap:Et,sheenRoughnessMap:ft,specularMap:ct,specularColorMap:Ct,specularIntensityMap:Bt,transmission:H,transmissionMap:kt,thicknessMap:I,gradientMap:ht,opaque:_.transparent===!1&&_.blending===fs&&_.alphaToCoverage===!1,alphaMap:$,alphaTest:ut,alphaHash:gt,combine:_.combine,mapUv:It&&m(_.map.channel),aoMapUv:zt&&m(_.aoMap.channel),lightMapUv:$t&&m(_.lightMap.channel),bumpMapUv:Qt&&m(_.bumpMap.channel),normalMapUv:pe&&m(_.normalMap.channel),displacementMapUv:Ce&&m(_.displacementMap.channel),emissiveMapUv:Xe&&m(_.emissiveMap.channel),metalnessMapUv:me&&m(_.metalnessMap.channel),roughnessMapUv:ye&&m(_.roughnessMap.channel),anisotropyMapUv:Z&&m(_.anisotropyMap.channel),clearcoatMapUv:st&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:ot&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&m(_.sheenRoughnessMap.channel),specularMapUv:ct&&m(_.specularMap.channel),specularColorMapUv:Ct&&m(_.specularColorMap.channel),specularIntensityMapUv:Bt&&m(_.specularIntensityMap.channel),transmissionMapUv:kt&&m(_.transmissionMap.channel),thicknessMapUv:I&&m(_.thicknessMap.channel),alphaMapUv:$&&m(_.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(pe||F),vertexNormals:!!k.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(It||$),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||k.attributes.normal===void 0&&pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:dt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:It&&_.map.isVideoTexture===!0&&jt.getTransfer(_.map.colorSpace)===Kt,decodeVideoTextureEmissive:Xe&&_.emissiveMap.isVideoTexture===!0&&jt.getTransfer(_.emissiveMap.colorSpace)===Kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Fn,flipSided:_.side===We,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:nt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&_.extensions.multiDraw===!0||it)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function A(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let B in _.defines)b.push(B),b.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(u(b,_),M(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function u(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function M(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function T(_){let b=p[_.type],B;if(b){let R=On[b];B=kh.clone(R.uniforms)}else B=_.uniforms;return B}function y(_,b){let B=f.get(b);return B!==void 0?++B.usedTimes:(B=new tg(i,b,_,s),l.push(B),f.set(b,B)),B}function S(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function E(){a.dispose()}return{getParameters:v,getProgramCacheKey:A,getUniforms:T,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:l,dispose:E}}function sg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,m,v,A,u){let M=i[t];return M===void 0?(M={id:h.id,object:h,geometry:p,material:m,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:A,group:u},i[t]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=m,M.materialVariant=o(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=A,M.group=u),t++,M}function c(h,p,m,v,A,u,M){M.reversedDepth===!0&&(A=-A);let T=a(h,p,m,v,A,u);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function l(h,p,m,v,A,u){let M=a(h,p,m,v,A,u);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function f(h,p){e.length>1&&e.sort(h||rg),n.length>1&&n.sort(p||ru),s.length>1&&s.sort(p||ru)}function d(){for(let h=t,p=i.length;h<p;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function og(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ou,i.set(n,[o])):s>=r.length?(o=new ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ht};break;case"SpotLight":e={position:new U,direction:new U,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cg=0;function hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ug(i){let t=new ag,e=lg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new fe,o=new fe;function a(l){let f=0,d=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let p=0,m=0,v=0,A=0,u=0,M=0,T=0,y=0,S=0,w=0,E=0,_=0,b=0,B=0;l.sort(hg);for(let L=0,G=l.length;L<G;L++){let P=l[L],k=P.color,Q=P.intensity,j=P.distance,et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_i?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=k.r*Q,d+=k.g*Q,h+=k.b*Q;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],Q);B++}else if(P.isSunLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,q=e.get(P);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=et;let _t=Y.getViewportCount();for(let dt=0;dt<_t;dt++)n.sunShadowMatrix[v+dt]=Y.getMatrix(dt),n.sunShadowCascade[v+dt]=Y._cascadeData[dt];v+=_t,m++}n.sun[p]=N,p++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,q=e.get(P);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,n.directionalShadow[A]=q,n.directionalShadowMap[A]=et,n.directionalShadowMatrix[A]=P.shadow.matrix,S++}n.directional[A]=N,A++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(k).multiplyScalar(Q),N.distance=j,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[M]=N;let Y=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,Y.updateMatrices(P),P.castShadow&&b++),n.spotLightMatrix[M]=Y.matrix,P.castShadow){let q=e.get(P);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=et,E++}M++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(k).multiplyScalar(Q),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=N,T++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let Y=P.shadow,q=e.get(P);q.shadowIntensity=Y.intensity,q.shadowBias=Y.bias,q.shadowNormalBias=Y.normalBias,q.shadowRadius=Y.radius,q.shadowMapSize=Y.mapSize,q.shadowCameraNear=Y.camera.near,q.shadowCameraFar=Y.camera.far,n.pointShadow[u]=q,n.pointShadowMap[u]=et,n.pointShadowMatrix[u]=P.shadow.matrix,w++}n.point[u]=N,u++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(Q),N.groundColor.copy(P.groundColor).multiplyScalar(Q),n.hemi[y]=N,y++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==p||R.directionalLength!==A||R.pointLength!==u||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==w||R.numSpotShadows!==E||R.numSpotMaps!==_||R.numLightProbes!==B)&&(n.sun.length=p,n.directional.length=A,n.spot.length=M,n.rectArea.length=T,n.point.length=u,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=E,n.spotShadowMap.length=E,n.spotLightMatrix.length=E+_-b,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=B,R.sunLength=p,R.directionalLength=A,R.pointLength=u,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=w,R.numSpotShadows=E,R.numSpotMaps=_,R.numLightProbes=B,n.version=cg++)}function c(l,f){let d=0,h=0,p=0,m=0,v=0,A=0,u=f.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let y=l[M];if(y.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(u),d++}else if(y.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),h++}else if(y.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(u),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(u),m++}else if(y.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(u),o.identity(),r.copy(y.matrixWorld),r.premultiply(u),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(u),p++}else if(y.isHemisphereLight){let S=n.hemi[A];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(u),A++}}}return{setup:a,setupView:c,state:n}}function au(i){let t=new ug(i),e=[],n=[],s=[];function r(h){d.camera=h,e.length=0,n.length=0,s.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function c(h){s.push(h)}function l(){t.setup(e)}function f(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function dg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new au(i),t.set(s,[a])):r>=o.length?(a=new au(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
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
}`,Ag=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],mg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],lu=new fe,cr=new U,Xl=new U;function gg(i,t,e){let n=new cs,s=new Dt,r=new Dt,o=new Ae,a=new ho,c=new uo,l={},f=e.maxTextureSize,d={[pi]:We,[We]:pi,[Fn]:Fn},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:fg,fragmentShader:pg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ge;m.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new He(m,h),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let u=this.type;this.render=function(w,E,_){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||w.length===0)return;this.type===ih&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let b=i.getRenderTarget(),B=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Un),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let G=u!==this.type;G&&E.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(k=>k.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,k=w.length;P<k;P++){let Q=w[P],j=Q.shadow;if(j===void 0){Pt("WebGLShadowMap:",Q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let et=j.getFrameExtents();s.multiply(et),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/et.x),s.x=r.x*et.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/et.y),s.y=r.y*et.y,j.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=N,j.map===null||G===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===ds){if(Q.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new qe(s.x,s.y,{format:_i,type:bn,minFilter:Re,magFilter:Re,generateMipmaps:!1}),j.map.texture.name=Q.name+".shadowMap",j.map.depthTexture=new oi(s.x,s.y,wn),j.map.depthTexture.name=Q.name+".shadowMapDepth",j.map.depthTexture.format=In,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Pe,j.map.depthTexture.magFilter=Pe}else Q.isPointLight?(j.map=new _a(s.x),j.map.depthTexture=new lo(s.x,Sn)):(j.map=new qe(s.x,s.y),j.map.depthTexture=new oi(s.x,s.y,Sn)),j.map.depthTexture.name=Q.name+".shadowMap",j.map.depthTexture.format=In,this.type===$s?(j.map.depthTexture.compareFunction=N?pa:fa,j.map.depthTexture.minFilter=Re,j.map.depthTexture.magFilter=Re):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Pe,j.map.depthTexture.magFilter=Pe);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let Y=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();Q.isPointLight!==!0&&j.updateMatrices(Q,_);for(let q=0;q<Y;q++){let _t=j.getCamera(q);if(Q.isPointLight){let dt=j.camera,Ut=j.matrix,rt=Q.distance||dt.far;rt!==dt.far&&(dt.far=rt,dt.updateProjectionMatrix()),cr.setFromMatrixPosition(Q.matrixWorld),dt.position.copy(cr),Xl.copy(dt.position),Xl.add(Ag[q]),dt.up.copy(mg[q]),dt.lookAt(Xl),dt.updateMatrixWorld(),Ut.makeTranslation(-cr.x,-cr.y,-cr.z),lu.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),j._frustum.setFromProjectionMatrix(lu,dt.coordinateSystem,dt.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,q),i.clear();else{q===0&&(i.setRenderTarget(j.map),i.clear());let dt=j.getViewport(q);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),L.viewport(o)}n=j.getFrustum(q),y(E,_,_t,Q,this.type)}j.isPointLightShadow!==!0&&this.type===ds&&M(j,_),j.needsUpdate=!1}u=this.type,A.needsUpdate=!1,i.setRenderTarget(b,B,R)};function M(w,E){let _=t.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new qe(s.x,s.y,{format:_i,type:bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,_,h,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,_,p,v,null)}function T(w,E,_,b){let B=null,R=_.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)B=R;else if(B=_.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=B.uuid,G=E.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let k=P[G];k===void 0&&(k=B.clone(),P[G]=k,E.addEventListener("dispose",S)),B=k}if(B.visible=E.visible,B.wireframe=E.wireframe,b===ds?B.side=E.shadowSide!==null?E.shadowSide:E.side:B.side=E.shadowSide!==null?E.shadowSide:d[E.side],B.alphaMap=E.alphaMap,B.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,B.map=E.map,B.clipShadows=E.clipShadows,B.clippingPlanes=E.clippingPlanes,B.clipIntersection=E.clipIntersection,B.displacementMap=E.displacementMap,B.displacementScale=E.displacementScale,B.displacementBias=E.displacementBias,B.wireframeLinewidth=E.wireframeLinewidth,B.linewidth=E.linewidth,_.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let L=i.properties.get(B);L.light=_}return B}function y(w,E,_,b,B){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===ds)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,w.matrixWorld);let G=t.update(w),P=w.material;if(Array.isArray(P)){let k=G.groups;for(let Q=0,j=k.length;Q<j;Q++){let et=k[Q],N=P[et.materialIndex];if(N&&N.visible){let Y=T(w,N,b,B);w.onBeforeShadow(i,w,E,_,G,Y,et),i.renderBufferDirect(_,null,G,Y,w,et),w.onAfterShadow(i,w,E,_,G,Y,et)}}}else if(P.visible){let k=T(w,P,b,B);w.onBeforeShadow(i,w,E,_,G,k,null),i.renderBufferDirect(_,null,G,k,w,null),w.onAfterShadow(i,w,E,_,G,k,null)}}let L=w.children;for(let G=0,P=L.length;G<P;G++)y(L[G],E,_,b,B)}function S(w){w.target.removeEventListener("dispose",S);for(let _ in l){let b=l[_],B=w.target.uuid;B in b&&(b[B].dispose(),delete b[B])}}}function _g(i,t){function e(){let I=!1,ht=new Ae,$=null,ut=new Ae(0,0,0,0);return{setMask:function(gt){$!==gt&&!I&&(i.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){I=gt},setClear:function(gt,nt,Tt,wt,le){le===!0&&(gt*=wt,nt*=wt,Tt*=wt),ht.set(gt,nt,Tt,wt),ut.equals(ht)===!1&&(i.clearColor(gt,nt,Tt,wt),ut.copy(ht))},reset:function(){I=!1,$=null,ut.set(-1,0,0,0)}}}function n(){let I=!1,ht=!1,$=null,ut=null,gt=null;return{setReversed:function(nt){if(ht!==nt){let Tt=t.get("EXT_clip_control");nt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),ht=nt;let wt=gt;gt=null,this.setClear(wt)}},getReversed:function(){return ht},setTest:function(nt){nt?J(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(nt){$!==nt&&!I&&(i.depthMask(nt),$=nt)},setFunc:function(nt){if(ht&&(nt=Oh[nt]),ut!==nt){switch(nt){case Xr:i.depthFunc(i.NEVER);break;case Qr:i.depthFunc(i.ALWAYS);break;case Yr:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case jr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Zr:i.depthFunc(i.GREATER);break;case Jr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=nt}},setLocked:function(nt){I=nt},setClear:function(nt){gt!==nt&&(gt=nt,ht&&(nt=1-nt),i.clearDepth(nt))},reset:function(){I=!1,$=null,ut=null,gt=null,ht=!1}}}function s(){let I=!1,ht=null,$=null,ut=null,gt=null,nt=null,Tt=null,wt=null,le=null;return{setTest:function(Zt){I||(Zt?J(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Zt){ht!==Zt&&!I&&(i.stencilMask(Zt),ht=Zt)},setFunc:function(Zt,fn,Tn){($!==Zt||ut!==fn||gt!==Tn)&&(i.stencilFunc(Zt,fn,Tn),$=Zt,ut=fn,gt=Tn)},setOp:function(Zt,fn,Tn){(nt!==Zt||Tt!==fn||wt!==Tn)&&(i.stencilOp(Zt,fn,Tn),nt=Zt,Tt=fn,wt=Tn)},setLocked:function(Zt){I=Zt},setClear:function(Zt){le!==Zt&&(i.clearStencil(Zt),le=Zt)},reset:function(){I=!1,ht=null,$=null,ut=null,gt=null,nt=null,Tt=null,wt=null,le=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,f={},d={},h={},p=new WeakMap,m=[],v=null,A=!1,u=null,M=null,T=null,y=null,S=null,w=null,E=null,_=new Ht(0,0,0),b=0,B=!1,R=null,L=null,G=null,P=null,k=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,et=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=et>=1):N.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=et>=2);let Y=null,q={},_t=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),Ut=new Ae().fromArray(_t),rt=new Ae().fromArray(dt);function Rt(I,ht,$,ut){let gt=new Uint8Array(4),nt=i.createTexture();i.bindTexture(I,nt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<$;Tt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ht+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return nt}let W={};W[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(es),Qt(!1),pe(ul),J(i.CULL_FACE),zt(Un);function J(I){f[I]!==!0&&(i.enable(I),f[I]=!0)}function at(I){f[I]!==!1&&(i.disable(I),f[I]=!1)}function St(I,ht){return h[I]!==ht?(i.bindFramebuffer(I,ht),h[I]=ht,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ht),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function it(I,ht){let $=m,ut=!1;if(I){$=p.get(ht),$===void 0&&($=[],p.set(ht,$));let gt=I.textures;if($.length!==gt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Tt=gt.length;nt<Tt;nt++)$[nt]=i.COLOR_ATTACHMENT0+nt;$.length=gt.length,ut=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,ut=!0);ut&&i.drawBuffers($)}function It(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let oe={[Di]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[oh]:i.FUNC_REVERSE_SUBTRACT};oe[ah]=i.MIN,oe[lh]=i.MAX;let Lt={[ch]:i.ZERO,[hh]:i.ONE,[uh]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[Ah]:i.DST_COLOR,[fh]:i.DST_ALPHA,[dh]:i.ONE_MINUS_SRC_COLOR,[ml]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[ph]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(I,ht,$,ut,gt,nt,Tt,wt,le,Zt){if(I===Un){A===!0&&(at(i.BLEND),A=!1);return}if(A===!1&&(J(i.BLEND),A=!0),I!==sh){if(I!==u||Zt!==B){if((M!==Di||S!==Di)&&(i.blendEquation(i.FUNC_ADD),M=Di,S=Di),Zt)switch(I){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ft("WebGLState: Invalid blending: ",I);break}else switch(I){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fl:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pl:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",I);break}T=null,y=null,w=null,E=null,_.set(0,0,0),b=0,u=I,B=Zt}return}gt=gt||ht,nt=nt||$,Tt=Tt||ut,(ht!==M||gt!==S)&&(i.blendEquationSeparate(oe[ht],oe[gt]),M=ht,S=gt),($!==T||ut!==y||nt!==w||Tt!==E)&&(i.blendFuncSeparate(Lt[$],Lt[ut],Lt[nt],Lt[Tt]),T=$,y=ut,w=nt,E=Tt),(wt.equals(_)===!1||le!==b)&&(i.blendColor(wt.r,wt.g,wt.b,le),_.copy(wt),b=le),u=I,B=!1}function $t(I,ht){I.side===Fn?at(i.CULL_FACE):J(i.CULL_FACE);let $=I.side===We;ht&&($=!$),Qt($),I.blending===fs&&I.transparent===!1?zt(Un):zt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;a.setTest(ut),ut&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Xe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(I){R!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),R=I)}function pe(I){I!==eh?(J(i.CULL_FACE),I!==L&&(I===ul?i.cullFace(i.BACK):I===nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),L=I}function Ce(I){I!==G&&(j&&i.lineWidth(I),G=I)}function Xe(I,ht,$){I?(J(i.POLYGON_OFFSET_FILL),(P!==ht||k!==$)&&(P=ht,k=$,o.getReversed()&&(ht=-ht),i.polygonOffset(ht,$))):at(i.POLYGON_OFFSET_FILL)}function me(I){I?J(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function ye(I){I===void 0&&(I=i.TEXTURE0+Q-1),Y!==I&&(i.activeTexture(I),Y=I)}function F(I,ht,$){$===void 0&&(Y===null?$=i.TEXTURE0+Q-1:$=Y);let ut=q[$];ut===void 0&&(ut={type:void 0,texture:void 0},q[$]=ut),(ut.type!==I||ut.texture!==ht)&&(Y!==$&&(i.activeTexture($),Y=$),i.bindTexture(I,ht||W[I]),ut.type=I,ut.texture=ht)}function Ie(){let I=q[Y];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function g(){try{i.texSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function O(){try{i.texSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function st(){try{i.texStorage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function ot(){try{i.texStorage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function K(){try{i.texImage2D(...arguments)}catch(I){Ft("WebGLState:",I)}}function tt(){try{i.texImage3D(...arguments)}catch(I){Ft("WebGLState:",I)}}function lt(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function Et(I,ht){d[I]!==ht&&(i.pixelStorei(I,ht),d[I]=ht)}function ft(I){Ut.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ut.copy(I))}function ct(I){rt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),rt.copy(I))}function Ct(I,ht){let $=l.get(ht);$===void 0&&($=new WeakMap,l.set(ht,$));let ut=$.get(I);ut===void 0&&(ut=i.getUniformBlockIndex(ht,I.name),$.set(I,ut))}function Bt(I,ht){let ut=l.get(ht).get(I);c.get(ht)!==ut&&(i.uniformBlockBinding(ht,ut,I.__bindingPointIndex),c.set(ht,ut))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},Y=null,q={},h={},p=new WeakMap,m=[],v=null,A=!1,u=null,M=null,T=null,y=null,S=null,w=null,E=null,_=new Ht(0,0,0),b=0,B=!1,R=null,L=null,G=null,P=null,k=null,Ut.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:at,bindFramebuffer:St,drawBuffers:it,useProgram:It,setBlending:zt,setMaterial:$t,setFlipSided:Qt,setCullFace:pe,setLineWidth:Ce,setPolygonOffset:Xe,setScissorTest:me,activeTexture:ye,bindTexture:F,unbindTexture:Ie,compressedTexImage2D:te,compressedTexImage3D:C,texImage2D:K,texImage3D:tt,pixelStorei:Et,getParameter:lt,updateUBOMapping:Ct,uniformBlockBinding:Bt,texStorage2D:st,texStorage3D:ot,texSubImage2D:g,texSubImage3D:O,compressedTexSubImage2D:H,compressedTexSubImage3D:Z,scissor:ft,viewport:ct,reset:kt}}function xg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,f=new WeakMap,d=new Set,h,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,g){return m?new OffscreenCanvas(C,g):Is("canvas")}function A(C,g,O){let H=1,Z=te(C);if((Z.width>O||Z.height>O)&&(H=O/Math.max(Z.width,Z.height)),H<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(H*Z.width),ot=Math.floor(H*Z.height);h===void 0&&(h=v(st,ot));let K=g?v(st,ot):h;return K.width=st,K.height=ot,K.getContext("2d").drawImage(C,0,0,st,ot),Pt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+st+"x"+ot+")."),K}else return"data"in C&&Pt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function u(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,g,O,H,Z,st=!1){if(C!==null){if(i[C]!==void 0)return i[C];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot;H&&(ot=t.get("EXT_texture_norm16"),ot||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=g;if(g===i.RED&&(O===i.FLOAT&&(K=i.R32F),O===i.HALF_FLOAT&&(K=i.R16F),O===i.UNSIGNED_BYTE&&(K=i.R8),O===i.UNSIGNED_SHORT&&ot&&(K=ot.R16_EXT),O===i.SHORT&&ot&&(K=ot.R16_SNORM_EXT)),g===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.R8UI),O===i.UNSIGNED_SHORT&&(K=i.R16UI),O===i.UNSIGNED_INT&&(K=i.R32UI),O===i.BYTE&&(K=i.R8I),O===i.SHORT&&(K=i.R16I),O===i.INT&&(K=i.R32I)),g===i.RG&&(O===i.FLOAT&&(K=i.RG32F),O===i.HALF_FLOAT&&(K=i.RG16F),O===i.UNSIGNED_BYTE&&(K=i.RG8),O===i.UNSIGNED_SHORT&&ot&&(K=ot.RG16_EXT),O===i.SHORT&&ot&&(K=ot.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RG8UI),O===i.UNSIGNED_SHORT&&(K=i.RG16UI),O===i.UNSIGNED_INT&&(K=i.RG32UI),O===i.BYTE&&(K=i.RG8I),O===i.SHORT&&(K=i.RG16I),O===i.INT&&(K=i.RG32I)),g===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGB8UI),O===i.UNSIGNED_SHORT&&(K=i.RGB16UI),O===i.UNSIGNED_INT&&(K=i.RGB32UI),O===i.BYTE&&(K=i.RGB8I),O===i.SHORT&&(K=i.RGB16I),O===i.INT&&(K=i.RGB32I)),g===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),O===i.UNSIGNED_INT&&(K=i.RGBA32UI),O===i.BYTE&&(K=i.RGBA8I),O===i.SHORT&&(K=i.RGBA16I),O===i.INT&&(K=i.RGBA32I)),g===i.RGB&&(O===i.UNSIGNED_SHORT&&ot&&(K=ot.RGB16_EXT),O===i.SHORT&&ot&&(K=ot.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),g===i.RGBA){let tt=st?Rs:jt.getTransfer(Z);O===i.FLOAT&&(K=i.RGBA32F),O===i.HALF_FLOAT&&(K=i.RGBA16F),O===i.UNSIGNED_BYTE&&(K=tt===Kt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ot&&(K=ot.RGBA16_EXT),O===i.SHORT&&ot&&(K=ot.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function S(C,g){let O;return C?g===null||g===Sn||g===As?O=i.DEPTH24_STENCIL8:g===wn?O=i.DEPTH32F_STENCIL8:g===ps&&(O=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Sn||g===As?O=i.DEPTH_COMPONENT24:g===wn?O=i.DEPTH_COMPONENT32F:g===ps&&(O=i.DEPTH_COMPONENT16),O}function w(C,g){return u(C)===!0||C.isFramebufferTexture&&C.minFilter!==Pe&&C.minFilter!==Re?Math.log2(Math.max(g.width,g.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?g.mipmaps.length:1}function E(C){let g=C.target;g.removeEventListener("dispose",E),b(g),g.isVideoTexture&&f.delete(g),g.isHTMLTexture&&d.delete(g)}function _(C){let g=C.target;g.removeEventListener("dispose",_),R(g)}function b(C){let g=n.get(C);if(g.__webglInit===void 0)return;let O=C.source,H=p.get(O);if(H){let Z=H[g.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&B(C),Object.keys(H).length===0&&p.delete(O)}n.remove(C)}function B(C){let g=n.get(C);i.deleteTexture(g.__webglTexture);let O=C.source,H=p.get(O);delete H[g.__cacheKey],o.memory.textures--}function R(C){let g=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(g.__webglFramebuffer[H]))for(let Z=0;Z<g.__webglFramebuffer[H].length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[H][Z]);else i.deleteFramebuffer(g.__webglFramebuffer[H]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[H])}else{if(Array.isArray(g.__webglFramebuffer))for(let H=0;H<g.__webglFramebuffer.length;H++)i.deleteFramebuffer(g.__webglFramebuffer[H]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let H=0;H<g.__webglColorRenderbuffer.length;H++)g.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[H]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let O=C.textures;for(let H=0,Z=O.length;H<Z;H++){let st=n.get(O[H]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(O[H])}n.remove(C)}let L=0;function G(){L=0}function P(){return L}function k(C){L=C}function Q(){let C=L;return C>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function j(C){let g=[];return g.push(C.wrapS),g.push(C.wrapT),g.push(C.wrapR||0),g.push(C.magFilter),g.push(C.minFilter),g.push(C.anisotropy),g.push(C.internalFormat),g.push(C.format),g.push(C.type),g.push(C.generateMipmaps),g.push(C.premultiplyAlpha),g.push(C.flipY),g.push(C.unpackAlignment),g.push(C.colorSpace),g.join()}function et(C,g){let O=n.get(C);if(C.isVideoTexture&&F(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let H=C.image;if(H===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(O,C,g);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+g)}function N(C,g){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){at(O,C,g);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+g)}function Y(C,g){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){at(O,C,g);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+g)}function q(C,g){let O=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&O.__version!==C.version){St(O,C,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+g)}let _t={[Kr]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},dt={[Pe]:i.NEAREST,[wh]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Ut={[Th]:i.NEVER,[Ih]:i.ALWAYS,[Ph]:i.LESS,[fa]:i.LEQUAL,[Bh]:i.EQUAL,[pa]:i.GEQUAL,[Dh]:i.GREATER,[Rh]:i.NOTEQUAL};function rt(C,g){if(g.type===wn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Re||g.magFilter===Po||g.magFilter===er||g.magFilter===mi||g.minFilter===Re||g.minFilter===Po||g.minFilter===er||g.minFilter===mi)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,_t[g.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,_t[g.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,_t[g.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,dt[g.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,dt[g.minFilter]),g.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ut[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Pe||g.minFilter!==er&&g.minFilter!==mi||g.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Rt(C,g){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,g.addEventListener("dispose",E));let H=g.source,Z=p.get(H);Z===void 0&&(Z={},p.set(H,Z));let st=j(g);if(st!==C.__cacheKey){Z[st]===void 0&&(Z[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Z[st].usedTimes++;let ot=Z[C.__cacheKey];ot!==void 0&&(Z[C.__cacheKey].usedTimes--,ot.usedTimes===0&&B(g)),C.__cacheKey=st,C.__webglTexture=Z[st].texture}return O}function W(C,g,O){return Math.floor(Math.floor(C/O)/g)}function J(C,g,O,H){let st=C.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,O,H,g.data);else{st.sort((Et,ft)=>Et.start-ft.start);let ot=0;for(let Et=1;Et<st.length;Et++){let ft=st[ot],ct=st[Et],Ct=ft.start+ft.count,Bt=W(ct.start,g.width,4),kt=W(ft.start,g.width,4);ct.start<=Ct+1&&Bt===kt&&W(ct.start+ct.count-1,g.width,4)===Bt?ft.count=Math.max(ft.count,ct.start+ct.count-ft.start):(++ot,st[ot]=ct)}st.length=ot+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Et=0,ft=st.length;Et<ft;Et++){let ct=st[Et],Ct=Math.floor(ct.start/4),Bt=Math.ceil(ct.count/4),kt=Ct%g.width,I=Math.floor(Ct/g.width),ht=Bt,$=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,kt,I,ht,$,O,H,g.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function at(C,g,O){let H=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(H=i.TEXTURE_3D);let Z=Rt(C,g),st=g.source;e.bindTexture(H,C.__webglTexture,i.TEXTURE0+O);let ot=n.get(st);if(st.version!==ot.__version||Z===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let $=jt.getPrimaries(jt.workingColorSpace),ut=g.colorSpace===qn?null:jt.getPrimaries(g.colorSpace),gt=g.colorSpace===qn||$===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let tt=A(g.image,!1,s.maxTextureSize);tt=Ie(g,tt);let lt=r.convert(g.format,g.colorSpace),Et=r.convert(g.type),ft=y(g.internalFormat,lt,Et,g.normalized,g.colorSpace,g.isVideoTexture);rt(H,g);let ct,Ct=g.mipmaps,Bt=g.isVideoTexture!==!0,kt=ot.__version===void 0||Z===!0,I=st.dataReady,ht=w(g,tt);if(g.isDepthTexture)ft=S(g.format===gi,g.type),kt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,ft,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,ft,tt.width,tt.height,0,lt,Et,null));else if(g.isDataTexture)if(Ct.length>0){Bt&&kt&&e.texStorage2D(i.TEXTURE_2D,ht,ft,Ct[0].width,Ct[0].height);for(let $=0,ut=Ct.length;$<ut;$++)ct=Ct[$],Bt?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ct.width,ct.height,lt,Et,ct.data):e.texImage2D(i.TEXTURE_2D,$,ft,ct.width,ct.height,0,lt,Et,ct.data);g.generateMipmaps=!1}else Bt?(kt&&e.texStorage2D(i.TEXTURE_2D,ht,ft,tt.width,tt.height),I&&J(g,tt,lt,Et)):e.texImage2D(i.TEXTURE_2D,0,ft,tt.width,tt.height,0,lt,Et,tt.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Bt&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ft,Ct[0].width,Ct[0].height,tt.depth);for(let $=0,ut=Ct.length;$<ut;$++)if(ct=Ct[$],g.format!==hn)if(lt!==null)if(Bt){if(I)if(g.layerUpdates.size>0){let gt=kl(ct.width,ct.height,g.format,g.type);for(let nt of g.layerUpdates){let Tt=ct.data.subarray(nt*gt/ct.data.BYTES_PER_ELEMENT,(nt+1)*gt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,nt,ct.width,ct.height,1,lt,Tt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ct.width,ct.height,tt.depth,lt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,ft,ct.width,ct.height,tt.depth,0,ct.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ct.width,ct.height,tt.depth,lt,Et,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,ft,ct.width,ct.height,tt.depth,0,lt,Et,ct.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{Bt&&kt&&e.texStorage2D(i.TEXTURE_2D,ht,ft,Ct[0].width,Ct[0].height);for(let $=0,ut=Ct.length;$<ut;$++)ct=Ct[$],g.format!==hn?lt!==null?Bt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ct.width,ct.height,lt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,$,ft,ct.width,ct.height,0,ct.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ct.width,ct.height,lt,Et,ct.data):e.texImage2D(i.TEXTURE_2D,$,ft,ct.width,ct.height,0,lt,Et,ct.data)}else if(g.isDataArrayTexture)if(Bt){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,ft,tt.width,tt.height,tt.depth),I)if(g.layerUpdates.size>0){let $=kl(tt.width,tt.height,g.format,g.type);for(let ut of g.layerUpdates){let gt=tt.data.subarray(ut*$/tt.data.BYTES_PER_ELEMENT,(ut+1)*$/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,tt.width,tt.height,1,lt,Et,gt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,lt,Et,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,tt.width,tt.height,tt.depth,0,lt,Et,tt.data);else if(g.isData3DTexture)Bt?(kt&&e.texStorage3D(i.TEXTURE_3D,ht,ft,tt.width,tt.height,tt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,lt,Et,tt.data)):e.texImage3D(i.TEXTURE_3D,0,ft,tt.width,tt.height,tt.depth,0,lt,Et,tt.data);else if(g.isFramebufferTexture){if(kt)if(Bt)e.texStorage2D(i.TEXTURE_2D,ht,ft,tt.width,tt.height);else{let $=tt.width,ut=tt.height;for(let gt=0;gt<ht;gt++)e.texImage2D(i.TEXTURE_2D,gt,ft,$,ut,0,lt,Et,null),$>>=1,ut>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),tt.parentNode!==$){$.appendChild(tt),d.add(g),$.onpaint=ut=>{let gt=ut.changedElements;for(let nt of d)gt.includes(nt.image)&&(nt.needsUpdate=!0)},$.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,tt);else{let gt=i.RGBA,nt=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,gt,nt,Tt,tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Bt&&kt){let $=te(Ct[0]);e.texStorage2D(i.TEXTURE_2D,ht,ft,$.width,$.height)}for(let $=0,ut=Ct.length;$<ut;$++)ct=Ct[$],Bt?I&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,lt,Et,ct):e.texImage2D(i.TEXTURE_2D,$,ft,lt,Et,ct);g.generateMipmaps=!1}else if(Bt){if(kt){let $=te(tt);e.texStorage2D(i.TEXTURE_2D,ht,ft,$.width,$.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,Et,tt)}else e.texImage2D(i.TEXTURE_2D,0,ft,lt,Et,tt);u(g)&&M(H),ot.__version=st.version,g.onUpdate&&g.onUpdate(g)}C.__version=g.version}function St(C,g,O){if(g.image.length!==6)return;let H=Rt(C,g),Z=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);let st=n.get(Z);if(Z.version!==st.__version||H===!0){e.activeTexture(i.TEXTURE0+O);let ot=jt.getPrimaries(jt.workingColorSpace),K=g.colorSpace===qn?null:jt.getPrimaries(g.colorSpace),tt=g.colorSpace===qn||ot===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let lt=g.isCompressedTexture||g.image[0].isCompressedTexture,Et=g.image[0]&&g.image[0].isDataTexture,ft=[];for(let nt=0;nt<6;nt++)!lt&&!Et?ft[nt]=A(g.image[nt],!0,s.maxCubemapSize):ft[nt]=Et?g.image[nt].image:g.image[nt],ft[nt]=Ie(g,ft[nt]);let ct=ft[0],Ct=r.convert(g.format,g.colorSpace),Bt=r.convert(g.type),kt=y(g.internalFormat,Ct,Bt,g.normalized,g.colorSpace),I=g.isVideoTexture!==!0,ht=st.__version===void 0||H===!0,$=Z.dataReady,ut=w(g,ct);rt(i.TEXTURE_CUBE_MAP,g);let gt;if(lt){I&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,kt,ct.width,ct.height);for(let nt=0;nt<6;nt++){gt=ft[nt].mipmaps;for(let Tt=0;Tt<gt.length;Tt++){let wt=gt[Tt];g.format!==hn?Ct!==null?I?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,wt.width,wt.height,Ct,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,kt,wt.width,wt.height,0,wt.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,wt.width,wt.height,Ct,Bt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,kt,wt.width,wt.height,0,Ct,Bt,wt.data)}}}else{if(gt=g.mipmaps,I&&ht){gt.length>0&&ut++;let nt=te(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,kt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Et){I?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ft[nt].width,ft[nt].height,Ct,Bt,ft[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,kt,ft[nt].width,ft[nt].height,0,Ct,Bt,ft[nt].data);for(let Tt=0;Tt<gt.length;Tt++){let le=gt[Tt].image[nt].image;I?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,le.width,le.height,Ct,Bt,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,kt,le.width,le.height,0,Ct,Bt,le.data)}}else{I?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ct,Bt,ft[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,kt,Ct,Bt,ft[nt]);for(let Tt=0;Tt<gt.length;Tt++){let wt=gt[Tt];I?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,Ct,Bt,wt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,kt,Ct,Bt,wt.image[nt])}}}u(g)&&M(i.TEXTURE_CUBE_MAP),st.__version=Z.version,g.onUpdate&&g.onUpdate(g)}C.__version=g.version}function it(C,g,O,H,Z,st){let ot=r.convert(O.format,O.colorSpace),K=r.convert(O.type),tt=y(O.internalFormat,ot,K,O.normalized,O.colorSpace),lt=n.get(g),Et=n.get(O);if(Et.__renderTarget=g,!lt.__hasExternalTextures){let ft=Math.max(1,g.width>>st),ct=Math.max(1,g.height>>st);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,st,tt,ft,ct,g.depth,0,ot,K,null):e.texImage2D(Z,st,tt,ft,ct,0,ot,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ye(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,Z,Et.__webglTexture,0,me(g)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,Z,Et.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(C,g,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),g.depthBuffer){let H=g.depthTexture,Z=H&&H.isDepthTexture?H.type:null,st=S(g.stencilBuffer,Z),ot=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(g),st,g.width,g.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(g),st,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,st,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,C)}else{let H=g.textures;for(let Z=0;Z<H.length;Z++){let st=H[Z],ot=r.convert(st.format,st.colorSpace),K=r.convert(st.type),tt=y(st.internalFormat,ot,K,st.normalized,st.colorSpace);ye(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(g),tt,g.width,g.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(g),tt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,tt,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(C,g,O){let H=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(g.depthTexture);if(Z.__renderTarget=g,(!Z.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),H){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,g.depthTexture.addEventListener("dispose",E)),Z.__webglTexture===void 0){Z.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),rt(i.TEXTURE_CUBE_MAP,g.depthTexture);let lt=r.convert(g.depthTexture.format),Et=r.convert(g.depthTexture.type),ft;g.depthTexture.format===In?ft=i.DEPTH_COMPONENT24:g.depthTexture.format===gi&&(ft=i.DEPTH24_STENCIL8);for(let ct=0;ct<6;ct++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ft,g.width,g.height,0,lt,Et,null)}}else et(g.depthTexture,0);let st=Z.__webglTexture,ot=me(g),K=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,tt=g.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===In)ye(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,st,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,st,0);else if(g.depthTexture.format===gi)ye(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,st,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(C){let g=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==C.depthTexture){let H=C.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),H){let Z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,H.removeEventListener("dispose",Z)};H.addEventListener("dispose",Z),g.__depthDisposeCallback=Z}g.__boundDepthTexture=H}if(C.depthTexture&&!g.__autoAllocateDepthBuffer)if(O)for(let H=0;H<6;H++)oe(g.__webglFramebuffer[H],C,H);else{let H=C.texture.mipmaps;H&&H.length>0?oe(g.__webglFramebuffer[0],C,0):oe(g.__webglFramebuffer,C,0)}else if(O){g.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[H]),g.__webglDepthbuffer[H]===void 0)g.__webglDepthbuffer[H]=i.createRenderbuffer(),It(g.__webglDepthbuffer[H],C,!1);else{let Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=g.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,st)}}else{let H=C.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),It(g.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,st)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(C,g,O){let H=n.get(C);g!==void 0&&it(H.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Lt(C)}function $t(C){let g=C.texture,O=n.get(C),H=n.get(g);C.addEventListener("dispose",_);let Z=C.textures,st=C.isWebGLCubeRenderTarget===!0,ot=Z.length>1;if(ot||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=g.version,o.memory.textures++),st){O.__webglFramebuffer=[];for(let K=0;K<6;K++)if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer[K]=[];for(let tt=0;tt<g.mipmaps.length;tt++)O.__webglFramebuffer[K][tt]=i.createFramebuffer()}else O.__webglFramebuffer[K]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer=[];for(let K=0;K<g.mipmaps.length;K++)O.__webglFramebuffer[K]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ot)for(let K=0,tt=Z.length;K<tt;K++){let lt=n.get(Z[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ye(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){let tt=Z[K];O.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[K]);let lt=r.convert(tt.format,tt.colorSpace),Et=r.convert(tt.type),ft=y(tt.internalFormat,lt,Et,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),ct=me(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,O.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),It(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),rt(i.TEXTURE_CUBE_MAP,g);for(let K=0;K<6;K++)if(g.mipmaps&&g.mipmaps.length>0)for(let tt=0;tt<g.mipmaps.length;tt++)it(O.__webglFramebuffer[K][tt],C,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,tt);else it(O.__webglFramebuffer[K],C,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);u(g)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let K=0,tt=Z.length;K<tt;K++){let lt=Z[K],Et=n.get(lt),ft=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Et.__webglTexture),rt(ft,lt),it(O.__webglFramebuffer,C,lt,i.COLOR_ATTACHMENT0+K,ft,0),u(lt)&&M(ft)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,H.__webglTexture),rt(K,g),g.mipmaps&&g.mipmaps.length>0)for(let tt=0;tt<g.mipmaps.length;tt++)it(O.__webglFramebuffer[tt],C,g,i.COLOR_ATTACHMENT0,K,tt);else it(O.__webglFramebuffer,C,g,i.COLOR_ATTACHMENT0,K,0);u(g)&&M(K),e.unbindTexture()}C.depthBuffer&&Lt(C)}function Qt(C){let g=C.textures;for(let O=0,H=g.length;O<H;O++){let Z=g[O];if(u(Z)){let st=T(C),ot=n.get(Z).__webglTexture;e.bindTexture(st,ot),M(st),e.unbindTexture()}}}let pe=[],Ce=[];function Xe(C){if(C.samples>0){if(ye(C)===!1){let g=C.textures,O=C.width,H=C.height,Z=i.COLOR_BUFFER_BIT,st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=n.get(C),K=g.length>1;if(K)for(let lt=0;lt<g.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let tt=C.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let lt=0;lt<g.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);let Et=n.get(g[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,O,H,0,0,O,H,Z,i.NEAREST),c===!0&&(pe.length=0,Ce.length=0,pe.push(i.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(pe.push(st),Ce.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<g.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);let Et=n.get(g[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let g=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function me(C){return Math.min(s.maxSamples,C.samples)}function ye(C){let g=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function F(C){let g=o.render.frame;f.get(C)!==g&&(f.set(C,g),C.update())}function Ie(C,g){let O=C.colorSpace,H=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Ds&&O!==qn&&(jt.getTransfer(O)===Kt?(H!==hn||Z!==Ze)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",O)),g}function te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=G,this.getTextureUnits=P,this.setTextureUnits=k,this.setTexture2D=et,this.setTexture2DArray=N,this.setTexture3D=Y,this.setTextureCube=q,this.rebindTextures=zt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=Qt,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=ye,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function yg(i,t){function e(n,s=qn){let r,o=jt.getTransfer(s);if(n===Ze)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bl)return i.BYTE;if(n===El)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===Sn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Bl)return i.RGB;if(n===hn)return i.RGBA;if(n===In)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Io)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Fo)return i.RG_INTEGER;if(n===Uo)return i.RGBA_INTEGER;if(n===nr||n===ir||n===sr||n===rr)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lo||n===Oo||n===No||n===ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===Vo||n===Go||n===Ho||n===Wo||n===or||n===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zo||n===Vo)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ho)return r.COMPRESSED_R11_EAC;if(n===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qo||n===Yo||n===jo||n===qo||n===Zo||n===Jo||n===Ko||n===$o||n===ta||n===ea||n===na||n===ia||n===sa||n===ra)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ta)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===na)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ia)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sa)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ra)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oa||n===aa||n===la)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oa)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ca||n===ha||n===ar||n===ua)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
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

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:vg,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new Hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends yn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,d=null,h=null,p=null,m=null,v=typeof XRWebGLBinding<"u",A=new $l,u={},M=e.getContextAttributes(),T=null,y=null,S=[],w=[],E=new Dt,_=null,b=null,B=new Ye;B.viewport=new Ae;let R=new Ye;R.viewport=new Ae;let L=[B,R],G=new bo,P=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=S[W];return J===void 0&&(J=new as,S[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=S[W];return J===void 0&&(J=new as,S[W]=J),J.getGripSpace()},this.getHand=function(W){let J=S[W];return J===void 0&&(J=new as,S[W]=J),J.getHandSpace()};function Q(W){let J=w.indexOf(W.inputSource);if(J===-1)return;let at=S[J];at!==void 0&&(at.update(W.inputSource,W.frame,l||o),at.dispatchEvent({type:W.type,data:W.inputSource}))}function j(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",et);for(let W=0;W<S.length;W++){let J=w[W];J!==null&&(w[W]=null,S[W].disconnect(J))}P=null,k=null,A.reset();for(let W in u)delete u[W];if(t.setRenderTarget(T),p=null,h=null,d=null,s=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(E.width,E.height,!1),b!==null){let W=b.camera;W.fov=b.fov,W.zoom=b.zoom,W.updateProjectionMatrix(),b=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",j),s.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,St=null,it=null;M.depth&&(it=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=M.stencil?gi:In,St=M.stencil?As:Sn);let It={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(It),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new qe(h.textureWidth,h.textureHeight,{format:hn,type:Ze,depthTexture:new oi(h.textureWidth,h.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let at={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new qe(p.framebufferWidth,p.framebufferHeight,{format:hn,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function et(W){for(let J=0;J<W.removed.length;J++){let at=W.removed[J],St=w.indexOf(at);St>=0&&(w[St]=null,S[St].disconnect(at))}for(let J=0;J<W.added.length;J++){let at=W.added[J],St=w.indexOf(at);if(St===-1){for(let It=0;It<S.length;It++)if(It>=w.length){w.push(at),St=It;break}else if(w[It]===null){w[It]=at,St=It;break}if(St===-1)break}let it=S[St];it&&it.connect(at)}}let N=new U,Y=new U;function q(W,J,at){N.setFromMatrixPosition(J.matrixWorld),Y.setFromMatrixPosition(at.matrixWorld);let St=N.distanceTo(Y),it=J.projectionMatrix.elements,It=at.projectionMatrix.elements,oe=it[14]/(it[10]-1),Lt=it[14]/(it[10]+1),zt=(it[9]+1)/it[5],$t=(it[9]-1)/it[5],Qt=(it[8]-1)/it[0],pe=(It[8]+1)/It[0],Ce=oe*Qt,Xe=oe*pe,me=St/(-Qt+pe),ye=me*-Qt;if(J.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ye),W.translateZ(me),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),it[10]===-1)W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let F=oe+me,Ie=Lt+me,te=Ce-ye,C=Xe+(St-ye),g=zt*Lt/Ie*F,O=$t*Lt/Ie*F;W.projectionMatrix.makePerspective(te,C,g,O,F,Ie),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function _t(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,at=W.far;A.texture!==null&&(A.depthNear>0&&(J=A.depthNear),A.depthFar>0&&(at=A.depthFar)),G.near=R.near=B.near=J,G.far=R.far=B.far=at,(P!==G.near||k!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),P=G.near,k=G.far),G.layers.mask=W.layers.mask|6,B.layers.mask=G.layers.mask&-5,R.layers.mask=G.layers.mask&-3;let St=W.parent,it=G.cameras;_t(G,St);for(let It=0;It<it.length;It++)_t(it[It],St);it.length===2?q(G,B,R):G.projectionMatrix.copy(B.projectionMatrix),b===null&&W.isPerspectiveCamera&&(b={camera:W,fov:W.fov,zoom:W.zoom}),dt(W,G,St)};function dt(W,J,at){at===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(at.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ss*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(W){c=W,h!==null&&(h.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(G)},this.getCameraTexture=function(W){return u[W]};let Ut=null;function rt(W,J){if(f=J.getViewerPose(l||o),m=J,f!==null){let at=f.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let St=!1;at.length!==G.cameras.length&&(G.cameras.length=0,St=!0);for(let Lt=0;Lt<at.length;Lt++){let zt=at[Lt],$t=null;if(p!==null)$t=p.getViewport(zt);else{let pe=d.getViewSubImage(h,zt);$t=pe.viewport,Lt===0&&(t.setRenderTargetTextures(y,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(y))}let Qt=L[Lt];Qt===void 0&&(Qt=new Ye,Qt.layers.enable(Lt),Qt.viewport=new Ae,L[Lt]=Qt),Qt.matrix.fromArray(zt.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(zt.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set($t.x,$t.y,$t.width,$t.height),Lt===0&&(G.matrix.copy(Qt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),St===!0&&G.cameras.push(Qt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Lt=d.getDepthInformation(at[0]);Lt&&Lt.isValid&&Lt.texture&&A.init(Lt,s.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let Lt=0;Lt<at.length;Lt++){let zt=at[Lt].camera;if(zt){let $t=u[zt];$t||($t=new Vs,u[zt]=$t);let Qt=d.getCameraImage(zt);$t.sourceTexture=Qt}}}}for(let at=0;at<S.length;at++){let St=w[at],it=S[at];St!==null&&it!==void 0&&it.update(St,J,l||o)}Ut&&Ut(W,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let Rt=new cu;Rt.setAnimationLoop(rt),this.setAnimationLoop=function(W){Ut=W},this.dispose=function(){}}},Sg=new fe,Au=new Ot;Au.set(-1,0,0,0,1,0,0,0,1);function wg(i,t){function e(A,u){A.matrixAutoUpdate===!0&&A.updateMatrix(),u.value.copy(A.matrix)}function n(A,u){u.color.getRGB(A.fogColor.value,Ll(i)),u.isFog?(A.fogNear.value=u.near,A.fogFar.value=u.far):u.isFogExp2&&(A.fogDensity.value=u.density)}function s(A,u,M,T,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(A,u):u.isMeshLambertMaterial?(r(A,u),u.envMap&&(A.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(A,u),d(A,u)):u.isMeshPhongMaterial?(r(A,u),f(A,u),u.envMap&&(A.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(A,u),h(A,u),u.isMeshPhysicalMaterial&&p(A,u,y)):u.isMeshMatcapMaterial?(r(A,u),m(A,u)):u.isMeshDepthMaterial?r(A,u):u.isMeshDistanceMaterial?(r(A,u),v(A,u)):u.isMeshNormalMaterial?r(A,u):u.isLineBasicMaterial?(o(A,u),u.isLineDashedMaterial&&a(A,u)):u.isPointsMaterial?c(A,u,M,T):u.isSpriteMaterial?l(A,u):u.isShadowMaterial?(A.color.value.copy(u.color),A.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(A,u){A.opacity.value=u.opacity,u.color&&A.diffuse.value.copy(u.color),u.emissive&&A.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(A.map.value=u.map,e(u.map,A.mapTransform)),u.alphaMap&&(A.alphaMap.value=u.alphaMap,e(u.alphaMap,A.alphaMapTransform)),u.bumpMap&&(A.bumpMap.value=u.bumpMap,e(u.bumpMap,A.bumpMapTransform),A.bumpScale.value=u.bumpScale,u.side===We&&(A.bumpScale.value*=-1)),u.normalMap&&(A.normalMap.value=u.normalMap,e(u.normalMap,A.normalMapTransform),A.normalScale.value.copy(u.normalScale),u.side===We&&A.normalScale.value.negate()),u.displacementMap&&(A.displacementMap.value=u.displacementMap,e(u.displacementMap,A.displacementMapTransform),A.displacementScale.value=u.displacementScale,A.displacementBias.value=u.displacementBias),u.emissiveMap&&(A.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,A.emissiveMapTransform)),u.specularMap&&(A.specularMap.value=u.specularMap,e(u.specularMap,A.specularMapTransform)),u.alphaTest>0&&(A.alphaTest.value=u.alphaTest);let M=t.get(u),T=M.envMap,y=M.envMapRotation;T&&(A.envMap.value=T,A.envMapRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(Au),A.reflectivity.value=u.reflectivity,A.ior.value=u.ior,A.refractionRatio.value=u.refractionRatio),u.lightMap&&(A.lightMap.value=u.lightMap,A.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,A.lightMapTransform)),u.aoMap&&(A.aoMap.value=u.aoMap,A.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,A.aoMapTransform))}function o(A,u){A.diffuse.value.copy(u.color),A.opacity.value=u.opacity,u.map&&(A.map.value=u.map,e(u.map,A.mapTransform))}function a(A,u){A.dashSize.value=u.dashSize,A.totalSize.value=u.dashSize+u.gapSize,A.scale.value=u.scale}function c(A,u,M,T){A.diffuse.value.copy(u.color),A.opacity.value=u.opacity,A.size.value=u.size*M,A.scale.value=T*.5,u.map&&(A.map.value=u.map,e(u.map,A.uvTransform)),u.alphaMap&&(A.alphaMap.value=u.alphaMap,e(u.alphaMap,A.alphaMapTransform)),u.alphaTest>0&&(A.alphaTest.value=u.alphaTest)}function l(A,u){A.diffuse.value.copy(u.color),A.opacity.value=u.opacity,A.rotation.value=u.rotation,u.map&&(A.map.value=u.map,e(u.map,A.mapTransform)),u.alphaMap&&(A.alphaMap.value=u.alphaMap,e(u.alphaMap,A.alphaMapTransform)),u.alphaTest>0&&(A.alphaTest.value=u.alphaTest)}function f(A,u){A.specular.value.copy(u.specular),A.shininess.value=Math.max(u.shininess,1e-4)}function d(A,u){u.gradientMap&&(A.gradientMap.value=u.gradientMap)}function h(A,u){A.metalness.value=u.metalness,u.metalnessMap&&(A.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,A.metalnessMapTransform)),A.roughness.value=u.roughness,u.roughnessMap&&(A.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,A.roughnessMapTransform)),u.envMap&&(A.envMapIntensity.value=u.envMapIntensity)}function p(A,u,M){A.ior.value=u.ior,u.sheen>0&&(A.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),A.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(A.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,A.sheenColorMapTransform)),u.sheenRoughnessMap&&(A.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,A.sheenRoughnessMapTransform))),u.clearcoat>0&&(A.clearcoat.value=u.clearcoat,A.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(A.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,A.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(A.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===We&&A.clearcoatNormalScale.value.negate())),u.dispersion>0&&(A.dispersion.value=u.dispersion),u.retroreflectivity>0&&(A.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(A.iridescence.value=u.iridescence,A.iridescenceIOR.value=u.iridescenceIOR,A.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],A.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(A.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,A.iridescenceMapTransform)),u.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),u.transmission>0&&(A.transmission.value=u.transmission,A.transmissionSamplerMap.value=M.texture,A.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(A.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,A.transmissionMapTransform)),A.thickness.value=u.thickness,u.thicknessMap&&(A.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=u.attenuationDistance,A.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(A.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(A.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=u.specularIntensity,A.specularColor.value.copy(u.specularColor),u.specularColorMap&&(A.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,A.specularColorMapTransform)),u.specularIntensityMap&&(A.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,A.specularIntensityMapTransform))}function m(A,u){u.matcap&&(A.matcap.value=u.matcap)}function v(A,u){let M=t.get(u).light;A.referencePosition.value.setFromMatrixPosition(M.matrixWorld),A.nearDistance.value=M.shadow.camera.near,A.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){let w=S.program;n.uniformBlockBinding(y,w)}function l(y,S){let w=s[y.id];w===void 0&&(A(y),w=f(y),s[y.id]=w,y.addEventListener("dispose",M));let E=S.program;n.updateUBOMapping(y,E);let _=t.render.frame;r[y.id]!==_&&(h(y),r[y.id]=_)}function f(y){let S=d();y.__bindingPointIndex=S;let w=i.createBuffer(),E=y.__size,_=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,E,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,w),w}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let S=s[y.id],w=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,b=w.length;_<b;_++){let B=w[_];if(Array.isArray(B))for(let R=0,L=B.length;R<L;R++)p(B[R],_,R,E);else p(B,_,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,S,w,E){if(v(y,S,w,E)===!0){let _=y.__offset,b=y.value;if(Array.isArray(b)){let B=0;for(let R=0;R<b.length;R++){let L=b[R],G=u(L);m(L,y.__data,B),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(B+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function m(y,S,w){typeof y=="number"||typeof y=="boolean"?S[0]=y:y.isMatrix3?(S[0]=y.elements[0],S[1]=y.elements[1],S[2]=y.elements[2],S[3]=0,S[4]=y.elements[3],S[5]=y.elements[4],S[6]=y.elements[5],S[7]=0,S[8]=y.elements[6],S[9]=y.elements[7],S[10]=y.elements[8],S[11]=0):ArrayBuffer.isView(y)?S.set(new y.constructor(y.buffer,y.byteOffset,S.length)):y.toArray(S,w)}function v(y,S,w,E){let _=y.value,b=S+"_"+w;if(E[b]===void 0)return typeof _=="number"||typeof _=="boolean"?E[b]=_:ArrayBuffer.isView(_)?E[b]=_.slice():E[b]=_.clone(),!0;{let B=E[b];if(typeof _=="number"||typeof _=="boolean"){if(B!==_)return E[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(B.equals(_)===!1)return B.copy(_),!0}}return!1}function A(y){let S=y.uniforms,w=0,E=16;for(let b=0,B=S.length;b<B;b++){let R=Array.isArray(S[b])?S[b]:[S[b]];for(let L=0,G=R.length;L<G;L++){let P=R[L],k=Array.isArray(P.value)?P.value:[P.value];for(let Q=0,j=k.length;Q<j;Q++){let et=k[Q],N=u(et),Y=w%E,q=Y%N.boundary,_t=Y+q;w+=q,_t!==0&&E-_t<N.storage&&(w+=E-_t),P.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=w,w+=N.storage}}}let _=w%E;return _>0&&(w+=E-_),y.__size=w,y.__cache={},this}function u(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",y),S}function M(y){let S=y.target;S.removeEventListener("dispose",M);let w=o.indexOf(S.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function T(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:T}}var Eg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function Cg(){return Ln===null&&(Ln=new so(Eg,16,16,_i,bn),Ln.name="DFG_LUT",Ln.minFilter=Re,Ln.magFilter=Re,Ln.wrapS=Rn,Ln.wrapT=Rn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var xa=class{constructor(t={}){let{canvas:e=Fh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Ze}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=p,A=new Set([Uo,Fo,Io]),u=new Set([Ze,Sn,ps,As,Do,Ro]),M=new Uint32Array(4),T=new Int32Array(4),y=new U,S=null,w=null,E=[],_=[],b=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,R=!1,L=null,G=null,P=null,k=null;this._outputColorSpace=tn;let Q=0,j=0,et=null,N=-1,Y=null,q=new Ae,_t=new Ae,dt=null,Ut=new Ht(0),rt=0,Rt=e.width,W=e.height,J=1,at=null,St=null,it=new Ae(0,0,Rt,W),It=new Ae(0,0,Rt,W),oe=!1,Lt=new cs,zt=!1,$t=!1,Qt=new fe,pe=new U,Ce=new Ae,Xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function ye(){return et===null?J:1}let F=n;function Ie(x,D){return e.getContext(x,D)}let te,C,g,O,H,Z,st,ot,K,tt,lt,Et,ft,ct,Ct,Bt,kt,I,ht,$,ut,gt,nt;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",fn,!1),F===null){let D="webgl2";if(F=Ie(D,x),F===null)throw Ie(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(x){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",fn,!1),Ft("WebGLRenderer: "+x.message),x}function Tt(){te=new FA(F),te.init(),ut=new yg(F,te),C=new wA(F,te,t,ut),g=new _g(F,te),C.reversedDepthBuffer&&h&&g.buffers.depth.setReversed(!0),G=F.createFramebuffer(),P=F.createFramebuffer(),k=F.createFramebuffer(),O=new OA(F),H=new sg,Z=new xg(F,te,g,H,C,ut,O),st=new IA(B),ot=new Nd(F),gt=new MA(F,ot),K=new UA(F,ot,O,gt),tt=new kA(F,K,ot,gt,O),I=new NA(F,C,Z),Ct=new bA(H),lt=new ig(B,st,te,C,gt,Ct),Et=new wg(B,H),ft=new og,ct=new dg(te),kt=new vA(B,st,g,tt,m,c),Bt=new gg(B,tt,C),nt=new bg(F,O,C,g),ht=new SA(F,te,O),$=new LA(F,te,O),O.programs=lt.programs,B.capabilities=C,B.extensions=te,B.properties=H,B.renderLists=ft,B.shadowMap=Bt,B.state=g,B.info=O}v!==Ze&&(b=new VA(v,e.width,e.height,a,s,r));let wt=new tc(B,F);this.xr=wt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let x=te.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=te.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(x){x!==void 0&&(J=x,this.setSize(Rt,W,!1))},this.getSize=function(x){return x.set(Rt,W)},this.setSize=function(x,D,X=!0){if(wt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=x,W=D,e.width=Math.floor(x*J),e.height=Math.floor(D*J),X===!0&&(e.style.width=x+"px",e.style.height=D+"px"),b!==null&&b.setSize(e.width,e.height),this.setViewport(0,0,x,D)},this.getDrawingBufferSize=function(x){return x.set(Rt*J,W*J).floor()},this.setDrawingBufferSize=function(x,D,X){Rt=x,W=D,J=X,e.width=Math.floor(x*X),e.height=Math.floor(D*X),this.setViewport(0,0,x,D)},this.setEffects=function(x){if(v===Ze){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let D=0;D<x.length;D++)if(x[D].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(q)},this.getViewport=function(x){return x.copy(it)},this.setViewport=function(x,D,X,z){x.isVector4?it.set(x.x,x.y,x.z,x.w):it.set(x,D,X,z),g.viewport(q.copy(it).multiplyScalar(J).round())},this.getScissor=function(x){return x.copy(It)},this.setScissor=function(x,D,X,z){x.isVector4?It.set(x.x,x.y,x.z,x.w):It.set(x,D,X,z),g.scissor(_t.copy(It).multiplyScalar(J).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(x){g.setScissorTest(oe=x)},this.setOpaqueSort=function(x){at=x},this.setTransparentSort=function(x){St=x},this.getClearColor=function(x){return x.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(x=!0,D=!0,X=!0){let z=0;if(x){let V=!1;if(et!==null){let mt=et.texture.format;V=A.has(mt)}if(V){let mt=et.texture.type,yt=u.has(mt),At=kt.getClearColor(),vt=kt.getClearAlpha(),bt=At.r,Vt=At.g,Xt=At.b;yt?(M[0]=bt,M[1]=Vt,M[2]=Xt,M[3]=vt,F.clearBufferuiv(F.COLOR,0,M)):(T[0]=bt,T[1]=Vt,T[2]=Xt,T[3]=vt,F.clearBufferiv(F.COLOR,0,T))}else z|=F.COLOR_BUFFER_BIT}D&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),L=x},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",fn,!1),kt.dispose(),ft.dispose(),ct.dispose(),H.dispose(),st.dispose(),tt.dispose(),gt.dispose(),nt.dispose(),lt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",cc),wt.removeEventListener("sessionend",hc),xi.stop()};function le(x){x.preventDefault(),Fs("WebGLRenderer: Context Lost."),R=!0}function Zt(){Fs("WebGLRenderer: Context Restored."),R=!1;let x=O.autoReset,D=Bt.enabled,X=Bt.autoUpdate,z=Bt.needsUpdate,V=Bt.type;Tt(),O.autoReset=x,Bt.enabled=D,Bt.autoUpdate=X,Bt.needsUpdate=z,Bt.type=V}function fn(x){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Tn(x){let D=x.target;D.removeEventListener("dispose",Tn),Bu(D)}function Bu(x){Du(x),H.remove(x)}function Du(x){let D=H.get(x).programs;D!==void 0&&(D.forEach(function(X){lt.releaseProgram(X)}),x.isShaderMaterial&&lt.releaseShaderCache(x))}this.renderBufferDirect=function(x,D,X,z,V,mt){D===null&&(D=Xe);let yt=V.isMesh&&V.matrixWorld.determinantAffine()<0,At=Fu(x,D,X,z,V);g.setMaterial(z,yt);let vt=X.index,bt=1;if(z.wireframe===!0){if(vt=K.getWireframeAttribute(X),vt===void 0)return;bt=2}let Vt=X.drawRange,Xt=X.attributes.position,Mt=Vt.start*bt,Jt=(Vt.start+Vt.count)*bt;mt!==null&&(Mt=Math.max(Mt,mt.start*bt),Jt=Math.min(Jt,(mt.start+mt.count)*bt)),vt!==null?(Mt=Math.max(Mt,0),Jt=Math.min(Jt,vt.count)):Xt!=null&&(Mt=Math.max(Mt,0),Jt=Math.min(Jt,Xt.count));let ve=Jt-Mt;if(ve<0||ve===1/0)return;gt.setup(V,z,At,X,vt);let he,ae=ht;if(vt!==null&&(he=ot.get(vt),ae=$,ae.setIndex(he)),V.isMesh)z.wireframe===!0?(g.setLineWidth(z.wireframeLinewidth*ye()),ae.setMode(F.LINES)):ae.setMode(F.TRIANGLES);else if(V.isLine){let Fe=z.linewidth;Fe===void 0&&(Fe=1),g.setLineWidth(Fe*ye()),V.isLineSegments?ae.setMode(F.LINES):V.isLineLoop?ae.setMode(F.LINE_LOOP):ae.setMode(F.LINE_STRIP)}else V.isPoints?ae.setMode(F.POINTS):V.isSprite&&ae.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(te.get("WEBGL_multi_draw"))ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Fe=V._multiDrawStarts,xt=V._multiDrawCounts,ze=V._multiDrawCount,qt=vt?ot.get(vt).bytesPerElement:1,ln=H.get(z).currentProgram.getUniforms();for(let Pn=0;Pn<ze;Pn++)ln.setValue(F,"_gl_DrawID",Pn),ae.render(Fe[Pn]/qt,xt[Pn])}else if(V.isInstancedMesh)ae.renderInstances(Mt,ve,V.count);else if(X.isInstancedBufferGeometry){let Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,xt=Math.min(X.instanceCount,Fe);ae.renderInstances(Mt,ve,xt)}else ae.render(Mt,ve)};function lc(x,D,X,z){L!==null&&x.isNodeMaterial&&L.setObject(z,x),zt===!0&&Ct.setState(x,X,!1),x.transparent===!0&&x.side===Fn&&x.forceSinglePass===!1?(x.side=We,x.needsUpdate=!0,pr(x,D,z),x.side=pi,x.needsUpdate=!0,pr(x,D,z),x.side=Fn):pr(x,D,z)}this.compile=function(x,D,X=null){X===null&&(X=x),L!==null&&L.renderStart(x,D,X),w=ct.get(X),w.init(D),_.push(w),X.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),x!==X&&x.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),$t=this.localClippingEnabled,zt=Ct.init(this.clippingPlanes,$t),zt===!0&&Ct.setGlobalState(this.clippingPlanes,D),L!==null&&Bt.render(w.state.shadowsArray,X,D);let z=new Set;return x.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let mt=V.material;if(mt)if(Array.isArray(mt))for(let yt=0;yt<mt.length;yt++){let At=mt[yt];lc(At,X,D,V),z.add(At)}else lc(mt,X,D,V),z.add(mt)}),w=_.pop(),L!==null&&L.renderEnd(),z},this.compileAsync=function(x,D,X=null){let z=this.compile(x,D,X);return new Promise(V=>{function mt(){if(z.forEach(function(yt){let vt=H.get(yt).currentProgram;(vt===void 0||vt.isReady())&&z.delete(yt)}),z.size===0){V(x);return}setTimeout(mt,10)}te.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Ea=null;function Ru(x){Ea&&Ea(x)}function cc(){xi.stop()}function hc(){xi.start()}let xi=new cu;xi.setAnimationLoop(Ru),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(x){Ea=x,wt.setAnimationLoop(x),x===null?xi.stop():xi.start()},wt.addEventListener("sessionstart",cc),wt.addEventListener("sessionend",hc),this.render=function(x,D){if(D!==void 0&&D.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;L!==null&&L.renderStart(x,D);let X=wt.enabled===!0&&wt.isPresenting===!0,z=b!==null&&(et===null||X)&&b.begin(B,et);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(D),D=wt.getCamera()),x.isScene===!0&&x.onBeforeRender(B,x,D,et),w=ct.get(x,_.length),w.init(D),w.state.textureUnits=Z.getTextureUnits(),_.push(w),Qt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Lt.setFromProjectionMatrix(Qt,xn,D.reversedDepth),$t=this.localClippingEnabled,zt=Ct.init(this.clippingPlanes,$t),S=ft.get(x,E.length),S.init(),E.push(S),wt.enabled===!0&&wt.isPresenting===!0){let yt=B.xr.getDepthSensingMesh();yt!==null&&Ca(yt,D,-1/0,B.sortObjects)}Ca(x,D,0,B.sortObjects),S.finish(),L!==null&&L.updateLights(w.state.lightsArray),B.sortObjects===!0&&S.sort(at,St),me=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,me&&kt.addToRenderList(S,x),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),zt===!0&&Ct.beginShadows();let V=w.state.shadowsArray;if(Bt.render(V,x,D),zt===!0&&Ct.endShadows(),(z&&b.hasRenderPass())===!1){let yt=S.opaque,At=S.transmissive;if(w.setupLights(),D.isArrayCamera){let vt=D.cameras;if(At.length>0)for(let bt=0,Vt=vt.length;bt<Vt;bt++){let Xt=vt[bt];dc(yt,At,x,Xt)}me&&kt.render(x);for(let bt=0,Vt=vt.length;bt<Vt;bt++){let Xt=vt[bt];uc(S,x,Xt,Xt.viewport)}}else At.length>0&&dc(yt,At,x,D),me&&kt.render(x),uc(S,x,D)}et!==null&&j===0&&(Z.updateMultisampleRenderTarget(et),Z.updateRenderTargetMipmap(et)),z&&b.end(B),x.isScene===!0&&x.onAfterRender(B,x,D),gt.resetDefaultState(),N=-1,Y=null,_.pop(),_.length>0?(w=_[_.length-1],Z.setTextureUnits(w.state.textureUnits),zt===!0&&Ct.setGlobalState(B.clippingPlanes,w.state.camera)):w=null,E.pop(),E.length>0?S=E[E.length-1]:S=null,L!==null&&L.renderEnd()};function Ca(x,D,X,z){if(x.visible===!1)return;if(x.layers.test(D.layers)){if(x.isGroup)X=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(D);else if(x.isLightProbeGrid)w.pushLightProbeGrid(x);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||x.intersectsFrustum(Lt)){z&&Ce.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Qt);let yt=tt.update(x),At=x.material;At.visible&&S.push(x,yt,At,X,Ce.z,null,D)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||x.intersectsFrustum(Lt))){let yt=tt.update(x),At=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Ce.copy(x.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ce.copy(yt.boundingSphere.center)),Ce.applyMatrix4(x.matrixWorld).applyMatrix4(Qt)),Array.isArray(At)){let vt=yt.groups;for(let bt=0,Vt=vt.length;bt<Vt;bt++){let Xt=vt[bt],Mt=At[Xt.materialIndex];Mt&&Mt.visible&&S.push(x,yt,Mt,X,Ce.z,Xt,D)}}else At.visible&&S.push(x,yt,At,X,Ce.z,null,D)}}let mt=x.children;for(let yt=0,At=mt.length;yt<At;yt++)Ca(mt[yt],D,X,z)}function uc(x,D,X,z){let{opaque:V,transmissive:mt,transparent:yt}=x;w.setupLightsView(X),zt===!0&&Ct.setGlobalState(B.clippingPlanes,X),z&&g.viewport(q.copy(z)),V.length>0&&fr(V,D,X),mt.length>0&&fr(mt,D,X),yt.length>0&&fr(yt,D,X),g.buffers.depth.setTest(!0),g.buffers.depth.setMask(!0),g.buffers.color.setMask(!0),g.setPolygonOffset(!1)}function dc(x,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Mt=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new qe(1,1,{generateMipmaps:!0,type:Mt?bn:Ze,minFilter:mi,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let mt=w.state.transmissionRenderTarget[z.id],yt=z.viewport||q;mt.setSize(yt.z*B.transmissionResolutionScale,yt.w*B.transmissionResolutionScale);let At=B.getRenderTarget(),vt=B.getActiveCubeFace(),bt=B.getActiveMipmapLevel();B.setRenderTarget(mt),B.getClearColor(Ut),rt=B.getClearAlpha(),rt<1&&B.setClearColor(16777215,.5),B.clear(),me&&kt.render(X);let Vt=B.toneMapping;B.toneMapping=Mn;let Xt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),zt===!0&&Ct.setGlobalState(B.clippingPlanes,z),fr(x,X,z),Z.updateMultisampleRenderTarget(mt),Z.updateRenderTargetMipmap(mt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Jt=0,ve=D.length;Jt<ve;Jt++){let he=D[Jt],{object:ae,geometry:Fe,material:xt,group:ze}=he;if(xt.side===Fn&&ae.layers.test(z.layers)){let qt=xt.side;xt.side=We,xt.needsUpdate=!0,fc(ae,X,z,Fe,xt,ze),xt.side=qt,xt.needsUpdate=!0,Mt=!0}}Mt===!0&&(Z.updateMultisampleRenderTarget(mt),Z.updateRenderTargetMipmap(mt))}B.setRenderTarget(At,vt,bt),B.setClearColor(Ut,rt),Xt!==void 0&&(z.viewport=Xt),B.toneMapping=Vt}function fr(x,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let V=0,mt=x.length;V<mt;V++){let yt=x[V],{object:At,geometry:vt,group:bt}=yt,Vt=yt.material;Vt.allowOverride===!0&&z!==null&&(Vt=z),At.layers.test(X.layers)&&fc(At,D,X,vt,Vt,bt)}}function fc(x,D,X,z,V,mt){L!==null&&V.isNodeMaterial&&L.setObject(x,V),x.onBeforeRender(B,D,X,z,V,mt),x.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),V.onBeforeRender(B,D,X,z,x,mt),V.transparent===!0&&V.side===Fn&&V.forceSinglePass===!1?(V.side=We,V.needsUpdate=!0,B.renderBufferDirect(X,D,z,V,x,mt),V.side=pi,V.needsUpdate=!0,B.renderBufferDirect(X,D,z,V,x,mt),V.side=Fn):B.renderBufferDirect(X,D,z,V,x,mt),x.onAfterRender(B,D,X,z,V,mt)}function pr(x,D,X){D.isScene!==!0&&(D=Xe);let z=H.get(x),V=w.state.lights,mt=w.state.shadowsArray,yt=V.state.version,At=lt.getParameters(x,V.state,mt,D,X,w.state.lightProbeGridArray),vt=lt.getProgramCacheKey(At),bt=z.programs;z.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Vt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;z.envMap=st.get(x.envMap||z.environment,Vt),z.envMapRotation=z.environment!==null&&x.envMap===null?D.environmentRotation:x.envMapRotation,bt===void 0&&(x.addEventListener("dispose",Tn),bt=new Map,z.programs=bt);let Xt=bt.get(vt);if(Xt!==void 0){if(z.currentProgram===Xt&&z.lightsStateVersion===yt)return Ac(x,At),Xt}else At.uniforms=lt.getUniforms(x),L!==null&&x.isNodeMaterial&&L.build(x,X,At),x.onBeforeCompile(At,B),Xt=lt.acquireProgram(At,vt),bt.set(vt,Xt),z.uniforms=At.uniforms;let Mt=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Mt.clippingPlanes=Ct.uniform),Ac(x,At),z.needsLights=Lu(x),z.lightsStateVersion=yt,z.needsLights&&(Mt.ambientLightColor.value=V.state.ambient,Mt.lightProbe.value=V.state.probe,Mt.sunLights.value=V.state.sun,Mt.sunLightShadows.value=V.state.sunShadow,Mt.directionalLights.value=V.state.directional,Mt.directionalLightShadows.value=V.state.directionalShadow,Mt.spotLights.value=V.state.spot,Mt.spotLightShadows.value=V.state.spotShadow,Mt.rectAreaLights.value=V.state.rectArea,Mt.ltc_1.value=V.state.rectAreaLTC1,Mt.ltc_2.value=V.state.rectAreaLTC2,Mt.pointLights.value=V.state.point,Mt.pointLightShadows.value=V.state.pointShadow,Mt.hemisphereLights.value=V.state.hemi,Mt.sunShadowMatrix.value=V.state.sunShadowMatrix,Mt.sunShadowCascade.value=V.state.sunShadowCascade,Mt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Mt.spotLightMatrix.value=V.state.spotLightMatrix,Mt.spotLightMap.value=V.state.spotLightMap,Mt.pointShadowMatrix.value=V.state.pointShadowMatrix),z.lightProbeGrid=w.state.lightProbeGridArray.length>0,z.currentProgram=Xt,z.uniformsList=null,Xt}function pc(x){if(x.uniformsList===null){let D=x.currentProgram.getUniforms();x.uniformsList=_s.seqWithValue(D.seq,x.uniforms)}return x.uniformsList}function Ac(x,D){let X=H.get(x);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Iu(x,D){if(x.length===0)return null;if(x.length===1)return x[0].texture!==null?x[0]:null;y.setFromMatrixPosition(D.matrixWorld);for(let X=0,z=x.length;X<z;X++){let V=x[X];if(V.texture!==null&&V.boundingBox.containsPoint(y))return V}return null}function Fu(x,D,X,z,V){D.isScene!==!0&&(D=Xe),Z.resetTextureUnits();let mt=D.fog,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,At=et===null?B.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:jt.workingColorSpace,vt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,bt=st.get(z.envMap||yt,vt),Vt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Mt=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color,he=Mn;z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(he=B.toneMapping);let ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Fe=ae!==void 0?ae.length:0,xt=H.get(z),ze=w.state.lights;if(zt===!0&&($t===!0||x!==Y)){let ce=x===Y&&z.id===N;Ct.setState(z,x,ce)}let qt=!1;z.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==ze.state.version||xt.outputColorSpace!==At||V.isBatchedMesh&&xt.batching===!1||!V.isBatchedMesh&&xt.batching===!0||V.isBatchedMesh&&xt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&xt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&xt.instancing===!1||!V.isInstancedMesh&&xt.instancing===!0||V.isSkinnedMesh&&xt.skinning===!1||!V.isSkinnedMesh&&xt.skinning===!0||V.isInstancedMesh&&xt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&xt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&xt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&xt.instancingMorph===!1&&V.morphTexture!==null||xt.envMap!==bt||z.fog===!0&&xt.fog!==mt||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==Ct.numPlanes||xt.numIntersection!==Ct.numIntersection)||xt.vertexAlphas!==Vt||xt.vertexTangents!==Xt||xt.morphTargets!==Mt||xt.morphNormals!==Jt||xt.morphColors!==ve||xt.toneMapping!==he||xt.morphTargetsCount!==Fe||!!xt.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(qt=!0):(qt=!0,xt.__version=z.version);let ln=xt.currentProgram;qt===!0&&(ln=pr(z,D,V),L&&z.isNodeMaterial&&L.onUpdateProgram(z,ln,xt));let Pn=!1,Zn=!1,Li=!1,se=ln.getUniforms(),_e=xt.uniforms;if(g.useProgram(ln.program)&&(Pn=!0,Zn=!0,Li=!0),z.id!==N&&(N=z.id,Zn=!0),xt.needsLights){let ce=Iu(w.state.lightProbeGridArray,V);xt.lightProbeGrid!==ce&&(xt.lightProbeGrid=ce,Zn=!0)}if(Pn||Y!==x){g.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),se.setValue(F,"projectionMatrix",x.projectionMatrix),se.setValue(F,"viewMatrix",x.matrixWorldInverse);let Kn=se.map.cameraPosition;Kn!==void 0&&Kn.setValue(F,pe.setFromMatrixPosition(x.matrixWorld)),C.logarithmicDepthBuffer&&se.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&se.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),Y!==x&&(Y=x,Zn=!0,Li=!0)}if(xt.needsLights&&(ze.state.sunShadowMap.length>0&&se.setValue(F,"sunShadowMap",ze.state.sunShadowMap,Z),ze.state.directionalShadowMap.length>0&&se.setValue(F,"directionalShadowMap",ze.state.directionalShadowMap,Z),ze.state.spotShadowMap.length>0&&se.setValue(F,"spotShadowMap",ze.state.spotShadowMap,Z),ze.state.pointShadowMap.length>0&&se.setValue(F,"pointShadowMap",ze.state.pointShadowMap,Z)),V.isSkinnedMesh){se.setOptional(F,V,"bindMatrix"),se.setOptional(F,V,"bindMatrixInverse");let ce=V.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),se.setValue(F,"boneTexture",ce.boneTexture,Z))}V.isBatchedMesh&&(se.setOptional(F,V,"batchingTexture"),se.setValue(F,"batchingTexture",V._matricesTexture,Z),se.setOptional(F,V,"batchingIdTexture"),se.setValue(F,"batchingIdTexture",V._indirectTexture,Z),se.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&se.setValue(F,"batchingColorTexture",V._colorsTexture,Z));let Jn=X.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&I.update(V,X,ln),(Zn||xt.receiveShadow!==V.receiveShadow)&&(xt.receiveShadow=V.receiveShadow,se.setValue(F,"receiveShadow",V.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(_e.envMapIntensity.value=D.environmentIntensity),_e.dfgLUT!==void 0&&(_e.dfgLUT.value=Cg()),Zn){if(se.setValue(F,"toneMappingExposure",B.toneMappingExposure),xt.needsLights&&Uu(_e,Li),mt&&z.fog===!0&&Et.refreshFogUniforms(_e,mt),Et.refreshMaterialUniforms(_e,z,J,W,w.state.transmissionRenderTarget[x.id]),xt.needsLights&&xt.lightProbeGrid){let ce=xt.lightProbeGrid;_e.probesSH.value=ce.texture,_e.probesMin.value.copy(ce.boundingBox.min),_e.probesMax.value.copy(ce.boundingBox.max),_e.probesResolution.value.copy(ce.resolution)}_s.upload(F,pc(xt),_e,Z)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(_s.upload(F,pc(xt),_e,Z),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&se.setValue(F,"center",V.center),se.setValue(F,"modelViewMatrix",V.modelViewMatrix),se.setValue(F,"normalMatrix",V.normalMatrix),se.setValue(F,"modelMatrix",V.matrixWorld),z.uniformsGroups!==void 0){let ce=z.uniformsGroups;for(let Kn=0,Oi=ce.length;Kn<Oi;Kn++){let gc=ce[Kn];nt.update(gc,ln),nt.bind(gc,ln)}}return ln}function Uu(x,D){x.ambientLightColor.needsUpdate=D,x.lightProbe.needsUpdate=D,x.sunLights.needsUpdate=D,x.sunLightShadows.needsUpdate=D,x.directionalLights.needsUpdate=D,x.directionalLightShadows.needsUpdate=D,x.pointLights.needsUpdate=D,x.pointLightShadows.needsUpdate=D,x.spotLights.needsUpdate=D,x.spotLightShadows.needsUpdate=D,x.rectAreaLights.needsUpdate=D,x.hemisphereLights.needsUpdate=D}function Lu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(x,D,X){let z=H.get(x);z.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),H.get(x.texture).__webglTexture=D,H.get(x.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,D){let X=H.get(x);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(x,D=0,X=0){et=x,Q=D,j=X;let z=null,V=!1,mt=!1;if(x){let At=H.get(x);if(At.__useDefaultFramebuffer!==void 0){g.bindFramebuffer(F.FRAMEBUFFER,At.__webglFramebuffer),q.copy(x.viewport),_t.copy(x.scissor),dt=x.scissorTest,g.viewport(q),g.scissor(_t),g.setScissorTest(dt),N=-1;return}else if(At.__webglFramebuffer===void 0)Z.setupRenderTarget(x);else if(At.__hasExternalTextures)Z.rebindTextures(x,H.get(x.texture).__webglTexture,H.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Vt=x.depthTexture;if(At.__boundDepthTexture!==Vt){if(Vt!==null&&H.has(Vt)&&(x.width!==Vt.image.width||x.height!==Vt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(x)}}let vt=x.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(mt=!0);let bt=H.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(bt[D])?z=bt[D][X]:z=bt[D],V=!0):x.samples>0&&Z.useMultisampledRTT(x)===!1?z=H.get(x).__webglMultisampledFramebuffer:Array.isArray(bt)?z=bt[X]:z=bt,q.copy(x.viewport),_t.copy(x.scissor),dt=x.scissorTest}else q.copy(it).multiplyScalar(J).floor(),_t.copy(It).multiplyScalar(J).floor(),dt=oe;if(X!==0&&(z=G),g.bindFramebuffer(F.FRAMEBUFFER,z)&&g.drawBuffers(x,z),g.viewport(q),g.scissor(_t),g.setScissorTest(dt),V){let At=H.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,At.__webglTexture,X)}else if(mt){let At=D;for(let vt=0;vt<x.textures.length;vt++){let bt=H.get(x.textures[vt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+vt,bt.__webglTexture,X,At)}}else if(x!==null&&X!==0){let At=H.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,X)}N=-1};function mc(x){let D=H.get(x);return(D.__readFormat!==x.format||D.__readType!==x.type)&&(D.__readFormat=x.format,D.__readType=x.type,D.__formatReadable=C.textureFormatReadable(x.format),D.__typeReadable=C.textureTypeReadable(x.type)),D}this.readRenderTargetPixels=function(x,D,X,z,V,mt,yt,At=0){if(!(x&&x.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=H.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),vt){g.bindFramebuffer(F.FRAMEBUFFER,vt);try{let bt=x.textures[At],Vt=bt.format,Xt=bt.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+At);let Mt=mc(bt);if(Mt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=x.width-z&&X>=0&&X<=x.height-V&&F.readPixels(D,X,z,V,ut.convert(Vt),ut.convert(Xt),mt)}finally{let bt=et!==null?H.get(et).__webglFramebuffer:null;g.bindFramebuffer(F.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(x,D,X,z,V,mt,yt,At=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=H.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&yt!==void 0&&(vt=vt[yt]),vt)if(D>=0&&D<=x.width-z&&X>=0&&X<=x.height-V){g.bindFramebuffer(F.FRAMEBUFFER,vt);let bt=x.textures[At],Vt=bt.format,Xt=bt.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+At);let Mt=mc(bt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(D,X,z,V,ut.convert(Vt),ut.convert(Xt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ve=et!==null?H.get(et).__webglFramebuffer:null;g.bindFramebuffer(F.FRAMEBUFFER,ve);let he=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lh(F,he,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Jt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Jt),F.deleteSync(he),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,D=null,X=0){let z=Math.pow(2,-X),V=Math.floor(x.image.width*z),mt=Math.floor(x.image.height*z),yt=D!==null?D.x:0,At=D!==null?D.y:0;Z.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,yt,At,V,mt),g.unbindTexture()},this.copyTextureToTexture=function(x,D,X=null,z=null,V=0,mt=0){let yt,At,vt,bt,Vt,Xt,Mt,Jt,ve,he=x.isCompressedTexture?x.mipmaps[mt]:x.image;if(X!==null)yt=X.max.x-X.min.x,At=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,bt=X.min.x,Vt=X.min.y,Xt=X.isBox3?X.min.z:0;else{let _e=Math.pow(2,-V);yt=Math.floor(he.width*_e),At=Math.floor(he.height*_e),x.isDataArrayTexture?vt=he.depth:x.isData3DTexture?vt=Math.floor(he.depth*_e):vt=1,bt=0,Vt=0,Xt=0}z!==null?(Mt=z.x,Jt=z.y,ve=z.z):(Mt=0,Jt=0,ve=0);let ae=ut.convert(D.format),Fe=ut.convert(D.type),xt;D.isData3DTexture?(Z.setTexture3D(D,0),xt=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Z.setTexture2DArray(D,0),xt=F.TEXTURE_2D_ARRAY):(Z.setTexture2D(D,0),xt=F.TEXTURE_2D),g.activeTexture(F.TEXTURE0),g.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),g.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),g.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let ze=g.getParameter(F.UNPACK_ROW_LENGTH),qt=g.getParameter(F.UNPACK_IMAGE_HEIGHT),ln=g.getParameter(F.UNPACK_SKIP_PIXELS),Pn=g.getParameter(F.UNPACK_SKIP_ROWS),Zn=g.getParameter(F.UNPACK_SKIP_IMAGES);g.pixelStorei(F.UNPACK_ROW_LENGTH,he.width),g.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he.height),g.pixelStorei(F.UNPACK_SKIP_PIXELS,bt),g.pixelStorei(F.UNPACK_SKIP_ROWS,Vt),g.pixelStorei(F.UNPACK_SKIP_IMAGES,Xt);let Li=x.isDataArrayTexture||x.isData3DTexture,se=D.isDataArrayTexture||D.isData3DTexture;if(x.isDepthTexture){let _e=H.get(x),Jn=H.get(D),ce=H.get(_e.__renderTarget),Kn=H.get(Jn.__renderTarget);g.bindFramebuffer(F.READ_FRAMEBUFFER,ce.__webglFramebuffer),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Oi=0;Oi<vt;Oi++)Li&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,H.get(x).__webglTexture,V,Xt+Oi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,H.get(D).__webglTexture,mt,ve+Oi)),F.blitFramebuffer(bt,Vt,yt,At,Mt,Jt,yt,At,F.DEPTH_BUFFER_BIT,F.NEAREST);g.bindFramebuffer(F.READ_FRAMEBUFFER,null),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||x.isRenderTargetTexture||H.has(x)){let _e=H.get(x),Jn=H.get(D);g.bindFramebuffer(F.READ_FRAMEBUFFER,P),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let ce=0;ce<vt;ce++)Li?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,V,Xt+ce):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,V),se?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jn.__webglTexture,mt,ve+ce):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Jn.__webglTexture,mt),V!==0?F.blitFramebuffer(bt,Vt,yt,At,Mt,Jt,yt,At,F.COLOR_BUFFER_BIT,F.NEAREST):se?F.copyTexSubImage3D(xt,mt,Mt,Jt,ve+ce,bt,Vt,yt,At):F.copyTexSubImage2D(xt,mt,Mt,Jt,bt,Vt,yt,At);g.bindFramebuffer(F.READ_FRAMEBUFFER,null),g.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else se?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(xt,mt,Mt,Jt,ve,yt,At,vt,ae,Fe,he.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(xt,mt,Mt,Jt,ve,yt,At,vt,ae,he.data):F.texSubImage3D(xt,mt,Mt,Jt,ve,yt,At,vt,ae,Fe,he):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Mt,Jt,yt,At,ae,Fe,he.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Mt,Jt,he.width,he.height,ae,he.data):F.texSubImage2D(F.TEXTURE_2D,mt,Mt,Jt,yt,At,ae,Fe,he);g.pixelStorei(F.UNPACK_ROW_LENGTH,ze),g.pixelStorei(F.UNPACK_IMAGE_HEIGHT,qt),g.pixelStorei(F.UNPACK_SKIP_PIXELS,ln),g.pixelStorei(F.UNPACK_SKIP_ROWS,Pn),g.pixelStorei(F.UNPACK_SKIP_IMAGES,Zn),mt===0&&D.generateMipmaps&&F.generateMipmap(xt),g.unbindTexture()},this.initRenderTarget=function(x){H.get(x).__webglFramebuffer===void 0&&Z.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Z.setTextureCube(x,0):x.isData3DTexture?Z.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Z.setTexture2DArray(x,0):Z.setTexture2D(x,0),g.unbindTexture()},this.resetState=function(){Q=0,j=0,et=null,g.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}};var mu={type:"change"},nc={type:"start"},_u={type:"end"},Ma=new ri,gu=new en,Pg=Math.cos(70*Ul.DEG2RAD),Ee=new U,Je=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ec=1e-6,Sa=class extends Ks{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:di.ROTATE,MIDDLE:di.DOLLY,RIGHT:di.PAN},this.touches={ONE:fi.ROTATE,TWO:fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new sn,this._lastTargetPosition=new U,this._quat=new sn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new us,this._sphericalDelta=new us,this._scale=1,this._panOffset=new U,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new U,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dg.bind(this),this._onPointerDown=Bg.bind(this),this._onPointerUp=Rg.bind(this),this._onContextMenu=kg.bind(this),this._onMouseWheel=Ug.bind(this),this._onKeyDown=Lg.bind(this),this._onTouchStart=Og.bind(this),this._onTouchMove=Ng.bind(this),this._onMouseDown=Ig.bind(this),this._onMouseMove=Fg.bind(this),this._interceptControlDown=zg.bind(this),this._interceptControlUp=Vg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ne.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mu),this.update(),this.state=ne.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ee.copy(e).sub(this.target),Ee.applyQuaternion(this._quat),this._spherical.setFromVector3(Ee),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Je:n>Math.PI&&(n-=Je),s<-Math.PI?s+=Je:s>Math.PI&&(s-=Je),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ee.setFromSpherical(this._spherical),Ee.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ee),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ee.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ee.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ma.origin.copy(this.object.position),Ma.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ma.direction))<Pg?this.object.lookAt(this.target):(gu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ma.intersectPlane(gu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ec||this._lastTargetPosition.distanceToSquared(this.target)>ec?(this.dispatchEvent(mu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Je/60*this.autoRotateSpeed*t:Je/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ee.setFromMatrixColumn(e,0),Ee.multiplyScalar(-t),this._panOffset.add(Ee)}_panUp(t,e){this.screenSpacePanning===!0?Ee.setFromMatrixColumn(e,1):(Ee.setFromMatrixColumn(e,0),Ee.crossVectors(this.object.up,Ee)),Ee.multiplyScalar(t),this._panOffset.add(Ee)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ee.copy(s).sub(this.target);let r=Ee.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Je*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Je*this._rotateDelta.x/e.clientHeight),this._rotateUp(Je*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Bg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Dg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Rg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_u),this.state=ne.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ig(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ne.DOLLY;break;case di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}break;case di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(nc)}function Fg(i){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ug(i){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(i.preventDefault(),this.dispatchEvent(nc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_u))}function Lg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Og(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case fi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ne.TOUCH_ROTATE;break;case fi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ne.TOUCH_DOLLY_PAN;break;case fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(nc)}function Ng(i){switch(this._trackPointer(i),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ne.NONE}}function kg(i){this.enabled!==!1&&i.preventDefault()}function zg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xu="AAAAAAAAAADjpZu8AAAAAAAAAADjpZs8CtcjPQAAAADjpZs8CtcjPQAAAADjpZu8H4XrPAAAAAAK1yM8m4HrPAAAAAB/RCI8EnfrPAAAAABysiA8h2XrPAAAAABgIR88/0zrPAAAAADFkR08gS3rPAAAAAAgBBw8GAfrPAAAAADreBo8z9nqPAAAAACi8Bg8tqXqPAAAAAC/axc822rqPAAAAAC86hU8USnqPAAAAAARbhQ8LeHpPAAAAAA09hI8hpLpPAAAAACagxE8cz3pPAAAAAC4FhA8D+LoPAAAAAD/rw48d4DoPAAAAADfTw08yhjoPAAAAADG9gs8J6vnPAAAAAAfpQo8sDfnPAAAAABUWwk8i77mPAAAAADLGQg83D/mPAAAAADp4AY8y7vlPAAAAAAQsQU8gTLlPAAAAACeigQ8KqTkPAAAAADvbQM88RDkPAAAAABcWwI8BHnjPAAAAAA6UwE8k9ziPAAAAADcVQA8zzviPAAAAAAix/476ZbhPAAAAABJ+fw7Fu7gPAAAAAC9Qvs7iUHgPAAAAAAGpPk7eZHfPAAAAACnHfg7Hd7ePAAAAAAYsPY7rCfePAAAAADNW/U7X27dPAAAAAAuIfQ7cbLcPAAAAACfAPM7G/TbPAAAAAB4+vE7mTPbPAAAAAAND/E7KHHaPAAAAAClPvA7A63ZPAAAAACEie87aefYPAAAAADf7+47liDYPAAAAADpce47yVjXPAAAAADID+47QJDWPAAAAACaye07OcfVPAAAAAB2n+079P3UPAAAAABoke07rjTUPAAAAAB2n+07qGvTPAAAAACaye07HqPSPAAAAADID+47UdvRPAAAAADpce47fhTRPAAAAADf7+475E7QPAAAAACEie87v4rPPAAAAAClPvA7TsjOPAAAAAAND/E7zQfOPAAAAAB4+vE7d0nNPAAAAACfAPM7iI3MPAAAAAAuIfQ7PNTLPAAAAADNW/U7yx3LPAAAAAAYsPY7bmrKPAAAAACnHfg7XrrJPAAAAAAGpPk70g3JPAAAAAC9Qvs7/mTIPAAAAABJ+fw7GMDHPAAAAAAix/47VB/HPAAAAADcVQA844LGPAAAAAA6UwE89+rFPAAAAABcWwI8vlfFPAAAAADvbQM8ZsnEPAAAAACeigQ8HEDEPAAAAAAQsQU8DLzDPAAAAADp4AY8XT3DPAAAAADLGQg8N8TCPAAAAABUWwk8wVDCPAAAAAAfpQo8HuPBPAAAAADG9gs8cHvBPAAAAADfTw082BnBPAAAAAD/rw48db7APAAAAAC4FhA8YmnAPAAAAACagxE8uhrAPAAAAAA09hI8ltK/PAAAAAARbhQ8DZG/PAAAAAC86hU8Mla/PAAAAAC/axc8GCK/PAAAAACi8Bg8z/S+PAAAAADreBo8Zs6+PAAAAAAgBBw86a6+PAAAAADFkR08YZa+PAAAAABgIR881YS+PAAAAABysiA8THq+PAAAAAB/RCI8yXa+PAAAAAAK1yM8THq+PAAAAACVaSU81YS+PAAAAACi+yY8YZa+PAAAAAC1jCg86a6+PAAAAABPHCo8Zs6+PAAAAAD1qSs8z/S+PAAAAAAqNS08GCK/PAAAAABzvS48Mla/PAAAAABVQjA8DZG/PAAAAABZwzE8ltK/PAAAAAAEQDM8uhrAPAAAAADhtzQ8YmnAPAAAAAB6KjY8db7APAAAAABclzc82BnBPAAAAAAV/jg8cHvBPAAAAAA1Xjo8HuPBPAAAAABPtzs8wVDCPAAAAAD1CD08N8TCPAAAAADBUj48XT3DPAAAAABJlD88DLzDPAAAAAArzUA8HEDEPAAAAAAE/UE8ZsnEPAAAAAB3I0M8vlfFPAAAAAAmQEQ89+rFPAAAAAC5UkU844LGPAAAAADbWkY8VB/HPAAAAAA5WEc8GMDHPAAAAACESkg8/mTIPAAAAABwMUk80g3JPAAAAAC2DEo8XrrJPAAAAAAR3Eo8bmrKPAAAAABBn0s8yx3LPAAAAAAIVkw8PNTLPAAAAAAuAE08iI3MPAAAAAB9nU08d0nNPAAAAADFLU48zQfOPAAAAADYsE48TsjOPAAAAACOJk88v4rPPAAAAADCjk885E7QPAAAAABT6U88fhTRPAAAAAAlNlA8UdvRPAAAAAAgdVA8HqPSPAAAAAAxplA8qGvTPAAAAABHyVA8rjTUPAAAAABZ3lA89P3UPAAAAABg5VA8OcfVPAAAAABZ3lA8QJDWPAAAAABHyVA8yVjXPAAAAAAxplA8liDYPAAAAAAgdVA8aefYPAAAAAAlNlA8A63ZPAAAAABT6U88KHHaPAAAAADCjk88mTPbPAAAAACOJk88G/TbPAAAAADYsE48cbLcPAAAAADFLU48X27dPAAAAAB9nU08rCfePAAAAAAuAE08Hd7ePAAAAAAIVkw8eZHfPAAAAABBn0s8iUHgPAAAAAAR3Eo8Fu7gPAAAAAC2DEo86ZbhPAAAAABwMUk8zzviPAAAAACESkg8k9ziPAAAAAA5WEc8BHnjPAAAAADbWkY88RDkPAAAAAC5UkU8KqTkPAAAAAAmQEQ8gTLlPAAAAAB3I0M8y7vlPAAAAAAE/UE83D/mPAAAAAArzUA8i77mPAAAAABJlD88sDfnPAAAAADBUj48J6vnPAAAAAD1CD08yhjoPAAAAABPtzs8d4DoPAAAAAA1Xjo8D+LoPAAAAAAV/jg8cz3pPAAAAABclzc8hpLpPAAAAAB6KjY8LeHpPAAAAADhtzQ8USnqPAAAAAAEQDM822rqPAAAAABZwzE8tqXqPAAAAABVQjA8z9nqPAAAAABzvS48GAfrPAAAAAAqNS08gS3rPAAAAAD1qSs8/0zrPAAAAABPHCo8h2XrPAAAAAC1jCg8EnfrPAAAAACi+yY8m4HrPAAAAACVaSU8H4XrPAAAAAAK1yO8m4HrPAAAAACVaSW8EnfrPAAAAACi+ya8h2XrPAAAAAC1jCi8/0zrPAAAAABPHCq8gS3rPAAAAAD1qSu8GAfrPAAAAAAqNS28z9nqPAAAAABzvS68tqXqPAAAAABVQjC822rqPAAAAABZwzG8USnqPAAAAAAEQDO8LeHpPAAAAADhtzS8hpLpPAAAAAB6Kja8cz3pPAAAAABclze8D+LoPAAAAAAV/ji8d4DoPAAAAAA1Xjq8yhjoPAAAAABPtzu8J6vnPAAAAAD1CD28sDfnPAAAAADBUj68i77mPAAAAABJlD+83D/mPAAAAAArzUC8y7vlPAAAAAAE/UG8gTLlPAAAAAB3I0O8KqTkPAAAAAAmQES88RDkPAAAAAC5UkW8BHnjPAAAAADbWka8k9ziPAAAAAA5WEe8zzviPAAAAACESki86ZbhPAAAAABwMUm8Fu7gPAAAAAC2DEq8iUHgPAAAAAAR3Eq8eZHfPAAAAABBn0u8Hd7ePAAAAAAIVky8rCfePAAAAAAuAE28X27dPAAAAAB9nU28cbLcPAAAAADFLU68G/TbPAAAAADYsE68mTPbPAAAAACOJk+8KHHaPAAAAADCjk+8A63ZPAAAAABT6U+8aefYPAAAAAAlNlC8liDYPAAAAAAgdVC8yVjXPAAAAAAxplC8QJDWPAAAAABHyVC8OcfVPAAAAABZ3lC89P3UPAAAAABg5VC8rjTUPAAAAABZ3lC8qGvTPAAAAABHyVC8HqPSPAAAAAAxplC8UdvRPAAAAAAgdVC8fhTRPAAAAAAlNlC85E7QPAAAAABT6U+8v4rPPAAAAADCjk+8TsjOPAAAAACOJk+8zQfOPAAAAADYsE68d0nNPAAAAADFLU68iI3MPAAAAAB9nU28PNTLPAAAAAAuAE28yx3LPAAAAAAIVky8bmrKPAAAAABBn0u8XrrJPAAAAAAR3Eq80g3JPAAAAAC2DEq8/mTIPAAAAABwMUm8GMDHPAAAAACESki8VB/HPAAAAAA5WEe844LGPAAAAADbWka89+rFPAAAAAC5UkW8vlfFPAAAAAAmQES8ZsnEPAAAAAB3I0O8HEDEPAAAAAAE/UG8DLzDPAAAAAArzUC8XT3DPAAAAABJlD+8N8TCPAAAAADBUj68wVDCPAAAAAD1CD28HuPBPAAAAABPtzu8cHvBPAAAAAA1Xjq82BnBPAAAAAAV/ji8db7APAAAAABclze8YmnAPAAAAAB6Kja8uhrAPAAAAADhtzS8ltK/PAAAAAAEQDO8DZG/PAAAAABZwzG8Mla/PAAAAABVQjC8GCK/PAAAAABzvS68z/S+PAAAAAAqNS28Zs6+PAAAAAD1qSu86a6+PAAAAABPHCq8YZa+PAAAAAC1jCi81YS+PAAAAACi+ya8THq+PAAAAACVaSW8yXa+PAAAAAAK1yO8THq+PAAAAAB/RCK81YS+PAAAAABysiC8YZa+PAAAAABgIR+86a6+PAAAAADFkR28Zs6+PAAAAAAgBBy8z/S+PAAAAADreBq8GCK/PAAAAACi8Bi8Mla/PAAAAAC/axe8DZG/PAAAAAC86hW8ltK/PAAAAAARbhS8uhrAPAAAAAA09hK8YmnAPAAAAACagxG8db7APAAAAAC4FhC82BnBPAAAAAD/rw68cHvBPAAAAADfTw28HuPBPAAAAADG9gu8wVDCPAAAAAAfpQq8N8TCPAAAAABUWwm8XT3DPAAAAADLGQi8DLzDPAAAAADp4Aa8HEDEPAAAAAAQsQW8ZsnEPAAAAACeigS8vlfFPAAAAADvbQO89+rFPAAAAABcWwK844LGPAAAAAA6UwG8VB/HPAAAAADcVQC8GMDHPAAAAAAix/67/mTIPAAAAABJ+fy70g3JPAAAAAC9Qvu7XrrJPAAAAAAGpPm7bmrKPAAAAACnHfi7yx3LPAAAAAAYsPa7PNTLPAAAAADNW/W7iI3MPAAAAAAuIfS7d0nNPAAAAACfAPO7zQfOPAAAAAB4+vG7TsjOPAAAAAAND/G7v4rPPAAAAAClPvC75E7QPAAAAACEie+7fhTRPAAAAADf7+67UdvRPAAAAADpce67HqPSPAAAAADID+67qGvTPAAAAACaye27rjTUPAAAAAB2n+279P3UPAAAAABoke27OcfVPAAAAAB2n+27QJDWPAAAAACaye27yVjXPAAAAADID+67liDYPAAAAADpce67aefYPAAAAADf7+67A63ZPAAAAACEie+7KHHaPAAAAAClPvC7mTPbPAAAAAAND/G7G/TbPAAAAAB4+vG7cbLcPAAAAACfAPO7X27dPAAAAAAuIfS7rCfePAAAAADNW/W7Hd7ePAAAAAAYsPa7eZHfPAAAAACnHfi7iUHgPAAAAAAGpPm7Fu7gPAAAAAC9Qvu76ZbhPAAAAABJ+fy7zzviPAAAAAAix/67k9ziPAAAAADcVQC8BHnjPAAAAAA6UwG88RDkPAAAAABcWwK8KqTkPAAAAADvbQO8gTLlPAAAAACeigS8y7vlPAAAAAAQsQW83D/mPAAAAADp4Aa8i77mPAAAAADLGQi8sDfnPAAAAABUWwm8J6vnPAAAAAAfpQq8yhjoPAAAAADG9gu8d4DoPAAAAADfTw28D+LoPAAAAAD/rw68cz3pPAAAAAC4FhC8hpLpPAAAAACagxG8LeHpPAAAAAA09hK8USnqPAAAAAARbhS822rqPAAAAAC86hW8tqXqPAAAAAC/axe8z9nqPAAAAACi8Bi8GAfrPAAAAADreBq8gS3rPAAAAAAgBBy8/0zrPAAAAADFkR28h2XrPAAAAABgIR+8EnfrPAAAAABysiC8m4HrPAAAAAB/RCK8AAAAAI/Cdb3jpZu8AAAAAI/Cdb3jpZs8AAAAAA4tMr1Dp6KhAAAAAO4vMr0urSQ5AAAAAI04Mr2Ak6Q5AAAAAOhGMr0UnfY5AAAAAPpaMr3fLCQ6AAAAAL50Mr3+10w6AAAAACuUMr06Q3U6AAAAADi5Mr38sI46AAAAANnjMr3Zk6I6AAAAAAAUM70BRLY6AAAAAJ9JM71Qu8k6AAAAAKWEM72089w6AAAAAADFM70t5+86AAAAAJsKNL3qRwE7AAAAAGFVNL3rcwo7AAAAADqlNL28dBM7AAAAAA76NL2RRxw7AAAAAMJTNb2n6SQ7AAAAADqyNb1NWC07AAAAAFkVNr3jkDU7AAAAAP98Nr3XkD07AAAAAA3pNr2rVUU7AAAAAGFZN73z3Ew7AAAAANfNN71WJFQ7AAAAAEtGOL2OKVs7AAAAAJjCOL1r6mE7AAAAAJhCOb3SZGg7AAAAACHGOb29lm47AAAAAAtNOr0+fnQ7AAAAAC3XOr19GXo7AAAAAFpkO727Zn87AAAAAGf0O70oMoI7AAAAACeHPL1XiIQ7AAAAAGwcPb0wtYY7AAAAAAi0Pb0FuIg7AAAAAMtNPr01kIo7AAAAAIbpPr0uPYw7AAAAAAeHP71qvo07AAAAAB4mQL1wE487AAAAAJnGQL3WO5A7AAAAAEZoQb0/N5E7AAAAAPIKQr1eBZI7AAAAAGyuQr3ypZI7AAAAAH9SQ73IGJM7AAAAAPn2Q72+XZM7AAAAAKabRL28dJM7AAAAAFNARb2+XZM7AAAAAM3kRb3IGJM7AAAAAOCIRr3ypZI7AAAAAFksR71eBZI7AAAAAAbPR70/N5E7AAAAALNwSL3WO5A7AAAAAC4RSb1wE487AAAAAEWwSb1qvo07AAAAAMZNSr0uPYw7AAAAAIDpSr01kIo7AAAAAESDS70FuIg7AAAAAN8aTL0wtYY7AAAAACWwTL1XiIQ7AAAAAOVCTb0oMoI7AAAAAPLSTb27Zn87AAAAAB9gTr19GXo7AAAAAEDqTr0+fnQ7AAAAACtxT729lm47AAAAALT0T73SZGg7AAAAALN0UL1r6mE7AAAAAAHxUL2OKVs7AAAAAHVpUb1WJFQ7AAAAAOvdUb3z3Ew7AAAAAD9OUr2rVUU7AAAAAE26Ur3XkD07AAAAAPMhU73jkDU7AAAAABKFU71NWC07AAAAAIrjU72n6SQ7AAAAAD49VL2RRxw7AAAAABKSVL28dBM7AAAAAOvhVL3rcwo7AAAAALEsVb3qRwE7AAAAAExyVb0t5+86AAAAAKayVb2089w6AAAAAK3tVb1Qu8k6AAAAAEwjVr0BRLY6AAAAAHNTVr3Zk6I6AAAAABR+Vr38sI46AAAAACGjVr06Q3U6AAAAAI7CVr3+10w6AAAAAFLcVr3fLCQ6AAAAAGTwVr0UnfY5AAAAAL/+Vr2Ak6Q5AAAAAF4HV70urSQ5AAAAAD0KV72CX46jAAAAAF4HV70urSS5AAAAAL/+Vr2Ak6S5AAAAAGTwVr0Unfa5AAAAAFLcVr3fLCS6AAAAAI7CVr3+10y6AAAAACGjVr06Q3W6AAAAABR+Vr38sI66AAAAAHNTVr3Zk6K6AAAAAEwjVr0BRLa6AAAAAK3tVb1Qu8m6AAAAAKayVb2089y6AAAAAExyVb0t5++6AAAAALEsVb3qRwG7AAAAAOvhVL3rcwq7AAAAABKSVL28dBO7AAAAAD49VL2RRxy7AAAAAIrjU72n6SS7AAAAABKFU71NWC27AAAAAPMhU73jkDW7AAAAAE26Ur3XkD27AAAAAD9OUr2rVUW7AAAAAOvdUb3z3Ey7AAAAAHVpUb1WJFS7AAAAAAHxUL2OKVu7AAAAALN0UL1r6mG7AAAAALT0T73SZGi7AAAAACtxT729lm67AAAAAEDqTr0+fnS7AAAAAB9gTr19GXq7AAAAAPLSTb27Zn+7AAAAAOVCTb0oMoK7AAAAACWwTL1XiIS7AAAAAN8aTL0wtYa7AAAAAESDS70FuIi7AAAAAIDpSr01kIq7AAAAAMZNSr0uPYy7AAAAAEWwSb1qvo27AAAAAC4RSb1wE4+7AAAAALNwSL3WO5C7AAAAAAbPR70/N5G7AAAAAFksR71eBZK7AAAAAOCIRr3ypZK7AAAAAM3kRb3IGJO7AAAAAFNARb2+XZO7AAAAAKabRL28dJO7AAAAAPn2Q72+XZO7AAAAAH9SQ73IGJO7AAAAAGyuQr3ypZK7AAAAAPIKQr1eBZK7AAAAAEZoQb0/N5G7AAAAAJnGQL3WO5C7AAAAAB4mQL1wE4+7AAAAAAeHP71qvo27AAAAAIbpPr0uPYy7AAAAAMtNPr01kIq7AAAAAAi0Pb0FuIi7AAAAAGwcPb0wtYa7AAAAACeHPL1XiIS7AAAAAGf0O70oMoK7AAAAAFpkO727Zn+7AAAAAC3XOr19GXq7AAAAAAtNOr0+fnS7AAAAACHGOb29lm67AAAAAJhCOb3SZGi7AAAAAJjCOL1r6mG7AAAAAEtGOL2OKVu7AAAAANfNN71WJFS7AAAAAGFZN73z3Ey7AAAAAA3pNr2rVUW7AAAAAP98Nr3XkD27AAAAAFkVNr3jkDW7AAAAADqyNb1NWC27AAAAAMJTNb2n6SS7AAAAAA76NL2RRxy7AAAAADqlNL28dBO7AAAAAGFVNL3rcwq7AAAAAJsKNL3qRwG7AAAAAADFM70t5++6AAAAAKWEM72089y6AAAAAJ9JM71Qu8m6AAAAAAAUM70BRLa6AAAAANnjMr3Zk6K6AAAAADi5Mr38sI66AAAAACuUMr06Q3W6AAAAAL50Mr3+10y6AAAAAPpaMr3fLCS6AAAAAOhGMr0Unfa5AAAAAI04Mr2Ak6S5AAAAAO4vMr0urSS5AAAAAHe+n7xDp6KhAAAAADbEn7wurSQ5AAAAAHTVn7yAk6Q5AAAAACnyn7wUnfY5AAAAAE4aoLzfLCQ6AAAAANZNoLz+10w6AAAAALCMoLw6Q3U6AAAAAMrWoLz8sI46AAAAAAssobzZk6I6AAAAAFqMobwBRLY6AAAAAJn3obxQu8k6AAAAAKVtory089w6AAAAAFruorwt5+86AAAAAJB5o7zqRwE7AAAAABwPpLzrcwo7AAAAAM+upLy8dBM7AAAAAHZYpbyRRxw7AAAAAN4Lpryn6SQ7AAAAAM7IprxNWC07AAAAAAyPp7zjkDU7AAAAAFheqLzXkD07AAAAAHQ2qbyrVUU7AAAAABsXqrzz3Ew7AAAAAAcAq7xWJFQ7AAAAAPDwq7yOKVs7AAAAAIvprLxr6mE7AAAAAIrprbzSZGg7AAAAAJzwrry9lm47AAAAAHH+r7w+fnQ7AAAAALQSsbx9GXo7AAAAAA4tsry7Zn87AAAAAClNs7woMoI7AAAAAKlytLxXiIQ7AAAAADOdtbwwtYY7AAAAAGvMtrwFuIg7AAAAAPH/t7w1kIo7AAAAAGY3ubwuPYw7AAAAAGhyurxqvo07AAAAAJawu7xwE487AAAAAIzxvLzWO5A7AAAAAOY0vrw/N5E7AAAAAD96v7xeBZI7AAAAADLBwLzypZI7AAAAAFgJwrzIGJM7AAAAAExSw7y+XZM7AAAAAKabxLy8dJM7AAAAAADlxby+XZM7AAAAAPQtx7zIGJM7AAAAABp2yLzypZI7AAAAAA29ybxeBZI7AAAAAGYCy7w/N5E7AAAAAMBFzLzWO5A7AAAAALaGzbxwE487AAAAAOPEzrxqvo07AAAAAOb/z7wuPYw7AAAAAFs30bw1kIo7AAAAAOFq0rwFuIg7AAAAABma07wwtYY7AAAAAKPE1LxXiIQ7AAAAACPq1bwoMoI7AAAAAD0K17y7Zn87AAAAAJgk2Lx9GXo7AAAAANs42bw+fnQ7AAAAALBG2ry9lm47AAAAAMJN27zSZGg7AAAAAMFN3Lxr6mE7AAAAAFtG3byOKVs7AAAAAEQ33rxWJFQ7AAAAADEg37zz3Ew7AAAAANgA4LyrVUU7AAAAAPPY4LzXkD07AAAAAECo4bzjkDU7AAAAAH5u4rxNWC07AAAAAG4r47yn6SQ7AAAAANXe47yRRxw7AAAAAH2I5Ly8dBM7AAAAADAo5bzrcwo7AAAAALy95bzqRwE7AAAAAPJI5rwt5+86AAAAAKfJ5ry089w6AAAAALM/57xQu8k6AAAAAPGq57wBRLY6AAAAAEAL6LzZk6I6AAAAAIJg6Lz8sI46AAAAAJuq6Lw6Q3U6AAAAAHbp6Lz+10w6AAAAAP0c6bzfLCQ6AAAAACJF6bwUnfY5AAAAANhh6byAk6Q5AAAAABVz6bwurSQ5AAAAANV46byCX46jAAAAABVz6bwurSS5AAAAANhh6byAk6S5AAAAACJF6bwUnfa5AAAAAP0c6bzfLCS6AAAAAHbp6Lz+10y6AAAAAJuq6Lw6Q3W6AAAAAIJg6Lz8sI66AAAAAEAL6LzZk6K6AAAAAPGq57wBRLa6AAAAALM/57xQu8m6AAAAAKfJ5ry089y6AAAAAPJI5rwt5++6AAAAALy95bzqRwG7AAAAADAo5bzrcwq7AAAAAH2I5Ly8dBO7AAAAANXe47yRRxy7AAAAAG4r47yn6SS7AAAAAH5u4rxNWC27AAAAAECo4bzjkDW7AAAAAPPY4LzXkD27AAAAANgA4LyrVUW7AAAAADEg37zz3Ey7AAAAAEQ33rxWJFS7AAAAAFtG3byOKVu7AAAAAMFN3Lxr6mG7AAAAAMJN27zSZGi7AAAAALBG2ry9lm67AAAAANs42bw+fnS7AAAAAJgk2Lx9GXq7AAAAAD0K17y7Zn+7AAAAACPq1bwoMoK7AAAAAKPE1LxXiIS7AAAAABma07wwtYa7AAAAAOFq0rwFuIi7AAAAAFs30bw1kIq7AAAAAOb/z7wuPYy7AAAAAOPEzrxqvo27AAAAALaGzbxwE4+7AAAAAMBFzLzWO5C7AAAAAGYCy7w/N5G7AAAAAA29ybxeBZK7AAAAABp2yLzypZK7AAAAAPQtx7zIGJO7AAAAAADlxby+XZO7AAAAAKabxLy8dJO7AAAAAExSw7y+XZO7AAAAAFgJwrzIGJO7AAAAADLBwLzypZK7AAAAAD96v7xeBZK7AAAAAOY0vrw/N5G7AAAAAIzxvLzWO5C7AAAAAJawu7xwE4+7AAAAAGhyurxqvo27AAAAAGY3ubwuPYy7AAAAAPH/t7w1kIq7AAAAAGvMtrwFuIi7AAAAADOdtbwwtYa7AAAAAKlytLxXiIS7AAAAAClNs7woMoK7AAAAAA4tsry7Zn+7AAAAALQSsbx9GXq7AAAAAHH+r7w+fnS7AAAAAJzwrry9lm67AAAAAIrprbzSZGi7AAAAAIvprLxr6mG7AAAAAPDwq7yOKVu7AAAAAAcAq7xWJFS7AAAAABsXqrzz3Ey7AAAAAHQ2qbyrVUW7AAAAAFheqLzXkD27AAAAAAyPp7zjkDW7AAAAAM7IprxNWC27AAAAAN4Lpryn6SS7AAAAAHZYpbyRRxy7AAAAAM+upLy8dBO7AAAAABwPpLzrcwq7AAAAAJB5o7zqRwG7AAAAAFruorwt5++6AAAAAKVtory089y6AAAAAJn3obxQu8m6AAAAAFqMobwBRLa6AAAAAAssobzZk6K6AAAAAMrWoLz8sI66AAAAALCMoLw6Q3W6AAAAANZNoLz+10y6AAAAAE4aoLzfLCS6AAAAACnyn7wUnfa5AAAAAHTVn7yAk6S5AAAAADbEn7wurSS5CtcjPQrXo7vjpZu8CtcjPArXo7vjpZu8JfsgPJfwo7vjpZu8JCAePDY9pLvjpZu860YbPM+8pLvjpZu8XnAYPDpvpbvjpZu8YJ0VPEBUprvjpZu80c4SPJlrp7vjpZu8kgUQPO20qLvjpZu8gUINPNgvqrvjpZu8fIYKPOHbq7vjpZu8XNIHPIS4rbvjpZu8+CYFPCzFr7vjpZu8KIUCPDUBsrvjpZu8dtv/O+1rtLvjpZu8BMP6O5MEt7vjpZu8j8L1O1jKubvjpZu8qNvwO128vLvjpZu81A/sO7nZv7vjpZu8lGDnO3Mhw7vjpZu8Xs/iO4OSxrvjpZu8nV3eO9kryrvjpZu8tQzaO1TszbvjpZu8/93VO8jS0bvjpZu8yNLRO//d1bvjpZu8VOzNO7UM2rvjpZu82SvKO51d3rvjpZu8g5LGO17P4rvjpZu8cyHDO5Rg57vjpZu8udm/O9QP7LvjpZu8Xby8O6jb8LvjpZu8WMq5O4/C9bvjpZu8kwS3OwTD+rvjpZu87Wu0O3bb/7vjpZu8NQGyOyiFArzjpZu8LMWvO/gmBbzjpZu8hLitO1zSB7zjpZu84durO3yGCrzjpZu82C+qO4FCDbzjpZu87bSoO5IFELzjpZu8mWunO9HOErzjpZu8QFSmO2CdFbzjpZu8Om+lO15wGLzjpZu8z7ykO+tGG7zjpZu8Nj2kOyQgHrzjpZu8l/CjOyX7ILzjpZu8CtejOwrXI7zjpZu8CtejO4/Cdb3jpZu8CtcjPQrXo7vjpZs8CtcjPArXo7vjpZs8JfsgPJfwo7vjpZs8JCAePDY9pLvjpZs860YbPM+8pLvjpZs8XnAYPDpvpbvjpZs8YJ0VPEBUprvjpZs80c4SPJlrp7vjpZs8kgUQPO20qLvjpZs8gUINPNgvqrvjpZs8fIYKPOHbq7vjpZs8XNIHPIS4rbvjpZs8+CYFPCzFr7vjpZs8KIUCPDUBsrvjpZs8dtv/O+1rtLvjpZs8BMP6O5MEt7vjpZs8j8L1O1jKubvjpZs8qNvwO128vLvjpZs81A/sO7nZv7vjpZs8lGDnO3Mhw7vjpZs8Xs/iO4OSxrvjpZs8nV3eO9kryrvjpZs8tQzaO1TszbvjpZs8/93VO8jS0bvjpZs8yNLRO//d1bvjpZs8VOzNO7UM2rvjpZs82SvKO51d3rvjpZs8g5LGO17P4rvjpZs8cyHDO5Rg57vjpZs8udm/O9QP7LvjpZs8Xby8O6jb8LvjpZs8WMq5O4/C9bvjpZs8kwS3OwTD+rvjpZs87Wu0O3bb/7vjpZs8NQGyOyiFArzjpZs8LMWvO/gmBbzjpZs8hLitO1zSB7zjpZs84durO3yGCrzjpZs82C+qO4FCDbzjpZs87bSoO5IFELzjpZs8mWunO9HOErzjpZs8QFSmO2CdFbzjpZs8Om+lO15wGLzjpZs8z7ykO+tGG7zjpZs8Nj2kOyQgHrzjpZs8l/CjOyX7ILzjpZs8CtejOwrXI7zjpZs8CtejO4/Cdb3jpZs8H4XrPArXo7sK1yM8m4HrPArXo7t/RCI8EnfrPArXo7tysiA8h2XrPArXo7tgIR88/0zrPArXo7vFkR08gS3rPArXo7sgBBw8GAfrPArXo7vreBo8z9nqPArXo7ui8Bg8tqXqPArXo7u/axc822rqPArXo7u86hU8USnqPArXo7sRbhQ8LeHpPArXo7s09hI8hpLpPArXo7uagxE8cz3pPArXo7u4FhA8D+LoPArXo7v/rw48d4DoPArXo7vfTw08yhjoPArXo7vG9gs8J6vnPArXo7sfpQo8sDfnPArXo7tUWwk8i77mPArXo7vLGQg83D/mPArXo7vp4AY8y7vlPArXo7sQsQU8gTLlPArXo7ueigQ8KqTkPArXo7vvbQM88RDkPArXo7tcWwI8BHnjPArXo7s6UwE8k9ziPArXo7vcVQA8zzviPArXo7six/476ZbhPArXo7tJ+fw7Fu7gPArXo7u9Qvs7iUHgPArXo7sGpPk7eZHfPArXo7unHfg7Hd7ePArXo7sYsPY7rCfePArXo7vNW/U7X27dPArXo7suIfQ7cbLcPArXo7ufAPM7G/TbPArXo7t4+vE7mTPbPArXo7sND/E7KHHaPArXo7ulPvA7A63ZPArXo7uEie87aefYPArXo7vf7+47liDYPArXo7vpce47yVjXPArXo7vID+47QJDWPArXo7uaye07OcfVPArXo7t2n+079P3UPArXo7toke07rjTUPArXo7t2n+07qGvTPArXo7uaye07HqPSPArXo7vID+47UdvRPArXo7vpce47fhTRPArXo7vf7+475E7QPArXo7uEie87v4rPPArXo7ulPvA7TsjOPArXo7sND/E7zQfOPArXo7t4+vE7d0nNPArXo7ufAPM7iI3MPArXo7suIfQ7PNTLPArXo7vNW/U7yx3LPArXo7sYsPY7bmrKPArXo7unHfg7XrrJPArXo7sGpPk70g3JPArXo7u9Qvs7/mTIPArXo7tJ+fw7GMDHPArXo7six/47VB/HPArXo7vcVQA844LGPArXo7s6UwE89+rFPArXo7tcWwI8vlfFPArXo7vvbQM8ZsnEPArXo7ueigQ8HEDEPArXo7sQsQU8DLzDPArXo7vp4AY8XT3DPArXo7vLGQg8N8TCPArXo7tUWwk8wVDCPArXo7sfpQo8HuPBPArXo7vG9gs8cHvBPArXo7vfTw082BnBPArXo7v/rw48db7APArXo7u4FhA8YmnAPArXo7uagxE8uhrAPArXo7s09hI8ltK/PArXo7sRbhQ8DZG/PArXo7u86hU8Mla/PArXo7u/axc8GCK/PArXo7ui8Bg8z/S+PArXo7vreBo8Zs6+PArXo7sgBBw86a6+PArXo7vFkR08YZa+PArXo7tgIR881YS+PArXo7tysiA8THq+PArXo7t/RCI8yXa+PArXo7sK1yM8THq+PArXo7uVaSU81YS+PArXo7ui+yY8YZa+PArXo7u1jCg86a6+PArXo7tPHCo8Zs6+PArXo7v1qSs8z/S+PArXo7sqNS08GCK/PArXo7tzvS48Mla/PArXo7tVQjA8DZG/PArXo7tZwzE8ltK/PArXo7sEQDM8uhrAPArXo7vhtzQ8YmnAPArXo7t6KjY8db7APArXo7tclzc82BnBPArXo7sV/jg8cHvBPArXo7s1Xjo8HuPBPArXo7tPtzs8wVDCPArXo7v1CD08N8TCPArXo7vBUj48XT3DPArXo7tJlD88DLzDPArXo7srzUA8HEDEPArXo7sE/UE8ZsnEPArXo7t3I0M8vlfFPArXo7smQEQ89+rFPArXo7u5UkU844LGPArXo7vbWkY8VB/HPArXo7s5WEc8GMDHPArXo7uESkg8/mTIPArXo7twMUk80g3JPArXo7u2DEo8XrrJPArXo7sR3Eo8bmrKPArXo7tBn0s8yx3LPArXo7sIVkw8PNTLPArXo7suAE08iI3MPArXo7t9nU08d0nNPArXo7vFLU48zQfOPArXo7vYsE48TsjOPArXo7uOJk88v4rPPArXo7vCjk885E7QPArXo7tT6U88fhTRPArXo7slNlA8UdvRPArXo7sgdVA8HqPSPArXo7sxplA8qGvTPArXo7tHyVA8rjTUPArXo7tZ3lA89P3UPArXo7tg5VA8OcfVPArXo7tZ3lA8QJDWPArXo7tHyVA8yVjXPArXo7sxplA8liDYPArXo7sgdVA8aefYPArXo7slNlA8A63ZPArXo7tT6U88KHHaPArXo7vCjk88mTPbPArXo7uOJk88G/TbPArXo7vYsE48cbLcPArXo7vFLU48X27dPArXo7t9nU08rCfePArXo7suAE08Hd7ePArXo7sIVkw8eZHfPArXo7tBn0s8iUHgPArXo7sR3Eo8Fu7gPArXo7u2DEo86ZbhPArXo7twMUk8zzviPArXo7uESkg8k9ziPArXo7s5WEc8BHnjPArXo7vbWkY88RDkPArXo7u5UkU8KqTkPArXo7smQEQ8gTLlPArXo7t3I0M8y7vlPArXo7sE/UE83D/mPArXo7srzUA8i77mPArXo7tJlD88sDfnPArXo7vBUj48J6vnPArXo7v1CD08yhjoPArXo7tPtzs8d4DoPArXo7s1Xjo8D+LoPArXo7sV/jg8cz3pPArXo7tclzc8hpLpPArXo7t6KjY8LeHpPArXo7vhtzQ8USnqPArXo7sEQDM822rqPArXo7tZwzE8tqXqPArXo7tVQjA8z9nqPArXo7tzvS48GAfrPArXo7sqNS08gS3rPArXo7v1qSs8/0zrPArXo7tPHCo8h2XrPArXo7u1jCg8EnfrPArXo7ui+yY8m4HrPArXo7uVaSU8H4XrPArXo7sK1yO8m4HrPArXo7uVaSW8EnfrPArXo7ui+ya8h2XrPArXo7u1jCi8/0zrPArXo7tPHCq8gS3rPArXo7v1qSu8GAfrPArXo7sqNS28z9nqPArXo7tzvS68tqXqPArXo7tVQjC822rqPArXo7tZwzG8USnqPArXo7sEQDO8LeHpPArXo7vhtzS8hpLpPArXo7t6Kja8cz3pPArXo7tclze8D+LoPArXo7sV/ji8d4DoPArXo7s1Xjq8yhjoPArXo7tPtzu8J6vnPArXo7v1CD28sDfnPArXo7vBUj68i77mPArXo7tJlD+83D/mPArXo7srzUC8y7vlPArXo7sE/UG8gTLlPArXo7t3I0O8KqTkPArXo7smQES88RDkPArXo7u5UkW8BHnjPArXo7vbWka8k9ziPArXo7s5WEe8zzviPArXo7uESki86ZbhPArXo7twMUm8Fu7gPArXo7u2DEq8iUHgPArXo7sR3Eq8eZHfPArXo7tBn0u8Hd7ePArXo7sIVky8rCfePArXo7suAE28X27dPArXo7t9nU28cbLcPArXo7vFLU68G/TbPArXo7vYsE68mTPbPArXo7uOJk+8KHHaPArXo7vCjk+8A63ZPArXo7tT6U+8aefYPArXo7slNlC8liDYPArXo7sgdVC8yVjXPArXo7sxplC8QJDWPArXo7tHyVC8OcfVPArXo7tZ3lC89P3UPArXo7tg5VC8rjTUPArXo7tZ3lC8qGvTPArXo7tHyVC8HqPSPArXo7sxplC8UdvRPArXo7sgdVC8fhTRPArXo7slNlC85E7QPArXo7tT6U+8v4rPPArXo7vCjk+8TsjOPArXo7uOJk+8zQfOPArXo7vYsE68d0nNPArXo7vFLU68iI3MPArXo7t9nU28PNTLPArXo7suAE28yx3LPArXo7sIVky8bmrKPArXo7tBn0u8XrrJPArXo7sR3Eq80g3JPArXo7u2DEq8/mTIPArXo7twMUm8GMDHPArXo7uESki8VB/HPArXo7s5WEe844LGPArXo7vbWka89+rFPArXo7u5UkW8vlfFPArXo7smQES8ZsnEPArXo7t3I0O8HEDEPArXo7sE/UG8DLzDPArXo7srzUC8XT3DPArXo7tJlD+8N8TCPArXo7vBUj68wVDCPArXo7v1CD28HuPBPArXo7tPtzu8cHvBPArXo7s1Xjq82BnBPArXo7sV/ji8db7APArXo7tclze8YmnAPArXo7t6Kja8uhrAPArXo7vhtzS8ltK/PArXo7sEQDO8DZG/PArXo7tZwzG8Mla/PArXo7tVQjC8GCK/PArXo7tzvS68z/S+PArXo7sqNS28Zs6+PArXo7v1qSu86a6+PArXo7tPHCq8YZa+PArXo7u1jCi81YS+PArXo7ui+ya8THq+PArXo7uVaSW8yXa+PArXo7sK1yO8THq+PArXo7t/RCK81YS+PArXo7tysiC8YZa+PArXo7tgIR+86a6+PArXo7vFkR28Zs6+PArXo7sgBBy8z/S+PArXo7vreBq8GCK/PArXo7ui8Bi8Mla/PArXo7u/axe8DZG/PArXo7u86hW8ltK/PArXo7sRbhS8uhrAPArXo7s09hK8YmnAPArXo7uagxG8db7APArXo7u4FhC82BnBPArXo7v/rw68cHvBPArXo7vfTw28HuPBPArXo7vG9gu8wVDCPArXo7sfpQq8N8TCPArXo7tUWwm8XT3DPArXo7vLGQi8DLzDPArXo7vp4Aa8HEDEPArXo7sQsQW8ZsnEPArXo7ueigS8vlfFPArXo7vvbQO89+rFPArXo7tcWwK844LGPArXo7s6UwG8VB/HPArXo7vcVQC8GMDHPArXo7six/67/mTIPArXo7tJ+fy70g3JPArXo7u9Qvu7XrrJPArXo7sGpPm7bmrKPArXo7unHfi7yx3LPArXo7sYsPa7PNTLPArXo7vNW/W7iI3MPArXo7suIfS7d0nNPArXo7ufAPO7zQfOPArXo7t4+vG7TsjOPArXo7sND/G7v4rPPArXo7ulPvC75E7QPArXo7uEie+7fhTRPArXo7vf7+67UdvRPArXo7vpce67HqPSPArXo7vID+67qGvTPArXo7uaye27rjTUPArXo7t2n+279P3UPArXo7toke27OcfVPArXo7t2n+27QJDWPArXo7uaye27yVjXPArXo7vID+67liDYPArXo7vpce67aefYPArXo7vf7+67A63ZPArXo7uEie+7KHHaPArXo7ulPvC7mTPbPArXo7sND/G7G/TbPArXo7t4+vG7cbLcPArXo7ufAPO7X27dPArXo7suIfS7rCfePArXo7vNW/W7Hd7ePArXo7sYsPa7eZHfPArXo7unHfi7iUHgPArXo7sGpPm7Fu7gPArXo7u9Qvu76ZbhPArXo7tJ+fy7zzviPArXo7six/67k9ziPArXo7vcVQC8BHnjPArXo7s6UwG88RDkPArXo7tcWwK8KqTkPArXo7vvbQO8gTLlPArXo7ueigS8y7vlPArXo7sQsQW83D/mPArXo7vp4Aa8i77mPArXo7vLGQi8sDfnPArXo7tUWwm8J6vnPArXo7sfpQq8yhjoPArXo7vG9gu8d4DoPArXo7vfTw28D+LoPArXo7v/rw68cz3pPArXo7u4FhC8hpLpPArXo7uagxG8LeHpPArXo7s09hK8USnqPArXo7sRbhS822rqPArXo7u86hW8tqXqPArXo7u/axe8z9nqPArXo7ui8Bi8GAfrPArXo7vreBq8gS3rPArXo7sgBBy8/0zrPArXo7vFkR28h2XrPArXo7tgIR+8EnfrPArXo7tysiC8m4HrPArXo7t/RCK8CtejOw4tMr1Dp6KhCtejO+4vMr0urSQ5CtejO404Mr2Ak6Q5CtejO+hGMr0UnfY5CtejO/paMr3fLCQ6CtejO750Mr3+10w6CtejOyuUMr06Q3U6CtejOzi5Mr38sI46CtejO9njMr3Zk6I6CtejOwAUM70BRLY6CtejO59JM71Qu8k6CtejO6WEM72089w6CtejOwDFM70t5+86CtejO5sKNL3qRwE7CtejO2FVNL3rcwo7CtejOzqlNL28dBM7CtejOw76NL2RRxw7CtejO8JTNb2n6SQ7CtejOzqyNb1NWC07CtejO1kVNr3jkDU7CtejO/98Nr3XkD07CtejOw3pNr2rVUU7CtejO2FZN73z3Ew7CtejO9fNN71WJFQ7CtejO0tGOL2OKVs7CtejO5jCOL1r6mE7CtejO5hCOb3SZGg7CtejOyHGOb29lm47CtejOwtNOr0+fnQ7CtejOy3XOr19GXo7CtejO1pkO727Zn87CtejO2f0O70oMoI7CtejOyeHPL1XiIQ7CtejO2wcPb0wtYY7CtejOwi0Pb0FuIg7CtejO8tNPr01kIo7CtejO4bpPr0uPYw7CtejOweHP71qvo07CtejOx4mQL1wE487CtejO5nGQL3WO5A7CtejO0ZoQb0/N5E7CtejO/IKQr1eBZI7CtejO2yuQr3ypZI7CtejO39SQ73IGJM7CtejO/n2Q72+XZM7CtejO6abRL28dJM7CtejO1NARb2+XZM7CtejO83kRb3IGJM7CtejO+CIRr3ypZI7CtejO1ksR71eBZI7CtejOwbPR70/N5E7CtejO7NwSL3WO5A7CtejOy4RSb1wE487CtejO0WwSb1qvo07CtejO8ZNSr0uPYw7CtejO4DpSr01kIo7CtejO0SDS70FuIg7CtejO98aTL0wtYY7CtejOyWwTL1XiIQ7CtejO+VCTb0oMoI7CtejO/LSTb27Zn87CtejOx9gTr19GXo7CtejO0DqTr0+fnQ7CtejOytxT729lm47CtejO7T0T73SZGg7CtejO7N0UL1r6mE7CtejOwHxUL2OKVs7CtejO3VpUb1WJFQ7CtejO+vdUb3z3Ew7CtejOz9OUr2rVUU7CtejO026Ur3XkD07CtejO/MhU73jkDU7CtejOxKFU71NWC07CtejO4rjU72n6SQ7CtejOz49VL2RRxw7CtejOxKSVL28dBM7CtejO+vhVL3rcwo7CtejO7EsVb3qRwE7CtejO0xyVb0t5+86CtejO6ayVb2089w6CtejO63tVb1Qu8k6CtejO0wjVr0BRLY6CtejO3NTVr3Zk6I6CtejOxR+Vr38sI46CtejOyGjVr06Q3U6CtejO47CVr3+10w6CtejO1LcVr3fLCQ6CtejO2TwVr0UnfY5CtejO7/+Vr2Ak6Q5CtejO14HV70urSQ5CtejOz0KV72CX46jCtejO14HV70urSS5CtejO7/+Vr2Ak6S5CtejO2TwVr0Unfa5CtejO1LcVr3fLCS6CtejO47CVr3+10y6CtejOyGjVr06Q3W6CtejOxR+Vr38sI66CtejO3NTVr3Zk6K6CtejO0wjVr0BRLa6CtejO63tVb1Qu8m6CtejO6ayVb2089y6CtejO0xyVb0t5++6CtejO7EsVb3qRwG7CtejO+vhVL3rcwq7CtejOxKSVL28dBO7CtejOz49VL2RRxy7CtejO4rjU72n6SS7CtejOxKFU71NWC27CtejO/MhU73jkDW7CtejO026Ur3XkD27CtejOz9OUr2rVUW7CtejO+vdUb3z3Ey7CtejO3VpUb1WJFS7CtejOwHxUL2OKVu7CtejO7N0UL1r6mG7CtejO7T0T73SZGi7CtejOytxT729lm67CtejO0DqTr0+fnS7CtejOx9gTr19GXq7CtejO/LSTb27Zn+7CtejO+VCTb0oMoK7CtejOyWwTL1XiIS7CtejO98aTL0wtYa7CtejO0SDS70FuIi7CtejO4DpSr01kIq7CtejO8ZNSr0uPYy7CtejO0WwSb1qvo27CtejOy4RSb1wE4+7CtejO7NwSL3WO5C7CtejOwbPR70/N5G7CtejO1ksR71eBZK7CtejO+CIRr3ypZK7CtejO83kRb3IGJO7CtejO1NARb2+XZO7CtejO6abRL28dJO7CtejO/n2Q72+XZO7CtejO39SQ73IGJO7CtejO2yuQr3ypZK7CtejO/IKQr1eBZK7CtejO0ZoQb0/N5G7CtejO5nGQL3WO5C7CtejOx4mQL1wE4+7CtejOweHP71qvo27CtejO4bpPr0uPYy7CtejO8tNPr01kIq7CtejOwi0Pb0FuIi7CtejO2wcPb0wtYa7CtejOyeHPL1XiIS7CtejO2f0O70oMoK7CtejO1pkO727Zn+7CtejOy3XOr19GXq7CtejOwtNOr0+fnS7CtejOyHGOb29lm67CtejO5hCOb3SZGi7CtejO5jCOL1r6mG7CtejO0tGOL2OKVu7CtejO9fNN71WJFS7CtejO2FZN73z3Ey7CtejOw3pNr2rVUW7CtejO/98Nr3XkD27CtejO1kVNr3jkDW7CtejOzqyNb1NWC27CtejO8JTNb2n6SS7CtejOw76NL2RRxy7CtejOzqlNL28dBO7CtejO2FVNL3rcwq7CtejO5sKNL3qRwG7CtejOwDFM70t5++6CtejO6WEM72089y6CtejO59JM71Qu8m6CtejOwAUM70BRLa6CtejO9njMr3Zk6K6CtejOzi5Mr38sI66CtejOyuUMr06Q3W6CtejO750Mr3+10y6CtejO/paMr3fLCS6CtejO+hGMr0Unfa5CtejO404Mr2Ak6S5CtejO+4vMr0urSS5CtejO3e+n7xDp6KhCtejOzbEn7wurSQ5CtejO3TVn7yAk6Q5CtejOynyn7wUnfY5CtejO04aoLzfLCQ6CtejO9ZNoLz+10w6CtejO7CMoLw6Q3U6CtejO8rWoLz8sI46CtejOwssobzZk6I6CtejO1qMobwBRLY6CtejO5n3obxQu8k6CtejO6Vtory089w6CtejO1ruorwt5+86CtejO5B5o7zqRwE7CtejOxwPpLzrcwo7CtejO8+upLy8dBM7CtejO3ZYpbyRRxw7CtejO94Lpryn6SQ7CtejO87IprxNWC07CtejOwyPp7zjkDU7CtejO1heqLzXkD07CtejO3Q2qbyrVUU7CtejOxsXqrzz3Ew7CtejOwcAq7xWJFQ7CtejO/Dwq7yOKVs7CtejO4vprLxr6mE7CtejO4rprbzSZGg7CtejO5zwrry9lm47CtejO3H+r7w+fnQ7CtejO7QSsbx9GXo7CtejOw4tsry7Zn87CtejOylNs7woMoI7CtejO6lytLxXiIQ7CtejOzOdtbwwtYY7CtejO2vMtrwFuIg7CtejO/H/t7w1kIo7CtejO2Y3ubwuPYw7CtejO2hyurxqvo07CtejO5awu7xwE487CtejO4zxvLzWO5A7CtejO+Y0vrw/N5E7CtejOz96v7xeBZI7CtejOzLBwLzypZI7CtejO1gJwrzIGJM7CtejO0xSw7y+XZM7CtejO6abxLy8dJM7CtejOwDlxby+XZM7CtejO/Qtx7zIGJM7CtejOxp2yLzypZI7CtejOw29ybxeBZI7CtejO2YCy7w/N5E7CtejO8BFzLzWO5A7CtejO7aGzbxwE487CtejO+PEzrxqvo07CtejO+b/z7wuPYw7CtejO1s30bw1kIo7CtejO+Fq0rwFuIg7CtejOxma07wwtYY7CtejO6PE1LxXiIQ7CtejOyPq1bwoMoI7CtejOz0K17y7Zn87CtejO5gk2Lx9GXo7CtejO9s42bw+fnQ7CtejO7BG2ry9lm47CtejO8JN27zSZGg7CtejO8FN3Lxr6mE7CtejO1tG3byOKVs7CtejO0Q33rxWJFQ7CtejOzEg37zz3Ew7CtejO9gA4LyrVUU7CtejO/PY4LzXkD07CtejO0Co4bzjkDU7CtejO35u4rxNWC07CtejO24r47yn6SQ7CtejO9Xe47yRRxw7CtejO32I5Ly8dBM7CtejOzAo5bzrcwo7CtejO7y95bzqRwE7CtejO/JI5rwt5+86CtejO6fJ5ry089w6CtejO7M/57xQu8k6CtejO/Gq57wBRLY6CtejO0AL6LzZk6I6CtejO4Jg6Lz8sI46CtejO5uq6Lw6Q3U6CtejO3bp6Lz+10w6CtejO/0c6bzfLCQ6CtejOyJF6bwUnfY5CtejO9hh6byAk6Q5CtejOxVz6bwurSQ5CtejO9V46byCX46jCtejOxVz6bwurSS5CtejO9hh6byAk6S5CtejOyJF6bwUnfa5CtejO/0c6bzfLCS6CtejO3bp6Lz+10y6CtejO5uq6Lw6Q3W6CtejO4Jg6Lz8sI66CtejO0AL6LzZk6K6CtejO/Gq57wBRLa6CtejO7M/57xQu8m6CtejO6fJ5ry089y6CtejO/JI5rwt5++6CtejO7y95bzqRwG7CtejOzAo5bzrcwq7CtejO32I5Ly8dBO7CtejO9Xe47yRRxy7CtejO24r47yn6SS7CtejO35u4rxNWC27CtejO0Co4bzjkDW7CtejO/PY4LzXkD27CtejO9gA4LyrVUW7CtejOzEg37zz3Ey7CtejO0Q33rxWJFS7CtejO1tG3byOKVu7CtejO8FN3Lxr6mG7CtejO8JN27zSZGi7CtejO7BG2ry9lm67CtejO9s42bw+fnS7CtejO5gk2Lx9GXq7CtejOz0K17y7Zn+7CtejOyPq1bwoMoK7CtejO6PE1LxXiIS7CtejOxma07wwtYa7CtejO+Fq0rwFuIi7CtejO1s30bw1kIq7CtejO+b/z7wuPYy7CtejO+PEzrxqvo27CtejO7aGzbxwE4+7CtejO8BFzLzWO5C7CtejO2YCy7w/N5G7CtejOw29ybxeBZK7CtejOxp2yLzypZK7CtejO/Qtx7zIGJO7CtejOwDlxby+XZO7CtejO6abxLy8dJO7CtejO0xSw7y+XZO7CtejO1gJwrzIGJO7CtejOzLBwLzypZK7CtejOz96v7xeBZK7CtejO+Y0vrw/N5G7CtejO4zxvLzWO5C7CtejO5awu7xwE4+7CtejO2hyurxqvo27CtejO2Y3ubwuPYy7CtejO/H/t7w1kIq7CtejO2vMtrwFuIi7CtejOzOdtbwwtYa7CtejO6lytLxXiIS7CtejOylNs7woMoK7CtejOw4tsry7Zn+7CtejO7QSsbx9GXq7CtejO3H+r7w+fnS7CtejO5zwrry9lm67CtejO4rprbzSZGi7CtejO4vprLxr6mG7CtejO/Dwq7yOKVu7CtejOwcAq7xWJFS7CtejOxsXqrzz3Ey7CtejO3Q2qbyrVUW7CtejO1heqLzXkD27CtejOwyPp7zjkDW7CtejO87IprxNWC27CtejO94Lpryn6SS7CtejO3ZYpbyRRxy7CtejO8+upLy8dBO7CtejOxwPpLzrcwq7CtejO5B5o7zqRwG7CtejO1ruorwt5++6CtejO6Vtory089y6CtejO5n3obxQu8m6CtejO1qMobwBRLa6CtejOwssobzZk6K6CtejO8rWoLz8sI66CtejO7CMoLw6Q3W6CtejO9ZNoLz+10y6CtejO04aoLzfLCS6CtejOynyn7wUnfa5CtejO3TVn7yAk6S5CtejOzbEn7wurSS5dQB0AAEAdgB1AAEAcwABAHQAdwB2AAEAcgABAHMAcQABAHIAeAB3AAEAcAABAHEAeQB4AAEAbwABAHAAegB5AAEAewB6AAEAbgABAG8AbQABAG4AfAB7AAEAbAABAG0AfQB8AAEAfgB9AAEAawABAGwAagABAGsAfwB+AAEAaQABAGoAgAB/AAEAaAABAGkAgQCAAAEAggCBAAEAZwABAGgAZgABAGcAgwCCAAEAZQABAGYAhACDAAEAhQCEAAEAZAABAGUAhgCFAAEAYwABAGQAYgABAGMAYQABAGIAYAABAGEAXwABAGAAXgABAF8AXQABAF4AXAABAF0AWwABAFwAWgABAFsAWQABAFoAWAABAFkAVwABAFgAVgABAFcAVQABAFYAVAABAFUAUwABAFQAUgABAFMAUQABAFIAAgAFAAQAAgAGAAUAAgAHAAYAAgAIAAcAAgAJAAgAAgAKAAkAAgALAAoAAgAMAAsAAgANAAwAAgAOAA0AAgAPAA4AAgAQAA8AAgARABAAAgCGAAEAAgCHAIYAAgCIAIcAAgCJAIgAAgCKAIkAAgCLAIoAAgCMAIsAAgCNAIwAAgCOAI0AAgCPAI4AAgCQAI8AAgCRAJAAAgCSAJEAAgCTAJIAAgCUAJMAAgCVAJQAAgCWAJUAAgCXAJYAAgCYAJcAAgCZAJgAAgCaAJkAAgCbAJoAAgCcAJsAAgCdAJwAAgCeAJ0AAgCfAJ4AAgCgAJ8AAgChAKAAAgCiAKEAAgCjAKIAAgCkAKMAAgClAKQAAgCmAKUAAgCnAKYAAgCoAKcAAgCpAKgAAgCqAKkAAgCrAKoAAgCsAKsAAgCtAKwAAgCuAK0AAgCvAK4AAgCwAK8AAgCxALAAAgCyALEAAgCzALIAAgC0ALMAAgC1ALQAAgC2ALUAAgC3ALYAAgAEALcAKAFHACkBKAFIAEcAKAFJAEgAJwFJACgBKgEpAUcAKgFHAEYAJgFJACcBJgFKAEkAKwEqAUYAKwFGAEUAJQFKACYBJQFLAEoALAErAUUALAFEAEMALAFFAEQAJAFLACUBJAFMAEsALQEsAUMALQFDAEIAIwFMACQBIwFNAEwALgEtAUIAIgFNACMBIgFOAE0ALwFBAEAALwFCAEEALwEuAUIAIQFOACIBIQFPAE4AMAEvAUAAIAFQAE8AIAFPACEBMQEwAUAAMQE/AD4AMQFAAD8AHwEAAAEAHwEBAFEAHwFQACABHwFRAFAAMgExAT4AHgEAAB8BMwE+AD0AMwEyAT4AHQEAAB4BNAE9ADwANAEzAT0AHAEAAB0BNQE8ADsANQE0ATwAGwEAABwBNgE1ATsANgE6ADkANgE7ADoAGgEAABsBNwE2ATkAGQEAABoBOAE3ATkAOAE4ADcAOAE5ADgAGAEAABkBOQE4ATcAFwEAABgBOgE5ATcAOgE3ADYAOwE1ADQAOwE2ADUAOwE6ATYAFgEAABcBFQEAABYBPAE7ATQAFAEAABUBPQE8ATQAPQEzADIAPQE0ADMAEwEAABQBPgE9ATIAPgEyADEAEgEAABMBPwE+ATEAPwExADAAEQEAABIBQAE/ATAAQAEwAC8AQQFAAS8AQQEvAC4AEAEAABEBDwEAABABQgFBAS4AQgEuAC0AQwFCAS0ADgEAAA8BRAFDAS0ARAEtACwADQEAAA4BRQEsACsARQFEASwADAEAAA0BRgFFASsARgErACoACwEAAAwBRwFGASoARwEpACgARwEqACkACgEAAAsBSAFHASgACQEAAAoBSQEnACYASQEoACcASQFIASgACAEAAAkBSgFJASYABwEAAAgBSwFKASYASwElACQASwEmACUABgEAAAcBTAFLASQABQEAAAYBTQFMASQATQEkACMABAEAAAUBTgEiACEATgEjACIATgFNASMAAwEAAAQBTwFOASEAAgEAAAMBUAEgAB8AUAEhACAAUAFPASEAAQEAAAIBUQFQAR8AAAEAAAEBUgFRAR8AUgEfAB4A/wAAAAABUwFSAR4AUwEdABwAUwEeAB0A/gAAAP8AVAFTARwA/QAAAP4AVQEbABoAVQEcABsAVQFUARwA/AAAAP0AVgFVARoA+wAAAPwAVwFWARoAVwEZABgAVwEaABkA+gAAAPsAWAFXARgA+QAAAPoAWQFYARgAWQEXABYAWQEYABcA+AAAAPkAWgFZARYAWgEWABUA9wAAAPgAWwFaARUA9gAAAPcAXAFbARUAXAEUABMAXAEVABQA9QAAAPYAXQFcARMA9AAAAPUAXgFdARMAXgESABEAXgETABIA8wAAAPQAXwERAAIAXwFeAREA8gAAAPMA8QAAAPIA8AAAAPEA7wAAAPAA7gAAAO8AAwDKAMkAAwDLAMoAAwDMAMsAAwDNAMwAAwDOAM0AAwDPAM4AAwDQAM8AAwDRANAAAwDSANEAAwDTANIAAwDUANMAAwDVANQAAwDWANUAAwDXANYAAwDYANcAAwDZANgAAwDaANkAAwDbANoAAwDcANsAAwDdANwAAwDeAN0AAwDfAN4AAwDgAN8AAwDhAOAAAwDiAOEAAwDjAOIAAwDkAOMAAwDlAOQAAwDmAOUAAwDnAOYAAwBfAQIAAwBgAV8BAwBhAWABAwBiAWEBAwBjAWIBAwBkAWMBAwBlAWQBAwBmAWUBAwBnAWYBAwBoAWcBAwBpAWgBAwBqAWkBAwBrAWoBAwC4AGsBAwC5ALgAAwC6ALkAAwC7ALoAAwC8ALsAAwC9ALwAAwC+AL0AAwC/AL4AAwDAAL8AAwDBAMAAAwDCAMEAAwDDAMIAAwDEAMMAAwDFAMQAAwDGAMUAAwDHAMYAAwDIAMcAAwDJAMgAAwAAAOcA5wAAAOgA6AAAAOkA6QAAAOoA6gAAAOsA6wAAAOwA7AAAAO0A7QAAAO4AsgFtAbEBsAGxAW0BswFtAbIBrwGwAW0BtAFtAbMBrgGvAW0BtQFtAbQBrQGuAW0BtgFtAbUBrAGtAW0BtwFtAbYBqwGsAW0BuAFtAbcBqgGrAW0BuQFtAbgBqQGqAW0BugFtAbkBqAGpAW0BuwFtAboBpwGoAW0BvAFtAbsBpgGnAW0BvQFtAbwBpQGmAW0BvgFtAb0BpAGlAW0BvwFtAb4BowGkAW0BwAFtAb8BogGjAW0BwQFtAcABoQGiAW0BwgFtAcEBoAGhAW0BwwFtAcIBnwGgAW0BxAFtAcMBngGfAW0BxQFtAcQBnQGeAW0BxgFtAcUBnAGdAW0BxwFtAcYBmwGcAW0ByAFtAccBmgGbAW0BmQGaAW0BmAGZAW0BlwGYAW0BlgGXAW0BlQGWAW0BlAGVAW0BkwGUAW0BkgGTAW0BkQGSAW0BkAGRAW0BjwGQAW0BbAHOAc8BbAHPAdABbAHQAdEBbAHRAdIBbAHSAdMBbAHTAdQBbAHUAdUBbAHVAdYBbAHWAdcBbAHXAdgBbAHYAdkBbAHZAdoBbAHaAdsBbAHbAdwBbAHcAd0BbAHdAd4BbAHeAd8BbAHfAeABbAHgAeEBbAHhAeIBbAHiAeMBbAHjAeQBbAHkAeUBbAHlAeYBbAHmAecBbAHnAegBbAHoAekBbAHpAeoBbAHqAesBbAHrAewBbAHsAe0BbAHtAe4BbAHuAe8BbAHvAfABbAHwAfEBbAHxAfIBbAHyAfMBbAHzAfQBbAH0AfUBbAH1AfYBbAH2AfcBbAH3AfgBbAH4AfkBbAH5AfoBbAH6AfsBbAH7AfwBbAH8Af0BbAH9Af4BbAH+Af8BbAH/AQACbAEAAgECbAFtAcgBbAHIAckBbAHJAcoBbAHKAcsBbAHLAcwBbAHMAc0BbAHNAc4BZgKEAYUBZgKFAWUCZwKEAWYCZwKCAYMBZwKDAYQBZAKFAYYBZAJlAoUBYwKGAYcBYwJkAoYBaAKCAWcCaQKCAWgCaQKBAYIBYgKHAYgBYgKIAYkBYgJjAocBYQJiAokBagKBAWkCagJ/AYABagKAAYEBYAKJAYoBYAJhAokBawJ/AWoCbAJ9AX4BbAJ+AX8BbAJ/AWsCXwKKAYsBXwJgAooBXgKLAYwBXgJfAosBbQJ8AX0BbQJ9AWwCXQKMAY0BXQKNAY4BXQJeAowBbgJ8AW0CXAKOAY8BXAJdAo4BbwJ7AXwBbwJ8AW4CWwJcAo8BWwKPAW0BcAJ6AXsBcAJ7AW8CWgJbAm0BcQJ5AXoBcQJ6AXACWQJaAm0BcgJ5AXECcgJ3AXgBcgJ4AXkBWAJZAm0BcwJ2AXcBcwJ3AXICVwJYAm0BdAJ2AXMCVgJXAm0BdQJ1AXYBdQJ2AXQCVQJWAm0BdgJ0AXUBdgJ1AXUCVAJVAm0BdwJzAXQBdwJ0AXYCUwJUAm0BeAJxAXIBeAJyAXMBeAJzAXcCeQJxAXgCegJvAXABegJwAXEBegJxAXkCewJvAXoCfAJuAW8BfAJvAXsCfAIhAm4BfQIhAnwCfgIhAn0CfgIgAiECfwIgAn4CfwIfAiACgAIfAn8CgAIeAh8CgQIeAoACgQIdAh4CggIdAoECggIcAh0CgwIcAoICgwIbAhwChAIbAoMChAIaAhsChQIaAoQChQIZAhoChgIZAoUChgIYAhkChwIYAoYChwIWAhcChwIXAhgCiAIWAocCiQIWAogCiQIUAhUCiQIVAhYCigIUAokCiwITAhQCiwIUAooCjAITAosCjAISAhMCjQISAowCjQIRAhICjgIQAhECjgIRAo0CjwIQAo4CjwIPAhACkAIPAo8CkAIOAg8CkQIMAg0CkQINAg4CkQIOApACkgIMApECkwILAgwCkwIMApIClAIKAgsClAILApMClQIKApQClQIJAgoClgIJApUClgIIAgkClwIIApYClwIHAggCmAIHApcCmAIGAgcCmQIGApgCmQIFAgYCmgIFApkCmgIEAgUCmwIEApoCmwIDAgQCnAIDApsCnAICAgMCnQICApwCnQIBAgICnQJsAQECngJsAZ0CnwJsAZ4CoAJsAZ8CoQJsAaACogJsAaECowJsAaICpAJsAaMCpQJsAaQCAQAzAjQCAQA0AjUCAQA1AjYCAQA2AjcCAQA3AjgCAQA4AjkCAQA5AjoCAQA6AjsCAQA7AjwCAQA8Aj0CAQA9Aj4CAQA+Aj8CAQA/AkACAQBAAkECAQBBAkICAQBCAkMCAQBDAkQCAQBEAkUCAQBFAkYCAQBGAkcCAQBHAkgCAQBIAkkCAQBJAkoCAQBKAksCAQBLAkwCAQBMAk0CAQBNAk4CAQBOAk8CAQBPAlACAQBQAlECAQBRAlICAQBSAlMCAQAiAiMCAQAjAiQCAQAkAiUCAQAlAiYCAQAmAicCAQAnAigCAQAoAikCAQApAioCAQAqAisCAQArAiwCAQAsAi0CAQAtAi4CAQAuAi8CAQAvAjACAQAwAjECAQBTAm0BAQAxAjICAQAyAjMCAAClAqYCAACmAqcCAACnAqgCAACoAqkCAACpAqoCAACqAqsCAACrAqwCAACsAq0CAACtAq4CAACuAq8CAACvArACAACwArECAACxArICAACyArMCAACzArQCAAC0ArUCAAC1ArYCAAC2ArcCAAC3ArgCAAC4ArkCAAC5AroCAAC6ArsCAAC7ArwCAAC8Ar0CAAC9Ar4CAAC+Ar8CAAC/AsACAADAAsECAADBAsICAADCAsMCAADDAsQCAADEAsUCAADFAsYCAADGAscCAADHAsgCAADIAskCAADJAsoCAADKAssCAADLAswCAADMAs0CAADNAs4CAADOAs8CAADPAtACAADQAtECAADRAtICAADSAtMCAADTAtQCAADUAtUCAADVAiICAAAiAgEAAABsAaUCBAMFA2wBAADuAu8CAADvAvACAADwAvECAADxAvICAADyAvMCAADzAvQCAAD0AvUCAAD1AvYCAAD2AvcCAAD3AvgCAAD4AvkCAAD5AvoCAAD6AvsCAAD7AvwCAAD8Av0CAAD9Av4CAAD+Av8CAAD/AgADAAAAAwEDAAABAwIDAAACAwMDAAADAwQDAAAEA2wB7QLuAgAA7ALtAgAA6wLsAgAA6gLrAgAA6QLqAgAA6ALpAgAA5wLoAgAA5gLnAgAA5QLmAgAA5ALlAgAA4wLkAgAA4gLjAgAA4QLiAgAA4ALhAgAA3wLgAgAA3gLfAgAA3QLeAgAA3ALdAgAA2wLcAgAA2gLbAgAA2QLaAgAA2ALZAgAA1wLYAgAAAwDWAtcCAwDXAgAANANtATUDAQAfAx4DAQAgAx8DAQAhAyADAQAiAyEDAQAjAyIDAQAkAyMDAQAlAyQDAQAmAyUDAQAnAyYDAQAoAycDAQApAygDAQAqAykDAQArAyoDAQAsAysDAQAtAywDAQAuAy0DAQAvAy4DAQAwAy8DAQAxAzADAQAyAzEDAQAzAzIDAQA0AzMDAQBtATQDHQMBAB4DHAMBAB0DGwMBABwDGgMBABsDGQMBABoDGAMBABkDFwMBABgDFgMBABcDFQMBABYDFAMBABUDEwMBABQDEgMBABMDEQMBABIDEAMBABEDDwMBABADDgMBAA8DDQMBAA4DDAMBAA0DCwMBAAwDCgMBAAsDCQMBAAoDCAMBAAkDBwMBAAgDAgAHAwYDAgABAAcD1gIDAAIA1gICAAYDBQA2AwQABQA3AzYDBgA3AwUABgA4AzcDBwA4AwYABwA5AzgDCAA5AwcACAA6AzkDCQA6AwgACQA7AzoDCQA8AzsDCgA8AwkACwA9AzwDCwA8AwoADAA+Az0DDAA9AwsADQA/Az4DDQA+AwwADgA/Aw0ADgBAAz8DDgBBA0ADDwBBAw4AEABBAw8AEABCA0EDEQBCAxAAEQBDA0IDEgBDAxEAEgBEA0MDEwBEAxIAEwBFA0QDFABFAxMAFABGA0UDFQBGAxQAFQBHA0YDFgBHAxUAFgBIA0cDFwBIAxYAFwBJA0gDGABJAxcAGABKA0kDGQBLA0oDGQBKAxgAGgBMA0sDGgBLAxkAGwBNA0wDGwBMAxoAHABOA00DHABNAxsAHQBPA04DHQBOAxwAHgBQA08DHgBPAx0AHwBRA1ADHwBQAx4AIABSA1EDIABRAx8AIQBTA1IDIQBSAyAAIgBUA1MDIgBTAyEAIwBVA1QDIwBUAyIAJABWA1UDJABVAyMAJQBXA1YDJQBWAyQAJgBYA1cDJgBXAyUAJwBZA1gDJwBaA1kDJwBYAyYAKABaAycAKQBaAygAKQBbA1oDKgBbAykAKgBcA1sDKwBdA1wDKwBcAyoALABeA10DLABdAysALQBfA14DLQBgA18DLQBeAywALgBhA2ADLgBgAy0ALwBhAy4AMABiA2EDMABjA2IDMABhAy8AMQBkA2MDMQBjAzAAMgBkAzEAMwBlA2QDMwBkAzIANABmA2UDNABlAzMANQBnA2YDNQBmAzQANgBoA2cDNgBnAzUANwBpA2gDNwBqA2kDNwBoAzYAOABrA2oDOABqAzcAOQBrAzgAOgBsA2sDOgBtA2wDOgBrAzkAOwBtAzoAPABuA20DPABtAzsAPQBvA24DPQBwA28DPQBuAzwAPgBwAz0APwBxA3ADPwBwAz4AQAByA3EDQABzA3IDQABxAz8AQQBzA0AAQQB0A3MDQgB0A0EAQwB0A0IAQwB1A3QDRAB1A0MARAB2A3UDRAB3A3YDRQB3A0QARgB3A0UARgB4A3cDRgB5A3gDRwB5A0YASAB5A0cASAB6A3kDSQB6A0gASQB7A3oDSgB7A0kASgB8A3sDSwB8A0oASwB9A3wDSwB+A30DTAB+A0sATQB/A34DTQB+A0wATgCAA38DTgB/A00ATwCBA4ADTwCAA04AUACCA4EDUACBA08AUQCDA4IDUQCCA1AAUgCEA4MDUgCDA1EAUwCFA4QDUwCGA4UDUwCEA1IAVACHA4YDVACGA1MAVQCHA1QAVgCIA4cDVgCJA4gDVgCHA1UAVwCJA1YAWACKA4kDWACJA1cAWQCKA1gAWQCLA4oDWgCLA1kAWgCMA4sDWwCMA1oAWwCNA4wDXACNA1sAXACOA40DXACPA44DXQCPA1wAXgCPA10AXgCQA48DXwCQA14AXwCRA5ADYACRA18AYACSA5EDYQCSA2AAYQCTA5IDYgCTA2EAYgCUA5MDYwCUA2IAYwCVA5QDYwCWA5UDZACWA2MAZQCWA2QAZQCXA5YDZgCXA2UAZgCYA5cDZwCYA2YAZwCZA5gDaACZA2cAaACaA5kDaQCaA2gAaQCbA5oDaQCcA5sDagCcA2kAawCcA2oAawCdA5wDbACdA2sAbACeA50DbQCeA2wAbQCfA54DbgCfA20AbgCgA58DbwChA6ADbwCgA24AcACiA6EDcAChA28AcQCjA6IDcQCiA3AAcgCkA6MDcgClA6QDcgCjA3EAcwClA3IAdAClA3MAdACmA6UDdQCmA3QAdQCnA6YDdQCoA6cDdgCoA3UAdwCoA3YAdwCpA6gDdwCqA6kDeACqA3cAeQCqA3gAeQCrA6oDegCrA3kAegCsA6sDewCsA3oAewCtA6wDfACtA3sAfACuA60DfQCwA68DfQCuA3wAfQCvA64DfgCwA30AfwCxA7ADfwCyA7EDfwCwA34AgACyA38AgQCzA7IDgQCyA4AAggC0A7MDggC1A7QDggCzA4EAgwC2A7UDgwC1A4IAhAC2A4MAhQC3A7YDhQC2A4QAhgC4A7cDhgC3A4UAhwC5A7gDhwC4A4YAiAC6A7kDiAC5A4cAiQC7A7oDiQC6A4gAigC8A7sDigC9A7wDigC7A4kAiwC+A70DiwC9A4oAjAC+A4sAjQC/A74DjQDAA78DjQC+A4wAjgDAA40AjwDAA44AjwDBA8ADkADBA48AkADCA8EDkADDA8IDkQDDA5AAkgDEA8MDkgDDA5EAkwDFA8QDkwDEA5IAlADGA8UDlADHA8YDlADFA5MAlQDIA8cDlQDHA5QAlgDIA5UAlwDJA8gDlwDKA8kDlwDIA5YAmADKA5cAmADLA8oDmQDLA5gAmgDMA8sDmgDNA8wDmgDLA5kAmwDNA5oAnADOA80DnADNA5sAnQDPA84DnQDOA5wAngDQA88DngDPA50AnwDRA9ADnwDQA54AoADSA9EDoADRA58AoQDTA9IDoQDSA6AAogDUA9MDogDVA9QDogDTA6EAowDVA6IApADWA9UDpADVA6MApQDWA6QApQDXA9YDpQDYA9cDpgDYA6UApwDYA6YApwDZA9gDpwDaA9kDqADaA6cAqQDaA6gAqQDbA9oDqgDbA6kAqgDcA9sDqgDdA9wDqwDdA6oArADdA6sArADeA90DrQDeA6wArQDfA94DrgDfA60ArgDgA98DrwDgA64ArwDhA+ADsADhA68AsADiA+EDsQDjA+IDsQDiA7AAsgDkA+MDsgDjA7EAswDlA+QDswDmA+UDswDkA7IAtADmA7MAtQDnA+YDtQDoA+cDtQDmA7QAtgDoA7UAtwDpA+gDtwDoA7YABAA2A+kDBADpA7cAuQDqA7gAuQDrA+oDugDrA7kAugDsA+sDuwDsA7oAuwDtA+wDvADtA7sAvADuA+0DvQDuA7wAvQDvA+4DvQDwA+8DvgDwA70AvwDxA/ADvwDwA74AwADyA/EDwADxA78AwQDzA/IDwQDyA8AAwgDzA8EAwgD0A/MDwgD1A/QDwwD1A8IAxAD1A8MAxAD2A/UDxQD2A8QAxQD3A/YDxgD3A8UAxgD4A/cDxwD4A8YAxwD5A/gDyAD5A8cAyAD6A/kDyQD6A8gAyQD7A/oDygD7A8kAygD8A/sDywD8A8oAywD9A/wDzAD9A8sAzAD+A/0DzQD/A/4DzQD+A8wAzgAABP8DzgD/A80AzwABBAAEzwAABM4A0AACBAEE0AABBM8A0QADBAIE0QACBNAA0gAEBAME0gADBNEA0wAFBAQE0wAEBNIA1AAGBAUE1AAFBNMA1QAHBAYE1QAGBNQA1gAIBAcE1gAHBNUA1wAJBAgE1wAIBNYA2AAKBAkE2AAJBNcA2QALBAoE2QAKBNgA2gAMBAsE2gALBNkA2wANBAwE2wAOBA0E2wAMBNoA3AAOBNsA3QAOBNwA3QAPBA4E3gAPBN0A3gAQBA8E3wARBBAE3wAQBN4A4AASBBEE4AARBN8A4QATBBIE4QAUBBME4QASBOAA4gAVBBQE4gAUBOEA4wAVBOIA5AAWBBUE5AAXBBYE5AAVBOMA5QAYBBcE5QAXBOQA5gAYBOUA5wAZBBgE5wAYBOYA6AAaBBkE6AAZBOcA6QAbBBoE6QAaBOgA6gAcBBsE6gAbBOkA6wAdBBwE6wAeBB0E6wAcBOoA7AAfBB4E7AAeBOsA7QAfBOwA7gAgBB8E7gAhBCAE7gAfBO0A7wAhBO4A8AAiBCEE8AAhBO8A8QAjBCIE8QAkBCME8QAiBPAA8gAkBPEA8wAlBCQE8wAkBPIA9AAmBCUE9AAnBCYE9AAlBPMA9QAnBPQA9QAoBCcE9gAoBPUA9wAoBPYA9wApBCgE+AApBPcA+AAqBCkE+AArBCoE+QArBPgA+gArBPkA+gAsBCsE+gAtBCwE+wAtBPoA/AAtBPsA/AAuBC0E/QAuBPwA/QAvBC4E/gAvBP0A/gAwBC8E/wAwBP4A/wAxBDAE/wAyBDEEAAEyBP8AAQEzBDIEAQEyBAABAgE0BDMEAgEzBAEBAwE1BDQEAwE0BAIBBAE2BDUEBAE1BAMBBQE3BDYEBQE2BAQBBgE4BDcEBgE3BAUBBwE5BDgEBwE6BDkEBwE4BAYBCAE7BDoECAE6BAcBCQE7BAgBCgE8BDsECgE9BDwECgE7BAkBCwE9BAoBDAE+BD0EDAE9BAsBDQE+BAwBDQE/BD4EDgE/BA0BDgFABD8EDwFABA4BDwFBBEAEEAFBBA8BEAFCBEEEEAFDBEIEEQFDBBABEgFDBBEBEgFEBEMEEwFEBBIBEwFFBEQEFAFFBBMBFAFGBEUEFQFGBBQBFQFHBEYEFgFHBBUBFgFIBEcEFwFIBBYBFwFJBEgEFwFKBEkEGAFKBBcBGQFKBBgBGQFLBEoEGgFLBBkBGgFMBEsEGwFMBBoBGwFNBEwEHAFNBBsBHAFOBE0EHQFOBBwBHQFPBE4EHQFQBE8EHgFQBB0BHwFQBB4BHwFRBFAEIAFRBB8BIAFSBFEEIQFSBCABIQFTBFIEIgFTBCEBIgFUBFMEIwFVBFQEIwFUBCIBJAFWBFUEJAFVBCMBJQFXBFYEJQFWBCQBJgFYBFcEJgFZBFgEJgFXBCUBJwFZBCYBKAFZBCcBKAFaBFkEKQFaBCgBKQFbBFoEKQFcBFsEKgFcBCkBKwFcBCoBKwFdBFwEKwFeBF0ELAFeBCsBLQFeBCwBLQFfBF4ELgFfBC0BLgFgBF8ELwFgBC4BLwFhBGAEMAFhBC8BMAFiBGEEMQFkBGMEMQFiBDABMQFjBGIEMgFkBDEBMwFlBGQEMwFmBGUEMwFkBDIBNAFmBDMBNQFnBGYENQFmBDQBNgFoBGcENgFpBGgENgFnBDUBNwFqBGkENwFpBDYBOAFqBDcBOQFrBGoEOQFqBDgBOgFsBGsEOgFrBDkBOwFtBGwEOwFsBDoBPAFuBG0EPAFtBDsBPQFvBG4EPQFuBDwBPgFwBG8EPgFxBHAEPgFvBD0BPwFyBHEEPwFxBD4BQAFyBD8BQQFzBHIEQQF0BHMEQQFyBEABQgF0BEEBQwF0BEIBQwF1BHQERAF1BEMBRAF2BHUERAF3BHYERQF3BEQBRgF4BHcERgF3BEUBRwF5BHgERwF4BEYBSAF6BHkESAF7BHoESAF5BEcBSQF8BHsESQF7BEgBSgF8BEkBSwF9BHwESwF+BH0ESwF8BEoBTAF+BEsBTAF/BH4ETQF/BEwBTgGABH8ETgGBBIAETgF/BE0BTwGBBE4BUAGCBIEEUAGBBE8BUQGDBIIEUQGCBFABUgGEBIMEUgGDBFEBUwGFBIQEUwGEBFIBVAGGBIUEVAGFBFMBVQGHBIYEVQGGBFQBVgGIBIcEVgGJBIgEVgGHBFUBVwGJBFYBWAGKBIkEWAGJBFcBWQGKBFgBWQGLBIoEWQGMBIsEWgGMBFkBWwGMBFoBWwGNBIwEWwGOBI0EXAGOBFsBXQGOBFwBXQGPBI4EXgGPBF0BXgGQBI8EXgGRBJAEXwGRBF4BYAGRBF8BYAGSBJEEYQGSBGABYQGTBJIEYgGTBGEBYgGUBJMEYwGUBGIBYwGVBJQEZAGVBGMBZAGWBJUEZQGXBJYEZQGWBGQBZgGYBJcEZgGXBGUBZwGZBJgEZwGaBJkEZwGYBGYBaAGaBGcBaQGbBJoEaQGcBJsEaQGaBGgBagGcBGkBawGdBJwEawGcBGoBuADqA50EuACdBGsBbAEFAzUDbAE1A20BnwRuAZ4EnwRvAW4BoARvAZ8EoARwAW8BoQRwAaAEoQRxAXABogRxAaEEogRyAXEBowRyAaIEowRzAXIBowR0AXMBpAR0AaMEpQR1AXQBpQR0AaQEpgR2AXUBpgR1AaUEpwR3AXYBpwR2AaYEqAR3AacEqAR4AXcBqAR5AXgBqQR5AagEqgR5AakEqgR6AXkBqwR6AaoEqwR7AXoBrAR7AasErAR8AXsBrQR8AawErQR9AXwBrgR9Aa0ErgR+AX0BrwR+Aa4ErwR/AX4BsAR/Aa8EsASAAX8BsQSAAbAEsQSBAYABsgSBAbEEsgSCAYEBswSDAYIBswSCAbIEtASEAYMBtASDAbMEtQSFAYQBtQSEAbQEtgSGAYUBtgSFAbUEtwSHAYYBtwSGAbYEuASIAYcBuASHAbcEuQSJAYgBuQSIAbgEugSKAYkBugSJAbkEuwSLAYoBuwSKAboEvASMAYsBvASLAbsEvQSNAYwBvQSMAbwEvgSOAY0BvgSNAb0EvwSPAY4BvwSOAb4EwASQAY8BwASPAb8EwQSRAZABwQSSAZEBwQSQAcAEwgSSAcEEwwSSAcIEwwSTAZIBxASTAcMExASUAZMBxQSVAZQBxQSUAcQExgSWAZUBxgSVAcUExwSXAZYBxwSYAZcBxwSWAcYEyASZAZgByASYAccEyQSZAcgEygSaAZkBygSbAZoBygSZAckEywScAZsBywSbAcoEzAScAcsEzQSdAZwBzQScAcwEzgSeAZ0BzgSdAc0EzwSfAZ4BzwSeAc4E0ASgAZ8B0ASfAc8E0QShAaAB0QSiAaEB0QSgAdAE0gSjAaIB0gSiAdEE0wSjAdIE1ASkAaMB1ASlAaQB1ASjAdME1QSlAdQE1gSmAaUB1gSlAdUE1wSnAaYB1wSoAacB1wSmAdYE2ASoAdcE2QSpAagB2QSoAdgE2gSqAakB2gSrAaoB2gSpAdkE2wSrAdoE2wSsAasB3ASsAdsE3QSsAdwE3QStAawB3gStAd0E3gSuAa0B3gSvAa4B3wSvAd4E4ASvAd8E4ASwAa8B4ASxAbAB4QSxAeAE4gSxAeEE4gSyAbEB4wSyAeIE4wSzAbIB5ASzAeME5AS0AbMB5QS0AeQE5QS1AbQB5QS2AbUB5gS2AeUE5wS3AbYB5wS2AeYE6AS4AbcB6AS3AecE6QS5AbgB6QS4AegE6gS6AbkB6gS5AekE6wS7AboB6wS6AeoE7AS8AbsB7AS7AesE7QS9AbwB7QS+Ab0B7QS8AewE7gS/Ab4B7gS+Ae0E7wS/Ae4E8ATAAb8B8ATBAcAB8AS/Ae8E8QTBAfAE8gTCAcEB8gTBAfEE8wTCAfIE8wTDAcIB9ATDAfME9ATEAcMB9QTEAfQE9QTFAcQB9gTFAfUE9gTGAcUB9gTHAcYB9wTHAfYE+ATHAfcE+ATIAccB+QTIAfgE+QTJAcgB+gTJAfkE+gTKAckB+wTKAfoE+wTLAcoB/ATLAfsE/ATMAcsB/QTMAfwE/QTNAcwB/QTOAc0B/gTOAf0E/wTOAf4E/wTPAc4BAAXPAf8EAAXQAc8BAQXQAQAFAQXRAdABAgXRAQEFAgXSAdEBAwXSAQIFAwXTAdIBAwXUAdMBBAXUAQMFBQXUAQQFBQXVAdQBBgXVAQUFBgXWAdUBBwXWAQYFBwXXAdYBCAXXAQcFCAXYAdcBCQXZAdgBCQXYAQgFCgXaAdkBCgXZAQkFCwXbAdoBCwXaAQoFDAXcAdsBDAXdAdwBDAXbAQsFDQXdAQwFDgXdAQ0FDgXeAd0BDwXeAQ4FDwXfAd4BDwXgAd8BEAXgAQ8FEQXgARAFEQXhAeABEQXiAeEBEgXiAREFEwXiARIFEwXjAeIBFAXjARMFFAXkAeMBFQXkARQFFQXlAeQBFgXlARUFFgXmAeUBFwXoAecBFwXmARYFFwXnAeYBGAXoARcFGQXpAegBGQXqAekBGQXoARgFGgXqARkFGwXrAeoBGwXqARoFHAXsAesBHAXtAewBHAXrARsFHQXuAe0BHQXtARwFHgXuAR0FHwXvAe4BHwXuAR4FIAXwAe8BIAXvAR8FIQXxAfABIQXwASAFIgXyAfEBIgXxASEFIwXzAfIBIwXyASIFJAX0AfMBJAX1AfQBJAXzASMFJQX2AfUBJQX1ASQFJgX2ASUFJwX3AfYBJwX4AfcBJwX2ASYFKAX4AScFKQX4ASgFKQX5AfgBKgX5ASkFKgX6AfkBKgX7AfoBKwX7ASoFLAX8AfsBLAX7ASsFLQX9AfwBLQX8ASwFLgX+Af0BLgX/Af4BLgX9AS0FLwUAAv8BLwX/AS4FMAUAAi8FMQUBAgACMQUCAgECMQUAAjAFMgUCAjEFMgUDAgICMwUDAjIFNAUEAgMCNAUFAgQCNAUDAjMFNQUFAjQFNgUGAgUCNgUFAjUFNwUHAgYCNwUGAjYFOAUIAgcCOAUHAjcFOQUJAggCOQUIAjgFOgUKAgkCOgUJAjkFOwULAgoCOwUKAjoFPAUMAgsCPAUNAgwCPAULAjsFPQUNAjwFPgUOAg0CPgUNAj0FPwUOAj4FPwUPAg4CPwUQAg8CQAUQAj8FQQUQAkAFQQURAhACQQUSAhECQgUSAkEFQwUSAkIFQwUTAhICRAUTAkMFRAUUAhMCRAUVAhQCRQUVAkQFRgUVAkUFRgUWAhUCRwUWAkYFRwUXAhYCSAUXAkcFSAUYAhcCSQUYAkgFSQUZAhgCSgUZAkkFSgUaAhkCSwUbAhoCSwUaAkoFTAUcAhsCTAUbAksFTQUdAhwCTQUeAh0CTQUcAkwFTgUeAk0FTwUfAh4CTwUgAh8CTwUeAk4FUAUgAk8FUQUhAiACUQUgAlAFngRuASECngQhAlEFUwUiAlIFUwUjAiICVAUjAlMFVAUkAiMCVQUkAlQFVQUlAiQCVgUlAlUFVgUmAiUCVwUmAlYFVwUnAiYCVwUoAicCWAUoAlcFWQUpAigCWQUoAlgFWgUqAikCWgUpAlkFWwUrAioCWwUqAloFXAUrAlsFXAUsAisCXAUtAiwCXQUtAlwFXgUtAl0FXgUuAi0CXwUuAl4FXwUvAi4CYAUvAl8FYAUwAi8CYQUwAmAFYQUxAjACYgUxAmEFYgUyAjECYwUyAmIFYwUzAjICZAUzAmMFZAU0AjMCZQU0AmQFZQU1AjQCZgU1AmUFZgU2AjUCZwU3AjYCZwU2AmYFaAU4AjcCaAU3AmcFaQU5AjgCaQU4AmgFagU6AjkCagU5AmkFawU7AjoCawU6AmoFbAU8AjsCbAU7AmsFbQU9AjwCbQU8AmwFbgU+Aj0CbgU9Am0FbwU/Aj4CbwU+Am4FcAVAAj8CcAU/Am8FcQVBAkACcQVAAnAFcgVCAkECcgVBAnEFcwVDAkICcwVCAnIFdAVEAkMCdAVDAnMFdQVFAkQCdQVGAkUCdQVEAnQFdgVGAnUFdwVGAnYFdwVHAkYCeAVHAncFeAVIAkcCeQVJAkgCeQVIAngFegVKAkkCegVJAnkFewVLAkoCewVMAksCewVKAnoFfAVNAkwCfAVMAnsFfQVNAnwFfgVOAk0CfgVPAk4CfgVNAn0FfwVQAk8CfwVPAn4FgAVQAn8FgQVRAlACgQVQAoAFggVSAlECggVRAoEFgwVTAlICgwVSAoIFhAVUAlMChAVTAoMFhQVVAlQChQVWAlUChQVUAoQFhgVXAlYChgVWAoUFhwVXAoYFiAVYAlcCiAVZAlgCiAVXAocFiQVZAogFigVaAlkCigVZAokFiwVbAloCiwVcAlsCiwVaAooFjAVcAosFjQVdAlwCjQVcAowFjgVeAl0CjgVfAl4CjgVdAo0FjwVfAo4FjwVgAl8CkAVgAo8FkQVgApAFkQVhAmACkgVhApEFkgViAmECkgVjAmICkwVjApIFlAVjApMFlAVkAmMClAVlAmQClQVlApQFlgVlApUFlgVmAmUClwVmApYFlwVnAmYCmAVnApcFmAVoAmcCmQVoApgFmQVpAmgCmQVqAmkCmgVqApkFmwVrAmoCmwVqApoFnAVsAmsCnAVrApsFnQVtAmwCnQVsApwFngVuAm0CngVtAp0FnwVvAm4CnwVuAp4FoAVwAm8CoAVvAp8FoQVxAnACoQVyAnECoQVwAqAFogVzAnICogVyAqEFowVzAqIFpAV0AnMCpAV1AnQCpAVzAqMFpQV1AqQFpgV2AnUCpgV1AqUFpwV2AqYFpwV3AnYCqAV3AqcFqAV4AncCqQV4AqgFqQV5AngCqgV5AqkFqgV6AnkCqgV7AnoCqwV7AqoFrAV7AqsFrAV8AnsCrQV8AqwFrQV9AnwCrgV9Aq0FrgV+An0CrwV+Aq4FrwV/An4CsAV/Aq8FsAWAAn8CsQWAArAFsQWBAoACsQWCAoECsgWCArEFswWCArIFswWDAoICtAWDArMFtAWEAoMCtQWEArQFtQWFAoQCtgWFArUFtgWGAoUCtwWGArYFtwWHAoYCtwWIAocCuAWIArcFuQWIArgFuQWJAogCugWJArkFugWKAokCuwWKAroFuwWLAooCvAWLArsFvAWMAosCvQWNAowCvQWMArwFvgWOAo0CvgWNAr0FvwWPAo4CvwWOAr4FwAWQAo8CwAWRApACwAWPAr8FwQWRAsAFwgWRAsEFwgWSApECwwWSAsIFwwWTApICwwWUApMCxAWUAsMFxQWUAsQFxQWVApQCxQWWApUCxgWWAsUFxwWWAsYFxwWXApYCyAWXAscFyAWYApcCyQWYAsgFyQWZApgCygWZAskFygWaApkCywWcApsCywWaAsoFywWbApoCzAWcAssFzQWdApwCzQWeAp0CzQWcAswFzgWeAs0FzwWfAp4CzwWeAs4F0AWgAp8C0AWhAqAC0AWfAs8F0QWiAqEC0QWhAtAF0gWiAtEF0wWjAqIC0wWiAtIF1AWkAqMC1AWjAtMF1QWlAqQC1QWkAtQF1gWmAqUC1gWlAtUF1wWnAqYC1wWmAtYF2AWoAqcC2AWpAqgC2AWnAtcF2QWqAqkC2QWpAtgF2gWqAtkF2wWrAqoC2wWsAqsC2wWqAtoF3AWsAtsF3QWsAtwF3QWtAqwC3gWtAt0F3gWuAq0C3gWvAq4C3wWvAt4F4AWwAq8C4AWvAt8F4QWxArAC4QWwAuAF4gWyArEC4gWzArIC4gWxAuEF4wW0ArMC4wWzAuIF5AW0AuMF5QW1ArQC5QW2ArUC5QW0AuQF5gW2AuUF5gW3ArYC5wW3AuYF6AW4ArcC6AW5ArgC6AW3AucF6QW5AugF6gW6ArkC6gW5AukF6wW7AroC6wW6AuoF7AW8ArsC7AW7AusF7QW9ArwC7QW8AuwF7gW+Ar0C7gW9Au0F7wW/Ar4C7wW+Au4F8AXAAr8C8AXBAsAC8AW/Au8F8QXBAvAF8gXCAsEC8gXBAvEF8wXCAvIF8wXDAsIC8wXEAsMC9AXEAvMF9QXEAvQF9QXFAsQC9QXGAsUC9gXGAvUF9wXGAvYF9wXHAsYC+AXHAvcF+AXIAscC+AXJAsgC+QXJAvgF+gXJAvkF+gXKAskC+wXKAvoF+wXLAsoC/AXLAvsF/AXMAssC/QXMAvwF/QXNAswC/gXNAv0F/gXOAs0C/wXPAs4C/wXOAv4FAAbQAs8CAAbPAv8FAQbRAtACAQbSAtECAQbQAgAGAgbSAgEGAwbTAtICAwbUAtMCAwbSAgIGBAbUAgMGBQbVAtQCBQbUAgQGUgUiAtUCUgXVAgUG0wPUAwYD1QMGA9QD0gPTAwYD1gMGA9UD0QPSAwYD1wMGA9YD0APRAwYD2AMGA9cDzwPQAwYD2QMGA9gDzgPPAwYD2gMGA9kDzQPOAwYD2wMGA9oDzAPNAwYD3AMGA9sDywPMAwYD3QMGA9wDygPLAwYD3gMGA90DyQPKAwYD3wMGA94DyAPJAwYD4AMGA98DxwPIAwYD4QMGA+ADxgPHAwYD4gMGA+EDxQPGAwYD4wMGA+IDxAPFAwYD5AMGA+MDwwPEAwYD5QMGA+QDwgPDAwYD5gMGA+UDwQPCAwYD5wMGA+YDwAPBAwYD6AMGA+cDvwPAAwYD6QMGA+gDvgO/AwYDNgMGA+kDvQO+AwYDNwMGAzYDvAO9AwYDOAMGAzcDOQMGAzgDOgMGAzkDOwMGAzoDPAMGAzsDPQMGAzwDPgMGAz0DPwMGAz4DQAMGAz8DQQMGA0ADQgMGA0EDQwMGA0IDBwOWA5cDBwOXA5gDBwOYA5kDBwOZA5oDBwOaA5sDBwObA5wDBwOcA50DBwOdA54DBwOeA58DBwOfA6ADBwOgA6EDBwOhA6IDBwOiA6MDBwOjA6QDBwOkA6UDBwOlA6YDBwOmA6cDBwOnA6gDBwOoA6kDBwOpA6oDBwOqA6sDBwOrA6wDBwOsA60DBwOtA64DBwOuA68DBwOvA7ADBwOwA7EDBwOxA7IDBwOyA7MDBwOzA7QDBwO0A7UDBwO1A7YDBwO2A7cDBwO3A7gDBwO4A7kDBwO5A7oDBwO6A7sDBwO7A7wDBwO8AwYDBwODA4QDBwOEA4UDBwOFA4YDBwOGA4cDBwOHA4gDBwOIA4kDBwOJA4oDBwOKA4sDBwOLA4wDBwOMA40DBwONA44DBwOOA48DBwOPA5ADBwOQA5EDBwORA5IDBwOSA5MDBwOTA5QDBwOUA5UDBwOVA5YDiARLA0wDhwSIBEwDhwRMA00DhwRNA04DiQRKA0sDiQRLA4gEhgSHBE4DigRKA4kEhQROA08DhQSGBE4DiwRJA0oDiwRKA4oEhARPA1ADhASFBE8DjARHA0gDjARIA0kDjARJA4sEgwSEBFADgwRQA1EDjQRHA4wEggRRA1IDggRSA1MDggSDBFEDjgRGA0cDjgRHA40EgQSCBFMDjwREA0UDjwRFA0YDjwRGA44EgARTA1QDgARUA1UDgASBBFMDkAREA48EfwSABFUDkQTWAgYDkQQGA0MDkQRDA0QDkQREA5AEfgR/BFUDfgRVA1YDkgTWApEEfQR+BFYDfQRWA1cDfQRXA1gDkwTWApIEfAR9BFgDlATWApMEewR8BFgDewRYA1kDewRZA1oDlQTWApQEegR7BFoDlgTWApUEeQRaA1sDeQR6BFoDlwTWApYEeARbA1wDeAR5BFsDmATWApcEdwRcA10DdwR4BFwDmQTWApgEdgRdA14DdgReA18DdgR3BF0DmgTWApkEdQRfA2ADdQR2BF8DmwTWApoEdAR1BGADnATWApsEcwRgA2EDcwR0BGADnQTWApwEcgRhA2IDcgRzBGED6gPWAp0EcQRiA2MDcQRyBGID6wPWAuoDcARxBGMDcARjA2QDcARkA2UD7APWAusDbwRlA2YDbwRwBGUD7QPWAuwDbgRvBGYD7gPWAu0DbQRuBGYDbQRmA2cDbARnA2gDbARoA2kDbARtBGcD7wPWAu4D8APWAu8DawRsBGkDawRpA2oD8QPWAvADagRrBGoDaQRqA2sDaQRqBGoD8gPWAvEDaARpBGsDaARrA2wD8wPWAvIDZwRoBGwDZwRsA20D9APWAvMDZgRtA24DZgRuA28DZgRnBG0D9QPWAvQDZQRmBG8D9gPWAvUDZARlBG8DZARvA3AD9wPWAvYDYwRwA3EDYwRkBHAD+APWAvcDYgRjBHEDYgRxA3ID+QPWAvgDYQRiBHIDYQRyA3MD+gPWAvkDYARzA3QDYAR0A3UDYARhBHMD+wPWAvoDXwRgBHUD/APWAvsDXgR1A3YDXgRfBHUD/QPWAvwDXQR2A3cDXQReBHYD/gPWAv0DXARdBHcDXAR3A3gD/wPWAv4DWwR4A3kDWwRcBHgDAATWAv8DWgR5A3oDWgRbBHkDAQTWAgAEWQR6A3sDWQRaBHoDAgTWAgEEWARZBHsDWAR7A3wDAwTWAgIEVwR8A30DVwR9A34DVwRYBHwDBATWAgMEVgRXBH4DBQTWAgQEVQRWBH4DVQR+A38DBgTWAgUEVARVBH8DVAR/A4ADBwTWAgYEUwRUBIADUwSAA4EDUwSBA4IDCATWAgcEUgRTBIIDUgSCA4MDCQTWAggEUQRSBIMDCgTWAgkECwTWAgoEDATWAgsEDQTWAgwEDgTWAg0EDwTWAg4EEATWAg8EEQTWAhAEEgTWAhEEEwTWAhIEFATWAhMEFQTWAhQEFgTWAhUEFwTWAhYEGATWAhcE1wLWAhgE1wIYBBkE1wIZBBoE1wIaBBsE1wIbBBwE1wIcBB0E1wIdBB4E1wIeBB8E1wJRBIMD1wIfBCAE1wIgBCEE1wIhBCIE1wIiBCME1wIjBCQE1wIkBCUE1wIlBCYE1wImBCcE1wInBCgE1wIoBCkE1wIpBCoE1wIqBCsE1wIrBCwE1wIsBC0E1wItBC4E1wIuBC8E1wIvBDAE1wIwBDEE1wIxBDIE1wIyBDME1wIzBDQE1wI0BDUE1wI1BDYE1wI2BDcE1wI3BDgE1wI4BDkE1wI5BDoE1wI6BDsE1wI7BDwE1wI8BD0E1wI9BD4E1wI+BD8E1wI/BEAE1wJABEEE1wJBBEIE1wJCBEME1wJDBEQE1wJEBEUE1wJFBEYE1wJGBEcE1wJHBEgE1wJIBEkE1wJJBEoE1wJKBEsE1wJLBEwE1wJMBE0E1wJNBE4E1wJOBE8E1wJPBFAE1wJQBFEE1wKDAwcD2ALXAgcD2AIHAwgD2QIIAwkD2QLYAggD2gIJAwoD2gLZAgkD2wIKAwsD2wLaAgoD3AILAwwD3ALbAgsD3QIMAw0D3QLcAgwD3gINAw4D3gLdAg0D3wIOAw8D3wLeAg4D4AIPAxAD4ALfAg8D4QIQAxED4QIRAxID4QLgAhAD4gLhAhID4gISAxMD4wLiAhMD5AITAxQD5ALjAhMD5QIUAxUD5QLkAhQD5gIVAxYD5gIWAxcD5gLlAhUD5wLmAhcD6AIXAxgD6AIYAxkD6ALnAhcD6QIZAxoD6QLoAhkD6gLpAhoD6wIaAxsD6wIbAxwD6wLqAhoD7ALrAhwD7QIcAx0D7QLsAhwD7gIdAx4D7gIeAx8D7gLtAh0D7wLuAh8D8AIfAyAD8ALvAh8D8QIgAyED8QLwAiAD8gLxAiED8gIhAyID8wLyAiID8wIiAyMD8wIjAyQD9ALzAiQD9QL0AiQD9QIkAyUD9gL1AiUD9gIlAyYD9wL2AiYD9wImAycD+AL3AicD+AInAygD+AIoAykD+QL4AikD+gL5AikD+gIpAyoD+wIqAysD+wL6AioD/AIrAywD/AIsAy0D/AL7AisD/QL8Ai0D/gItAy4D/gL9Ai0D/wIuAy8D/wL+Ai4DAAMvAzADAAP/Ai8DAQMwAzEDAQMAAzADAgMxAzIDAgMyAzMDAgMBAzEDAwMCAzMDBAMzAzQDBAMDAzMDaAU0A2kFagVpBTQDZwU0A2gFZgU0A2cFawVqBTQDZQU0A2YFbAVrBTQDbQVsBTQDZAU0A2UFYwU0A2QFbgVtBTQDYgU0A2MFbwVuBTQDYQU0A2IFcAVvBTQDYAU0A2EFcQVwBTQDXwU0A2AFcgVxBTQDcwVyBTQDXgU0A18FXQU0A14FdAVzBTQDdQV0BTQDXAU0A10FWwU0A1wFdgV1BTQDWgU0A1sFdwV2BTQDWQU0A1oFeAV3BTQDWAU0A1kFeQV4BTQDegV5BTQDVwU0A1gFVgU0A1cFewV6BTQDVQU0A1YFfAV7BTQDfQV8BTQDVAU0A1UFUwU0A1QFfgV9BTQDUgU0A1MFfwV+BTQDgAV/BTQDgQWABTQDggWBBTQDgwWCBTQDhAWDBTQDhQWEBTQDhgWFBTQDhwWGBTQDiAWHBTQDiQWIBTQDBAPXBdYFBAPYBdcFBAPZBdgFBAPaBdkFBAPbBdoFBAPcBdsFBAPdBdwFBAPeBd0FBAPfBd4FBAPgBd8FBAPhBeAFBAPiBeEFBAPjBeIFBAPkBeMFBAPlBeQFBAM0A1IFBAPmBeUFBAPnBeYFBAPoBecFBAPpBegFBAPqBekFBAPrBeoFBAPsBesFBAPtBewFBAPuBe0FBAPvBe4FBAPwBe8FBAPxBfAFBAPyBfEFBAPzBfIFBAP0BfMFBAP1BfQFBAP2BfUFBAP3BfYFBAP4BfcFBAP5BfgFBAP6BfkFBAP7BfoFBAP8BfsFBAP9BfwFBAP+Bf0FBAP/Bf4FBAMABv8FBAMBBgAGBAMCBgEGBAMDBgIGBAMEBgMGBAMFBgQGBANSBQUG1QUEA9YF1AUEA9UF0wUEA9QF0gUEA9MF0QUEA9IF0AUEA9EFzwUEA9AFNQOKBYkFNQOLBYoFNQOJBTQDtASWBZUFtQS0BJUFswSWBbQEswSXBZYFtgSVBZQFtgS1BJUFsgSXBbMEsgSYBZcFtwS2BJQFtwSTBZIFtwSUBZMFsQSYBbIEsQSZBZgFuAS3BJIFuASSBZEFsASZBbEEsASaBZkFuQS4BJEFrwSaBbAErwSbBZoFugS5BJEFugSRBZAFrgSbBa8ErgScBZsFrgSdBZwFuwS6BJAFuwSPBY4FuwSQBY8FrQSdBa4EvAS7BI4FrASdBa0ErASeBZ0FvQS8BI4FvQSOBY0FvgSMBYsFvgSNBYwFvgS9BI0FqwSeBawEqwSfBZ4FqgSfBasEqgSgBZ8FvwS+BIsFvwSLBTUDqQShBaAFqQSgBaoEwAS/BDUDqAShBakEqASiBaEFwQTABDUDpwSiBagEpwSjBaIFwgTBBDUDpgSjBacEpgSkBaMFwwTCBDUDpQSkBaYEpQSlBaQFxATDBDUDpASlBaUEpASmBaUFpASnBaYFxQTEBDUDowSnBaQExgTFBDUDogSoBacFogSpBagFogSnBaMExwTGBDUDoQSpBaIEyATHBDUDoASpBaEEoASqBakFyQTIBDUDnwSrBaoFnwSqBaAEygTJBDUDngSrBZ8EngSsBasFywTKBDUDzATLBDUDUQWtBawFUQWuBa0FUQWsBZ4EzQTMBDUDUAWuBVEFzgTNBDUDTwWuBVAFTwWvBa4FzwTOBDUDTgWvBU8FTgWwBa8FTgWxBbAF0ATPBDUDTQWxBU4FTQWyBbEF0QTQBDUDTAWzBbIFTAWyBU0F0gTRBDUDSwW0BbMFSwWzBUwF0wTSBDUDSgW1BbQFSgW0BUsF1ATTBDUDSQW1BUoF1QTUBDUDSAW2BbUFSAW3BbYFSAW1BUkF1gTVBDUDRwW3BUgF1wTWBDUDRgW4BbcFRgW3BUcF2ATXBDUDRQW4BUYFRQW5BbgFRQW6BbkF2QTYBDUDRAW6BUUF2gTZBDUDQwW7BboFQwW8BbsFQwW6BUQF2wTaBDUDQgW8BUMF3ATbBDUDQQW9BbwFQQW+Bb0FQQW8BUIF3QTcBDUDQAW/Bb4FQAW+BUEF3gTdBDUDPwW/BUAF3wTeBDUDPgXABb8FPgW/BT8F4ATfBDUDPQXBBcAFPQXCBcEFPQXABT4F4QTgBDUDPAXCBT0F4gThBDUDOwXCBTwFOwXDBcIFOwXEBcMF4wTiBDUDOgXEBTsFOgXFBcQF5ATjBDUDOQXFBToF5QTkBDUDOAXFBTkFOAXGBcUF5gTlBDUDNwXHBcYFNwXGBTgF5wTmBDUDNgXHBTcFNgXIBccF6ATnBDUDNQXJBcgFNQXIBTYF6QToBDUDNAXJBTUFNAXKBckF6gTpBDUDMwXLBcoFMwXMBcsFMwXKBTQF6wTqBDUDMgXNBcwFMgXMBTMF7ATrBDUDMQXNBTIF7QTsBDUD7gTtBDUD7wTuBDUD8ATvBDUD8QTwBDUD8gTxBDUD8wTyBDUD9ATzBDUD9QT0BDUD9gT1BDUD9wT2BDUD+AT3BDUDBQMVBRQFBQMWBRUFBQMXBRYFBQMYBRcFBQMZBRgFBQMaBRkFBQMbBRoFBQMcBRsFBQMdBRwFBQMeBR0FBQMfBR4FBQMgBR8FBQMhBSAFBQMiBSEFBQMjBSIFBQMkBSMFBQMlBSQFBQMmBSUFBQMnBSYFBQMoBScFBQMpBSgFBQMqBSkFBQMrBSoFBQMsBSsFBQMtBSwFBQMuBS0FBQMvBS4FBQPOBc0FBQMwBS8FBQPPBc4FBQMxBTAFBQPNBTEFBQP5BPgEBQP6BPkEBQP7BPoEBQP8BPsEBQMEA88FBQP9BPwEBQP+BP0EBQP/BP4EBQMABf8EBQMBBQAFBQMCBQEFBQMDBQIFBQMEBQMFBQMFBQQFBQMGBQUFBQMHBQYFBQMIBQcFBQMJBQgFBQMKBQkFBQMLBQoFBQMMBQsFBQMNBQwFBQMOBQ0FBQP4BDUDBQMPBQ4FBQMQBQ8FBQMRBRAFBQMSBREFBQMTBRIFBQMUBRMF";var ic;function yu(){if(ic)return ic;let i=Uint8Array.from(atob(xu),s=>s.charCodeAt(0)).buffer,t=new Float32Array(i,0,1542*3),e=new Uint16Array(i,t.byteLength),n=new Float32Array(e.length*6);for(let s=0;s<e.length;s+=3){let[r,o,a]=[s,s+1,s+2].map(u=>t.subarray(e[u]*3,e[u]*3+3)),[c,l,f]=o.map((u,M)=>u-r[M]),[d,h,p]=a.map((u,M)=>u-r[M]),m=[l*p-f*h,f*d-c*p,c*h-l*d],v=Math.hypot(...m),A=m.map(u=>u/v);for(let[u,M]of[r,o,a].entries())n.set(M,6*(s+u)),n.set(A,6*(s+u)+3)}return ic=n}function vu(i,t,e,n){return Yt.map(s=>{let r=i.at[s],o=re(i,s),a=n[s]<(r+o)/2;return s===t?a?r:o:s===i.axis?Math.max(r,Math.min(o-e,Math.round(n[s]-e/2))):a?r:o-e})}function Mu(i,t,e,n,s){let r=[...n];r[t]=Math.min(n[t],s);let o=Math.round(Math.abs(n[t]-s)*10)/10;return{op:"bar",id:i,axis:t,at:r,length:o,width:e}}function Su(i,t,e,n,s,r){let o=Math.sign(s-n[t]),a=s,c;for(let l of i){let f=o>0?l.at[t]:re(l,t);o*(f-n[t])<=0||Math.abs(f-s)>r||Yt.every(d=>d===t||l.at[d]<=n[d]&&re(l,d)>=n[d]+e)&&(a=f,c=l.id,r=Math.abs(f-s))}return{end:a,host:c}}var En=i=>new U(...i),sc=(i,t)=>En(t).multiplyScalar(.5).add(En(i)),rc={Iso:[.65,-1,.56],Front:[0,-1,0],Top:[0,-1e-6,1]};function wu(i,t,e,n,s,r){let o=new xa({canvas:i,antialias:!0,alpha:!0});o.setPixelRatio(Math.min(2,window.devicePixelRatio));let a=new Ls,c=new Wn,l=new ui(-1,1,1,-1,.01,1e5);l.up.set(0,0,1),l.position.copy(En(rc.Iso)).normalize().multiplyScalar(1e4);let f=new Sa(l,i);f.screenSpacePanning=!0;let d=new js(16777215,2.1);d.position.set(4,-5,8);let h=new Js(1e4,200,8890030,13227993);h.material.transparent=!0,h.material.opacity=.48,h.material.depthWrite=!1,h.rotation.x=Math.PI/2,h.position.z=-.5,a.add(c,h,d,new qs(16777215,1.65));let p=new ai,m=new Gs(p),v=new Ge,A=new ks(yu(),6);v.setAttribute("position",new ls(A,3,0)),v.setAttribute("normal",new ls(A,3,3));let u=new Bi({color:2308422}),M=new Map;function T(N,Y,q,_t=!1,dt=p){M.has(q)||M.set(q,new Ws({color:q}));let Ut=new He(dt,M.get(q));return Ut.position.copy(N),Ut.scale.set(...Y),_t&&Ut.add(new hs(m,u)),c.add(Ut),Ut}let y=[],S=[],w=!1,E,_="",b=!0;function B(N,Y){let q=pn(N),_t=sc(N.at,q),dt=T(_t,q,Y?16750650:11914196,!0);dt.userData.bar=N,y.push(dt);let{slot_width:Ut}=Se[N.width===40?"rail-l":"rail-s"].dim;for(let rt of Yt)if(rt!==N.axis)for(let Rt of[-1,1]){let W=_t.clone();W.setComponent(rt,W.getComponent(rt)+Rt*N.width/2);let J=Yt.map(at=>at===rt?.25:at===N.axis?N.length:Ut);T(W,J,Y?10372117:4611952)}}let R=new He(p,new Pi({color:36483,transparent:!0,opacity:.55,depthTest:!1}));R.visible=!1,a.add(R);function L(){l.updateMatrixWorld(),h.visible=Math.abs(l.getWorldDirection(new U).z)>.1,o.render(a,l);let N=l.quaternion.clone().invert();document.getElementById("axes").innerHTML=Yt.map(Y=>{let q=new U().setComponent(Y,1).applyQuaternion(N),_t=q.x*21,dt=-q.y*19,Ut=["#b03b22","#006964","#214fa3"][Y];return`<g fill="${Ut}"><line x2="${_t}" y2="${dt}" stroke="${Ut}" stroke-width="2"/><text x="${_t*1.28}" y="${dt*1.2+4}" text-anchor="middle">${"XYZ"[Y]}</text></g>`}).join("")}f.addEventListener("change",L);function G(N){let Y=Math.max(1,i.clientWidth),q=Math.max(1,i.clientHeight);o.setSize(Y,q,!1);let _t=N&&rc[N]?En(rc[N]):l.position.clone().sub(f.target),dt=new vn().setFromObject(c),Ut=Math.max(1e3,dt.getSize(new U).length());dt.getCenter(f.target),l.position.copy(_t.normalize().multiplyScalar(Ut*4)).add(f.target),l.far=Ut*10,l.zoom=1,f.update(),l.updateMatrixWorld();let rt=new vn;for(let at of c.children){let St=at,it=St.geometry.getAttribute("position");for(let It=0;It<it.count;It++)rt.expandByPoint(new U().fromBufferAttribute(it,It).applyMatrix4(St.matrixWorld).applyMatrix4(l.matrixWorldInverse))}let Rt=rt.getCenter(new U);Rt.z=0,Rt.applyQuaternion(l.quaternion),l.position.add(Rt),f.target.add(Rt);let W=rt.getSize(new U),J=rt.isEmpty()?Math.min(Y,q)/900:Math.min(Y/Math.max(1,W.x),q/Math.max(1,W.y))*.8;l.right=Y/J/2,l.left=-l.right,l.top=q/J/2,l.bottom=-l.top,l.updateProjectionMatrix(),L()}new ResizeObserver(()=>G()).observe(i);function P(){R.visible=!1,E=void 0,t.textContent=w?"Tap a start and end \xB7 drag to orbit":"Tap a bar \xB7 drag to orbit \xB7 pinch or scroll to zoom",L()}function k(N,Y,q,_t,dt){w=q,S=N.bars,c.clear(),y.length=0;for(let rt of S)B(rt,rt.id===Y);for(let rt of N.joints){let Rt=S.find(St=>St.id===rt.rail),W=S.find(St=>St.id===rt.post);if(rt.seat){let{heel:St,n:it}=rt.seat;T(En(St),[1e3,1e3,1e3],dt.has(rt.id)?16265761:41873,!1,v).rotation.set(Math.PI/2,0,Math.atan2(it[1],it[0]),"ZXY");continue}let{shift:J}=$n(rt,Rt,W),at=Math.min(24,Rt.width);for(let St of[Rt.axis,W.axis]){let it=Yt.map(It=>It===St?at:It===Rt.axis||It===W.axis?5:14);T(En(J(it[Rt.axis]/2,it[W.axis]/2)),it,dt.has(rt.id)?16265761:41873,!0)}}for(let rt of _t)(rt.kind==="M8\xD716"||rt.kind==="M5\xD710")&&T(En(rt.centre),rt.size,2506058),rt.group==="board"&&T(En(rt.centre),rt.size,14727549,!0),rt.group==="hardware"&&!rt.id.includes(":")&&T(En(rt.centre),rt.size,6650752,!0);c.updateMatrixWorld(!0);let Ut=JSON.stringify([S,N.boards,N.supports,N.plates,N.attachments]);(b||Ut!==_)&&G(),_=Ut,b=!1,P()}let Q=new Zs;function j(N,Y){let q=i.getBoundingClientRect(),_t=new Dt((N.clientX-q.left)/q.width*2-1,1-(N.clientY-q.top)/q.height*2);Q.setFromCamera(_t,l);let dt=Q.intersectObjects(y,!1)[0];if(!w){dt&&Y&&e(dt.object.userData.bar.id);return}let Ut=n(),{axis:rt,width:Rt}=Ut;if(Math.abs(Q.ray.direction.getComponent(rt))>.995){t.textContent="Axis points into view. Rotate or use Iso.";return}if(E){let W=En(E).project(l),J=En(E);J.setComponent(rt,E[rt]+1);let at=J.project(l).sub(W),St=new Dt(at.x*q.width/2,at.y*q.height/2),it=new Dt((_t.x-W.x)*q.width/2,(_t.y-W.y)*q.height/2).dot(St)/St.lengthSq(),It=E[rt]+Math.round(it/10)*10,{end:oe,host:Lt}=Su(S,rt,Rt,E,It,12/St.length()+5),zt=Mu(Ut.id,rt,Rt,E,oe),$t=pn(zt);R.position.copy(sc(zt.at,$t)),R.scale.set(...$t),R.visible=!0,s(zt.at,zt.length),t.textContent=`${Lt?`Face ${Lt} \xB7 `:""}${"XYZ"[rt]} \xB7 ${zt.length} mm \xB7 pick end`,Y&&zt.length>0&&(P(),r(zt))}else{let W=dt?.object.userData.bar,J;if(W)J=vu(W,rt,Rt,dt.point.toArray());else{let it=Yt.filter(oe=>oe!==rt).sort((oe,Lt)=>Math.abs(Q.ray.direction.getComponent(Lt))-Math.abs(Q.ray.direction.getComponent(oe)))[0];J=Q.ray.at((Ut.at[it]-Q.ray.origin.getComponent(it))/Q.ray.direction.getComponent(it),new U).toArray().map((oe,Lt)=>Lt===it?Ut.at[Lt]:Math.round((oe-(Lt===rt?0:Rt/2))/10)*10)}let at=Yt.map(it=>it===rt?1:Rt);R.position.copy(sc(J,at)),R.scale.set(...at),R.visible=!0;let St=W?`${W.id} ${rt===W.axis?"end":"slot"}`:"Grid";t.textContent=`${St} \xB7 ${J.join(", ")} mm \xB7 ${Y?"pick end":"pick start"}`,Y&&(E=J,s(J))}L()}let et;return i.addEventListener("pointerdown",N=>{et=N.isPrimary&&N.button===0?N:void 0}),i.addEventListener("pointermove",N=>{et&&Math.hypot(N.clientX-et.clientX,N.clientY-et.clientY)>6&&(et=void 0),w&&!N.buttons&&N.pointerType==="mouse"&&j(N,!1)}),i.addEventListener("pointercancel",()=>{et=void 0}),i.addEventListener("pointerup",N=>{let Y=et;et=void 0,Y?.pointerId===N.pointerId&&Math.hypot(N.clientX-Y.clientX,N.clientY-Y.clientY)<=6&&j(N,!0)}),{update:k,fit:G,reset:P}}function bu(i,t){let e=[],{id:n,at:s,length:r}=t;return Yt.some(o=>i.at[o]!==s[o])&&e.push({op:"move",id:n,at:s}),i.length!==r&&e.push({op:"resize",id:n,length:r}),e}function oc(i){Ue(i);let t=i,e=[];return{get design(){return t},get canRedo(){return!!e.length},apply(...n){n.length&&(t=Ni(t,n),e.length=0)},undo(){let n=Ni(t,{op:"undo"});e.push(t.history.at(-1)),t=n},redo(){t=Ni(t,e.at(-1)),e.pop()}}}function ys(i,t){let e=1,n=new Set(i.history.flat().flatMap(s=>"id"in s?[s.id]:[]));for(;n.has(t+e);)e++;return t+e}function Eu(i,t){let{bars:e}=Ue(i),n=ys(i,"J"),s=[];for(let r of e)for(let o of e){if(r.axis===o.axis||r.id!==t&&o.id!==t)continue;let a=r.axis;if(!(Math.min(Math.abs(r.at[a]-re(o,a)),Math.abs(re(r,a)-o.at[a]))>(r.width===20&&o.width===40?.010000001:1e-7)))for(let c of Object.keys(ue)){if(c==="mixed")continue;let l=ue[c];if(!(r.width!==l.rail||o.width!==l.post))for(let f of[1,-1])for(let d of["slide","hammer"]){if(c===xe&&(f!==-1||d!=="slide"||o.axis!==2))continue;let h={op:"joint",id:n,rail:r.id,post:o.id,recipe:c,side:f,entry:d,provisional:!0};try{ki(Ni(i,h)),s.push(h)}catch(p){if(!(p instanceof Error&&/^(U38 |no full butt contact |flush offset |end occupied|[\w-]+: fixing outside slot |hardware overlap:|no assembly order:)/.test(p.message)))throw p}}}}return s}var ge=i=>document.getElementById(i),Be=ge("panel"),ie=oc(Ba),ac=JSON.stringify(Ba),an="",un="draw",Ui=i=>ge(i),Cn=i=>Number(ge(i).value);function ur(i,t,e){return`<label>${t}<input id="${i}" type="number" step="any" required value="${e}"></label>`}function Tu(){return{op:"bar",id:ys(ie.design,"B"),axis:Cn("axis"),at:[..."xyz"].map(Cn),length:Cn("length"),width:Cn("width")}}function Pu(i){try{ie.apply(i),ba(i.id)}catch(t){ge("hint").textContent=String(t)}}var dr=wu(document.querySelector("canvas"),ge("hint"),ba,Tu,(i,t)=>{t!==void 0&&(ge("length").value=String(t)),i.forEach((e,n)=>{ge("xyz"[n]).value=String(e)})},Pu);for(let i of document.querySelectorAll("#camera button"))i.onclick=()=>dr.fit(i.textContent);function Gg(){let i=ys(ie.design,"B");Be.innerHTML=`<h2>Bar ${i}</h2><form>
    <div class="row"><label>Profile (mm)<select id="width"><option value="40">40 \xD7 40</option><option value="20">20 \xD7 20</option></select></label>
    <label>Axis<select id="axis"><option value="0">X</option><option value="1">Y</option><option value="2">Z</option></select></label></div>
    ${ur("length","Cut length (mm)",500)}
    <div class="row">${[..."xyz"].map(t=>ur(t,t.toUpperCase()+" min (mm)",0)).join("")}</div>
    <button class="primary">Add bar</button></form>`,Be.querySelector("form").oninput=()=>dr.reset(),Be.querySelector("form").onsubmit=t=>{t.preventDefault(),Pu(Tu())}}function ba(i){an=i,dn("bars")}function Cu(i){let t=Ue(ie.design).bars.find(e=>e.id===i.post).axis;return`${i.rail} / ${i.post} \xB7 ${i.recipe===xe?"U38":i.recipe==="mixed"?"Legacy A/B":i.recipe} \xB7 ${i.side>0?"+":"\u2212"}${"XYZ"[t]} \xB7 ${i.entry}`}function Hg(i){let t=Ue(ie.design),e=t.bars.find(l=>l.id===an)??t.bars.at(-1);if(!e){Be.textContent="No bars";return}an=e.id;let n=t.joints.filter(l=>l.post===an||l.rail===an),s=Eu(ie.design,an);function r(l){if(!l.seat)return"";let f=t.bars.find(p=>p.id===l.post).at[2],[d,h]=l.seat.M8.map(p=>Number((p[2]-f).toFixed(5)));return`<br>M8 \xB7 ${h} / ${d} mm from post bottom<br>M5 \xB7 26 mm from ${l.start?"start":"far end"} of ${l.rail}`}Be.innerHTML=`<label>Selected bar<select id="member">${t.bars.map(l=>`<option ${an===l.id?"selected":""} value="${l.id}">${l.id} \xB7 ${l.width} \xD7 ${l.width} \xB7 ${"XYZ"[l.axis]}</option>`).join("")}</select></label>
  <h2>${an} \xB7 ${e.length} mm</h2>
  <form id="edit">
    <div class="row">${[..."xyz"].map((l,f)=>ur(l,l.toUpperCase()+" min (mm)",e.at[f])).join("")}</div>
    <div class="apply">${ur("length","Cut length (mm)",e.length)}<button class="primary" disabled>Apply</button></div>
  </form>
  <h3>${Mi(n.length,"joint")} <small>Provisional</small></h3>
  ${n.map(l=>`<div class="joint" data-joint="${l.id}"><b>${l.id}</b> ${Cu(l)}${r(l)}</div>`).join("")}
  ${n.some(l=>l.seat)?`<p>${Qe}</p>`:""}
  ${s.length?`<section class="picker"><label>Compatible recipe<select id="recipe">${s.map((l,f)=>`<option value="${f}">${Cu(l)}</option>`).join("")}</select></label>
  <div id="detail"></div><button class="primary" id="addJoint">Add joint</button></section>`:n?"":"<p>No open joint fits. Butt a square end against a perpendicular slot face.</p>"}`;for(let l of Be.querySelectorAll("[data-joint]")){let f=i.get(l.dataset.joint);f&&(l.classList.add("fault"),l.append(document.createElement("br"),f))}if(!n.length&&!t.supports.some(l=>l.host===an)){let l=document.createElement("button");l.id="remove",l.textContent="Delete bar",l.onclick=()=>{ie.apply({op:"delete",id:an}),dn()},Be.append(l)}let o=Be.querySelector("form"),a=()=>bu(e,{...e,at:[..."xyz"].map(Cn),length:Cn("length")});if(o.oninput=()=>{o.querySelector("button").disabled=!o.checkValidity()||a().length===0},o.onsubmit=l=>{l.preventDefault();try{ie.apply(...a()),dn()}catch(f){ge("hint").textContent=String(f)}},ge("member").onchange=l=>ba(l.target.value),s.length){let l=function(){let f=s[Cn("recipe")],d=ue[f.recipe];ge("detail").innerHTML=f.recipe===xe?`<strong>U38 \xB7 20 to 40 mm</strong><p>${d.entry.slide}</p><p>${ue[xe].interfaces.join("<br>")}</p><p>Loose: ${d.loose.join("; ")}.</p><p>Lock: ${d.tighten}</p><p>${d.cut}.</p><p>${Qe}</p>`:`<strong>${d.rail} \u2192 ${d.post} mm</strong> \xB7 ${d.entry[f.entry]}<p>Loose: ${d.loose.join("; ")}. Tight: fixed.</p>`};var c=l;ge("recipe").onchange=l,l(),Ui("addJoint").onclick=()=>{ie.apply(s[Cn("recipe")]),dn()}}}function Wg(i){let t=i.plates.filter(e=>!i.attachments.some(n=>n.host===e.id));Be.insertAdjacentHTML("beforeend",`<h3>M12 plate</h3><p>Plate placement is independent of the frame. Check mounting holes and bolt length.</p>
    <div id="mounts"></div>
    <form id="plate"><div class="row">${[..."xyz"].map(e=>ur(e,e.toUpperCase()+" min (mm)",0)).join("")}</div><button>Add plate</button></form>`);for(let{id:e}of t)for(let{part:n}of Ar("shoe")){if(n!=="castor")continue;let s=document.createElement("button");s.dataset.mount=e,s.textContent=`Attach ${n} to ${e}`,s.onclick=()=>{ie.apply({op:"attach",id:ys(ie.design,"A"),host:e,part:n}),dn()},ge("mounts").append(s)}ge("plate").onsubmit=e=>{e.preventDefault(),ie.apply({op:"plate",id:ys(ie.design,"P"),at:[..."xyz"].map(Cn)}),dn()}}function dn(i=un){un=i,Ui("undo").disabled=ie.design.history.length===0,Ui("redo").disabled=!ie.canRedo;for(let a of document.querySelectorAll("nav button"))a.setAttribute("aria-pressed",String(a.id===un));let t=Ue(ie.design),e=ge("issues"),n=new Map;e.replaceChildren();let s,r,o;try{s=Mc(ie.design)}catch{try{r=_r(ie.design)}catch(a){e.append(String(a))}try{o=ki(ie.design)}catch(a){let c=a instanceof Error?a.message:String(a),l=document.createElement("div");l.textContent=c,e.append(l);for(let f of t.joints){let d=c.replace(/^no assembly order: /,"").split("; ").find(p=>p.startsWith(f.id+":lock "));if(!d&&!c.startsWith(`U38 ${f.id}:`)&&!c.replace(/^hardware overlap: /,"").split(" / ").includes(f.id))continue;n.set(f.id,d??c);let h=document.createElement("button");h.textContent=f.id,h.onclick=()=>{ba(f.rail),Be.querySelector(`[data-joint="${f.id}"]`)?.scrollIntoView({block:"nearest"})},e.append(h)}}e.childNodes.length||(e.textContent="Could not calculate parts.")}if(e.hidden=!e.childNodes.length,ge("summary").textContent=[Mi(t.bars.length,"bar"),Mi(t.joints.length,"joint"),...s?[Mi(s.stock.length,"stock length")]:[]].join(" \xB7 "),un==="draw")Gg();else if(un==="bars")Hg(n);else{let a=s??r;if(un==="cuts"&&a)Be.innerHTML=Ec(a);else if(un==="order"&&(s?.steps??o)){if(Be.innerHTML=bc(s?.steps??o),s?.steps.length){let c=document.createElement("a");c.id="book",c.className="primary",c.href="./instructions.html",c.textContent="Instructions",c.onclick=l=>{l.preventDefault();let f=ge("instructions"),d=Object.assign(document.createElement("iframe"),{title:"Instructions",drawing:structuredClone(ie.design),src:c.href});f.onclose=()=>d.remove(),f.append(d),f.showModal()},Be.querySelector("h2").after(c)}}else un==="parts"&&s?(Be.innerHTML=wc(s),Wg(t)):Be.textContent="Resolve the error to calculate this list.";un==="cuts"&&a&&(ge("kerf").oninput=()=>{let c=ge("kerf");Be.querySelector("button").disabled=!c.validity.valid||Cn("kerf")===a.kerf}),un==="cuts"&&a&&(Be.querySelector("form").onsubmit=c=>{c.preventDefault();let l=Cn("kerf");l!==a.kerf&&ie.apply({op:"kerf",mm:l}),dn()})}dr.update(t,un==="bars"?an:"",un==="draw",s?.items??[],n),Be.scrollTop=0}Ui("undo").onclick=()=>{ie.undo(),dn()};Ui("redo").onclick=()=>{ie.redo(),dn()};document.addEventListener("keydown",i=>{ge("instructions").open||(i.key==="Escape"&&dr.reset(),(i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="z"&&!(i.target instanceof HTMLInputElement)&&(i.preventDefault(),Ui(i.shiftKey?"redo":"undo").click()))});for(let i of document.querySelectorAll("nav button"))i.addEventListener("click",()=>dn(i.id));var wa=ge("file");Ui("open").onclick=()=>wa.click();wa.onchange=async()=>{let i=wa.files?.[0];if(wa.value="",!!i)try{let t=oc(JSON.parse(await i.text()));if(JSON.stringify(ie.design)!==ac&&!confirm("Replace unsaved changes?"))return;ie=t,ac=JSON.stringify(ie.design),an=Ue(ie.design).bars[0]?.id??"",dn(an?"bars":"draw"),dr.fit("Iso")}catch(t){ge("hint").textContent="Cannot open: "+String(t)}};ge("save").onclick=()=>{ac=JSON.stringify(ie.design);let i=document.createElement("a"),t=new Blob([JSON.stringify(ie.design,null,2)+`
`],{type:"application/json"});i.href=URL.createObjectURL(t),i.download="frame.design.json",i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)};dn();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
