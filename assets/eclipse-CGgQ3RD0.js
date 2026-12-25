import{B as q,w as Q,S as W,G as T,H as Y,f as z,d as P,l as C,o as A,C as E,b as I,T as L,M as k,x as j,c as F,a as R,h as J,A as K,D as N,r as D,V as $,L as ee,Q as te,y as oe}from"./renderer-Drzpj1zN.js";import"./index-D_8_KY_E.js";function ne(c,u=!1){const e=c[0].index!==null,h=new Set(Object.keys(c[0].attributes)),f=new Set(Object.keys(c[0].morphAttributes)),d={},l={},s=c[0].morphTargetsRelative,r=new q;let i=0;for(let t=0;t<c.length;++t){const n=c[t];let a=0;if(e!==(n.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+t+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const o in n.attributes){if(!h.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+t+'. All geometries must have compatible attributes; make sure "'+o+'" attribute exists among all geometries, or in none of them.'),null;d[o]===void 0&&(d[o]=[]),d[o].push(n.attributes[o]),a++}if(a!==h.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+t+". Make sure all geometries have the same number of attributes."),null;if(s!==n.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+t+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const o in n.morphAttributes){if(!f.has(o))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+t+".  .morphAttributes must be consistent throughout all geometries."),null;l[o]===void 0&&(l[o]=[]),l[o].push(n.morphAttributes[o])}if(u){let o;if(e)o=n.index.count;else if(n.attributes.position!==void 0)o=n.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+t+". The geometry must have either an index or a position attribute"),null;r.addGroup(i,o,t),i+=o}}if(e){let t=0;const n=[];for(let a=0;a<c.length;++a){const o=c[a].index;for(let g=0;g<o.count;++g)n.push(o.getX(g)+t);t+=c[a].attributes.position.count}r.setIndex(n)}for(const t in d){const n=V(d[t]);if(!n)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+t+" attribute."),null;r.setAttribute(t,n)}for(const t in l){const n=l[t][0].length;if(n===0)break;r.morphAttributes=r.morphAttributes||{},r.morphAttributes[t]=[];for(let a=0;a<n;++a){const o=[];for(let m=0;m<l[t].length;++m)o.push(l[t][m][a]);const g=V(o);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+t+" morphAttribute."),null;r.morphAttributes[t].push(g)}}return r}function V(c){let u,e,h,f=-1,d=0;for(let i=0;i<c.length;++i){const t=c[i];if(u===void 0&&(u=t.array.constructor),u!==t.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=t.itemSize),e!==t.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(h===void 0&&(h=t.normalized),h!==t.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(f===-1&&(f=t.gpuType),f!==t.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;d+=t.count*e}const l=new u(d),s=new Q(l,e,h);let r=0;for(let i=0;i<c.length;++i){const t=c[i];if(t.isInterleavedBufferAttribute){const n=r/e;for(let a=0,o=t.count;a<o;a++)for(let g=0;g<e;g++){const m=t.getComponent(a,g);s.setComponent(a+n,g,m)}}else l.set(t.array,r);r+=t.count*e}return f!==void 0&&(s.gpuType=f),s}const B=2*Math.PI,S=(c,u,e)=>D.smootherstep(c,u,e),Z=D.lerp;function O(c){return()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296}function re(){const c=O(775),u=document.createElement("canvas");u.width=u.height=1024;const e=u.getContext("2d");e.translate(512,512),e.scale(500,-500),e.fillStyle="#aaa",e.fillRect(-1.1,-1.1,2.2,2.2);const h=[[-.27,.48,.298,.259],[.28,.405,.188,.201],[.45,.12,.22,.187],[.65,-.11,.14,.197],[.781,.29,.105,.128],[.5,-.203,.119,.113],[-.236,-.375,.184,.155],[-.58,-.38,.129,.128],[-.597,.105,.224,.29],[-.745,.311,.173,.203],[-.418,0,.123,.112],[-.129,.064,.13,.153],[.067,.081,.11,.072],[-.05,.718,.313,.052],[.355,.673,.107,.047],[-.93,-.27,.055,.162],[-.484,-.113,.103,.135],[-.214,-.175,.097,.142]];for(const[l,s,r,i]of h)for(let t=0;t<3;++t){e.beginPath();for(let n=0;n<48;++n){const a=B*n/48,o=.67+t*.096+.43*c();e.lineTo(l+r*o*Math.cos(a),s+i*o*Math.sin(a))}e.closePath(),e.fillStyle="rgba(33,33,33,.35)",e.fill()}function f(l,s,r){e.beginPath(),e.arc(l,s,r,0,B),e.fillStyle="rgba(20,20,20,.34)",e.fill(),e.beginPath(),e.arc(l,s,r,.37,3.7),e.lineWidth=r*.25+8e-4,e.strokeStyle="rgba(255,255,255,.51)",e.stroke()}for(let l=0;l<4800;++l){const s=c()*2-1,r=c()*2-1;s*s+r*r>1||c()>.12&&h.some(([i,t,n,a])=>((s-i)/n)**2+((r-t)/a)**2<.96)||f(s,r,.001+.013*c()**6)}for(const[l,s,r]of[[-.135,-.673,.023],[-.327,.166,.027],[-.565,.125,.015],[-.68,.378,.01]]){for(let i=0;i<170;++i){const t=c()*B,n=r*(1+c()**4*26);e.beginPath(),e.moveTo(l,s),e.lineTo(l+Math.cos(t)*n,s+Math.sin(t)*n),e.strokeStyle="rgba(255,255,255,.32)",e.lineWidth=.001+c()**4*.004,e.stroke()}f(l,s,r)}const d=new oe(u);return d.anisotropy=4,d}function ie(){return new R({uniforms:{relief:{value:re()}},vertexShader:`
      varying vec3 unit;
      void main(){
        unit = normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D relief;
      varying vec3 unit;
      float hash(vec2 p){
        vec3 p3 = fract(p.xyx * .1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y)*p3.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p), f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
                   mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 n = normalize(unit);
        vec2 p = n.xy;
        // Foreshortening and highland detail remain anchored as the sphere turns.
        vec2 q = p + .098*vec2(noise(5.*p)-.5, noise(-7.*p)-.5)
                   + .081*vec2(noise(17.*p)-.5,noise(23.*p)-.5)
                   + .018*vec2(noise(136.*p)-.5,noise(84.*p)-.5);
        float ground = texture2D(relief, q*.488+.5).r;
        float mineral = noise(p*12.)*.21 + noise(p*38.)*.22
                      + noise(p*103.)*.18 + noise(p*229.)*.19 + noise(p*499.)*.2;
        float albedo = max(.12, .205 + 1.03*ground + (mineral-.5)*.93);
        float shadow = smoothstep(-1.13, 1.04, dot(p,vec2(-.64,.77)));
        vec3 red = mix(vec3(.041,.002,.001),vec3(.61,.109,.03),shadow*shadow);
        vec3 sunlight = vec3(1.2,.448,.192)*pow(shadow,5.);
        vec3 tint = (red + sunlight) * pow(.17+.83*abs(n.z),.46);
        tint += vec3(.33,.093,.019)*pow(1.-abs(n.z),4.)*shadow;
        gl_FragColor = vec4(tint * albedo * 1.36, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function se(){return new R({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 n;
      varying vec2 uvLens;
      void main(){
        n = normalMatrix*normal;
        uvLens = uv*2.-1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 n;
      varying vec2 uvLens;
      void main(){
        float r=length(uvLens);
        float d=length(uvLens+vec2(.18,-.32)+n.xy*.42);
        float arc=1.-smoothstep(.008,.09,abs(d-.62));
        float streak=arc*smoothstep(.77,.94,r);
        float edge=pow(r,6.);
        vec3 sky=vec3(.075,.23,.4);
        gl_FragColor = vec4(mix(sky,vec3(.95,.89,.78),streak),
          .018+.24*edge+.29*streak);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function U(c){const u=new Map;function e(l,s,r=0,i=0,t=0){u.has(s)||u.set(s,[]),u.get(s).push(l.translate(r,i,t))}function h(l,s,r,i){const t=s.clone().sub(l),n=l.clone().lerp(s,.5),a=new te().setFromUnitVectors(new z(0,1,0),t.clone().normalize());e(new E(r,r,t.length(),16).applyQuaternion(a),i,n.x,n.y,n.z)}function f(l,...s){const r=s.map(([i,t])=>new $(i,t));e(new ee(r,128).rotateX(Math.PI/2),l)}function d(){for(const[l,s]of u){const r=ne(s);for(const i of s)i.dispose();c.add(new k(r,l))}}return{put:e,rod:h,lathe:f,finish:d}}function ae(c){const u=(p,y,b=.88)=>new F({color:p,roughness:y,metalness:b,side:C}),e=u(12681809,.26),h=u(15254678,.205),f=u(4278360,.32),d=u(2699582,.31,.52),l=u(1053467,.53,.24),s=u(922137,.23),r=u(397355,.093,.46),i=new T;c.add(i),i.position.z=.82;const t=new T,n=new T;i.add(t,n);let{put:a,lathe:o,finish:g}=U(t);const m=(p,y,b,G)=>a(new L(y,b,8,128),G,0,0,p);o(l,[.076,-.09],[.082,-.086],[.081,-.002],[.078,67e-5],[.07,.001],[.067,-.003],[.067,-.018]),o(new P({color:462103,side:C}),[.066,-.128],[.066,-.022]),o(s,[.066,-.022],[.068,-.019],[.069,-.003],[.068,-.001],[.066,-.003],[.064,-.013]),o(e,[.081,-.021],[.084,-.018],[.084,-.005],[.082,-.002],[.079,.0014],[.078,.0015]),m(.00135,.078,58e-5,h),m(.001,.072,34e-5,f),m(-.0022,.0676,48e-5,e),m(-.006,.065,53e-5,h);for(let p=0;p<160;++p){const y=p*B/160;a(new A(.00125,.0027,.059).translate(0,.082,-.054).rotateZ(y),f);const b=p%10===0?.0042:p%5===0?.0026:.0013;a(new A(47e-5,b,21e-5).translate(0,.0774-b/2,.0011).rotateZ(y),p%10===0?h:f)}for(let p=0;p<6;++p){const y=p*B/6+.29,b=.0701*Math.cos(y),G=.0701*Math.sin(y);a(new E(.00125,.0014,42e-5,18).rotateX(Math.PI/2),f,b,G,.0011),a(new A(.00178,35e-5,16e-5).rotateZ(y+.75),s,b,G,.00133)}g(),{put:a,lathe:o,finish:g}=U(n),o(f,[.066,-.27],[.066,-.11],[.08,-.098],[.08,-.085]),o(e,[.078,-.27],[.076,-.254],[.061,-.247],[.061,-.119],[.072,-.113],[.072,-.106]),o(d,[.17,-1.47],[.17,-.393],[.164,-.361],[.124,-.289],[.111,-.248],[.063,-.248]),o(s,[.184,-1.68],[.187,-1.672],[.187,-1.326],[.175,-1.319],[.16,-1.319]),o(f,[.161,-1.597],[.161,-1.673],[.167,-1.68],[.185,-1.68]);for(const p of[-.414,-.67,-1.017,-1.292])o(s,[.168,p-.026],[.179,p-.021],[.179,p+.021],[.168,p+.026]),m(p-.018,.178,.0026,e),m(p+.018,.178,.0026,e);m(-.249,.108,.005,e),m(-.369,.166,.007,e),m(-1.676,.184,.005,e),m(-1.68,.173,.0018,h),m(-1.647,.161,.0023,e),m(-1.612,.161,.0023,e),a(new I(.168,64,32).scale(1,1,.21),r,0,0,-1.578),o(s,[0,-1.538],[.17,-1.538]);for(const p of[-.77,-.47])a(new A(.056,.092,.049),f,0,.182,p);a(new E(.041,.041,.49,40).rotateX(Math.PI/2),s,0,.247,-.607);for(const p of[-.837,-.41])a(new L(.042,.005,8,32),e,0,.247,p);a(new E(.013,.013,.314,16).rotateZ(Math.PI/2),e,0,-.072,-.291);for(const p of[1,-1])a(new E(.044,.044,.025,40).rotateZ(Math.PI/2),s,p*.157,-.072,-.291),a(new E(.029,.029,.028,40).rotateZ(Math.PI/2),e,p*.157,-.072,-.291);g();const x=new k(new j(.066,128),se());x.position.z=-.004,x.renderOrder=4,t.add(x);const w=new k(new j(.068,128),new P({color:132105}));w.position.z=-.125,i.add(w);const M=new k(new I(.0475,112,64),ie()),v=new T;return v.position.z=-.063,v.add(M),i.add(v),{moon:M,copper:e,black:s,gunmetal:f,backing:w,eye:t,instrument:n}}function ce(c,u){const{copper:e,black:h,gunmetal:f}=u,{rod:d,put:l,finish:s}=U(c),r=(i,t,n)=>new z(i,t,n);d(r(0,-.225,0),r(0,-.421,0),.116,h),d(r(0,-.367,0),r(0,-.39,0),.12,e);for(const i of[-.2,.2])l(new A(.047,.32,.119),f,i,-.118,0),d(r(i*.72,0,0),r(i*1.25,0,0),.075,h),d(r(i*1.22,0,0),r(i*1.29,0,0),.054,e);l(new A(.44,.068,.152),h,0,-.256,0);for(let i=0;i<3;++i){const t=B*i/3+.19,n=(a,o)=>r(a*Math.cos(t),o,a*Math.sin(t));d(n(.074,-.4),n(.458,-1.108),.058,f),d(n(.44,-1.069),n(.466,-1.121),.063,e),d(n(.458,-1.108),n(.817,-1.773),.038,h),d(n(.24,-.716),r(0,-.9,0),.015,f)}s()}function le(c,u){const e=O(583),{rod:h,put:f,finish:d}=U(c),l=new F({color:1844787,roughness:.36,metalness:.65}),s=new P({color:922655}),r=new P({color:527638}),i=[16167027,9683695,15564364].map(o=>new P({color:o}));for(let o=0;o<100;++o){const g=27*e()-15,m=-1.6+e()*.81,x=-4.3-e()*3,w=.18+.62*e();f(new A(w,2,.3),x<-6?s:r,g,m-1,x);for(let M=0;M<11;++M){const v=.005+e()**2*.022;f(new A(v,v,.008),i[Math.floor(e()*3)],g+(e()-.5)*w,m-e()**1.8,x+.155)}}for(const o of[-.64,-.893])h(new z(-8,o,-1.27),new z(8,o,-1.27),o<-.7?.01:.026,l);for(let o=-12;o<=12;++o)h(new z(o*.7,-1.9,-1.27),new z(o*.7,-.64,-1.27),.018,l);const t=new R({vertexShader:`
     varying vec2 ground;
     void main(){
       ground = position.xz;
       gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,fragmentShader:`
     varying vec2 ground;
     void main(){
       vec3 glow = vec3(.026,.038,.053)*exp(-.32*dot(ground,ground));
       glow += vec3(.102,.027,.009)*exp(-dot(ground+vec2(1.4,1),ground+vec2(1.4,1)));
       float seam = smoothstep(.454,.496,abs(fract(ground.x+.13)-.5));
       gl_FragColor = vec4(.35*glow*(1.-.47*seam),1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }`});f(new A(18,.1,6),t,0,-1.72,0);const n=new k(new J(31,5.9),new R({transparent:!0,depthWrite:!1,blending:K,vertexShader:`
     varying vec2 coord;
     void main(){
       coord = uv;
       gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,fragmentShader:`
     varying vec2 coord;
     void main(){
       float h = exp(-pow(abs(coord.y-.281)*5.,2.));
       vec3 haze = mix(vec3(.12,.19,.29),vec3(.62,.26,.12),smoothstep(.39,.55,coord.x));
       gl_FragColor = vec4(haze,.061*h);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }`}));n.position.set(0,-.51,-7.75),c.add(n),d();const a=new k(u.geometry,u.material);return a.position.set(-2.35,1.54,-4),a.scale.setScalar(5.75),c.add(a),a}function me(){const c=new W,u=new T,e=new T,h=new T,f=new T;u.add(e,h),c.add(u,f);const d=ae(e),l=d.moon;ce(h,d);const s=le(f,l),r=new Y(10338300,6566932,1.14);c.add(r);function i(g,m,x,w,M){const v=new N(w,M);return v.position.set(g,m,x),c.add(v),v}const t=i(-3,4,3,16773599,3.1);i(3,2,-3,16747596,5.2),i(2,-2,1,8761343,1.7);const n=new z,a=new z;function o(g){const{t:m,elapsed:x,px:w,py:M}=g,v=S(m,78.2,82.5),p=S(m,85.7,89.9),y=S(m,90.65,92.8),b=Z(23.12,12.15,v)*Math.pow(1.05/12.15,p)*Math.pow(6,y);d.eye.position.z=(1-v)*.201,d.eye.visible=v>.025,d.backing.scale.setScalar(S(m,79.8,81.5));const G=S(m,85.7,88.65);d.instrument.scale.set(G,G,1),d.instrument.visible=G>.001;const _=Math.sin(x*.31),H=Z(1.33*p,Math.PI,y)+w*.043+_*.014,X=.432*p*(1-y)+M*.041;e.rotation.set(X,H,0,"YXZ"),h.rotation.y=H,u.scale.setScalar(b),a.set(0,0,.82*(1-p)-.856*y).applyQuaternion(e.quaternion),n.set(.037,.209,0).multiplyScalar(p*(1-y)),u.position.copy(n).addScaledVector(a,-b),l.rotation.set(M*.056,w*.08+_*.015,-.07),s.rotation.copy(l.rotation),t.position.x=-3+w*.72,h.visible=f.visible=m>85.7&&m<94,h.scale.setScalar(G*(1-S(m,92.6,94))),f.position.y=-6*(1-S(m,85.7,89.7))-6*S(m,91.45,94),f.position.x=-.08*w,s.position.y=1.54-f.position.y,s.scale.setScalar(5.75*S(m,88.1,89.62)*(1-S(m,91.82,92.53)))}return{scene:c,update:o}}export{me as createEclipse};
