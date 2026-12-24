import{o as D,t as G,r as f,a as R,m as H,b as L,e as N}from"./index-BYPp7ip6.js";import{ab as O,D as B,w as T,af as y,V as _,ag as C,ah as U,G as X,H as S,y as v,ai as V,s as Y,aj as A,u as F,ak as I,al as E,e as k,d as J,am as K}from"./renderer-CCEgYNwp.js";function Q(){const a=D(),o=R(27),u=H(),i=[],n=[],d=[],r=[];for(let p=0;p<1200;p++){const g=o()*2*Math.PI,w=Math.sqrt(o())*1.5,b=2-5*o();i.push(w*Math.cos(g),w*Math.sin(g),b);const x=a[p%a.length];n.push(G(x.x),-G(x.y),0);const{sample:e}=u();d.push(e.x*.35,e.y*.35,o()*.46-.23),r.push(.5+o()**5*2.3,+(p<a.length))}const s=new T;s.setAttribute("position",new y(i,3)),s.setAttribute("destination",new y(n,3)),s.setAttribute("chain",new y(d,3)),s.setAttribute("size",new y(r,2));const t={sky:{value:0},chainPhase:{value:0},aspect:{value:1},offset:{value:new _},time:{value:0}},c=new C({uniforms:t,depthWrite:!1,transparent:!0,blending:U,vertexShader:`
      attribute vec3 destination, chain;
      attribute vec2 size;
      uniform float sky, chainPhase, aspect, time;
      uniform vec2 offset;
      varying float power, phase;
      void main(){
        vec3 p = position;
        p.xy += offset * p.z;
        p.z += sin(time*0.4 + p.x)*0.06;
        p = mix(mix(p,destination,sky),chain,chainPhase);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
        float dia = mix(mix(6.*size.x,20.,sky),13.,chainPhase);
        gl_PointSize = clamp(dia*aspect*5./gl_Position.w,2.,48.);
        power = mix(mix(0.43+size.x*.19,size.y,sky),0.36,chainPhase);
        phase = size.x;
      }`,fragmentShader:`
      varying float power, phase;
      void main(){
        float r = length(gl_PointCoord-.5)*2.;
        vec3 color = mix(vec3(.39,.69,1.),vec3(1.,.95,.87),smoothstep(.6,2.8,phase));
        float amount = 1.-smoothstep(.12,.27,r) + .36*exp(-5.*r);
        gl_FragColor = vec4(color,amount*power);
      }`}),l=new X(s,c);l.frustumCulled=!1;const h=new _;return l.onBeforeRender=p=>{t.aspect.value=Math.min(2,p.getDrawingBufferSize(h).y/1010)},{cloud:l,uniforms:t}}function Z(){const a=new C({transparent:!0,depthWrite:!1,blending:U,uniforms:{intensity:{value:1},burst:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float intensity, burst;
      void main(){
        vec2 p = abs(vUv-.5)*2.;
        float r = length(p);
        float rays = exp(-105.*p.y-5.*p.x) + exp(-150.*p.x-9.*p.y);
        vec3 c = vec3(.15,.58,1.)*(.36*exp(-4.2*r)+.75*exp(-11.*r)+rays*burst);
        c += vec3(.83,.98,1.)*(1.-smoothstep(.022,.07,r));
        float energy = max(.0001,min(1.,max(c.r,max(c.g,c.b))));
        gl_FragColor=vec4(c/energy, energy*intensity*(1.-smoothstep(.67,.99,r)));
      }`}),o=new v(new K(1,1),a);return o.renderOrder=10,o}function $(){const a=new S,o=new C({transparent:!0,depthWrite:!1,uniforms:{dusk:{value:0},pointer:{value:new _}},vertexShader:`
      varying vec3 n, eye;
      varying vec3 local;
      void main(){
        local=normal;
        n=normalMatrix*normal;
        vec4 p=modelViewMatrix*vec4(position,1.);
        eye=-p.xyz;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 n, eye, local;
      uniform vec2 pointer;
      uniform float dusk;
      float line(float coord){
        float w=max(fwidth(coord),.00001);
        return 1.-smoothstep(.15*w,1.1*w,abs(fract(coord+.5)-.5));
      }
      void main(){
        vec3 v=normalize(eye), normal=normalize(n), p=normalize(local);
        vec3 ray=reflect(-v,normal);
        float edge=1.-max(0.,dot(v,normal));
        float fresnel=pow(edge,2.1);
        float longitude=atan(p.y,p.x)*2.546479;
        float latitude=asin(clamp(p.z,-1.,1.))*3.819719;
        float grid=max(line(longitude)*smoothstep(.01,.16,length(p.xy)),line(latitude));
        float softbox=pow(max(0.,dot(ray,normalize(vec3(-.9+pointer.x,.85+pointer.y,-.22)))),19.);
        float glint=pow(max(0.,dot(ray,normalize(vec3(-.9+pointer.x,.82+pointer.y,-.23)))),185.);
        float warm=pow(max(0.,dot(ray,normalize(vec3(.78,-.42,-.61)))),25.);
        vec3 c=vec3(.014,.068,.117)+vec3(.02,.38,.53)*fresnel;
        c+=vec3(.20,.73,.91)*grid*.26;
        c+=vec3(.089,.36,.51)*softbox + vec3(.43,.65,.76)*glint;
        c+=vec3(.45,.23,.095)*warm;
        c+=vec3(.22,.67,.81)*pow(edge,5.);
        c=mix(c,vec3(.004,.007,.009),dusk);
        gl_FragColor=vec4(c, mix(min(.88,.55+fresnel+grid*.21+softbox),1.,dusk));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new v(new V(.9,96,64),o);a.add(u);const i=new Y({color:12751205,roughness:.29,metalness:.75}),n=new v(new A(.934,.009,12,160),i);a.add(n);const d=new F({color:11988479,transparent:!0,opacity:.55}),r=new S,s=new I(.0024,.0024,2.03,8);for(let e=0;e<3;e++){const m=new v(s,d);e===0&&(m.rotation.z=Math.PI/2),e===2&&(m.rotation.x=Math.PI/2),r.add(m)}const t=new A(.905,.0025,6,128);for(let e=0;e<2;e++){const m=new v(t,d);e===0?m.rotation.x=Math.PI/2:m.rotation.y=Math.PI/2,r.add(m)}const c=new S,l=new F({color:9632511,toneMapped:!1}),h=new v(new I(.008,.01,.82,16),l);h.position.y=.41;const p=new v(new E(.033,.112,24),l);p.position.y=.84,c.add(h,p,new v(new V(.029,20,14),i)),r.add(c),a.add(r);const g=new k(0,1,0),w=new k,b=new J;function x(e){const m=1-f(55,57.5,e.t)+f(74,77.6,e.t),M=(j,q,W)=>{const P=N({x:j,y:q,z:W},m);return new k(P.x,P.y,P.z)};a.quaternion.setFromRotationMatrix(b.makeBasis(M(1,0,0),M(0,1,0),M(0,0,1)));const z=L(e.theta,e.phi);c.quaternion.setFromUnitVectors(g,w.set(z.x,z.y,z.z)),r.scale.setScalar(Math.max(.001,f(55,57.2,e.t)*(1-f(74,77.2,e.t)))),o.uniforms.dusk.value=f(74.5,77.9,e.t),o.uniforms.pointer.value.set(e.px*.1,e.py*.09)}return{globe:a,update:x}}function oe(){const a=new O,{cloud:o,uniforms:u}=Q(),i=$(),n=Z(),d=new B(16769987,3);d.position.set(-3,4,2);const r=new B(11793919,2);r.position.set(2,-2,1),a.add(o,i.globe,n,d,r);function s(t){const c=t.t<46;if(i.globe.visible=!c,o.visible=c,c){u.sky.value=t.sky,u.time.value=t.elapsed,u.offset.value.set(t.px*.05,t.py*.05),u.chainPhase.value=f(31.6,34,t.t);const l=(1-t.sky)*(.53+.47*f(14,17,t.t));n.scale.setScalar(.54+l*1.63),n.material.uniforms.burst.value=.26+l*.82}else i.update(t),n.scale.setScalar(.52),n.material.uniforms.burst.value=.18;n.position.set(t.lightX||0,t.lightY||0,0)}return{scene:a,update:s}}export{oe as createScience};
