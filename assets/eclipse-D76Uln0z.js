import{m as U}from"./BufferGeometryUtils-BkDTnFGz.js";import{ab as A,H as P,ae as K,e as _,u as C,t as q,ar as k,ak as L,ai as D,aj as T,y as G,av as Q,s as X,ag as I,am as O,ah as R,D as Y,K as B,V as J,aq as N,Q as $,aw as e0}from"./renderer-CCEgYNwp.js";import"./index-BYPp7ip6.js";const V=2*Math.PI,S=(f,d,e)=>B.smootherstep(f,d,e),W=B.lerp;function E(f){return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296}function t0(){const f=E(775),d=document.createElement("canvas");d.width=d.height=1024;const e=d.getContext("2d");e.translate(512,512),e.scale(500,-500),e.fillStyle="#aaa",e.fillRect(-1.1,-1.1,2.2,2.2);const m=[[-.27,.48,.298,.259],[.28,.405,.188,.201],[.45,.12,.22,.187],[.65,-.11,.14,.197],[.781,.29,.105,.128],[.5,-.203,.119,.113],[-.236,-.375,.184,.155],[-.58,-.38,.129,.128],[-.597,.105,.224,.29],[-.745,.311,.173,.203],[-.418,0,.123,.112],[-.129,.064,.13,.153],[.067,.081,.11,.072],[-.05,.718,.313,.052],[.355,.673,.107,.047],[-.93,-.27,.055,.162],[-.484,-.113,.103,.135],[-.214,-.175,.097,.142]];for(const[i,t,o,n]of m)for(let p=0;p<3;++p){e.beginPath();for(let r=0;r<48;++r){const c=V*r/48,s=.67+p*.096+.43*f();e.lineTo(i+o*s*Math.cos(c),t+n*s*Math.sin(c))}e.closePath(),e.fillStyle="rgba(33,33,33,.35)",e.fill()}function h(i,t,o){e.beginPath(),e.arc(i,t,o,0,V),e.fillStyle="rgba(20,20,20,.34)",e.fill(),e.beginPath(),e.arc(i,t,o,.37,3.7),e.lineWidth=o*.25+8e-4,e.strokeStyle="rgba(255,255,255,.51)",e.stroke()}for(let i=0;i<4800;++i){const t=f()*2-1,o=f()*2-1;t*t+o*o>1||f()>.12&&m.some(([n,p,r,c])=>((t-n)/r)**2+((o-p)/c)**2<.96)||h(t,o,.001+.013*f()**6)}for(const[i,t,o]of[[-.135,-.673,.023],[-.327,.166,.027],[-.565,.125,.015],[-.68,.378,.01]]){for(let n=0;n<170;++n){const p=f()*V,r=o*(1+f()**4*26);e.beginPath(),e.moveTo(i,t),e.lineTo(i+Math.cos(p)*r,t+Math.sin(p)*r),e.strokeStyle="rgba(255,255,255,.32)",e.lineWidth=.001+f()**4*.004,e.stroke()}h(i,t,o)}const u=new e0(d);return u.anisotropy=4,u}function o0(){return new I({uniforms:{relief:{value:t0()}},vertexShader:`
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
      }`})}function n0(){return new I({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`})}function j(f){const d=new Map;function e(i,t,o=0,n=0,p=0){d.has(t)||d.set(t,[]),d.get(t).push(i.translate(o,n,p))}function m(i,t,o,n){const p=t.clone().sub(i),r=i.clone().lerp(t,.5),c=new $().setFromUnitVectors(new _(0,1,0),p.clone().normalize());e(new L(o,o,p.length(),16).applyQuaternion(c),n,r.x,r.y,r.z)}function h(i,...t){const o=t.map(([n,p])=>new J(n,p));e(new N(o,128).rotateX(Math.PI/2),i)}function u(){for(const[i,t]of d){const o=U(t);for(const n of t)n.dispose();f.add(new G(o,i))}}return{put:e,rod:m,lathe:h,finish:u}}function a0(f){const d=(a,g,y=.88)=>new X({color:a,roughness:g,metalness:y,side:q}),e=d(12681809,.26),m=d(15254678,.205),h=d(4278360,.32),u=d(2699582,.31,.52),i=d(1053467,.53,.24),t=d(922137,.23),o=d(397355,.093,.46),n=new P;f.add(n),n.position.z=.82;const p=new P,r=new P;n.add(p,r);let{put:c,lathe:s,finish:M}=j(p);const l=(a,g,y,z)=>c(new T(g,y,8,128),z,0,0,a);s(i,[.076,-.09],[.082,-.086],[.081,-.002],[.078,67e-5],[.07,.001],[.067,-.003],[.067,-.018]),s(new C({color:462103,side:q}),[.066,-.128],[.066,-.022]),s(t,[.066,-.022],[.068,-.019],[.069,-.003],[.068,-.001],[.066,-.003],[.064,-.013]),s(e,[.081,-.021],[.084,-.018],[.084,-.005],[.082,-.002],[.079,.0014],[.078,.0015]),l(.00135,.078,58e-5,m),l(.001,.072,34e-5,h),l(-.0022,.0676,48e-5,e),l(-.006,.065,53e-5,m);for(let a=0;a<160;++a){const g=a*V/160;c(new k(.00125,.0027,.059).translate(0,.082,-.054).rotateZ(g),h);const y=a%10===0?.0042:a%5===0?.0026:.0013;c(new k(47e-5,y,21e-5).translate(0,.0774-y/2,.0011).rotateZ(g),a%10===0?m:h)}for(let a=0;a<6;++a){const g=a*V/6+.29,y=.0701*Math.cos(g),z=.0701*Math.sin(g);c(new L(.00125,.0014,42e-5,18).rotateX(Math.PI/2),h,y,z,.0011),c(new k(.00178,35e-5,16e-5).rotateZ(g+.75),t,y,z,.00133)}M(),{put:c,lathe:s,finish:M}=j(r),s(h,[.066,-.27],[.066,-.11],[.08,-.098],[.08,-.085]),s(e,[.078,-.27],[.076,-.254],[.061,-.247],[.061,-.119],[.072,-.113],[.072,-.106]),s(u,[.17,-1.47],[.17,-.393],[.164,-.361],[.124,-.289],[.111,-.248],[.063,-.248]),s(t,[.184,-1.68],[.187,-1.672],[.187,-1.326],[.175,-1.319],[.16,-1.319]),s(h,[.161,-1.597],[.161,-1.673],[.167,-1.68],[.185,-1.68]);for(const a of[-.414,-.67,-1.017,-1.292])s(t,[.168,a-.026],[.179,a-.021],[.179,a+.021],[.168,a+.026]),l(a-.018,.178,.0026,e),l(a+.018,.178,.0026,e);l(-.249,.108,.005,e),l(-.369,.166,.007,e),l(-1.676,.184,.005,e),l(-1.68,.173,.0018,m),l(-1.647,.161,.0023,e),l(-1.612,.161,.0023,e),c(new D(.168,64,32).scale(1,1,.21),o,0,0,-1.578),s(t,[0,-1.538],[.17,-1.538]);for(const a of[-.77,-.47])c(new k(.056,.092,.049),h,0,.182,a);c(new L(.041,.041,.49,40).rotateX(Math.PI/2),t,0,.247,-.607);for(const a of[-.837,-.41])c(new T(.042,.005,8,32),e,0,.247,a);c(new L(.013,.013,.314,16).rotateZ(Math.PI/2),e,0,-.072,-.291);for(const a of[1,-1])c(new L(.044,.044,.025,40).rotateZ(Math.PI/2),t,a*.157,-.072,-.291),c(new L(.029,.029,.028,40).rotateZ(Math.PI/2),e,a*.157,-.072,-.291);M();const x=new G(new Q(.066,128),n0());x.position.z=-.004,x.renderOrder=4,p.add(x);const w=new G(new Q(.068,128),new C({color:132105}));w.position.z=-.125,n.add(w);const b=new G(new D(.0475,112,64),o0()),v=new P;return v.position.z=-.063,v.add(b),n.add(v),{moon:b,copper:e,black:t,gunmetal:h,backing:w,eye:p,instrument:r}}function s0(f,d){const{copper:e,black:m,gunmetal:h}=d,{rod:u,put:i,finish:t}=j(f),o=(n,p,r)=>new _(n,p,r);u(o(0,-.225,0),o(0,-.421,0),.116,m),u(o(0,-.367,0),o(0,-.39,0),.12,e);for(const n of[-.2,.2])i(new k(.047,.32,.119),h,n,-.118,0),u(o(n*.72,0,0),o(n*1.25,0,0),.075,m),u(o(n*1.22,0,0),o(n*1.29,0,0),.054,e);i(new k(.44,.068,.152),m,0,-.256,0);for(let n=0;n<3;++n){const p=V*n/3+.19,r=(c,s)=>o(c*Math.cos(p),s,c*Math.sin(p));u(r(.074,-.4),r(.458,-1.108),.058,h),u(r(.44,-1.069),r(.466,-1.121),.063,e),u(r(.458,-1.108),r(.817,-1.773),.038,m),u(r(.24,-.716),o(0,-.9,0),.015,h)}t()}function i0(f,d){const e=E(583),{rod:m,put:h,finish:u}=j(f),i=new X({color:1844787,roughness:.36,metalness:.65}),t=new C({color:922655}),o=new C({color:527638}),n=[16167027,9683695,15564364].map(s=>new C({color:s}));for(let s=0;s<100;++s){const M=27*e()-15,l=-1.6+e()*.81,x=-4.3-e()*3,w=.18+.62*e();h(new k(w,2,.3),x<-6?t:o,M,l-1,x);for(let b=0;b<11;++b){const v=.005+e()**2*.022;h(new k(v,v,.008),n[Math.floor(e()*3)],M+(e()-.5)*w,l-e()**1.8,x+.155)}}for(const s of[-.64,-.893])m(new _(-8,s,-1.27),new _(8,s,-1.27),s<-.7?.01:.026,i);for(let s=-12;s<=12;++s)m(new _(s*.7,-1.9,-1.27),new _(s*.7,-.64,-1.27),.018,i);const p=new I({vertexShader:`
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
     }`});h(new k(18,.1,6),p,0,-1.72,0);const r=new G(new O(31,5.9),new I({transparent:!0,depthWrite:!1,blending:R,vertexShader:`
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
     }`}));r.position.set(0,-.51,-7.75),f.add(r),u();const c=new G(d.geometry,d.material);return c.position.set(-2.35,1.54,-4),c.scale.setScalar(5.75),f.add(c),c}function d0(){const f=new A,d=new P,e=new P,m=new P,h=new P;d.add(e,m),f.add(d,h);const u=a0(e),i=u.moon;s0(m,u);const t=i0(h,i),o=new K(10338300,6566932,1.14);f.add(o);function n(M,l,x,w,b){const v=new Y(w,b);return v.position.set(M,l,x),f.add(v),v}const p=n(-3,4,3,16773599,3.1);n(3,2,-3,16747596,5.2),n(2,-2,1,8761343,1.7);const r=new _,c=new _;function s(M){const{t:l,elapsed:x,px:w,py:b}=M,v=S(l,78.2,82.5),a=S(l,85.7,89.9),g=S(l,90.65,92.8),y=W(23.12,12.15,v)*Math.pow(1.05/12.15,a)*Math.pow(6,g);u.eye.position.z=(1-v)*.201,u.eye.visible=v>.025,u.backing.scale.setScalar(S(l,79.8,81.5));const z=S(l,85.7,88.65);u.instrument.scale.set(z,z,1),u.instrument.visible=z>.001;const Z=Math.sin(x*.31),F=W(1.33*a,Math.PI,g)+w*.043+Z*.014,H=.432*a*(1-g)+b*.041;e.rotation.set(H,F,0,"YXZ"),m.rotation.y=F,d.scale.setScalar(y),c.set(0,0,.82*(1-a)-.856*g).applyQuaternion(e.quaternion),r.set(.037,.209,0).multiplyScalar(a*(1-g)),d.position.copy(r).addScaledVector(c,-y),i.rotation.set(b*.056,w*.08+Z*.015,-.07),t.rotation.copy(i.rotation),p.position.x=-3+w*.72,m.visible=h.visible=l>85.7&&l<94,m.scale.setScalar(z*(1-S(l,92.6,94))),h.position.y=-6*(1-S(l,85.7,89.7))-6*S(l,91.45,94),h.position.x=-.08*w,t.position.y=1.54-h.position.y,t.scale.setScalar(5.75*S(l,88.1,89.62)*(1-S(l,91.82,92.53)))}return{scene:f,update:s}}export{d0 as createEclipse};
