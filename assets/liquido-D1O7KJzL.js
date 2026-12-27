import{t as e}from"./gsap-B-kaMygS.js";var t=`#version 300 es
in vec2 a; void main() { gl_Position = vec4( a, 0., 1. ); }`,n=`#version 300 es
precision highp float;
uniform sampler2D tSol, tClub;
uniform vec2 res, puntero, corr;           // corr: corrimiento del encuadre del atardecer
uniform float t, corte, fPuntero, vertical, aSol, aClub, dia, noche, estalla, grano;
out vec4 sale;
float h( vec2 p ) { vec3 q = fract( p.xyx * vec3( .1031, .1030, .0973 ) ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float ru( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f );
  return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }

vec3 atardecer( vec2 p, float asp ) {
  vec2 s = vec2( .5 + ( p.x - .5 + corr.x ) * asp / aSol, p.y + corr.y );
  float dz = s.y - .58;                    // bajo el horizonte hay agua: se mueve con perspectiva
  if ( dz > 0. ) {
    float lejos = 1. / ( dz + .025 ), m = smoothstep( .0, .02, dz ) * smoothstep( .150, .085, dz );
    float n = ru( vec2( ( s.x - .5 ) * aSol * lejos * 1.1, lejos * 1.5 + t * .55 ) );
    float n2 = ru( vec2( ( s.x - .5 ) * aSol * lejos * 2.6 + 9., lejos * 3.1 + t * .8 ) );
    s += vec2( ( n - .5 ) * .030 / aSol + ( n2 - .5 ) * .012 / aSol, ( n2 - .5 ) * .10 * dz ) * m;
    return texture( tSol, s ).rgb * ( 1. + ( n + n2 - 1. ) * .28 * m );
  }
  return texture( tSol, s ).rgb;
}

vec3 club( vec2 p, float asp ) {
  float golpe = pow( 1. - fract( t * 124. / 60. ), 3. );        // 2,07 por segundo: por debajo de 3
  float lleno = max( 1., aClub / asp );                         // ancho con el que la foto cubre toda la pantalla
  vec2 c = mix( vertical > .5 ? vec2( .5, .79 ) : vec2( .765, .56 ), vec2( .5 ), estalla );
  float an = mix( vertical > .5 ? lleno * .66 : lleno * 1.04, lleno, estalla );
  float foco = mix( .565, .5 + .065 * step( .5, vertical ), estalla );  // la cabina, no el centro de la foto
  an *= 1. + golpe * .012;
  vec2 q = p + vec2( sin( p.y * 9. + t * .8 ), cos( p.x * 8. + t * .6 ) ) * .0022;
  vec2 u = vec2( foco + ( q.x - c.x ) / an, .50 + ( q.y - c.y ) * aClub / ( an * asp ) );
  float ca = .0010 + golpe * .0014;
  vec3 f = vec3( texture( tClub, u + vec2( ca, 0. ) ).r, texture( tClub, u ).g, texture( tClub, u - vec2( ca, 0. ) ).b );
  float marco = smoothstep( -.0, .16, u.x ) * smoothstep( 1., .84, u.x ) * smoothstep( 0., .06, u.y ) * smoothstep( 1., .9, u.y );
  if ( vertical > .5 ) marco = smoothstep( 0., .06, u.y ) * smoothstep( 1., .9, u.y );
  vec3 col = pow( f, vec3( 1.18 ) ) * marco * ( .80 + golpe * .16 );
  // Haces de luz con humo
  float techo = mix( vertical > .5 ? .44 : -.06, -.06, estalla ), humo = ru( p * vec2( 3. * asp, 3. ) + vec2( t * .12, -t * .05 ) ) * .6 + ru( p * vec2( 8. * asp, 8. ) - t * .1 ) * .4;
  for ( int i = 0; i < 5; i ++ ) {
    float k = float( i ) - 2.; vec2 o = vec2( c.x + k * an * .20, techo );
    float g = k * -.24 + sin( t * .33 + k * 1.9 ) * .42; vec2 d = vec2( sin( g ), cos( g ) ), v = ( p - o ) * vec2( asp, 1. );
    float l = dot( v, d ), w = abs( v.x * d.y - v.y * d.x );
    float haz = smoothstep( .008 + l * .055, .0, w ) * step( 0., l ) * exp( -l * 1.5 ) * ( .35 + humo * 1.1 );
    col += haz * ( mod( float( i ), 2. ) < .5 ? vec3( .52, .53, .86 ) : vec3( .95, .42, .14 ) ) * ( .34 + golpe * .12 );
  }
  return col;
}

void main() {
  vec2 p = gl_FragCoord.xy / res; p.y = 1. - p.y;
  float asp = res.x / res.y;
  float a = vertical > .5 ? p.y : p.x, c = vertical > .5 ? p.x : p.y, pa = vertical > .5 ? puntero.y : puntero.x, pc = vertical > .5 ? puntero.x : puntero.y;
  float largo = vertical > .5 ? asp : 1.;
  float onda = .016 * sin( c * largo * 7. + t * .7 ) + .009 * sin( c * largo * 16. - t * 1.15 ) + .050 * ( ru( vec2( c * largo * 3.2, t * .28 ) ) - .5 );
  float bulto = clamp( pa - corte, -.4, .4 ) * .34 * fPuntero * exp( -pow( ( c - pc ) * largo / .24, 2. ) );
  float e = corte + onda + bulto - a;      // > 0: atardecer
  // El borde es un menisco: refracta las dos escenas
  float lente = exp( -abs( e ) * 30. ) * .055 * sign( e );
  vec2 q = p + ( vertical > .5 ? vec2( ru( vec2( c * 9., t * .4 ) ) * .01, lente ) : vec2( lente, ru( vec2( c * 9., t * .4 ) ) * .01 ) );
  float w = 1.6 / ( vertical > .5 ? res.y : res.x );
  vec3 col = mix( club( q, asp ) * noche, atardecer( q, asp ) * dia, smoothstep( -w, w, e ) );
  col *= 1. - .45 * exp( -max( -e, 0. ) * 34. ) * step( e, 0. );
  col += vec3( 1., .72, .42 ) * ( exp( -abs( e - .0025 ) * 480. ) * .55 + exp( -abs( e ) * 60. ) * .08 ) * dia;
  col += ( h( gl_FragCoord.xy + fract( t ) * 91. ) - .5 ) * grano;
  sale = vec4( col, 1. );
}`,r=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e});async function i(i){let a=document.getElementById(`mundo`),o=document.documentElement,s=a.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0});if(!s)return;let c=()=>innerWidth<=innerHeight,[l,u,d]=await Promise.all([`portada-sol.jpg`,`portada-sol-vertical.jpg`,`cabina.jpg`].map(e=>r(`${i}img/${e}`))),f=(e,t)=>{let n=s.createShader(e);if(s.shaderSource(n,t),s.compileShader(n),!s.getShaderParameter(n,s.COMPILE_STATUS))throw Error(s.getShaderInfoLog(n));return n},p=s.createProgram();s.attachShader(p,f(s.VERTEX_SHADER,t)),s.attachShader(p,f(s.FRAGMENT_SHADER,n)),s.linkProgram(p),s.useProgram(p),s.bindBuffer(s.ARRAY_BUFFER,s.createBuffer()),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let m=s.getAttribLocation(p,`a`);s.enableVertexAttribArray(m),s.vertexAttribPointer(m,2,s.FLOAT,!1,0,0);let h=new Proxy({},{get:(e,t)=>e[t]??=s.getUniformLocation(p,t)}),g=e=>{let t=s.createTexture();s.bindTexture(s.TEXTURE_2D,t),s.texImage2D(s.TEXTURE_2D,0,s.RGB,s.RGB,s.UNSIGNED_BYTE,e);for(let[e,t]of[[s.TEXTURE_MIN_FILTER,s.LINEAR],[s.TEXTURE_MAG_FILTER,s.LINEAR],[s.TEXTURE_WRAP_S,s.MIRRORED_REPEAT],[s.TEXTURE_WRAP_T,s.MIRRORED_REPEAT]])s.texParameteri(s.TEXTURE_2D,e,t);return t},_={ancha:g(l),alta:g(u),foto:g(d)};s.uniform1i(h.tSol,0),s.uniform1i(h.tClub,1),s.uniform1f(h.aClub,d.width/d.height);let v={corte:.5,cx:0,cy:0,dia:1,noche:1,estalla:0},y=()=>c()?{cx:0,cy:.22}:{cx:.4,cy:0};Object.assign(v,y());let b={x:.5,y:.5,sx:.5,sy:.5,f:0,fo:0},x=matchMedia(`(pointer: coarse)`).matches?1.4:1.5,S=!1,C=()=>{let e=Math.min(devicePixelRatio,x);a.width=Math.round(innerWidth*e),a.height=Math.round(innerHeight*e),s.viewport(0,0,a.width,a.height);let t=c(),n=t?u:l;s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t?_.alta:_.ancha),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,_.foto),s.uniform2f(h.res,a.width,a.height),s.uniform1f(h.vertical,+!!t),s.uniform1f(h.aSol,n.width/n.height),S||Object.assign(v,y())};C(),addEventListener(`resize`,C);let w=e=>{b.x=e.clientX/innerWidth,b.y=e.clientY/innerHeight,b.fo=1};addEventListener(`pointermove`,w,{passive:!0}),addEventListener(`pointerdown`,w,{passive:!0}),document.addEventListener(`pointerleave`,()=>{b.fo=0}),addEventListener(`pointerup`,e=>{e.pointerType!==`mouse`&&(b.fo=0)}),document.querySelectorAll(`.lado`).forEach(e=>e.addEventListener(`focus`,()=>{if(!e.matches(`:focus-visible`))return;let t=e.classList.contains(`sol`);b.x=b.y=t?.2:.8,b.fo=1}));let T=0,E=0,D=0,O=(e,t)=>{let n=Math.min(t/1e3,.1);T+=n;let r=Math.min(1,n*4);if(b.f+=(b.fo-b.f)*r,b.sx+=(b.x-b.sx)*r,b.sy+=(b.y-b.sy)*r,!S){let e=.5+(.5-(c()?b.sy:b.sx))*.32*b.f+Math.sin(T*.4)*.012;v.corte+=(e-v.corte)*Math.min(1,n*3)}s.uniform1f(h.t,T),s.uniform1f(h.corte,v.corte),s.uniform2f(h.puntero,b.sx,b.sy),s.uniform1f(h.fPuntero,S?0:b.f),s.uniform2f(h.corr,v.cx,v.cy),s.uniform1f(h.dia,v.dia),s.uniform1f(h.noche,v.noche),s.uniform1f(h.estalla,v.estalla),s.uniform1f(h.grano,.045),s.drawArrays(s.TRIANGLES,0,3),E+=n,D++,E>1.5&&(D/E<38&&x>.7&&(x*=.75,C()),E=D=0)};if(document.addEventListener(`visibilitychange`,()=>document.hidden?e.ticker.sleep():e.ticker.wake()),a.addEventListener(`webglcontextlost`,()=>{o.classList.remove(`vivo`),e.ticker.remove(O)}),document.querySelectorAll(`.lado`).forEach(t=>t.addEventListener(`click`,n=>{if(n.metaKey||n.ctrlKey||n.shiftKey||n.button||(n.preventDefault(),S))return;S=!0;let r=t.classList.contains(`sol`),i=document.querySelector(r?`.luna`:`.sol`),a=e.timeline({onComplete:()=>{location.href=t.href}});if(a.to([i,`.barra`,`.sol .txt`],{opacity:0,duration:.4},0),r){let n=c();a.to(v,{corte:1.4,cx:0,cy:0,duration:1.7,ease:`power2.inOut`},0).to(t,{right:0,bottom:0,duration:0},0);let r=t.querySelector(`.logo`),i=r.getBoundingClientRect(),o=innerHeight;e.set(r,{bottom:`auto`,top:i.top,width:i.width,transform:`none`});let s=n?i.width:innerWidth*.62,l=s*i.height/i.width;a.to(r,{width:s,top:o*.58-l*.771,duration:1.7,ease:`power2.inOut`},0)}else a.to(v,{dia:0,noche:0,duration:.5,ease:`power2.in`},0).set(v,{corte:-.5,estalla:0},.62).to(v,{noche:1.15,duration:.18,ease:`power3.out`},.72).to(v,{estalla:1,duration:.95,ease:`expo.out`},.72).to(t,{opacity:0,duration:.35},.1)})),addEventListener(`pageshow`,e=>{e.persisted&&location.reload()}),O(0,16),s.getError())throw Error(`WebGL`);o.classList.add(`vivo`),e.ticker.lagSmoothing(0),e.ticker.add(O)}export{i as iniciar};