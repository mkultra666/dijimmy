import{t as e}from"./gsap-B-kaMygS.js";import{n as t}from"./nombres-DSh4hnRg.js";var n=Object.create,r=Object.defineProperty,i=Object.getOwnPropertyDescriptor,a=Object.getOwnPropertyNames,o=Object.getPrototypeOf,s=Object.prototype.hasOwnProperty,c=(e,t,n,o)=>{if(t&&typeof t==`object`||typeof t==`function`)for(let c of a(t))!s.call(e,c)&&c!==n&&(o=i(t,c),r(e,c,{get:o&&o.get&&!o.configurable?o.get:()=>t[c],enumerable:!o||o.enumerable}));return e},l=((e,t,i)=>(i=e==null?{}:n(o(e)),c(r(i,`default`,{value:e,enumerable:!0}),e)))(((e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports))(((e,t)=>{var n;(function(r,i){typeof e==`object`&&typeof t==`object`?t.exports=i():typeof n==`function`&&n.amd?n(`butterchurn`,[],i):typeof e==`object`?e.butterchurn=i():r.butterchurn=i()})(window,function(){return(function(e){var t={};function n(r){if(t[r])return t[r].exports;var i=t[r]={i:r,l:!1,exports:{}};return e[r].call(i.exports,i,i.exports,n),i.l=!0,i.exports}return n.m=e,n.c=t,n.d=function(e,t,r){n.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},n.r=function(e){typeof Symbol<`u`&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:`Module`}),Object.defineProperty(e,"__esModule",{value:!0})},n.t=function(e,t){if(t&1&&(e=n(e)),t&8||t&4&&typeof e==`object`&&e&&e.__esModule)return e;var r=Object.create(null);if(n.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:e}),t&2&&typeof e!=`string`)for(var i in e)n.d(r,i,function(t){return e[t]}.bind(null,i));return r},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,`a`,t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p=``,n(n.s=`./src/index.js`)})({"./node_modules/ecma-proposal-math-extensions/reference-implementation/index.js":(function(e,t,n){{let e=(e,t)=>{Object.defineProperty(Math,e,{configurable:typeof t==`function`,enumerable:typeof t==`function`,writable:typeof t==`function`,value:t})};e(`DEG_PER_RAD`,Math.PI/180),e(`RAD_PER_DEG`,180/Math.PI);let t=new Float32Array(1);e(`scale`,function(e,t,n,r,i){return arguments.length===0||Number.isNaN(e)||Number.isNaN(t)||Number.isNaN(n)||Number.isNaN(r)||Number.isNaN(i)?NaN:e===1/0||e===-1/0?e:(e-t)*(i-r)/(n-t)+r}),e(`fscale`,function(e,n,r,i,a){return t[0]=Math.scale(e,n,r,i,a),t[0]}),e(`clamp`,function(e,t,n){return Math.min(n,Math.max(t,e))}),e(`radians`,function(e){return e*Math.DEG_PER_RAD}),e(`degrees`,function(e){return e*Math.RAD_PER_DEG})}}),"./src/audio/audioLevels.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});function r(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}var i=function(){function e(t){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.audio=t;var n=(this.audio.audioContext?this.audio.audioContext.sampleRate:44100)/this.audio.fftSize,r=Math.clamp(Math.round(20/n)-1,0,this.audio.numSamps-1),i=Math.clamp(Math.round(320/n)-1,0,this.audio.numSamps-1),a=Math.clamp(Math.round(2800/n)-1,0,this.audio.numSamps-1),o=Math.clamp(Math.round(11025/n)-1,0,this.audio.numSamps-1);this.starts=[r,i,a],this.stops=[i,a,o],this.val=new Float32Array(3),this.imm=new Float32Array(3),this.att=new Float32Array(3),this.avg=new Float32Array(3),this.longAvg=new Float32Array(3),this.att.fill(1),this.avg.fill(1),this.longAvg.fill(1)}return function(e,t,n){return t&&r(e.prototype,t),n&&r(e,n),e}(e,[{key:`updateAudioLevels`,value:function(t,n){if(this.audio.freqArray.length>0){var r=t;!e.isFiniteNumber(r)||r<15?r=15:r>144&&(r=144),this.imm.fill(0);for(var i=0;i<3;i++)for(var a=this.starts[i];a<this.stops[i];a++)this.imm[i]+=this.audio.freqArray[a];for(var o=0;o<3;o++){var s=void 0;s=this.imm[o]>this.avg[o]?.2:.5,s=e.adjustRateToFPS(s,30,r),this.avg[o]=this.avg[o]*s+this.imm[o]*(1-s),s=n<50?.9:.992,s=e.adjustRateToFPS(s,30,r),this.longAvg[o]=this.longAvg[o]*s+this.imm[o]*(1-s),this.longAvg[o]<.001?(this.val[o]=1,this.att[o]=1):(this.val[o]=this.imm[o]/this.longAvg[o],this.att[o]=this.avg[o]/this.longAvg[o])}}}},{key:`bass`,get:function(){return this.val[0]}},{key:`bass_att`,get:function(){return this.att[0]}},{key:`mid`,get:function(){return this.val[1]}},{key:`mid_att`,get:function(){return this.att[1]}},{key:`treb`,get:function(){return this.val[2]}},{key:`treb_att`,get:function(){return this.att[2]}}],[{key:`isFiniteNumber`,value:function(e){return Number.isFinite(e)&&!Number.isNaN(e)}},{key:`adjustRateToFPS`,value:function(e,t,n){return e**+(t/n)}}]),e}()}),"./src/audio/audioProcessor.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/audio/fft.js`),i=function(){function e(t){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.numSamps=512,this.fftSize=this.numSamps*2,this.fft=new r.default(this.fftSize,512,!0),t&&(this.audioContext=t,this.audible=t.createDelay(),this.analyser=t.createAnalyser(),this.analyser.smoothingTimeConstant=0,this.analyser.fftSize=this.fftSize,this.audible.connect(this.analyser),this.analyserL=t.createAnalyser(),this.analyserL.smoothingTimeConstant=0,this.analyserL.fftSize=this.fftSize,this.analyserR=t.createAnalyser(),this.analyserR.smoothingTimeConstant=0,this.analyserR.fftSize=this.fftSize,this.splitter=t.createChannelSplitter(2),this.audible.connect(this.splitter),this.splitter.connect(this.analyserL,0),this.splitter.connect(this.analyserR,1)),this.timeByteArray=new Uint8Array(this.fftSize),this.timeByteArrayL=new Uint8Array(this.fftSize),this.timeByteArrayR=new Uint8Array(this.fftSize),this.timeArray=new Int8Array(this.fftSize),this.timeByteArraySignedL=new Int8Array(this.fftSize),this.timeByteArraySignedR=new Int8Array(this.fftSize),this.tempTimeArrayL=new Int8Array(this.fftSize),this.tempTimeArrayR=new Int8Array(this.fftSize),this.timeArrayL=new Int8Array(this.numSamps),this.timeArrayR=new Int8Array(this.numSamps)}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`sampleAudio`,value:function(){this.analyser.getByteTimeDomainData(this.timeByteArray),this.analyserL.getByteTimeDomainData(this.timeByteArrayL),this.analyserR.getByteTimeDomainData(this.timeByteArrayR),this.processAudio()}},{key:`updateAudio`,value:function(e,t,n){this.timeByteArray.set(e),this.timeByteArrayL.set(t),this.timeByteArrayR.set(n),this.processAudio()}},{key:`processAudio`,value:function(){for(var e=0,t=0,n=0;e<this.fftSize;e++)this.timeArray[e]=this.timeByteArray[e]-128,this.timeByteArraySignedL[e]=this.timeByteArrayL[e]-128,this.timeByteArraySignedR[e]=this.timeByteArrayR[e]-128,this.tempTimeArrayL[e]=.5*(this.timeByteArraySignedL[e]+this.timeByteArraySignedL[n]),this.tempTimeArrayR[e]=.5*(this.timeByteArraySignedR[e]+this.timeByteArraySignedR[n]),e%2==0&&(this.timeArrayL[t]=this.tempTimeArrayL[e],this.timeArrayR[t]=this.tempTimeArrayR[e],t+=1),n=e;this.freqArray=this.fft.timeToFrequencyDomain(this.timeArray),this.freqArrayL=this.fft.timeToFrequencyDomain(this.timeByteArraySignedL),this.freqArrayR=this.fft.timeToFrequencyDomain(this.timeByteArraySignedR)}},{key:`connectAudio`,value:function(e){e.connect(this.audible)}},{key:`disconnectAudio`,value:function(e){e.disconnect(this.audible)}}]),e}()}),"./src/audio/fft.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return r});var r=function(){function e(t,n){var r=arguments.length>2&&arguments[2]!==void 0&&arguments[2];(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.samplesIn=t,this.samplesOut=n,this.equalize=r,this.NFREQ=n*2,this.equalize&&this.initEqualizeTable(),this.initBitRevTable(),this.initCosSinTable()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`initEqualizeTable`,value:function(){this.equalizeArr=new Float32Array(this.samplesOut);for(var e=1/this.samplesOut,t=0;t<this.samplesOut;t++)this.equalizeArr[t]=-.02*Math.log((this.samplesOut-t)*e)}},{key:`initBitRevTable`,value:function(){this.bitrevtable=new Uint16Array(this.NFREQ);for(var e=0;e<this.NFREQ;e++)this.bitrevtable[e]=e;for(var t=0,n=0;n<this.NFREQ;n++){if(t>n){var r=this.bitrevtable[n];this.bitrevtable[n]=this.bitrevtable[t],this.bitrevtable[t]=r}for(var i=this.NFREQ>>1;i>=1&&t>=i;)t-=i,i>>=1;t+=i}}},{key:`initCosSinTable`,value:function(){for(var e=2,t=0;e<=this.NFREQ;)t+=1,e<<=1;this.cossintable=[new Float32Array(t),new Float32Array(t)],e=2;for(var n=0;e<=this.NFREQ;){var r=-2*Math.PI/e;this.cossintable[0][n]=Math.cos(r),this.cossintable[1][n]=Math.sin(r),n+=1,e<<=1}}},{key:`timeToFrequencyDomain`,value:function(e){for(var t=new Float32Array(this.NFREQ),n=new Float32Array(this.NFREQ),r=0;r<this.NFREQ;r++){var i=this.bitrevtable[r];i<this.samplesIn?t[r]=e[i]:t[r]=0,n[r]=0}for(var a=2,o=0;a<=this.NFREQ;){for(var s=this.cossintable[0][o],c=this.cossintable[1][o],l=1,u=0,d=a>>1,f=0;f<d;f++){for(var p=f;p<this.NFREQ;p+=a){var m=p+d,h=l*t[m]-u*n[m],g=l*n[m]+u*t[m];t[m]=t[p]-h,n[m]=n[p]-g,t[p]+=h,n[p]+=g}var _=l;l=_*s-u*c,u=u*s+_*c}a<<=1,o+=1}var v=new Float32Array(this.samplesOut);if(this.equalize)for(var y=0;y<this.samplesOut;y++)v[y]=this.equalizeArr[y]*Math.sqrt(t[y]*t[y]+n[y]*n[y]);else for(var b=0;b<this.samplesOut;b++)v[b]=Math.sqrt(t[b]*t[b]+n[b]*n[b]);return v}}]),e}()}),"./src/blankPreset.js":(function(e,t,n){var r=(function(){"use strict;";return{baseVals:{gammaadj:1.25,wave_g:.5,mv_x:12,warpscale:1,brighten:0,mv_y:9,wave_scale:1,echo_alpha:0,additivewave:0,sx:1,sy:1,warp:.01,red_blue:0,wave_mode:0,wave_brighten:0,wrap:0,zoomexp:1,fshader:0,wave_r:.5,echo_zoom:1,wave_smoothing:.75,warpanimspeed:1,wave_dots:0,wave_x:.5,wave_y:.5,zoom:1,solarize:0,modwavealphabyvolume:0,dx:0,cx:.5,dy:0,darken_center:0,cy:.5,invert:0,bmotionvectorson:0,rot:0,modwavealphaend:.95,wave_mystery:-.2,decay:.9,wave_a:1,wave_b:.5,rating:5,modwavealphastart:.75,darken:0,echo_orient:0,ib_r:.5,ib_g:.5,ib_b:.5,ib_a:0,ib_size:0,ob_r:.5,ob_g:.5,ob_b:.5,ob_a:0,ob_size:0,mv_dx:0,mv_dy:0,mv_a:0,mv_r:.5,mv_g:.5,mv_b:.5,mv_l:0},init_eqs:function(){return{}},frame_eqs:function(e){return e.rkeys=[`warp`],e.zoom=1.01+.02*e.treb_att,e.warp=.15+.25*e.bass_att,e},pixel_eqs:function(e){return e.warp+=e.rad*.15,e},waves:[{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(e){return e.rkeys=[],e},frame_eqs:function(e){return e},point_eqs:``},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(e){return e.rkeys=[],e},frame_eqs:function(e){return e},point_eqs:``},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(e){return e.rkeys=[],e},frame_eqs:function(e){return e},point_eqs:``},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(e){return e.rkeys=[],e},frame_eqs:function(e){return e},point_eqs:``}],shapes:[{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(e){return e.rkeys=[],e},frame_eqs:function(e){return e}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(e){return e.rkeys=[],e},frame_eqs:function(e){return e}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(e){return e.rkeys=[],e},frame_eqs:function(e){return e}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(e){return e.rkeys=[],e},frame_eqs:function(e){return e}}],warp:`shader_body {
ret = texture2D(sampler_main, uv).rgb;
ret -= 0.004;
}
`,comp:`shader_body {
ret = texture2D(sampler_main, uv).rgb;
ret *= hue_shader;
}
`}}).apply(t,[]);r!==void 0&&(e.exports=r)}),"./src/equations/presetEquationRunner.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/utils.js`),i=function(){function e(t,n,i){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.preset=t,this.texsizeX=i.texsizeX,this.texsizeY=i.texsizeY,this.mesh_width=i.mesh_width,this.mesh_height=i.mesh_height,this.aspectx=i.aspectx,this.aspecty=i.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.qs=r.default.range(1,33).map(function(e){return`q${e}`}),this.ts=r.default.range(1,9).map(function(e){return`t${e}`}),this.regs=r.default.range(100).map(function(e){return e<10?`reg0${e}`:`reg${e}`}),this.initializeEquations(n)}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`initializeEquations`,value:function(e){this.runVertEQs=this.preset.pixel_eqs!==``,this.mdVSQInit=null,this.mdVSRegs=null,this.mdVSFrame=null,this.mdVSUserKeys=null,this.mdVSFrameMap=null,this.mdVSShapes=null,this.mdVSUserKeysShapes=null,this.mdVSFrameMapShapes=null,this.mdVSWaves=null,this.mdVSUserKeysWaves=null,this.mdVSFrameMapWaves=null,this.mdVSQAfterFrame=null,this.gmegabuf=Array(1048576).fill(0);var t={frame:e.frame,time:e.time,fps:e.fps,bass:e.bass,bass_att:e.bass_att,mid:e.mid,mid_att:e.mid_att,treb:e.treb,treb_att:e.treb_att,meshx:this.mesh_width,meshy:this.mesh_height,aspectx:this.invAspectx,aspecty:this.invAspecty,pixelsx:this.texsizeX,pixelsy:this.texsizeY,gmegabuf:this.gmegabuf};this.mdVS=Object.assign({},this.preset.baseVals,t),this.mdVS.megabuf=Array(1048576).fill(0),this.mdVS.rand_start=new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()]),this.mdVS.rand_preset=new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()]);var n=this.qs.concat(this.regs,Object.keys(this.mdVS)),i=this.preset.init_eqs(r.default.cloneVars(this.mdVS));this.mdVSQInit=r.default.pick(i,this.qs),this.mdVSRegs=r.default.pick(i,this.regs);var a=r.default.pick(i,Object.keys(r.default.omit(i,n)));if(a.megabuf=i.megabuf,a.gmegabuf=i.gmegabuf,this.mdVSFrame=this.preset.frame_eqs(Object.assign({},this.mdVS,this.mdVSQInit,this.mdVSRegs,a)),this.mdVSUserKeys=Object.keys(r.default.omit(this.mdVSFrame,n)),this.mdVSFrameMap=r.default.pick(this.mdVSFrame,this.mdVSUserKeys),this.mdVSQAfterFrame=r.default.pick(this.mdVSFrame,this.qs),this.mdVSRegs=r.default.pick(this.mdVSFrame,this.regs),this.mdVSWaves=[],this.mdVSTWaveInits=[],this.mdVSUserKeysWaves=[],this.mdVSFrameMapWaves=[],this.preset.waves&&this.preset.waves.length>0)for(var o=0;o<this.preset.waves.length;o++){var s=this.preset.waves[o],c=s.baseVals;if(c.enabled!==0){var l=Object.assign({},c,t),u=this.qs.concat(this.ts,this.regs,Object.keys(l));Object.assign(l,this.mdVSQAfterFrame,this.mdVSRegs),l.megabuf=Array(1048576).fill(0),s.init_eqs&&(l=s.init_eqs(l),this.mdVSRegs=r.default.pick(l,this.regs),Object.assign(l,c)),this.mdVSWaves.push(l),this.mdVSTWaveInits.push(r.default.pick(l,this.ts)),this.mdVSUserKeysWaves.push(Object.keys(r.default.omit(l,u))),this.mdVSFrameMapWaves.push(r.default.pick(l,this.mdVSUserKeysWaves[o]))}else this.mdVSWaves.push({}),this.mdVSTWaveInits.push({}),this.mdVSUserKeysWaves.push([]),this.mdVSFrameMapWaves.push({})}if(this.mdVSShapes=[],this.mdVSTShapeInits=[],this.mdVSUserKeysShapes=[],this.mdVSFrameMapShapes=[],this.preset.shapes&&this.preset.shapes.length>0)for(var d=0;d<this.preset.shapes.length;d++){var f=this.preset.shapes[d],p=f.baseVals;if(p.enabled!==0){var m=Object.assign({},p,t),h=this.qs.concat(this.ts,this.regs,Object.keys(m));Object.assign(m,this.mdVSQAfterFrame,this.mdVSRegs),m.megabuf=Array(1048576).fill(0),f.init_eqs&&(m=f.init_eqs(m),this.mdVSRegs=r.default.pick(m,this.regs),Object.assign(m,p)),this.mdVSShapes.push(m),this.mdVSTShapeInits.push(r.default.pick(m,this.ts)),this.mdVSUserKeysShapes.push(Object.keys(r.default.omit(m,h))),this.mdVSFrameMapShapes.push(r.default.pick(m,this.mdVSUserKeysShapes[d]))}else this.mdVSShapes.push({}),this.mdVSTShapeInits.push({}),this.mdVSUserKeysShapes.push([]),this.mdVSFrameMapShapes.push({})}}},{key:`updatePreset`,value:function(e,t){this.preset=e,this.initializeEquations(t)}},{key:`updateGlobals`,value:function(e){this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.mesh_width=e.mesh_width,this.mesh_height=e.mesh_height,this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:`runFrameEquations`,value:function(e){this.mdVSFrame=Object.assign({},this.mdVS,this.mdVSQInit,this.mdVSFrameMap,e),this.mdVSFrame=this.preset.frame_eqs(this.mdVSFrame),this.mdVSFrameMap=r.default.pick(this.mdVSFrame,this.mdVSUserKeys),this.mdVSQAfterFrame=r.default.pick(this.mdVSFrame,this.qs)}}]),e}()}),"./src/image/imageTextures.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return r});var r=function(){function e(t){var n=this;(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.anisoExt=this.gl.getExtension(`EXT_texture_filter_anisotropic`)||this.gl.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||this.gl.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`),this.samplers={},this.clouds2Image=new Image,this.clouds2Image.onload=function(){n.samplers.clouds2=n.gl.createTexture(),n.bindTexture(n.samplers.clouds2,n.clouds2Image,128,128)},this.clouds2Image.src=`data:image/jpeg;base64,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`,this.emptyImage=new Image,this.emptyImage.onload=function(){n.samplers.empty=n.gl.createTexture(),n.bindTexture(n.samplers.empty,n.emptyImage,1,1)},this.emptyImage.src=`data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=`}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`bindTexture`,value:function(e,t,n,r){if(this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,n,r,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var i=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,i)}}},{key:`loadExtraImages`,value:function(e){var t=this;Object.keys(e).forEach(function(n){var r=e[n],i=r.data,a=r.width,o=r.height;if(!t.samplers[n]){var s=new Image;s.onload=function(){t.samplers[n]=t.gl.createTexture(),t.bindTexture(t.samplers[n],s,a,o)},s.src=i}})}},{key:`getTexture`,value:function(e){return this.samplers[e]||this.samplers.clouds2}}]),e}()}),"./src/index.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i}),n(`./node_modules/ecma-proposal-math-extensions/reference-implementation/index.js`),n(`./src/presetBase.js`);var r=n(`./src/visualizer.js`),i=function(){function e(){if(!(this instanceof e))throw TypeError(`Cannot call a class as a function`)}return function(e,t,n){return n&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e,n),e}(e,null,[{key:`createVisualizer`,value:function(e,t,n){return new r.default(e,t,n)}}]),e}()}),"./src/noise/noise.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});function r(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}var i=function(){function e(t){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.anisoExt=this.gl.getExtension(`EXT_texture_filter_anisotropic`)||this.gl.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||this.gl.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`),this.noiseTexLQ=this.gl.createTexture(),this.noiseTexLQLite=this.gl.createTexture(),this.noiseTexMQ=this.gl.createTexture(),this.noiseTexHQ=this.gl.createTexture(),this.noiseTexVolLQ=this.gl.createTexture(),this.noiseTexVolHQ=this.gl.createTexture(),this.nTexArrLQ=e.createNoiseTex(256,1),this.nTexArrLQLite=e.createNoiseTex(32,1),this.nTexArrMQ=e.createNoiseTex(256,4),this.nTexArrHQ=e.createNoiseTex(256,8),this.nTexArrVolLQ=e.createNoiseVolTex(32,1),this.nTexArrVolHQ=e.createNoiseVolTex(32,4),this.bindTexture(this.noiseTexLQ,this.nTexArrLQ,256,256),this.bindTexture(this.noiseTexLQLite,this.nTexArrLQLite,32,32),this.bindTexture(this.noiseTexMQ,this.nTexArrMQ,256,256),this.bindTexture(this.noiseTexHQ,this.nTexArrHQ,256,256),this.bindTexture3D(this.noiseTexVolLQ,this.nTexArrVolLQ,32,32,32),this.bindTexture3D(this.noiseTexVolHQ,this.nTexArrVolHQ,32,32,32),this.noiseTexPointLQ=this.gl.createSampler(),t.samplerParameteri(this.noiseTexPointLQ,t.TEXTURE_MIN_FILTER,t.NEAREST_MIPMAP_NEAREST),t.samplerParameteri(this.noiseTexPointLQ,t.TEXTURE_MAG_FILTER,t.NEAREST),t.samplerParameteri(this.noiseTexPointLQ,t.TEXTURE_WRAP_S,t.REPEAT),t.samplerParameteri(this.noiseTexPointLQ,t.TEXTURE_WRAP_T,t.REPEAT)}return function(e,t,n){return t&&r(e.prototype,t),n&&r(e,n),e}(e,[{key:`bindTexture`,value:function(e,t,n,r){if(this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,n,r,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var i=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,i)}}},{key:`bindTexture3D`,value:function(e,t,n,r,i){if(this.gl.bindTexture(this.gl.TEXTURE_3D,e),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage3D(this.gl.TEXTURE_3D,0,this.gl.RGBA,n,r,i,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,t),this.gl.generateMipmap(this.gl.TEXTURE_3D),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_R,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var a=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_3D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,a)}}}],[{key:`fCubicInterpolate`,value:function(e,t,n,r,i){var a=i*i,o=i*a,s=r-n-e+t,c=e-t-s,l=n-e;return s*o+c*a+l*i+t}},{key:`dwCubicInterpolate`,value:function(t,n,r,i,a){for(var o=[],s=0;s<4;s++){var c=e.fCubicInterpolate(t[s]/255,n[s]/255,r[s]/255,i[s]/255,a);c=Math.clamp(c,0,1),o[s]=c*255}return o}},{key:`createNoiseVolTex`,value:function(t,n){for(var r=t*t*t,i=new Uint8Array(r*4),a=n>1?216:256,o=a*.5,s=0;s<r;s++)i[s*4+0]=Math.floor(Math.random()*a+o),i[s*4+1]=Math.floor(Math.random()*a+o),i[s*4+2]=Math.floor(Math.random()*a+o),i[s*4+3]=Math.floor(Math.random()*a+o);var c=t*t;if(n>1){for(var l=0;l<t;l+=n)for(var u=0;u<t;u+=n)for(var d=0;d<t;d++)if(d%n!==0){for(var f=Math.floor(d/n)*n+t,p=l*c+u*t,m=[],h=[],g=[],_=[],v=0;v<4;v++)m[v]=i[p*4+(f-n)%t*4+v],h[v]=i[p*4+f%t*4+v],g[v]=i[p*4+(f+n)%t*4+v],_[v]=i[p*4+(f+n*2)%t*4+v];for(var y=d%n/n,b=e.dwCubicInterpolate(m,h,g,_,y),x=0;x<4;x++){var S=d*4+x;i[l*c*4+u*t*4+S]=b[x]}}for(var C=0;C<t;C+=n)for(var w=0;w<t;w++)for(var T=0;T<t;T++)if(T%n!==0){for(var E=Math.floor(T/n)*n+t,D=C*c,O=[],k=[],A=[],j=[],M=0;M<4;M++){var N=w*4+D*4+M;O[M]=i[(E-n)%t*t*4+N],k[M]=i[E%t*t*4+N],A[M]=i[(E+n)%t*t*4+N],j[M]=i[(E+n*2)%t*t*4+N]}for(var ee=T%n/n,P=e.dwCubicInterpolate(O,k,A,j,ee),F=0;F<4;F++){var I=w*4+D*4+F;i[T*t*4+I]=P[F]}}for(var L=0;L<t;L++)for(var R=0;R<t;R++)for(var z=0;z<t;z++)if(z%n!==0){for(var te=R*t,ne=Math.floor(z/n)*n+t,B=[],V=[],H=[],re=[],U=0;U<4;U++){var W=L*4+te*4+U;B[U]=i[(ne-n)%t*c*4+W],V[U]=i[ne%t*c*4+W],H[U]=i[(ne+n)%t*c*4+W],re[U]=i[(ne+n*2)%t*c*4+W]}for(var G=R%n/n,K=e.dwCubicInterpolate(B,V,H,re,G),q=0;q<4;q++){var ie=L*4+te*4+q;i[z*c*4+ie]=K[q]}}}return i}},{key:`createNoiseTex`,value:function(t,n){for(var r=t*t,i=new Uint8Array(r*4),a=n>1?216:256,o=a*.5,s=0;s<r;s++)i[s*4+0]=Math.floor(Math.random()*a+o),i[s*4+1]=Math.floor(Math.random()*a+o),i[s*4+2]=Math.floor(Math.random()*a+o),i[s*4+3]=Math.floor(Math.random()*a+o);if(n>1){for(var c=0;c<t;c+=n)for(var l=0;l<t;l++)if(l%n!==0){for(var u=Math.floor(l/n)*n+t,d=c*t,f=[],p=[],m=[],h=[],g=0;g<4;g++)f[g]=i[d*4+(u-n)%t*4+g],p[g]=i[d*4+u%t*4+g],m[g]=i[d*4+(u+n)%t*4+g],h[g]=i[d*4+(u+n*2)%t*4+g];for(var _=l%n/n,v=e.dwCubicInterpolate(f,p,m,h,_),y=0;y<4;y++)i[c*t*4+l*4+y]=v[y]}for(var b=0;b<t;b++)for(var x=0;x<t;x++)if(x%n!==0){for(var S=Math.floor(x/n)*n+t,C=[],w=[],T=[],E=[],D=0;D<4;D++)C[D]=i[(S-n)%t*t*4+b*4+D],w[D]=i[S%t*t*4+b*4+D],T[D]=i[(S+n)%t*t*4+b*4+D],E[D]=i[(S+n*2)%t*t*4+b*4+D];for(var O=x%n/n,k=e.dwCubicInterpolate(C,w,T,E,O),A=0;A<4;A++)i[x*t*4+b*4+A]=k[A]}}return i}}]),e}()}),"./src/presetBase.js":(function(e,t){var n=1e-5;window.sqr=function(e){return e*e},window.sqrt=function(e){return Math.sqrt(Math.abs(e))},window.log10=function(e){return Math.log(e)*Math.LOG10E},window.sign=function(e){return e>0?1:e<0?-1:0},window.rand=function(e){var t=Math.floor(e);return t<1?Math.random():Math.random()*t},window.randint=function(e){return Math.floor(rand(e))},window.bnot=function(e){return+(Math.abs(e)<n)},window.pow=function(e,t){var n=e**+t;return isFinite(n)&&!isNaN(n)?n:0},window.div=function(e,t){return t===0?0:e/t},window.mod=function(e,t){return t===0?0:Math.floor(e)%Math.floor(t)},window.bitor=function(e,t){return Math.floor(e)|Math.floor(t)},window.bitand=function(e,t){return Math.floor(e)&Math.floor(t)},window.sigmoid=function(e,t){var r=1+Math.exp(-e*t);return Math.abs(r)>n?1/r:0},window.bor=function(e,t){return+(Math.abs(e)>n||Math.abs(t)>n)},window.band=function(e,t){return+(Math.abs(e)>n&&Math.abs(t)>n)},window.equal=function(e,t){return+(Math.abs(e-t)<n)},window.above=function(e,t){return+(e>t)},window.below=function(e,t){return+(e<t)},window.ifcond=function(e,t,r){return Math.abs(e)>n?t:r},window.memcpy=function(e,t,n,r){var i=t,a=n,o=r;return a<0&&(o+=a,i-=a,a=0),i<0&&(o+=i,a-=i,i=0),o>0&&e.copyWithin(i,a,o),t}}),"./src/rendering/blendPattern.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});function r(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}var i=function(){function e(t){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.mesh_width=t.mesh_width,this.mesh_height=t.mesh_height,this.aspectx=t.aspectx,this.aspecty=t.aspecty,this.vertInfoA=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)),this.vertInfoC=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)),this.createBlendPattern()}return function(e,t,n){return t&&r(e.prototype,t),n&&r(e,n),e}(e,[{key:`updateGlobals`,value:function(t){var n=this.mesh_width,r=this.mesh_height;this.mesh_width=t.mesh_width,this.mesh_height=t.mesh_height,this.aspectx=t.aspectx,this.aspecty=t.aspecty,(this.mesh_width!==n||this.mesh_height!==r)&&(this.vertInfoA=e.resizeMatrixValues(this.vertInfoA,n,r,this.mesh_width,this.mesh_height),this.vertInfoC=e.resizeMatrixValues(this.vertInfoC,n,r,this.mesh_width,this.mesh_height))}},{key:`genPlasma`,value:function(e,t,n,r,i){var a=Math.floor((e+t)/2),o=Math.floor((n+r)/2),s=this.vertInfoC[n*(this.mesh_width+1)+e],c=this.vertInfoC[n*(this.mesh_width+1)+t],l=this.vertInfoC[r*(this.mesh_width+1)+e],u=this.vertInfoC[r*(this.mesh_width+1)+t];r-n>=2&&(e===0&&(this.vertInfoC[o*(this.mesh_width+1)+e]=.5*(s+l)+(Math.random()*2-1)*i*this.aspecty),this.vertInfoC[o*(this.mesh_width+1)+t]=.5*(c+u)+(Math.random()*2-1)*i*this.aspecty),t-e>=2&&(n===0&&(this.vertInfoC[n*(this.mesh_width+1)+a]=.5*(s+c)+(Math.random()*2-1)*i*this.aspectx),this.vertInfoC[r*(this.mesh_width+1)+a]=.5*(l+u)+(Math.random()*2-1)*i*this.aspectx),r-n>=2&&t-e>=2&&(s=this.vertInfoC[o*(this.mesh_width+1)+e],c=this.vertInfoC[o*(this.mesh_width+1)+t],l=this.vertInfoC[n*(this.mesh_width+1)+a],u=this.vertInfoC[r*(this.mesh_width+1)+a],this.vertInfoC[o*(this.mesh_width+1)+a]=.25*(l+u+s+c)+(Math.random()*2-1)*i,this.genPlasma(e,a,n,o,i*.5),this.genPlasma(a,t,n,o,i*.5),this.genPlasma(e,a,o,r,i*.5),this.genPlasma(a,t,o,r,i*.5))}},{key:`createBlendPattern`,value:function(){var e=1+Math.floor(Math.random()*3);if(e===0)for(var t=0,n=0;n<=this.mesh_height;n++)for(var r=0;r<=this.mesh_width;r++)this.vertInfoA[t]=1,this.vertInfoC[t]=0,t+=1;else if(e===1)for(var i=Math.random()*6.28,a=Math.cos(i),o=Math.sin(i),s=.1+.2*Math.random(),c=1/s,l=0,u=0;u<=this.mesh_height;u++)for(var d=u/this.mesh_height*this.aspecty,f=0;f<=this.mesh_width;f++){var p=(f/this.mesh_width*this.aspectx-.5)*a+(d-.5)*o+.5;p=(p-.5)/Math.sqrt(2)+.5,this.vertInfoA[l]=c*(1+s),this.vertInfoC[l]=-c+c*p,l+=1}else if(e===2){var m=.12+.13*Math.random(),h=1/m;this.vertInfoC[0]=Math.random(),this.vertInfoC[this.mesh_width]=Math.random(),this.vertInfoC[this.mesh_height*(this.mesh_width+1)]=Math.random(),this.vertInfoC[this.mesh_height*(this.mesh_width+1)+this.mesh_width]=Math.random(),this.genPlasma(0,this.mesh_width,0,this.mesh_height,.25);for(var g=this.vertInfoC[0],_=this.vertInfoC[0],v=0,y=0;y<=this.mesh_height;y++)for(var b=0;b<=this.mesh_width;b++)g>this.vertInfoC[v]&&(g=this.vertInfoC[v]),_<this.vertInfoC[v]&&(_=this.vertInfoC[v]),v+=1;var x=1/(_-g);v=0;for(var S=0;S<=this.mesh_height;S++)for(var C=0;C<=this.mesh_width;C++){var w=(this.vertInfoC[v]-g)*x;this.vertInfoA[v]=h*(1+m),this.vertInfoC[v]=-h+h*w,v+=1}}else if(e===3)for(var T=.02+.14*Math.random()+.34*Math.random(),E=1/T,D=Math.floor(Math.random()*2)*2-1,O=0,k=0;k<=this.mesh_height;k++)for(var A=(k/this.mesh_height-.5)*this.aspecty,j=0;j<=this.mesh_width;j++){var M=(j/this.mesh_width-.5)*this.aspectx,N=Math.sqrt(M*M+A*A)*1.41421;D===-1&&(N=1-N),this.vertInfoA[O]=E*(1+T),this.vertInfoC[O]=-E+E*N,O+=1}}}],[{key:`resizeMatrixValues`,value:function(e,t,n,r,i){for(var a=new Float32Array((r+1)*(i+1)),o=0,s=0;s<i+1;s++)for(var c=0;c<r+1;c++){var l=c/i,u=s/r;l*=t+1,u*=n+1,l=Math.clamp(l,0,t-1),u=Math.clamp(u,0,n-1);var d=Math.floor(l),f=Math.floor(u),p=l-d,m=u-f,h=e[f*(t+1)+d],g=e[f*(t+1)+(d+1)],_=e[(f+1)*(t+1)+d],v=e[(f+1)*(t+1)+(d+1)];a[o]=h*(1-p)*(1-m)+g*p*(1-m)+_*(1-p)*m+v*p*m,o+=1}return a}}]),e}()}),"./src/rendering/motionVectors/motionVectors.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t,n){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.maxX=64,this.maxY=48,this.positions=new Float32Array(this.maxX*this.maxY*2*3),this.texsizeX=n.texsizeX,this.texsizeY=n.texsizeY,this.mesh_width=n.mesh_width,this.mesh_height=n.mesh_height,this.positionVertexBuf=this.gl.createBuffer(),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`updateGlobals`,value:function(e){this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.mesh_width=e.mesh_width,this.mesh_height=e.mesh_height}},{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      in vec3 aPos;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 1.0);
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      out vec4 fragColor;
                                      uniform vec4 u_color;
                                      void main(void) {
                                        fragColor = u_color;
                                      }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,`u_color`)}},{key:`getMotionDir`,value:function(e,t,n){var r=Math.floor(n*this.mesh_height),i=n*this.mesh_height-r,a=Math.floor(t*this.mesh_width),o=t*this.mesh_width-a,s=a+1,c=r+1,l=this.mesh_width+1,u=e[(r*l+a)*2+0]*(1-o)*(1-i),d=e[(r*l+a)*2+1]*(1-o)*(1-i);return u+=e[(r*l+s)*2+0]*o*(1-i),d+=e[(r*l+s)*2+1]*o*(1-i),u+=e[(c*l+a)*2+0]*(1-o)*i,d+=e[(c*l+a)*2+1]*(1-o)*i,u+=e[(c*l+s)*2+0]*o*i,d+=e[(c*l+s)*2+1]*o*i,[u,1-d]}},{key:`generateMotionVectors`,value:function(e,t){var n=e.mv_a,r=Math.floor(e.mv_x),i=Math.floor(e.mv_y);if(n>.001&&r>0&&i>0){var a=e.mv_x-r,o=e.mv_y-i;r>this.maxX&&(r=this.maxX,a=0),i>this.maxY&&(i=this.maxY,o=0);var s=e.mv_dx,c=e.mv_dy,l=e.mv_l,u=1/this.texsizeX;this.numVecVerts=0;for(var d=0;d<i;d++){var f=(d+.25)/(i+o+.25-1);if((f-=c)>1e-4&&f<.9999)for(var p=0;p<r;p++){var m=(p+.25)/(r+a+.25-1);if((m+=s)>1e-4&&m<.9999){var h=this.getMotionDir(t,m,f),g=h[0],_=h[1],v=g-m,y=_-f;v*=l,y*=l;var b=Math.sqrt(v*v+y*y);b<u&&b>1e-8?(b=u/b,v*=b,y*=b):(v=u,v=u),g=m+v,_=f+y;var x=2*m-1,S=2*f-1,C=2*g-1,w=2*_-1;this.positions[this.numVecVerts*3+0]=x,this.positions[this.numVecVerts*3+1]=S,this.positions[this.numVecVerts*3+2]=0,this.positions[(this.numVecVerts+1)*3+0]=C,this.positions[(this.numVecVerts+1)*3+1]=w,this.positions[(this.numVecVerts+1)*3+2]=0,this.numVecVerts+=2}}}if(this.numVecVerts>0)return this.color=[e.mv_r,e.mv_g,e.mv_b,n],!0}return!1}},{key:`drawMotionVectors`,value:function(e,t){this.generateMotionVectors(e,t)&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,this.color),this.gl.lineWidth(1),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.LINES,0,this.numVecVerts))}}]),e}()}),"./src/rendering/renderer.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return w});var r=n(`./src/audio/audioLevels.js`),i=n(`./src/blankPreset.js`),a=n.n(i),o=n(`./src/equations/presetEquationRunner.js`),s=n(`./src/rendering/waves/basicWaveform.js`),c=n(`./src/rendering/waves/customWaveform.js`),l=n(`./src/rendering/shapes/customShape.js`),u=n(`./src/rendering/sprites/border.js`),d=n(`./src/rendering/sprites/darkenCenter.js`),f=n(`./src/rendering/motionVectors/motionVectors.js`),p=n(`./src/rendering/shaders/warp.js`),m=n(`./src/rendering/shaders/comp.js`),h=n(`./src/rendering/shaders/output.js`),g=n(`./src/rendering/shaders/resample.js`),_=n(`./src/rendering/shaders/blur/blur.js`),v=n(`./src/noise/noise.js`),y=n(`./src/image/imageTextures.js`),b=n(`./src/rendering/text/titleText.js`),x=n(`./src/rendering/blendPattern.js`),S=n(`./src/utils.js`);function C(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}var w=function(){function e(t,n,i){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.audio=n,this.frameNum=0,this.fps=30,this.time=0,this.presetTime=0,this.lastTime=performance.now(),this.timeHist=[0],this.timeHistMax=120,this.blending=!1,this.blendStartTime=0,this.blendProgress=0,this.blendDuration=0,this.width=i.width||1200,this.height=i.height||900,this.mesh_width=i.meshWidth||48,this.mesh_height=i.meshHeight||36,this.pixelRatio=i.pixelRatio||window.devicePixelRatio||1,this.textureRatio=i.textureRatio||1,this.outputFXAA=i.outputFXAA||!1,this.texsizeX=this.width*this.pixelRatio*this.textureRatio,this.texsizeY=this.height*this.pixelRatio*this.textureRatio,this.aspectx=this.texsizeY>this.texsizeX?this.texsizeX/this.texsizeY:1,this.aspecty=this.texsizeX>this.texsizeY?this.texsizeY/this.texsizeX:1,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.qs=S.default.range(1,33).map(function(e){return`q${e}`}),this.ts=S.default.range(1,9).map(function(e){return`t${e}`}),this.regs=S.default.range(0,100).map(function(e){return e<10?`reg0${e}`:`reg${e}`}),this.blurRatios=[[.5,.25],[.125,.125],[.0625,.0625]],this.audioLevels=new r.default(this.audio),this.prevFrameBuffer=this.gl.createFramebuffer(),this.targetFrameBuffer=this.gl.createFramebuffer(),this.prevTexture=this.gl.createTexture(),this.targetTexture=this.gl.createTexture(),this.compFrameBuffer=this.gl.createFramebuffer(),this.compTexture=this.gl.createTexture(),this.anisoExt=this.gl.getExtension(`EXT_texture_filter_anisotropic`)||this.gl.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||this.gl.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`),this.bindFrameBufferTexture(this.prevFrameBuffer,this.prevTexture),this.bindFrameBufferTexture(this.targetFrameBuffer,this.targetTexture),this.bindFrameBufferTexture(this.compFrameBuffer,this.compTexture);var C={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.noise=new v.default(t),this.image=new y.default(t),this.warpShader=new p.default(t,this.noise,this.image,C),this.compShader=new m.default(t,this.noise,this.image,C),this.outputShader=new h.default(t,C),this.prevWarpShader=new p.default(t,this.noise,this.image,C),this.prevCompShader=new m.default(t,this.noise,this.image,C),this.numBlurPasses=0,this.blurShader1=new _.default(0,this.blurRatios,t,C),this.blurShader2=new _.default(1,this.blurRatios,t,C),this.blurShader3=new _.default(2,this.blurRatios,t,C),this.blurTexture1=this.blurShader1.blurVerticalTexture,this.blurTexture2=this.blurShader2.blurVerticalTexture,this.blurTexture3=this.blurShader3.blurVerticalTexture,this.basicWaveform=new s.default(t,C),this.customWaveforms=S.default.range(4).map(function(e){return new c.default(e,t,C)}),this.customShapes=S.default.range(4).map(function(e){return new l.default(e,t,C)}),this.prevCustomWaveforms=S.default.range(4).map(function(e){return new c.default(e,t,C)}),this.prevCustomShapes=S.default.range(4).map(function(e){return new l.default(e,t,C)}),this.darkenCenter=new d.default(t,C),this.innerBorder=new u.default(t,C),this.outerBorder=new u.default(t,C),this.motionVectors=new f.default(t,C),this.titleText=new b.default(t,C),this.blendPattern=new x.default(C),this.resampleShader=new g.default(t),this.supertext={startTime:-1},this.warpUVs=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*2),this.warpColor=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*4),this.gl.clearColor(0,0,0,1),this.blankPreset=a.a;var w={frame:0,time:0,fps:45,bass:1,bass_att:1,mid:1,mid_att:1,treb:1,treb_att:1};this.preset=a.a,this.prevPreset=this.preset,this.presetEquationRunner=new o.default(this.preset,w,C),this.prevPresetEquationRunner=new o.default(this.prevPreset,w,C),this.regVars=this.presetEquationRunner.mdVSRegs}return function(e,t,n){return t&&C(e.prototype,t),n&&C(e,n),e}(e,[{key:`loadPreset`,value:function(t,n){this.blendPattern.createBlendPattern(),this.blending=!0,this.blendStartTime=this.time,this.blendDuration=n,this.blendProgress=0,this.prevPresetEquationRunner=this.presetEquationRunner,this.prevPreset=this.preset,this.preset=t,this.preset.baseVals.old_wave_mode=this.prevPreset.baseVals.wave_mode,this.presetTime=this.time;var r={frame:this.frameNum,time:this.time,fps:this.fps,bass:this.audioLevels.bass,bass_att:this.audioLevels.bass_att,mid:this.audioLevels.mid,mid_att:this.audioLevels.mid_att,treb:this.audioLevels.treb,treb_att:this.audioLevels.treb_att},i={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.presetEquationRunner=new o.default(this.preset,r,i),this.regVars=this.presetEquationRunner.mdVSRegs;var a=this.prevWarpShader;this.prevWarpShader=this.warpShader,this.warpShader=a;var s=this.prevCompShader;this.prevCompShader=this.compShader,this.compShader=s;var c=this.preset.warp.trim(),l=this.preset.comp.trim();this.warpShader.updateShader(c),this.compShader.updateShader(l),this.numBlurPasses=c.length===0?0:e.getHighestBlur(c),l.length!==0&&(this.numBlurPasses=Math.max(this.numBlurPasses,e.getHighestBlur(l)))}},{key:`loadExtraImages`,value:function(e){this.image.loadExtraImages(e)}},{key:`setRendererSize`,value:function(e,t,n){var r=this.texsizeX,i=this.texsizeY;if(this.width=e,this.height=t,this.mesh_width=n.meshWidth||this.mesh_width,this.mesh_height=n.meshHeight||this.mesh_height,this.pixelRatio=n.pixelRatio||this.pixelRatio,this.textureRatio=n.textureRatio||this.textureRatio,this.texsizeX=e*this.pixelRatio*this.textureRatio,this.texsizeY=t*this.pixelRatio*this.textureRatio,this.aspectx=this.texsizeY>this.texsizeX?this.texsizeX/this.texsizeY:1,this.aspecty=this.texsizeX>this.texsizeY?this.texsizeY/this.texsizeX:1,this.texsizeX!==r||this.texsizeY!==i){var a=this.gl.createTexture();this.bindFrameBufferTexture(this.targetFrameBuffer,a),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY),this.resampleShader.renderQuadTexture(this.targetTexture),this.targetTexture=a,this.bindFrameBufferTexture(this.prevFrameBuffer,this.prevTexture),this.bindFrameBufferTexture(this.compFrameBuffer,this.compTexture)}this.updateGlobals(),this.frameNum>0&&this.renderToScreen()}},{key:`setInternalMeshSize`,value:function(e,t){this.mesh_width=e,this.mesh_height=t,this.updateGlobals()}},{key:`setOutputAA`,value:function(e){this.outputFXAA=e}},{key:`updateGlobals`,value:function(){var e={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.presetEquationRunner.updateGlobals(e),this.prevPresetEquationRunner.updateGlobals(e),this.warpShader.updateGlobals(e),this.prevWarpShader.updateGlobals(e),this.compShader.updateGlobals(e),this.prevCompShader.updateGlobals(e),this.outputShader.updateGlobals(e),this.blurShader1.updateGlobals(e),this.blurShader2.updateGlobals(e),this.blurShader3.updateGlobals(e),this.basicWaveform.updateGlobals(e),this.customWaveforms.forEach(function(t){return t.updateGlobals(e)}),this.customShapes.forEach(function(t){return t.updateGlobals(e)}),this.prevCustomWaveforms.forEach(function(t){return t.updateGlobals(e)}),this.prevCustomShapes.forEach(function(t){return t.updateGlobals(e)}),this.darkenCenter.updateGlobals(e),this.innerBorder.updateGlobals(e),this.outerBorder.updateGlobals(e),this.motionVectors.updateGlobals(e),this.titleText.updateGlobals(e),this.blendPattern.updateGlobals(e),this.warpUVs=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*2),this.warpColor=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*4)}},{key:`calcTimeAndFPS`,value:function(e){var t;if(e)t=e;else{var n=performance.now();((t=(n-this.lastTime)/1e3)>1||t<0||this.frame<2)&&(t=1/30),this.lastTime=n}this.time+=1/this.fps,this.blending&&(this.blendProgress=(this.time-this.blendStartTime)/this.blendDuration,this.blendProgress>1&&(this.blending=!1));var r=this.timeHist[this.timeHist.length-1]+t;this.timeHist.push(r),this.timeHist.length>this.timeHistMax&&this.timeHist.shift();var i=this.timeHist.length/(r-this.timeHist[0]);if(Math.abs(i-this.fps)>3&&this.frame>this.timeHistMax)this.fps=i;else{var a=.93;this.fps=a*this.fps+(1-a)*i}}},{key:`runPixelEquations`,value:function(e,t,n,r){for(var i=this.mesh_width,a=this.mesh_height,o=i+1,s=a+1,c=this.time*t.warpanimspeed,l=1/t.warpscale,u=11.68+4*Math.cos(c*1.413+10),d=8.77+3*Math.cos(c*1.113+7),f=10.54+3*Math.cos(c*1.233+3),p=11.49+4*Math.cos(c*.933+5),m=0/this.texsizeX,h=0/this.texsizeY,g=this.aspectx,_=this.aspecty,v=S.default.cloneVars(t),y=0,b=0,x=0;x<s;x++)for(var C=0;C<o;C++){var w=C/i*2-1,T=x/a*2-1,E=Math.sqrt(w*w*g*g+T*T*_*_);if(n){var D=void 0;D=x===a/2&&C===i/2?0:S.default.atan2(T*_,w*g),v.x=w*.5*g+.5,v.y=T*-.5*_+.5,v.rad=E,v.ang=D,v.zoom=t.zoom,v.zoomexp=t.zoomexp,v.rot=t.rot,v.warp=t.warp,v.cx=t.cx,v.cy=t.cy,v.dx=t.dx,v.dy=t.dy,v.sx=t.sx,v.sy=t.sy,v=e.pixel_eqs(v)}var O=v.warp,k=v.zoom,A=v.zoomexp,j=v.cx,M=v.cy,N=v.sx,ee=v.sy,P=v.dx,F=v.dy,I=v.rot,L=1/k**A**(E*2-1),R=w*.5*g*L+.5,z=-T*.5*_*L+.5;R=(R-j)/N+j,z=(z-M)/ee+M,O!==0&&(R+=O*.0035*Math.sin(c*.333+l*(w*u-T*p)),z+=O*.0035*Math.cos(c*.375-l*(w*f+T*d)),R+=O*.0035*Math.cos(c*.753-l*(w*d-T*f)),z+=O*.0035*Math.sin(c*.825+l*(w*u+T*p)));var te=R-j,ne=z-M,B=Math.cos(I),V=Math.sin(I);if(R=te*B-ne*V+j,z=te*V+ne*B+M,R-=P,z-=F,R=(R-.5)/g+.5,z=(z-.5)/_+.5,R+=m,z+=h,!r)this.warpUVs[y]=R,this.warpUVs[y+1]=z,this.warpColor[b+0]=1,this.warpColor[b+1]=1,this.warpColor[b+2]=1,this.warpColor[b+3]=1;else{var H=this.blendPattern.vertInfoA[y/2]*this.blendProgress+this.blendPattern.vertInfoC[y/2];H=Math.clamp(H,0,1),this.warpUVs[y]=this.warpUVs[y]*H+R*(1-H),this.warpUVs[y+1]=this.warpUVs[y+1]*H+z*(1-H),this.warpColor[b+0]=1,this.warpColor[b+1]=1,this.warpColor[b+2]=1,this.warpColor[b+3]=H}y+=2,b+=4}this.mdVSVertex=v}},{key:`bindFrambufferAndSetViewport`,value:function(e,t,n){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,e),this.gl.viewport(0,0,t,n)}},{key:`bindFrameBufferTexture`,value:function(e,t){if(this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.texsizeX,this.texsizeY,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,new Uint8Array(this.texsizeX*this.texsizeY*4)),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var n=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,n)}this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,e),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,this.gl.TEXTURE_2D,t,0)}},{key:`render`,value:function(){var t=this,n=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},r=n.audioLevels,i=n.elapsedTime;this.calcTimeAndFPS(i),this.frameNum+=1,r?this.audio.updateAudio(r.timeByteArray,r.timeByteArrayL,r.timeByteArrayR):this.audio.sampleAudio(),this.audioLevels.updateAudioLevels(this.fps,this.frameNum);var a={frame:this.frameNum,time:this.time,fps:this.fps,bass:this.audioLevels.bass,bass_att:this.audioLevels.bass_att,mid:this.audioLevels.mid,mid_att:this.audioLevels.mid_att,treb:this.audioLevels.treb,treb_att:this.audioLevels.treb_att,meshx:this.mesh_width,meshy:this.mesh_height,aspectx:this.invAspectx,aspecty:this.invAspecty,pixelsx:this.texsizeX,pixelsy:this.texsizeY},o=Object.assign({},a);o.gmegabuf=this.prevPresetEquationRunner.gmegabuf,a.gmegabuf=this.presetEquationRunner.gmegabuf,Object.assign(a,this.regVars),this.presetEquationRunner.runFrameEquations(a);var s=this.presetEquationRunner.mdVSFrame;this.runPixelEquations(this.presetEquationRunner.preset,s,this.presetEquationRunner.runVertEQs,!1),Object.assign(this.regVars,S.default.pick(this.mdVSVertex,this.regs)),Object.assign(a,this.regVars);var c;this.blending?(this.prevPresetEquationRunner.runFrameEquations(o),this.runPixelEquations(this.prevPresetEquationRunner.preset,this.prevPresetEquationRunner.mdVSFrame,this.prevPresetEquationRunner.runVertEQs,!0),c=e.mixFrameEquations(this.blendProgress,s,this.prevPresetEquationRunner.mdVSFrame)):c=s;var l=this.targetTexture;this.targetTexture=this.prevTexture,this.prevTexture=l;var u=this.targetFrameBuffer;this.targetFrameBuffer=this.prevFrameBuffer,this.prevFrameBuffer=u,this.gl.bindTexture(this.gl.TEXTURE_2D,this.prevTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.enable(this.gl.BLEND),this.gl.blendEquation(this.gl.FUNC_ADD),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);var d=e.getBlurValues(c),f=d.blurMins,p=d.blurMaxs;this.blending?(this.prevWarpShader.renderQuadTexture(!1,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,f,p,this.prevPresetEquationRunner.mdVSFrame,this.warpUVs,this.warpColor),this.warpShader.renderQuadTexture(!0,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,f,p,c,this.warpUVs,this.warpColor)):this.warpShader.renderQuadTexture(!1,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,f,p,s,this.warpUVs,this.warpColor),this.numBlurPasses>0&&(this.blurShader1.renderBlurTexture(this.targetTexture,s,f,p),this.numBlurPasses>1&&(this.blurShader2.renderBlurTexture(this.blurTexture1,s,f,p),this.numBlurPasses>2&&this.blurShader3.renderBlurTexture(this.blurTexture2,s,f,p)),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY)),this.motionVectors.drawMotionVectors(c,this.warpUVs),this.preset.shapes&&this.preset.shapes.length>0&&this.customShapes.forEach(function(e,n){e.drawCustomShape(t.blending?t.blendProgress:1,a,t.presetEquationRunner,t.preset.shapes[n],t.prevTexture)}),this.preset.waves&&this.preset.waves.length>0&&this.customWaveforms.forEach(function(e,n){e.drawCustomWaveform(t.blending?t.blendProgress:1,t.audio.timeArrayL,t.audio.timeArrayR,t.audio.freqArrayL,t.audio.freqArrayR,a,t.presetEquationRunner,t.preset.waves[n])}),this.blending&&(this.prevPreset.shapes&&this.prevPreset.shapes.length>0&&this.prevCustomShapes.forEach(function(e,n){e.drawCustomShape(1-t.blendProgress,o,t.prevPresetEquationRunner,t.prevPreset.shapes[n],t.prevTexture)}),this.prevPreset.waves&&this.prevPreset.waves.length>0&&this.prevCustomWaveforms.forEach(function(e,n){e.drawCustomWaveform(1-t.blendProgress,t.audio.timeArrayL,t.audio.timeArrayR,t.audio.freqArrayL,t.audio.freqArrayR,o,t.prevPresetEquationRunner,t.prevPreset.waves[n])})),this.basicWaveform.drawBasicWaveform(this.blending,this.blendProgress,this.audio.timeArrayL,this.audio.timeArrayR,c),this.darkenCenter.drawDarkenCenter(c);var m=[c.ob_r,c.ob_g,c.ob_b,c.ob_a];this.outerBorder.drawBorder(m,c.ob_size,0);var h=[c.ib_r,c.ib_g,c.ib_b,c.ib_a];if(this.innerBorder.drawBorder(h,c.ib_size,c.ob_size),this.supertext.startTime>=0){var g=(this.time-this.supertext.startTime)/this.supertext.duration;g>=1&&this.titleText.renderTitle(g,!0,a)}this.globalVars=a,this.mdVSFrame=s,this.mdVSFrameMixed=c,this.renderToScreen()}},{key:`renderToScreen`,value:function(){this.outputFXAA?this.bindFrambufferAndSetViewport(this.compFrameBuffer,this.texsizeX,this.texsizeY):this.bindFrambufferAndSetViewport(null,this.width,this.height),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.enable(this.gl.BLEND),this.gl.blendEquation(this.gl.FUNC_ADD),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);var t=e.getBlurValues(this.mdVSFrameMixed),n=t.blurMins,r=t.blurMaxs;if(this.blending?(this.prevCompShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,n,r,this.prevPresetEquationRunner.mdVSFrame,this.warpColor),this.compShader.renderQuadTexture(!0,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,n,r,this.mdVSFrameMixed,this.warpColor)):this.compShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,n,r,this.mdVSFrame,this.warpColor),this.supertext.startTime>=0){var i=(this.time-this.supertext.startTime)/this.supertext.duration;this.titleText.renderTitle(i,!1,this.globalVars),i>=1&&(this.supertext.startTime=-1)}this.outputFXAA&&(this.gl.bindTexture(this.gl.TEXTURE_2D,this.compTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(null,this.width,this.height),this.outputShader.renderQuadTexture(this.compTexture))}},{key:`launchSongTitleAnim`,value:function(e){this.supertext={startTime:this.time,duration:1.7},this.titleText.generateTitleTexture(e)}},{key:`toDataURL`,value:function(){var t=this,n=new Uint8Array(this.texsizeX*this.texsizeY*4),r=this.gl.createFramebuffer(),i=this.gl.createTexture();this.bindFrameBufferTexture(r,i);var a=e.getBlurValues(this.mdVSFrameMixed),o=a.blurMins,s=a.blurMaxs;this.compShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,o,s,this.mdVSFrame,this.warpColor),this.gl.readPixels(0,0,this.texsizeX,this.texsizeY,this.gl.RGBA,this.gl.UNSIGNED_BYTE,n),Array.from({length:this.texsizeY},function(e,r){return n.slice(r*t.texsizeX*4,(r+1)*t.texsizeX*4)}).forEach(function(e,r){return n.set(e,(t.texsizeY-r-1)*t.texsizeX*4)});var c=document.createElement(`canvas`);c.width=this.texsizeX,c.height=this.texsizeY;var l=c.getContext(`2d`),u=l.createImageData(this.texsizeX,this.texsizeY);return u.data.set(n),l.putImageData(u,0,0),this.gl.deleteTexture(i),this.gl.deleteFramebuffer(r),c.toDataURL()}},{key:`warpBufferToDataURL`,value:function(){var e=new Uint8Array(this.texsizeX*this.texsizeY*4);this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,this.targetFrameBuffer),this.gl.readPixels(0,0,this.texsizeX,this.texsizeY,this.gl.RGBA,this.gl.UNSIGNED_BYTE,e);var t=document.createElement(`canvas`);t.width=this.texsizeX,t.height=this.texsizeY;var n=t.getContext(`2d`),r=n.createImageData(this.texsizeX,this.texsizeY);return r.data.set(e),n.putImageData(r,0,0),t.toDataURL()}}],[{key:`getHighestBlur`,value:function(e){return/sampler_blur3/.test(e)?3:/sampler_blur2/.test(e)?2:+!!/sampler_blur1/.test(e)}},{key:`mixFrameEquations`,value:function(e,t,n){var r=.5-.5*Math.cos(e*Math.PI),i=1-r,a=S.default.cloneVars(t);return a.decay=r*t.decay+i*n.decay,a.wave_a=r*t.wave_a+i*n.wave_a,a.wave_r=r*t.wave_r+i*n.wave_r,a.wave_g=r*t.wave_g+i*n.wave_g,a.wave_b=r*t.wave_b+i*n.wave_b,a.wave_x=r*t.wave_x+i*n.wave_x,a.wave_y=r*t.wave_y+i*n.wave_y,a.wave_mystery=r*t.wave_mystery+i*n.wave_mystery,a.ob_size=r*t.ob_size+i*n.ob_size,a.ob_r=r*t.ob_r+i*n.ob_r,a.ob_g=r*t.ob_g+i*n.ob_g,a.ob_b=r*t.ob_b+i*n.ob_b,a.ob_a=r*t.ob_a+i*n.ob_a,a.ib_size=r*t.ib_size+i*n.ib_size,a.ib_r=r*t.ib_r+i*n.ib_r,a.ib_g=r*t.ib_g+i*n.ib_g,a.ib_b=r*t.ib_b+i*n.ib_b,a.ib_a=r*t.ib_a+i*n.ib_a,a.mv_x=r*t.mv_x+i*n.mv_x,a.mv_y=r*t.mv_y+i*n.mv_y,a.mv_dx=r*t.mv_dx+i*n.mv_dx,a.mv_dy=r*t.mv_dy+i*n.mv_dy,a.mv_l=r*t.mv_l+i*n.mv_l,a.mv_r=r*t.mv_r+i*n.mv_r,a.mv_g=r*t.mv_g+i*n.mv_g,a.mv_b=r*t.mv_b+i*n.mv_b,a.mv_a=r*t.mv_a+i*n.mv_a,a.echo_zoom=r*t.echo_zoom+i*n.echo_zoom,a.echo_alpha=r*t.echo_alpha+i*n.echo_alpha,a.echo_orient=r*t.echo_orient+i*n.echo_orient,a.wave_dots=r<.5?n.wave_dots:t.wave_dots,a.wave_thick=r<.5?n.wave_thick:t.wave_thick,a.additivewave=r<.5?n.additivewave:t.additivewave,a.wave_brighten=r<.5?n.wave_brighten:t.wave_brighten,a.darken_center=r<.5?n.darken_center:t.darken_center,a.gammaadj=r<.5?n.gammaadj:t.gammaadj,a.wrap=r<.5?n.wrap:t.wrap,a.invert=r<.5?n.invert:t.invert,a.brighten=r<.5?n.brighten:t.brighten,a.darken=r<.5?n.darken:t.darken,a.solarize=r<.5?n.brighten:t.solarize,a.b1n=r*t.b1n+i*n.b1n,a.b2n=r*t.b2n+i*n.b2n,a.b3n=r*t.b3n+i*n.b3n,a.b1x=r*t.b1x+i*n.b1x,a.b2x=r*t.b2x+i*n.b2x,a.b3x=r*t.b3x+i*n.b3x,a.b1ed=r*t.b1ed+i*n.b1ed,a}},{key:`getBlurValues`,value:function(e){var t=e.b1n,n=e.b2n,r=e.b3n,i=e.b1x,a=e.b2x,o=e.b3x;if(i-t<.1){var s=(t+i)*.5;t=s-.05,i=s-.05}if(a=Math.min(i,a),n=Math.max(t,n),a-n<.1){var c=(n+a)*.5;n=c-.05,a=c-.05}if(o=Math.min(a,o),r=Math.max(n,r),o-r<.1){var l=(r+o)*.5;r=l-.05,o=l-.05}return{blurMins:[t,n,r],blurMaxs:[i,a,o]}}}]),e}()}),"./src/rendering/shaders/blur/blur.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return a});var r=n(`./src/rendering/shaders/blur/blurVertical.js`),i=n(`./src/rendering/shaders/blur/blurHorizontal.js`),a=function(){function e(t,n,a){var o=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.blurLevel=t,this.blurRatios=n,this.gl=a,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.anisoExt=this.gl.getExtension(`EXT_texture_filter_anisotropic`)||this.gl.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||this.gl.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`),this.blurHorizontalFrameBuffer=this.gl.createFramebuffer(),this.blurVerticalFrameBuffer=this.gl.createFramebuffer(),this.blurHorizontalTexture=this.gl.createTexture(),this.blurVerticalTexture=this.gl.createTexture(),this.setupFrameBufferTextures(),this.blurHorizontal=new i.default(a,this.blurLevel,o),this.blurVertical=new r.default(a,this.blurLevel,o)}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`updateGlobals`,value:function(e){this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.setupFrameBufferTextures()}},{key:`getTextureSize`,value:function(e){var t=Math.max(this.texsizeX*e,16);t=Math.floor((t+3)/16)*16;var n=Math.max(this.texsizeY*e,16);return n=Math.floor((n+3)/4)*4,[t,n]}},{key:`setupFrameBufferTextures`,value:function(){var e=this.blurLevel>0?this.blurRatios[this.blurLevel-1]:[1,1],t=this.blurRatios[this.blurLevel],n=this.getTextureSize(e[1]),r=this.getTextureSize(t[0]);this.bindFrameBufferTexture(this.blurHorizontalFrameBuffer,this.blurHorizontalTexture,r);var i=this.getTextureSize(t[1]);this.bindFrameBufferTexture(this.blurVerticalFrameBuffer,this.blurVerticalTexture,i),this.horizontalTexsizes=[n,r],this.verticalTexsizes=[r,i]}},{key:`bindFrambufferAndSetViewport`,value:function(e,t){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,e),this.gl.viewport(0,0,t[0],t[1])}},{key:`bindFrameBufferTexture`,value:function(e,t,n){if(this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,n[0],n[1],0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,new Uint8Array(n[0]*n[1]*4)),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var r=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,r)}this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,e),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,this.gl.TEXTURE_2D,t,0)}},{key:`renderBlurTexture`,value:function(e,t,n,r){this.bindFrambufferAndSetViewport(this.blurHorizontalFrameBuffer,this.horizontalTexsizes[1]),this.blurHorizontal.renderQuadTexture(e,t,n,r,this.horizontalTexsizes[0]),this.gl.bindTexture(this.gl.TEXTURE_2D,this.blurHorizontalTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(this.blurVerticalFrameBuffer,this.verticalTexsizes[1]),this.blurVertical.renderQuadTexture(this.blurHorizontalTexture,t,this.verticalTexsizes[0]),this.gl.bindTexture(this.gl.TEXTURE_2D,this.blurVerticalTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D)}}]),e}()}),"./src/rendering/shaders/blur/blurHorizontal.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t,n){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.blurLevel=n;var i=[4,3.8,3.5,2.9,1.9,1.2,.7,.3],a=i[0]+i[1],o=i[2]+i[3],s=i[4]+i[5],c=i[6]+i[7],l=0+2*i[1]/a,u=2+2*i[3]/o,d=4+2*i[5]/s,f=6+2*i[7]/c;this.ws=new Float32Array([a,o,s,c]),this.ds=new Float32Array([l,u,d,f]),this.wDiv=.5/(a+o+s+c),this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      const vec2 halfmad = vec2(0.5);
                                      in vec2 aPos;
                                      out vec2 uv;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 0.0, 1.0);
                                        uv = aPos * halfmad + halfmad;
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
       precision ${this.floatPrecision} float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;
       uniform vec4 texsize;
       uniform float scale;
       uniform float bias;
       uniform vec4 ws;
       uniform vec4 ds;
       uniform float wdiv;

       void main(void) {
         float w1 = ws[0];
         float w2 = ws[1];
         float w3 = ws[2];
         float w4 = ws[3];
         float d1 = ds[0];
         float d2 = ds[1];
         float d3 = ds[2];
         float d4 = ds[3];

         vec2 uv2 = uv.xy;

         vec3 blur =
           ( texture(uTexture, uv2 + vec2( d1 * texsize.z,0.0) ).xyz
           + texture(uTexture, uv2 + vec2(-d1 * texsize.z,0.0) ).xyz) * w1 +
           ( texture(uTexture, uv2 + vec2( d2 * texsize.z,0.0) ).xyz
           + texture(uTexture, uv2 + vec2(-d2 * texsize.z,0.0) ).xyz) * w2 +
           ( texture(uTexture, uv2 + vec2( d3 * texsize.z,0.0) ).xyz
           + texture(uTexture, uv2 + vec2(-d3 * texsize.z,0.0) ).xyz) * w3 +
           ( texture(uTexture, uv2 + vec2( d4 * texsize.z,0.0) ).xyz
           + texture(uTexture, uv2 + vec2(-d4 * texsize.z,0.0) ).xyz) * w4;

         blur.xyz *= wdiv;
         blur.xyz = blur.xyz * scale + bias;

         fragColor = vec4(blur, 1.0);
       }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`uTexture`),this.texsizeLocation=this.gl.getUniformLocation(this.shaderProgram,`texsize`),this.scaleLoc=this.gl.getUniformLocation(this.shaderProgram,`scale`),this.biasLoc=this.gl.getUniformLocation(this.shaderProgram,`bias`),this.wsLoc=this.gl.getUniformLocation(this.shaderProgram,`ws`),this.dsLocation=this.gl.getUniformLocation(this.shaderProgram,`ds`),this.wdivLoc=this.gl.getUniformLocation(this.shaderProgram,`wdiv`)}},{key:`getScaleAndBias`,value:function(e,t){var n=[1,1,1],r=[0,0,0],i,a;return n[0]=1/(t[0]-e[0]),r[0]=-e[0]*n[0],i=(e[1]-e[0])/(t[0]-e[0]),a=(t[1]-e[0])/(t[0]-e[0]),n[1]=1/(a-i),r[1]=-i*n[1],i=(e[2]-e[1])/(t[1]-e[1]),a=(t[2]-e[1])/(t[1]-e[1]),n[2]=1/(a-i),r[2]=-i*n[2],{scale:n[this.blurLevel],bias:r[this.blurLevel]}}},{key:`renderQuadTexture`,value:function(e,t,n,r,i){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.uniform1i(this.textureLoc,0);var a=this.getScaleAndBias(n,r),o=a.scale,s=a.bias;this.gl.uniform4fv(this.texsizeLocation,[i[0],i[1],1/i[0],1/i[1]]),this.gl.uniform1f(this.scaleLoc,o),this.gl.uniform1f(this.biasLoc,s),this.gl.uniform4fv(this.wsLoc,this.ws),this.gl.uniform4fv(this.dsLocation,this.ds),this.gl.uniform1f(this.wdivLoc,this.wDiv),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),e}()}),"./src/rendering/shaders/blur/blurVertical.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t,n){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.blurLevel=n;var i=[4,3.8,3.5,2.9,1.9,1.2,.7,.3],a=i[0]+i[1]+i[2]+i[3],o=i[4]+i[5]+i[6]+i[7],s=0+2*((i[2]+i[3])/a),c=2+2*((i[6]+i[7])/o);this.wds=new Float32Array([a,o,s,c]),this.wDiv=1/((a+o)*2),this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      const vec2 halfmad = vec2(0.5);
                                      in vec2 aPos;
                                      out vec2 uv;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 0.0, 1.0);
                                        uv = aPos * halfmad + halfmad;
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
       precision ${this.floatPrecision} float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;
       uniform vec4 texsize;
       uniform float ed1;
       uniform float ed2;
       uniform float ed3;
       uniform vec4 wds;
       uniform float wdiv;

       void main(void) {
         float w1 = wds[0];
         float w2 = wds[1];
         float d1 = wds[2];
         float d2 = wds[3];

         vec2 uv2 = uv.xy;

         vec3 blur =
           ( texture(uTexture, uv2 + vec2(0.0, d1 * texsize.w) ).xyz
           + texture(uTexture, uv2 + vec2(0.0,-d1 * texsize.w) ).xyz) * w1 +
           ( texture(uTexture, uv2 + vec2(0.0, d2 * texsize.w) ).xyz
           + texture(uTexture, uv2 + vec2(0.0,-d2 * texsize.w) ).xyz) * w2;

         blur.xyz *= wdiv;

         float t = min(min(uv.x, uv.y), 1.0 - max(uv.x, uv.y));
         t = sqrt(t);
         t = ed1 + ed2 * clamp(t * ed3, 0.0, 1.0);
         blur.xyz *= t;

         fragColor = vec4(blur, 1.0);
       }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`uTexture`),this.texsizeLocation=this.gl.getUniformLocation(this.shaderProgram,`texsize`),this.ed1Loc=this.gl.getUniformLocation(this.shaderProgram,`ed1`),this.ed2Loc=this.gl.getUniformLocation(this.shaderProgram,`ed2`),this.ed3Loc=this.gl.getUniformLocation(this.shaderProgram,`ed3`),this.wdsLocation=this.gl.getUniformLocation(this.shaderProgram,`wds`),this.wdivLoc=this.gl.getUniformLocation(this.shaderProgram,`wdiv`)}},{key:`renderQuadTexture`,value:function(e,t,n){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.uniform1i(this.textureLoc,0);var r=this.blurLevel===0?t.b1ed:0;this.gl.uniform4fv(this.texsizeLocation,[n[0],n[1],1/n[0],1/n[1]]),this.gl.uniform1f(this.ed1Loc,1-r),this.gl.uniform1f(this.ed2Loc,r),this.gl.uniform1f(this.ed3Loc,5),this.gl.uniform4fv(this.wdsLocation,this.wds),this.gl.uniform1f(this.wdivLoc,this.wDiv),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),e}()}),"./src/rendering/shaders/comp.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return a});var r=n(`./src/rendering/shaders/shaderUtils.js`);function i(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}var a=function(){function e(t,n,i){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.noise=n,this.image=i,this.mesh_width=a.mesh_width,this.mesh_height=a.mesh_height,this.texsizeX=a.texsizeX,this.texsizeY=a.texsizeY,this.aspectx=a.aspectx,this.aspecty=a.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.compWidth=32,this.compHeight=24,this.buildPositions(),this.indexBuf=t.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.compColorVertexBuf=this.gl.createBuffer(),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.mainSampler=this.gl.createSampler(),this.mainSamplerFW=this.gl.createSampler(),this.mainSamplerFC=this.gl.createSampler(),this.mainSamplerPW=this.gl.createSampler(),this.mainSamplerPC=this.gl.createSampler(),t.samplerParameteri(this.mainSampler,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.samplerParameteri(this.mainSampler,t.TEXTURE_MAG_FILTER,t.LINEAR),t.samplerParameteri(this.mainSampler,t.TEXTURE_WRAP_S,t.REPEAT),t.samplerParameteri(this.mainSampler,t.TEXTURE_WRAP_T,t.REPEAT),t.samplerParameteri(this.mainSamplerFW,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.samplerParameteri(this.mainSamplerFW,t.TEXTURE_MAG_FILTER,t.LINEAR),t.samplerParameteri(this.mainSamplerFW,t.TEXTURE_WRAP_S,t.REPEAT),t.samplerParameteri(this.mainSamplerFW,t.TEXTURE_WRAP_T,t.REPEAT),t.samplerParameteri(this.mainSamplerFC,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.samplerParameteri(this.mainSamplerFC,t.TEXTURE_MAG_FILTER,t.LINEAR),t.samplerParameteri(this.mainSamplerFC,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.samplerParameteri(this.mainSamplerFC,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.samplerParameteri(this.mainSamplerPW,t.TEXTURE_MIN_FILTER,t.NEAREST_MIPMAP_NEAREST),t.samplerParameteri(this.mainSamplerPW,t.TEXTURE_MAG_FILTER,t.NEAREST),t.samplerParameteri(this.mainSamplerPW,t.TEXTURE_WRAP_S,t.REPEAT),t.samplerParameteri(this.mainSamplerPW,t.TEXTURE_WRAP_T,t.REPEAT),t.samplerParameteri(this.mainSamplerPC,t.TEXTURE_MIN_FILTER,t.NEAREST_MIPMAP_NEAREST),t.samplerParameteri(this.mainSamplerPC,t.TEXTURE_MAG_FILTER,t.NEAREST),t.samplerParameteri(this.mainSamplerPC,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.samplerParameteri(this.mainSamplerPC,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}return function(e,t,n){return t&&i(e.prototype,t),n&&i(e,n),e}(e,[{key:`buildPositions`,value:function(){for(var e=this.compWidth,t=this.compHeight,n=e+1,r=t+1,i=2/e,a=2/t,o=[],s=0;s<r;s++)for(var c=s*a-1,l=0;l<n;l++){var u=l*i-1;o.push(u,-c,0)}for(var d=[],f=0;f<t;f++)for(var p=0;p<e;p++){var m=p+n*f,h=p+n*(f+1),g=p+1+n*(f+1),_=p+1+n*f;d.push(m,h,_),d.push(h,g,_)}this.vertices=new Float32Array(o),this.indices=new Uint16Array(d)}},{key:`updateGlobals`,value:function(e){this.mesh_width=e.mesh_width,this.mesh_height=e.mesh_height,this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions()}},{key:`createShader`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:``,t,n;if(e.length===0)t=`float orient_horiz = mod(echo_orientation, 2.0);
                        float orient_x = (orient_horiz != 0.0) ? -1.0 : 1.0;
                        float orient_y = (echo_orientation >= 2.0) ? -1.0 : 1.0;
                        vec2 uv_echo = ((uv - 0.5) *
                                        (1.0 / echo_zoom) *
                                        vec2(orient_x, orient_y)) + 0.5;

                        ret = mix(texture(sampler_main, uv).rgb,
                                  texture(sampler_main, uv_echo).rgb,
                                  echo_alpha);

                        ret *= gammaAdj;

                        if(fShader >= 1.0) {
                          ret *= hue_shader;
                        } else if(fShader > 0.001) {
                          ret *= (1.0 - fShader) + (fShader * hue_shader);
                        }

                        if(brighten != 0) ret = sqrt(ret);
                        if(darken != 0) ret = ret*ret;
                        if(solarize != 0) ret = ret * (1.0 - ret) * 4.0;
                        if(invert != 0) ret = 1.0 - ret;`,n=``;else{var i=r.default.getShaderParts(e);n=i[0],t=i[1]}t=t.replace(/texture2D/g,`texture`),t=t.replace(/texture3D/g,`texture`),this.userTextures=r.default.getUserSamplers(n),this.shaderProgram=this.gl.createProgram();var a=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(a,`#version 300 es
                                      const vec2 halfmad = vec2(0.5);
                                      in vec2 aPos;
                                      in vec4 aCompColor;
                                      out vec2 vUv;
                                      out vec4 vColor;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 0.0, 1.0);
                                        vUv = aPos * halfmad + halfmad;
                                        vColor = aCompColor;
                                      }`),this.gl.compileShader(a);var o=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(o,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      precision mediump sampler3D;

                                      vec3 lum(vec3 v){
                                          return vec3(dot(v, vec3(0.32,0.49,0.29)));
                                      }

                                      in vec2 vUv;
                                      in vec4 vColor;
                                      out vec4 fragColor;
                                      uniform sampler2D sampler_main;
                                      uniform sampler2D sampler_fw_main;
                                      uniform sampler2D sampler_fc_main;
                                      uniform sampler2D sampler_pw_main;
                                      uniform sampler2D sampler_pc_main;
                                      uniform sampler2D sampler_blur1;
                                      uniform sampler2D sampler_blur2;
                                      uniform sampler2D sampler_blur3;
                                      uniform sampler2D sampler_noise_lq;
                                      uniform sampler2D sampler_noise_lq_lite;
                                      uniform sampler2D sampler_noise_mq;
                                      uniform sampler2D sampler_noise_hq;
                                      uniform sampler2D sampler_pw_noise_lq;
                                      uniform sampler3D sampler_noisevol_lq;
                                      uniform sampler3D sampler_noisevol_hq;

                                      uniform float time;
                                      uniform float gammaAdj;
                                      uniform float echo_zoom;
                                      uniform float echo_alpha;
                                      uniform float echo_orientation;
                                      uniform int invert;
                                      uniform int brighten;
                                      uniform int darken;
                                      uniform int solarize;
                                      uniform vec2 resolution;
                                      uniform vec4 aspect;
                                      uniform vec4 texsize;
                                      uniform vec4 texsize_noise_lq;
                                      uniform vec4 texsize_noise_mq;
                                      uniform vec4 texsize_noise_hq;
                                      uniform vec4 texsize_noise_lq_lite;
                                      uniform vec4 texsize_noisevol_lq;
                                      uniform vec4 texsize_noisevol_hq;

                                      uniform float bass;
                                      uniform float mid;
                                      uniform float treb;
                                      uniform float vol;
                                      uniform float bass_att;
                                      uniform float mid_att;
                                      uniform float treb_att;
                                      uniform float vol_att;

                                      uniform float frame;
                                      uniform float fps;

                                      uniform vec4 _qa;
                                      uniform vec4 _qb;
                                      uniform vec4 _qc;
                                      uniform vec4 _qd;
                                      uniform vec4 _qe;
                                      uniform vec4 _qf;
                                      uniform vec4 _qg;
                                      uniform vec4 _qh;

                                      #define q1 _qa.x
                                      #define q2 _qa.y
                                      #define q3 _qa.z
                                      #define q4 _qa.w
                                      #define q5 _qb.x
                                      #define q6 _qb.y
                                      #define q7 _qb.z
                                      #define q8 _qb.w
                                      #define q9 _qc.x
                                      #define q10 _qc.y
                                      #define q11 _qc.z
                                      #define q12 _qc.w
                                      #define q13 _qd.x
                                      #define q14 _qd.y
                                      #define q15 _qd.z
                                      #define q16 _qd.w
                                      #define q17 _qe.x
                                      #define q18 _qe.y
                                      #define q19 _qe.z
                                      #define q20 _qe.w
                                      #define q21 _qf.x
                                      #define q22 _qf.y
                                      #define q23 _qf.z
                                      #define q24 _qf.w
                                      #define q25 _qg.x
                                      #define q26 _qg.y
                                      #define q27 _qg.z
                                      #define q28 _qg.w
                                      #define q29 _qh.x
                                      #define q30 _qh.y
                                      #define q31 _qh.z
                                      #define q32 _qh.w

                                      uniform vec4 slow_roam_cos;
                                      uniform vec4 roam_cos;
                                      uniform vec4 slow_roam_sin;
                                      uniform vec4 roam_sin;

                                      uniform float blur1_min;
                                      uniform float blur1_max;
                                      uniform float blur2_min;
                                      uniform float blur2_max;
                                      uniform float blur3_min;
                                      uniform float blur3_max;

                                      uniform float scale1;
                                      uniform float scale2;
                                      uniform float scale3;
                                      uniform float bias1;
                                      uniform float bias2;
                                      uniform float bias3;

                                      uniform vec4 rand_frame;
                                      uniform vec4 rand_preset;

                                      uniform float fShader;

                                      float PI = ${Math.PI};

                                      ${n}

                                      void main(void) {
                                        vec3 ret;
                                        vec2 uv = vUv;
                                        vec2 uv_orig = vUv;
                                        uv.y = 1.0 - uv.y;
                                        uv_orig.y = 1.0 - uv_orig.y;
                                        float rad = length(uv - 0.5);
                                        float ang = atan(uv.x - 0.5, uv.y - 0.5);
                                        vec3 hue_shader = vColor.rgb;

                                        ${t}

                                        fragColor = vec4(ret, vColor.a);
                                      }`),this.gl.compileShader(o),this.gl.attachShader(this.shaderProgram,a),this.gl.attachShader(this.shaderProgram,o),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.compColorLocation=this.gl.getAttribLocation(this.shaderProgram,`aCompColor`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_main`),this.textureFWLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_fw_main`),this.textureFCLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_fc_main`),this.texturePWLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_pw_main`),this.texturePCLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_pc_main`),this.blurTexture1Loc=this.gl.getUniformLocation(this.shaderProgram,`sampler_blur1`),this.blurTexture2Loc=this.gl.getUniformLocation(this.shaderProgram,`sampler_blur2`),this.blurTexture3Loc=this.gl.getUniformLocation(this.shaderProgram,`sampler_blur3`),this.noiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noise_lq`),this.noiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noise_mq`),this.noiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noise_hq`),this.noiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noise_lq_lite`),this.noisePointLQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_pw_noise_lq`),this.noiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noisevol_lq`),this.noiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noisevol_hq`),this.timeLoc=this.gl.getUniformLocation(this.shaderProgram,`time`),this.gammaAdjLoc=this.gl.getUniformLocation(this.shaderProgram,`gammaAdj`),this.echoZoomLoc=this.gl.getUniformLocation(this.shaderProgram,`echo_zoom`),this.echoAlphaLoc=this.gl.getUniformLocation(this.shaderProgram,`echo_alpha`),this.echoOrientationLoc=this.gl.getUniformLocation(this.shaderProgram,`echo_orientation`),this.invertLoc=this.gl.getUniformLocation(this.shaderProgram,`invert`),this.brightenLoc=this.gl.getUniformLocation(this.shaderProgram,`brighten`),this.darkenLoc=this.gl.getUniformLocation(this.shaderProgram,`darken`),this.solarizeLoc=this.gl.getUniformLocation(this.shaderProgram,`solarize`),this.texsizeLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize`),this.texsizeNoiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noise_lq`),this.texsizeNoiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noise_mq`),this.texsizeNoiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noise_hq`),this.texsizeNoiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noise_lq_lite`),this.texsizeNoiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noisevol_lq`),this.texsizeNoiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noisevol_hq`),this.resolutionLoc=this.gl.getUniformLocation(this.shaderProgram,`resolution`),this.aspectLoc=this.gl.getUniformLocation(this.shaderProgram,`aspect`),this.bassLoc=this.gl.getUniformLocation(this.shaderProgram,`bass`),this.midLoc=this.gl.getUniformLocation(this.shaderProgram,`mid`),this.trebLoc=this.gl.getUniformLocation(this.shaderProgram,`treb`),this.volLoc=this.gl.getUniformLocation(this.shaderProgram,`vol`),this.bassAttLoc=this.gl.getUniformLocation(this.shaderProgram,`bass_att`),this.midAttLoc=this.gl.getUniformLocation(this.shaderProgram,`mid_att`),this.trebAttLoc=this.gl.getUniformLocation(this.shaderProgram,`treb_att`),this.volAttLoc=this.gl.getUniformLocation(this.shaderProgram,`vol_att`),this.frameLoc=this.gl.getUniformLocation(this.shaderProgram,`frame`),this.fpsLoc=this.gl.getUniformLocation(this.shaderProgram,`fps`),this.blur1MinLoc=this.gl.getUniformLocation(this.shaderProgram,`blur1_min`),this.blur1MaxLoc=this.gl.getUniformLocation(this.shaderProgram,`blur1_max`),this.blur2MinLoc=this.gl.getUniformLocation(this.shaderProgram,`blur2_min`),this.blur2MaxLoc=this.gl.getUniformLocation(this.shaderProgram,`blur2_max`),this.blur3MinLoc=this.gl.getUniformLocation(this.shaderProgram,`blur3_min`),this.blur3MaxLoc=this.gl.getUniformLocation(this.shaderProgram,`blur3_max`),this.scale1Loc=this.gl.getUniformLocation(this.shaderProgram,`scale1`),this.scale2Loc=this.gl.getUniformLocation(this.shaderProgram,`scale2`),this.scale3Loc=this.gl.getUniformLocation(this.shaderProgram,`scale3`),this.bias1Loc=this.gl.getUniformLocation(this.shaderProgram,`bias1`),this.bias2Loc=this.gl.getUniformLocation(this.shaderProgram,`bias2`),this.bias3Loc=this.gl.getUniformLocation(this.shaderProgram,`bias3`),this.randPresetLoc=this.gl.getUniformLocation(this.shaderProgram,`rand_preset`),this.randFrameLoc=this.gl.getUniformLocation(this.shaderProgram,`rand_frame`),this.fShaderLoc=this.gl.getUniformLocation(this.shaderProgram,`fShader`),this.qaLoc=this.gl.getUniformLocation(this.shaderProgram,`_qa`),this.qbLoc=this.gl.getUniformLocation(this.shaderProgram,`_qb`),this.qcLoc=this.gl.getUniformLocation(this.shaderProgram,`_qc`),this.qdLoc=this.gl.getUniformLocation(this.shaderProgram,`_qd`),this.qeLoc=this.gl.getUniformLocation(this.shaderProgram,`_qe`),this.qfLoc=this.gl.getUniformLocation(this.shaderProgram,`_qf`),this.qgLoc=this.gl.getUniformLocation(this.shaderProgram,`_qg`),this.qhLoc=this.gl.getUniformLocation(this.shaderProgram,`_qh`),this.slowRoamCosLoc=this.gl.getUniformLocation(this.shaderProgram,`slow_roam_cos`),this.roamCosLoc=this.gl.getUniformLocation(this.shaderProgram,`roam_cos`),this.slowRoamSinLoc=this.gl.getUniformLocation(this.shaderProgram,`slow_roam_sin`),this.roamSinLoc=this.gl.getUniformLocation(this.shaderProgram,`roam_sin`);for(var s=0;s<this.userTextures.length;s++){var c=this.userTextures[s];c.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_${c.sampler}`)}}},{key:`updateShader`,value:function(e){this.createShader(e)}},{key:`bindBlurVals`,value:function(e,t){var n=e[0],r=e[1],i=e[2],a=t[0],o=t[1],s=t[2],c=a-n,l=o-r,u=s-i;this.gl.uniform1f(this.blur1MinLoc,n),this.gl.uniform1f(this.blur1MaxLoc,a),this.gl.uniform1f(this.blur2MinLoc,r),this.gl.uniform1f(this.blur2MaxLoc,o),this.gl.uniform1f(this.blur3MinLoc,i),this.gl.uniform1f(this.blur3MaxLoc,s),this.gl.uniform1f(this.scale1Loc,c),this.gl.uniform1f(this.scale2Loc,l),this.gl.uniform1f(this.scale3Loc,u),this.gl.uniform1f(this.bias1Loc,n),this.gl.uniform1f(this.bias2Loc,r),this.gl.uniform1f(this.bias3Loc,i)}},{key:`generateCompColors`,value:function(t,n,r){for(var i=e.generateHueBase(n),a=this.compWidth+1,o=this.compHeight+1,s=new Float32Array(a*o*4),c=0,l=0;l<o;l++)for(var u=0;u<a;u++){for(var d=u/this.compWidth,f=l/this.compHeight,p=[1,1,1],m=0;m<3;m++)p[m]=i[0+m]*d*f+i[3+m]*(1-d)*f+i[6+m]*d*(1-f)+i[9+m]*(1-d)*(1-f);var h=1;if(t){d*=this.mesh_width+1,f*=this.mesh_height+1,d=Math.clamp(d,0,this.mesh_width-1),f=Math.clamp(f,0,this.mesh_height-1);var g=Math.floor(d),_=Math.floor(f),v=d-g,y=f-_,b=r[(_*(this.mesh_width+1)+g)*4+3],x=r[(_*(this.mesh_width+1)+(g+1))*4+3],S=r[((_+1)*(this.mesh_width+1)+g)*4+3],C=r[((_+1)*(this.mesh_width+1)+(g+1))*4+3];h=b*(1-v)*(1-y)+x*v*(1-y)+S*(1-v)*y+C*v*y}s[c+0]=p[0],s[c+1]=p[1],s[c+2]=p[2],s[c+3]=h,c+=4}return s}},{key:`renderQuadTexture`,value:function(e,t,n,r,i,a,o,s,c){var l=this.generateCompColors(e,s,c);this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.compColorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,l,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.compColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.compColorLocation);var u=s.wrap===0?this.gl.CLAMP_TO_EDGE:this.gl.REPEAT;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,u),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,u),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),this.gl.activeTexture(this.gl.TEXTURE1),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(1,this.mainSamplerFW),this.gl.uniform1i(this.textureFWLoc,1),this.gl.activeTexture(this.gl.TEXTURE2),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(2,this.mainSamplerFC),this.gl.uniform1i(this.textureFCLoc,2),this.gl.activeTexture(this.gl.TEXTURE3),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(3,this.mainSamplerPW),this.gl.uniform1i(this.texturePWLoc,3),this.gl.activeTexture(this.gl.TEXTURE4),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(4,this.mainSamplerPC),this.gl.uniform1i(this.texturePCLoc,4),this.gl.activeTexture(this.gl.TEXTURE5),this.gl.bindTexture(this.gl.TEXTURE_2D,n),this.gl.uniform1i(this.blurTexture1Loc,5),this.gl.activeTexture(this.gl.TEXTURE6),this.gl.bindTexture(this.gl.TEXTURE_2D,r),this.gl.uniform1i(this.blurTexture2Loc,6),this.gl.activeTexture(this.gl.TEXTURE7),this.gl.bindTexture(this.gl.TEXTURE_2D,i),this.gl.uniform1i(this.blurTexture3Loc,7),this.gl.activeTexture(this.gl.TEXTURE8),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.uniform1i(this.noiseLQLoc,8),this.gl.activeTexture(this.gl.TEXTURE9),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexMQ),this.gl.uniform1i(this.noiseMQLoc,9),this.gl.activeTexture(this.gl.TEXTURE10),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexHQ),this.gl.uniform1i(this.noiseHQLoc,10),this.gl.activeTexture(this.gl.TEXTURE11),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQLite),this.gl.uniform1i(this.noiseLQLiteLoc,11),this.gl.activeTexture(this.gl.TEXTURE12),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.bindSampler(12,this.noise.noiseTexPointLQ),this.gl.uniform1i(this.noisePointLQLoc,12),this.gl.activeTexture(this.gl.TEXTURE13),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolLQ),this.gl.uniform1i(this.noiseVolLQLoc,13),this.gl.activeTexture(this.gl.TEXTURE14),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolHQ),this.gl.uniform1i(this.noiseVolHQLoc,14);for(var d=0;d<this.userTextures.length;d++){var f=this.userTextures[d];this.gl.activeTexture(this.gl.TEXTURE15+d),this.gl.bindTexture(this.gl.TEXTURE_2D,this.image.getTexture(f.sampler)),this.gl.uniform1i(f.textureLoc,15+d)}this.gl.uniform1f(this.timeLoc,s.time),this.gl.uniform1f(this.gammaAdjLoc,s.gammaadj),this.gl.uniform1f(this.echoZoomLoc,s.echo_zoom),this.gl.uniform1f(this.echoAlphaLoc,s.echo_alpha),this.gl.uniform1f(this.echoOrientationLoc,s.echo_orient),this.gl.uniform1i(this.invertLoc,s.invert),this.gl.uniform1i(this.brightenLoc,s.brighten),this.gl.uniform1i(this.darkenLoc,s.darken),this.gl.uniform1i(this.solarizeLoc,s.solarize),this.gl.uniform2fv(this.resolutionLoc,[this.texsizeX,this.texsizeY]),this.gl.uniform4fv(this.aspectLoc,[this.aspectx,this.aspecty,this.invAspectx,this.invAspecty]),this.gl.uniform4fv(this.texsizeLoc,new Float32Array([this.texsizeX,this.texsizeY,1/this.texsizeX,1/this.texsizeY])),this.gl.uniform4fv(this.texsizeNoiseLQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseMQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseHQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseLQLiteLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolLQLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolHQLoc,[32,32,1/32,1/32]),this.gl.uniform1f(this.bassLoc,s.bass),this.gl.uniform1f(this.midLoc,s.mid),this.gl.uniform1f(this.trebLoc,s.treb),this.gl.uniform1f(this.volLoc,(s.bass+s.mid+s.treb)/3),this.gl.uniform1f(this.bassAttLoc,s.bass_att),this.gl.uniform1f(this.midAttLoc,s.mid_att),this.gl.uniform1f(this.trebAttLoc,s.treb_att),this.gl.uniform1f(this.volAttLoc,(s.bass_att+s.mid_att+s.treb_att)/3),this.gl.uniform1f(this.frameLoc,s.frame),this.gl.uniform1f(this.fpsLoc,s.fps),this.gl.uniform4fv(this.randPresetLoc,s.rand_preset),this.gl.uniform4fv(this.randFrameLoc,new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()])),this.gl.uniform1f(this.fShaderLoc,s.fshader),this.gl.uniform4fv(this.qaLoc,new Float32Array([s.q1||0,s.q2||0,s.q3||0,s.q4||0])),this.gl.uniform4fv(this.qbLoc,new Float32Array([s.q5||0,s.q6||0,s.q7||0,s.q8||0])),this.gl.uniform4fv(this.qcLoc,new Float32Array([s.q9||0,s.q10||0,s.q11||0,s.q12||0])),this.gl.uniform4fv(this.qdLoc,new Float32Array([s.q13||0,s.q14||0,s.q15||0,s.q16||0])),this.gl.uniform4fv(this.qeLoc,new Float32Array([s.q17||0,s.q18||0,s.q19||0,s.q20||0])),this.gl.uniform4fv(this.qfLoc,new Float32Array([s.q21||0,s.q22||0,s.q23||0,s.q24||0])),this.gl.uniform4fv(this.qgLoc,new Float32Array([s.q25||0,s.q26||0,s.q27||0,s.q28||0])),this.gl.uniform4fv(this.qhLoc,new Float32Array([s.q29||0,s.q30||0,s.q31||0,s.q32||0])),this.gl.uniform4fv(this.slowRoamCosLoc,[.5+.5*Math.cos(s.time*.005),.5+.5*Math.cos(s.time*.008),.5+.5*Math.cos(s.time*.013),.5+.5*Math.cos(s.time*.022)]),this.gl.uniform4fv(this.roamCosLoc,[.5+.5*Math.cos(s.time*.3),.5+.5*Math.cos(s.time*1.3),.5+.5*Math.cos(s.time*5),.5+.5*Math.cos(s.time*20)]),this.gl.uniform4fv(this.slowRoamSinLoc,[.5+.5*Math.sin(s.time*.005),.5+.5*Math.sin(s.time*.008),.5+.5*Math.sin(s.time*.013),.5+.5*Math.sin(s.time*.022)]),this.gl.uniform4fv(this.roamSinLoc,[.5+.5*Math.sin(s.time*.3),.5+.5*Math.sin(s.time*1.3),.5+.5*Math.sin(s.time*5),.5+.5*Math.sin(s.time*20)]),this.bindBlurVals(a,o),e?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA):this.gl.disable(this.gl.BLEND),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0),e||this.gl.enable(this.gl.BLEND)}}],[{key:`generateHueBase`,value:function(e){for(var t=new Float32Array([1,1,1,1,1,1,1,1,1,1,1,1]),n=0;n<4;n++){t[n*3+0]=.6+.3*Math.sin(e.time*30*.0143+3+n*21+e.rand_start[3]),t[n*3+1]=.6+.3*Math.sin(e.time*30*.0107+1+n*13+e.rand_start[1]),t[n*3+2]=.6+.3*Math.sin(e.time*30*.0129+6+n*9+e.rand_start[2]);for(var r=Math.max(t[n*3],t[n*3+1],t[n*3+2]),i=0;i<3;i++)t[n*3+i]=t[n*3+i]/r,t[n*3+i]=.5+.5*t[n*3+i]}return t}}]),e}()}),"./src/rendering/shaders/output.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t,n){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.textureRatio=n.textureRatio,this.texsizeX=n.texsizeX,this.texsizeY=n.texsizeY,this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.useFXAA()?this.createFXAAShader():this.createShader()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`useFXAA`,value:function(){return this.textureRatio<=1}},{key:`updateGlobals`,value:function(e){this.textureRatio=e.textureRatio,this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.gl.deleteProgram(this.shaderProgram),this.useFXAA()?this.createFXAAShader():this.createShader()}},{key:`createFXAAShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
       const vec2 halfmad = vec2(0.5);
       in vec2 aPos;
       out vec2 v_rgbM;
       out vec2 v_rgbNW;
       out vec2 v_rgbNE;
       out vec2 v_rgbSW;
       out vec2 v_rgbSE;
       uniform vec4 texsize;
       void main(void) {
         gl_Position = vec4(aPos, 0.0, 1.0);

         v_rgbM = aPos * halfmad + halfmad;
         v_rgbNW = v_rgbM + (vec2(-1.0, -1.0) * texsize.zx);
         v_rgbNE = v_rgbM + (vec2(1.0, -1.0) * texsize.zx);
         v_rgbSW = v_rgbM + (vec2(-1.0, 1.0) * texsize.zx);
         v_rgbSE = v_rgbM + (vec2(1.0, 1.0) * texsize.zx);
       }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
       precision ${this.floatPrecision} float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 v_rgbM;
       in vec2 v_rgbNW;
       in vec2 v_rgbNE;
       in vec2 v_rgbSW;
       in vec2 v_rgbSE;
       out vec4 fragColor;
       uniform vec4 texsize;
       uniform sampler2D uTexture;

       #ifndef FXAA_REDUCE_MIN
         #define FXAA_REDUCE_MIN   (1.0/ 128.0)
       #endif
       #ifndef FXAA_REDUCE_MUL
         #define FXAA_REDUCE_MUL   (1.0 / 8.0)
       #endif
       #ifndef FXAA_SPAN_MAX
         #define FXAA_SPAN_MAX     8.0
       #endif

       void main(void) {
         vec4 color;
         vec3 rgbNW = textureLod(uTexture, v_rgbNW, 0.0).xyz;
         vec3 rgbNE = textureLod(uTexture, v_rgbNE, 0.0).xyz;
         vec3 rgbSW = textureLod(uTexture, v_rgbSW, 0.0).xyz;
         vec3 rgbSE = textureLod(uTexture, v_rgbSE, 0.0).xyz;
         vec3 rgbM  = textureLod(uTexture, v_rgbM, 0.0).xyz;
         vec3 luma = vec3(0.299, 0.587, 0.114);
         float lumaNW = dot(rgbNW, luma);
         float lumaNE = dot(rgbNE, luma);
         float lumaSW = dot(rgbSW, luma);
         float lumaSE = dot(rgbSE, luma);
         float lumaM  = dot(rgbM,  luma);
         float lumaMin = min(lumaM, min(min(lumaNW, lumaNE), min(lumaSW, lumaSE)));
         float lumaMax = max(lumaM, max(max(lumaNW, lumaNE), max(lumaSW, lumaSE)));

         mediump vec2 dir;
         dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));
         dir.y =  ((lumaNW + lumaSW) - (lumaNE + lumaSE));

         float dirReduce = max((lumaNW + lumaNE + lumaSW + lumaSE) *
                               (0.25 * FXAA_REDUCE_MUL), FXAA_REDUCE_MIN);

         float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
         dir = min(vec2(FXAA_SPAN_MAX, FXAA_SPAN_MAX),
                   max(vec2(-FXAA_SPAN_MAX, -FXAA_SPAN_MAX),
                   dir * rcpDirMin)) * texsize.zw;

         vec3 rgbA = 0.5 * (
             textureLod(uTexture, v_rgbM + dir * (1.0 / 3.0 - 0.5), 0.0).xyz +
             textureLod(uTexture, v_rgbM + dir * (2.0 / 3.0 - 0.5), 0.0).xyz);
         vec3 rgbB = rgbA * 0.5 + 0.25 * (
             textureLod(uTexture, v_rgbM + dir * -0.5, 0.0).xyz +
             textureLod(uTexture, v_rgbM + dir * 0.5, 0.0).xyz);

         float lumaB = dot(rgbB, luma);
         if ((lumaB < lumaMin) || (lumaB > lumaMax))
           color = vec4(rgbA, 1.0);
         else
           color = vec4(rgbB, 1.0);

         fragColor = color;
       }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`uTexture`),this.texsizeLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize`)}},{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
       const vec2 halfmad = vec2(0.5);
       in vec2 aPos;
       out vec2 uv;
       void main(void) {
         gl_Position = vec4(aPos, 0.0, 1.0);
         uv = aPos * halfmad + halfmad;
       }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
       precision ${this.floatPrecision} float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;

       void main(void) {
         fragColor = vec4(texture(uTexture, uv).rgb, 1.0);
       }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`uTexture`)}},{key:`renderQuadTexture`,value:function(e){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.uniform1i(this.textureLoc,0),this.useFXAA()&&this.gl.uniform4fv(this.texsizeLoc,new Float32Array([this.texsizeX,this.texsizeY,1/this.texsizeX,1/this.texsizeY])),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),e}()}),"./src/rendering/shaders/resample.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
       const vec2 halfmad = vec2(0.5);
       in vec2 aPos;
       out vec2 uv;
       void main(void) {
         gl_Position = vec4(aPos, 0.0, 1.0);
         uv = aPos * halfmad + halfmad;
       }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
       precision ${this.floatPrecision} float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;

       void main(void) {
         fragColor = vec4(texture(uTexture, uv).rgb, 1.0);
       }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`uTexture`)}},{key:`renderQuadTexture`,value:function(e){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.uniform1i(this.textureLoc,0),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),e}()}),"./src/rendering/shaders/shaderUtils.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return a});var r=/uniform sampler2D sampler_(?:.+?);/g,i=/uniform sampler2D sampler_(.+?);/,a=function(){function e(){if(!(this instanceof e))throw TypeError(`Cannot call a class as a function`)}return function(e,t,n){return n&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e,n),e}(e,null,[{key:`getShaderParts`,value:function(e){var t=e.indexOf(`shader_body`);if(e&&t>-1){var n=e.substring(0,t),r=e.substring(t),i=r.indexOf(`{`),a=r.lastIndexOf(`}`);return[n,r.substring(i+1,a)]}return[``,e]}},{key:`getFragmentFloatPrecision`,value:function(e){return e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0?`highp`:e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}},{key:`getUserSamplers`,value:function(e){var t=[],n=e.match(r);if(n&&n.length>0)for(var a=0;a<n.length;a++){var o=n[a].match(i);if(o&&o.length>0){var s=o[1];t.push({sampler:s})}}return t}}]),e}()}),"./src/rendering/shaders/warp.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t,n,i){var a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.noise=n,this.image=i,this.texsizeX=a.texsizeX,this.texsizeY=a.texsizeY,this.mesh_width=a.mesh_width,this.mesh_height=a.mesh_height,this.aspectx=a.aspectx,this.aspecty=a.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions(),this.indexBuf=t.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.warpUvVertexBuf=this.gl.createBuffer(),this.warpColorVertexBuf=this.gl.createBuffer(),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.mainSampler=this.gl.createSampler(),this.mainSamplerFW=this.gl.createSampler(),this.mainSamplerFC=this.gl.createSampler(),this.mainSamplerPW=this.gl.createSampler(),this.mainSamplerPC=this.gl.createSampler(),t.samplerParameteri(this.mainSampler,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.samplerParameteri(this.mainSampler,t.TEXTURE_MAG_FILTER,t.LINEAR),t.samplerParameteri(this.mainSampler,t.TEXTURE_WRAP_S,t.REPEAT),t.samplerParameteri(this.mainSampler,t.TEXTURE_WRAP_T,t.REPEAT),t.samplerParameteri(this.mainSamplerFW,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.samplerParameteri(this.mainSamplerFW,t.TEXTURE_MAG_FILTER,t.LINEAR),t.samplerParameteri(this.mainSamplerFW,t.TEXTURE_WRAP_S,t.REPEAT),t.samplerParameteri(this.mainSamplerFW,t.TEXTURE_WRAP_T,t.REPEAT),t.samplerParameteri(this.mainSamplerFC,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.samplerParameteri(this.mainSamplerFC,t.TEXTURE_MAG_FILTER,t.LINEAR),t.samplerParameteri(this.mainSamplerFC,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.samplerParameteri(this.mainSamplerFC,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.samplerParameteri(this.mainSamplerPW,t.TEXTURE_MIN_FILTER,t.NEAREST_MIPMAP_NEAREST),t.samplerParameteri(this.mainSamplerPW,t.TEXTURE_MAG_FILTER,t.NEAREST),t.samplerParameteri(this.mainSamplerPW,t.TEXTURE_WRAP_S,t.REPEAT),t.samplerParameteri(this.mainSamplerPW,t.TEXTURE_WRAP_T,t.REPEAT),t.samplerParameteri(this.mainSamplerPC,t.TEXTURE_MIN_FILTER,t.NEAREST_MIPMAP_NEAREST),t.samplerParameteri(this.mainSamplerPC,t.TEXTURE_MAG_FILTER,t.NEAREST),t.samplerParameteri(this.mainSamplerPC,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.samplerParameteri(this.mainSamplerPC,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`buildPositions`,value:function(){for(var e=this.mesh_width,t=this.mesh_height,n=e+1,r=t+1,i=2/e,a=2/t,o=[],s=0;s<r;s++)for(var c=s*a-1,l=0;l<n;l++){var u=l*i-1;o.push(u,-c,0)}for(var d=[],f=0;f<t;f++)for(var p=0;p<e;p++){var m=p+n*f,h=p+n*(f+1),g=p+1+n*(f+1),_=p+1+n*f;d.push(m,h,_),d.push(h,g,_)}this.vertices=new Float32Array(o),this.indices=new Uint16Array(d)}},{key:`updateGlobals`,value:function(e){this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.mesh_width=e.mesh_width,this.mesh_height=e.mesh_height,this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions()}},{key:`createShader`,value:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:``,t,n;if(e.length===0)t=`ret = texture(sampler_main, uv).rgb * decay;`,n=``;else{var i=r.default.getShaderParts(e);n=i[0],t=i[1]}t=t.replace(/texture2D/g,`texture`),t=t.replace(/texture3D/g,`texture`),this.userTextures=r.default.getUserSamplers(n),this.shaderProgram=this.gl.createProgram();var a=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(a,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      const vec2 halfmad = vec2(0.5);
                                      in vec2 aPos;
                                      in vec2 aWarpUv;
                                      in vec4 aWarpColor;
                                      out vec2 uv;
                                      out vec2 uv_orig;
                                      out vec4 vColor;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 0.0, 1.0);
                                        uv_orig = aPos * halfmad + halfmad;
                                        uv = aWarpUv;
                                        vColor = aWarpColor;
                                      }`),this.gl.compileShader(a);var o=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(o,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      precision mediump sampler3D;

                                      in vec2 uv;
                                      in vec2 uv_orig;
                                      in vec4 vColor;
                                      out vec4 fragColor;
                                      uniform sampler2D sampler_main;
                                      uniform sampler2D sampler_fw_main;
                                      uniform sampler2D sampler_fc_main;
                                      uniform sampler2D sampler_pw_main;
                                      uniform sampler2D sampler_pc_main;
                                      uniform sampler2D sampler_blur1;
                                      uniform sampler2D sampler_blur2;
                                      uniform sampler2D sampler_blur3;
                                      uniform sampler2D sampler_noise_lq;
                                      uniform sampler2D sampler_noise_lq_lite;
                                      uniform sampler2D sampler_noise_mq;
                                      uniform sampler2D sampler_noise_hq;
                                      uniform sampler2D sampler_pw_noise_lq;
                                      uniform sampler3D sampler_noisevol_lq;
                                      uniform sampler3D sampler_noisevol_hq;
                                      uniform float time;
                                      uniform float decay;
                                      uniform vec2 resolution;
                                      uniform vec4 aspect;
                                      uniform vec4 texsize;
                                      uniform vec4 texsize_noise_lq;
                                      uniform vec4 texsize_noise_mq;
                                      uniform vec4 texsize_noise_hq;
                                      uniform vec4 texsize_noise_lq_lite;
                                      uniform vec4 texsize_noisevol_lq;
                                      uniform vec4 texsize_noisevol_hq;

                                      uniform float bass;
                                      uniform float mid;
                                      uniform float treb;
                                      uniform float vol;
                                      uniform float bass_att;
                                      uniform float mid_att;
                                      uniform float treb_att;
                                      uniform float vol_att;

                                      uniform float frame;
                                      uniform float fps;

                                      uniform vec4 _qa;
                                      uniform vec4 _qb;
                                      uniform vec4 _qc;
                                      uniform vec4 _qd;
                                      uniform vec4 _qe;
                                      uniform vec4 _qf;
                                      uniform vec4 _qg;
                                      uniform vec4 _qh;

                                      #define q1 _qa.x
                                      #define q2 _qa.y
                                      #define q3 _qa.z
                                      #define q4 _qa.w
                                      #define q5 _qb.x
                                      #define q6 _qb.y
                                      #define q7 _qb.z
                                      #define q8 _qb.w
                                      #define q9 _qc.x
                                      #define q10 _qc.y
                                      #define q11 _qc.z
                                      #define q12 _qc.w
                                      #define q13 _qd.x
                                      #define q14 _qd.y
                                      #define q15 _qd.z
                                      #define q16 _qd.w
                                      #define q17 _qe.x
                                      #define q18 _qe.y
                                      #define q19 _qe.z
                                      #define q20 _qe.w
                                      #define q21 _qf.x
                                      #define q22 _qf.y
                                      #define q23 _qf.z
                                      #define q24 _qf.w
                                      #define q25 _qg.x
                                      #define q26 _qg.y
                                      #define q27 _qg.z
                                      #define q28 _qg.w
                                      #define q29 _qh.x
                                      #define q30 _qh.y
                                      #define q31 _qh.z
                                      #define q32 _qh.w

                                      uniform vec4 slow_roam_cos;
                                      uniform vec4 roam_cos;
                                      uniform vec4 slow_roam_sin;
                                      uniform vec4 roam_sin;

                                      uniform float blur1_min;
                                      uniform float blur1_max;
                                      uniform float blur2_min;
                                      uniform float blur2_max;
                                      uniform float blur3_min;
                                      uniform float blur3_max;

                                      uniform float scale1;
                                      uniform float scale2;
                                      uniform float scale3;
                                      uniform float bias1;
                                      uniform float bias2;
                                      uniform float bias3;

                                      uniform vec4 rand_frame;
                                      uniform vec4 rand_preset;

                                      float PI = ${Math.PI};

                                      ${n}

                                      void main(void) {
                                        vec3 ret;
                                        float rad = length(uv_orig - 0.5);
                                        float ang = atan(uv_orig.x - 0.5, uv_orig.y - 0.5);

                                        ${t}

                                        fragColor = vec4(ret, 1.0) * vColor;
                                      }`),this.gl.compileShader(o),this.gl.attachShader(this.shaderProgram,a),this.gl.attachShader(this.shaderProgram,o),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.warpUvLocation=this.gl.getAttribLocation(this.shaderProgram,`aWarpUv`),this.warpColorLocation=this.gl.getAttribLocation(this.shaderProgram,`aWarpColor`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_main`),this.textureFWLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_fw_main`),this.textureFCLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_fc_main`),this.texturePWLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_pw_main`),this.texturePCLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_pc_main`),this.blurTexture1Loc=this.gl.getUniformLocation(this.shaderProgram,`sampler_blur1`),this.blurTexture2Loc=this.gl.getUniformLocation(this.shaderProgram,`sampler_blur2`),this.blurTexture3Loc=this.gl.getUniformLocation(this.shaderProgram,`sampler_blur3`),this.noiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noise_lq`),this.noiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noise_mq`),this.noiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noise_hq`),this.noiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noise_lq_lite`),this.noisePointLQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_pw_noise_lq`),this.noiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noisevol_lq`),this.noiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_noisevol_hq`),this.decayLoc=this.gl.getUniformLocation(this.shaderProgram,`decay`),this.texsizeLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize`),this.texsizeNoiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noise_lq`),this.texsizeNoiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noise_mq`),this.texsizeNoiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noise_hq`),this.texsizeNoiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noise_lq_lite`),this.texsizeNoiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noisevol_lq`),this.texsizeNoiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,`texsize_noisevol_hq`),this.resolutionLoc=this.gl.getUniformLocation(this.shaderProgram,`resolution`),this.aspectLoc=this.gl.getUniformLocation(this.shaderProgram,`aspect`),this.bassLoc=this.gl.getUniformLocation(this.shaderProgram,`bass`),this.midLoc=this.gl.getUniformLocation(this.shaderProgram,`mid`),this.trebLoc=this.gl.getUniformLocation(this.shaderProgram,`treb`),this.volLoc=this.gl.getUniformLocation(this.shaderProgram,`vol`),this.bassAttLoc=this.gl.getUniformLocation(this.shaderProgram,`bass_att`),this.midAttLoc=this.gl.getUniformLocation(this.shaderProgram,`mid_att`),this.trebAttLoc=this.gl.getUniformLocation(this.shaderProgram,`treb_att`),this.volAttLoc=this.gl.getUniformLocation(this.shaderProgram,`vol_att`),this.timeLoc=this.gl.getUniformLocation(this.shaderProgram,`time`),this.frameLoc=this.gl.getUniformLocation(this.shaderProgram,`frame`),this.fpsLoc=this.gl.getUniformLocation(this.shaderProgram,`fps`),this.blur1MinLoc=this.gl.getUniformLocation(this.shaderProgram,`blur1_min`),this.blur1MaxLoc=this.gl.getUniformLocation(this.shaderProgram,`blur1_max`),this.blur2MinLoc=this.gl.getUniformLocation(this.shaderProgram,`blur2_min`),this.blur2MaxLoc=this.gl.getUniformLocation(this.shaderProgram,`blur2_max`),this.blur3MinLoc=this.gl.getUniformLocation(this.shaderProgram,`blur3_min`),this.blur3MaxLoc=this.gl.getUniformLocation(this.shaderProgram,`blur3_max`),this.scale1Loc=this.gl.getUniformLocation(this.shaderProgram,`scale1`),this.scale2Loc=this.gl.getUniformLocation(this.shaderProgram,`scale2`),this.scale3Loc=this.gl.getUniformLocation(this.shaderProgram,`scale3`),this.bias1Loc=this.gl.getUniformLocation(this.shaderProgram,`bias1`),this.bias2Loc=this.gl.getUniformLocation(this.shaderProgram,`bias2`),this.bias3Loc=this.gl.getUniformLocation(this.shaderProgram,`bias3`),this.randPresetLoc=this.gl.getUniformLocation(this.shaderProgram,`rand_preset`),this.randFrameLoc=this.gl.getUniformLocation(this.shaderProgram,`rand_frame`),this.qaLoc=this.gl.getUniformLocation(this.shaderProgram,`_qa`),this.qbLoc=this.gl.getUniformLocation(this.shaderProgram,`_qb`),this.qcLoc=this.gl.getUniformLocation(this.shaderProgram,`_qc`),this.qdLoc=this.gl.getUniformLocation(this.shaderProgram,`_qd`),this.qeLoc=this.gl.getUniformLocation(this.shaderProgram,`_qe`),this.qfLoc=this.gl.getUniformLocation(this.shaderProgram,`_qf`),this.qgLoc=this.gl.getUniformLocation(this.shaderProgram,`_qg`),this.qhLoc=this.gl.getUniformLocation(this.shaderProgram,`_qh`),this.slowRoamCosLoc=this.gl.getUniformLocation(this.shaderProgram,`slow_roam_cos`),this.roamCosLoc=this.gl.getUniformLocation(this.shaderProgram,`roam_cos`),this.slowRoamSinLoc=this.gl.getUniformLocation(this.shaderProgram,`slow_roam_sin`),this.roamSinLoc=this.gl.getUniformLocation(this.shaderProgram,`roam_sin`);for(var s=0;s<this.userTextures.length;s++){var c=this.userTextures[s];c.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`sampler_${c.sampler}`)}}},{key:`updateShader`,value:function(e){this.createShader(e)}},{key:`bindBlurVals`,value:function(e,t){var n=e[0],r=e[1],i=e[2],a=t[0],o=t[1],s=t[2],c=a-n,l=o-r,u=s-i;this.gl.uniform1f(this.blur1MinLoc,n),this.gl.uniform1f(this.blur1MaxLoc,a),this.gl.uniform1f(this.blur2MinLoc,r),this.gl.uniform1f(this.blur2MaxLoc,o),this.gl.uniform1f(this.blur3MinLoc,i),this.gl.uniform1f(this.blur3MaxLoc,s),this.gl.uniform1f(this.scale1Loc,c),this.gl.uniform1f(this.scale2Loc,l),this.gl.uniform1f(this.scale3Loc,u),this.gl.uniform1f(this.bias1Loc,n),this.gl.uniform1f(this.bias2Loc,r),this.gl.uniform1f(this.bias3Loc,i)}},{key:`renderQuadTexture`,value:function(e,t,n,r,i,a,o,s,c,l){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.warpUvVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,c,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.warpUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.warpUvLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.warpColorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,l,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.warpColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.warpColorLocation);var u=s.wrap===0?this.gl.CLAMP_TO_EDGE:this.gl.REPEAT;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,u),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,u),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),this.gl.activeTexture(this.gl.TEXTURE1),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(1,this.mainSamplerFW),this.gl.uniform1i(this.textureFWLoc,1),this.gl.activeTexture(this.gl.TEXTURE2),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(2,this.mainSamplerFC),this.gl.uniform1i(this.textureFCLoc,2),this.gl.activeTexture(this.gl.TEXTURE3),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(3,this.mainSamplerPW),this.gl.uniform1i(this.texturePWLoc,3),this.gl.activeTexture(this.gl.TEXTURE4),this.gl.bindTexture(this.gl.TEXTURE_2D,t),this.gl.bindSampler(4,this.mainSamplerPC),this.gl.uniform1i(this.texturePCLoc,4),this.gl.activeTexture(this.gl.TEXTURE5),this.gl.bindTexture(this.gl.TEXTURE_2D,n),this.gl.uniform1i(this.blurTexture1Loc,5),this.gl.activeTexture(this.gl.TEXTURE6),this.gl.bindTexture(this.gl.TEXTURE_2D,r),this.gl.uniform1i(this.blurTexture2Loc,6),this.gl.activeTexture(this.gl.TEXTURE7),this.gl.bindTexture(this.gl.TEXTURE_2D,i),this.gl.uniform1i(this.blurTexture3Loc,7),this.gl.activeTexture(this.gl.TEXTURE8),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.uniform1i(this.noiseLQLoc,8),this.gl.activeTexture(this.gl.TEXTURE9),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexMQ),this.gl.uniform1i(this.noiseMQLoc,9),this.gl.activeTexture(this.gl.TEXTURE10),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexHQ),this.gl.uniform1i(this.noiseHQLoc,10),this.gl.activeTexture(this.gl.TEXTURE11),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQLite),this.gl.uniform1i(this.noiseLQLiteLoc,11),this.gl.activeTexture(this.gl.TEXTURE12),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.bindSampler(12,this.noise.noiseTexPointLQ),this.gl.uniform1i(this.noisePointLQLoc,12),this.gl.activeTexture(this.gl.TEXTURE13),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolLQ),this.gl.uniform1i(this.noiseVolLQLoc,13),this.gl.activeTexture(this.gl.TEXTURE14),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolHQ),this.gl.uniform1i(this.noiseVolHQLoc,14);for(var d=0;d<this.userTextures.length;d++){var f=this.userTextures[d];this.gl.activeTexture(this.gl.TEXTURE15+d),this.gl.bindTexture(this.gl.TEXTURE_2D,this.image.getTexture(f.sampler)),this.gl.uniform1i(f.textureLoc,15+d)}this.gl.uniform1f(this.decayLoc,s.decay),this.gl.uniform2fv(this.resolutionLoc,[this.texsizeX,this.texsizeY]),this.gl.uniform4fv(this.aspectLoc,[this.aspectx,this.aspecty,this.invAspectx,this.invAspecty]),this.gl.uniform4fv(this.texsizeLoc,[this.texsizeX,this.texsizeY,1/this.texsizeX,1/this.texsizeY]),this.gl.uniform4fv(this.texsizeNoiseLQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseMQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseHQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseLQLiteLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolLQLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolHQLoc,[32,32,1/32,1/32]),this.gl.uniform1f(this.bassLoc,s.bass),this.gl.uniform1f(this.midLoc,s.mid),this.gl.uniform1f(this.trebLoc,s.treb),this.gl.uniform1f(this.volLoc,(s.bass+s.mid+s.treb)/3),this.gl.uniform1f(this.bassAttLoc,s.bass_att),this.gl.uniform1f(this.midAttLoc,s.mid_att),this.gl.uniform1f(this.trebAttLoc,s.treb_att),this.gl.uniform1f(this.volAttLoc,(s.bass_att+s.mid_att+s.treb_att)/3),this.gl.uniform1f(this.timeLoc,s.time),this.gl.uniform1f(this.frameLoc,s.frame),this.gl.uniform1f(this.fpsLoc,s.fps),this.gl.uniform4fv(this.randPresetLoc,s.rand_preset),this.gl.uniform4fv(this.randFrameLoc,new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()])),this.gl.uniform4fv(this.qaLoc,new Float32Array([s.q1||0,s.q2||0,s.q3||0,s.q4||0])),this.gl.uniform4fv(this.qbLoc,new Float32Array([s.q5||0,s.q6||0,s.q7||0,s.q8||0])),this.gl.uniform4fv(this.qcLoc,new Float32Array([s.q9||0,s.q10||0,s.q11||0,s.q12||0])),this.gl.uniform4fv(this.qdLoc,new Float32Array([s.q13||0,s.q14||0,s.q15||0,s.q16||0])),this.gl.uniform4fv(this.qeLoc,new Float32Array([s.q17||0,s.q18||0,s.q19||0,s.q20||0])),this.gl.uniform4fv(this.qfLoc,new Float32Array([s.q21||0,s.q22||0,s.q23||0,s.q24||0])),this.gl.uniform4fv(this.qgLoc,new Float32Array([s.q25||0,s.q26||0,s.q27||0,s.q28||0])),this.gl.uniform4fv(this.qhLoc,new Float32Array([s.q29||0,s.q30||0,s.q31||0,s.q32||0])),this.gl.uniform4fv(this.slowRoamCosLoc,[.5+.5*Math.cos(s.time*.005),.5+.5*Math.cos(s.time*.008),.5+.5*Math.cos(s.time*.013),.5+.5*Math.cos(s.time*.022)]),this.gl.uniform4fv(this.roamCosLoc,[.5+.5*Math.cos(s.time*.3),.5+.5*Math.cos(s.time*1.3),.5+.5*Math.cos(s.time*5),.5+.5*Math.cos(s.time*20)]),this.gl.uniform4fv(this.slowRoamSinLoc,[.5+.5*Math.sin(s.time*.005),.5+.5*Math.sin(s.time*.008),.5+.5*Math.sin(s.time*.013),.5+.5*Math.sin(s.time*.022)]),this.gl.uniform4fv(this.roamSinLoc,[.5+.5*Math.sin(s.time*.3),.5+.5*Math.sin(s.time*1.3),.5+.5*Math.sin(s.time*5),.5+.5*Math.sin(s.time*20)]),this.bindBlurVals(a,o),e?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA):this.gl.disable(this.gl.BLEND),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0),e||this.gl.enable(this.gl.BLEND)}}]),e}()}),"./src/rendering/shapes/customShape.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return a});var r=n(`./src/utils.js`),i=n(`./src/rendering/shaders/shaderUtils.js`),a=function(){function e(t,n,r){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.index=t,this.gl=n,this.positions=new Float32Array(309),this.colors=new Float32Array(412),this.uvs=new Float32Array(206),this.borderPositions=new Float32Array(306),this.texsizeX=r.texsizeX,this.texsizeY=r.texsizeY,this.mesh_width=r.mesh_width,this.mesh_height=r.mesh_height,this.aspectx=r.aspectx,this.aspecty=r.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.uvVertexBuf=this.gl.createBuffer(),this.borderPositionVertexBuf=this.gl.createBuffer(),this.floatPrecision=i.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.createBorderShader(),this.mainSampler=this.gl.createSampler(),n.samplerParameteri(this.mainSampler,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.samplerParameteri(this.mainSampler,n.TEXTURE_MAG_FILTER,n.LINEAR),n.samplerParameteri(this.mainSampler,n.TEXTURE_WRAP_S,n.REPEAT),n.samplerParameteri(this.mainSampler,n.TEXTURE_WRAP_T,n.REPEAT)}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`updateGlobals`,value:function(e){this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.mesh_width=e.mesh_width,this.mesh_height=e.mesh_height,this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      in vec3 aPos;
                                      in vec4 aColor;
                                      in vec2 aUv;
                                      out vec4 vColor;
                                      out vec2 vUv;
                                      void main(void) {
                                        vColor = aColor;
                                        vUv = aUv;
                                        gl_Position = vec4(aPos, 1.0);
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      uniform sampler2D uTexture;
                                      uniform float uTextured;
                                      in vec4 vColor;
                                      in vec2 vUv;
                                      out vec4 fragColor;
                                      void main(void) {
                                        if (uTextured != 0.0) {
                                          fragColor = texture(uTexture, vUv) * vColor;
                                        } else {
                                          fragColor = vColor;
                                        }
                                      }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.aPosLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.aColorLocation=this.gl.getAttribLocation(this.shaderProgram,`aColor`),this.aUvLocation=this.gl.getAttribLocation(this.shaderProgram,`aUv`),this.texturedLoc=this.gl.getUniformLocation(this.shaderProgram,`uTextured`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`uTexture`)}},{key:`createBorderShader`,value:function(){this.borderShaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      in vec3 aBorderPos;
                                      uniform vec2 thickOffset;
                                      void main(void) {
                                        gl_Position = vec4(aBorderPos +
                                                           vec3(thickOffset, 0.0), 1.0);
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      out vec4 fragColor;
                                      uniform vec4 uBorderColor;
                                      void main(void) {
                                        fragColor = uBorderColor;
                                      }`),this.gl.compileShader(t),this.gl.attachShader(this.borderShaderProgram,e),this.gl.attachShader(this.borderShaderProgram,t),this.gl.linkProgram(this.borderShaderProgram),this.aBorderPosLoc=this.gl.getAttribLocation(this.borderShaderProgram,`aBorderPos`),this.uBorderColorLoc=this.gl.getUniformLocation(this.borderShaderProgram,`uBorderColor`),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,`thickOffset`)}},{key:`drawCustomShape`,value:function(e,t,n,i,a){if(i.baseVals.enabled!==0){this.setupShapeBuffers(n.mdVSFrame);for(var o=Object.assign({},n.mdVSShapes[this.index],n.mdVSFrameMapShapes[this.index],n.mdVSQAfterFrame,n.mdVSTShapeInits[this.index],t),s=r.default.cloneVars(o),c=Math.clamp(o.num_inst,1,1024),l=0;l<c;l++){o.instance=l,o.x=s.x,o.y=s.y,o.rad=s.rad,o.ang=s.ang,o.r=s.r,o.g=s.g,o.b=s.b,o.a=s.a,o.r2=s.r2,o.g2=s.g2,o.b2=s.b2,o.a2=s.a2,o.border_r=s.border_r,o.border_g=s.border_g,o.border_b=s.border_b,o.border_a=s.border_a,o.thickoutline=s.thickoutline,o.textured=s.textured,o.tex_zoom=s.tex_zoom,o.tex_ang=s.tex_ang,o.additive=s.additive;var u=i.frame_eqs(o),d=u.sides;d=Math.clamp(d,3,100),d=Math.floor(d);var f=u.rad,p=u.ang,m=u.x*2-1,h=u.y*-2+1,g=u.r,_=u.g,v=u.b,y=u.a,b=u.r2,x=u.g2,S=u.b2,C=u.a2,w=u.border_r,T=u.border_g,E=u.border_b,D=u.border_a;this.borderColor=[w,T,E,D*e];var O=u.thickoutline,k=u.textured,A=u.tex_zoom,j=u.tex_ang,M=u.additive,N=this.borderColor[3]>0,ee=Math.abs(k)>=1,P=Math.abs(O)>=1,F=Math.abs(M)>=1;this.positions[0]=m,this.positions[1]=h,this.positions[2]=0,this.colors[0]=g,this.colors[1]=_,this.colors[2]=v,this.colors[3]=y*e,ee&&(this.uvs[0]=.5,this.uvs[1]=.5);for(var I=Math.PI*.25,L=1;L<=d+1;L++){var R=(L-1)/d*2*Math.PI,z=R+p+I;if(this.positions[L*3+0]=m+f*Math.cos(z)*this.aspecty,this.positions[L*3+1]=h+f*Math.sin(z),this.positions[L*3+2]=0,this.colors[L*4+0]=b,this.colors[L*4+1]=x,this.colors[L*4+2]=S,this.colors[L*4+3]=C*e,ee){var te=R+j+I;this.uvs[L*2+0]=.5+.5*Math.cos(te)/A*this.aspecty,this.uvs[L*2+1]=.5+.5*Math.sin(te)/A}N&&(this.borderPositions[(L-1)*3+0]=this.positions[L*3+0],this.borderPositions[(L-1)*3+1]=this.positions[L*3+1],this.borderPositions[(L-1)*3+2]=this.positions[L*3+2])}this.mdVSShapeFrame=u,this.drawCustomShapeInstance(a,d,ee,N,P,F)}var ne=n.mdVSUserKeysShapes[this.index],B=r.default.pick(this.mdVSShapeFrame,ne);n.mdVSFrameMapShapes[this.index]=B}}},{key:`setupShapeBuffers`,value:function(e){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.colors,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.uvVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.uvs,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aUvLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.borderPositionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.borderPositions,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aBorderPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aBorderPosLoc);var t=e.wrap===0?this.gl.CLAMP_TO_EDGE:this.gl.REPEAT;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,t),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,t)}},{key:`drawCustomShapeInstance`,value:function(e,t,n,r,i,a){this.gl.useProgram(this.shaderProgram);var o=new Float32Array(this.positions.buffer,0,(t+2)*3);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,o),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation);var s=new Float32Array(this.colors.buffer,0,(t+2)*4);if(this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,s),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),n){var c=new Float32Array(this.uvs.buffer,0,(t+2)*2);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.uvVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,c),this.gl.vertexAttribPointer(this.aUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aUvLocation)}if(this.gl.uniform1f(this.texturedLoc,+!!n),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,e),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),a?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_FAN,0,t+2),r){this.gl.useProgram(this.borderShaderProgram);var l=new Float32Array(this.borderPositions.buffer,0,(t+1)*3);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.borderPositionVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,l),this.gl.vertexAttribPointer(this.aBorderPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aBorderPosLoc),this.gl.uniform4fv(this.uBorderColorLoc,this.borderColor);for(var u=i?4:1,d=0;d<u;d++){var f=2;d===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):d===1?this.gl.uniform2fv(this.thickOffsetLoc,[f/this.texsizeX,0]):d===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,f/this.texsizeY]):d===3&&this.gl.uniform2fv(this.thickOffsetLoc,[f/this.texsizeX,f/this.texsizeY]),this.gl.drawArrays(this.gl.LINE_STRIP,0,t+1)}}}}]),e}()}),"./src/rendering/sprites/border.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.positions=new Float32Array(72),this.aspectx=n.aspectx,this.aspecty=n.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.vertexBuf=this.gl.createBuffer()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`updateGlobals`,value:function(e){this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      in vec3 aPos;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 1.0);
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      out vec4 fragColor;
                                      uniform vec4 u_color;
                                      void main(void) {
                                        fragColor = u_color;
                                      }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,`u_color`)}},{key:`addTriangle`,value:function(e,t,n,r){this.positions[e+0]=t[0],this.positions[e+1]=t[1],this.positions[e+2]=t[2],this.positions[e+3]=n[0],this.positions[e+4]=n[1],this.positions[e+5]=n[2],this.positions[e+6]=r[0],this.positions[e+7]=r[1],this.positions[e+8]=r[2]}},{key:`generateBorder`,value:function(e,t,n){if(t>0&&e[3]>0){var r=2,i=2,a=r/2,o=i/2,s=n/2,c=t/2+s,l=s*r,u=s*i,d=c*r,f=c*i,p=[-a+l,-o+f,0],m=[-a+l,o-f,0],h=[-a+d,o-f,0],g=[-a+d,-o+f,0];return this.addTriangle(0,g,m,p),this.addTriangle(9,g,h,m),p=[a-l,-o+f,0],m=[a-l,o-f,0],h=[a-d,o-f,0],g=[a-d,-o+f,0],this.addTriangle(18,p,m,g),this.addTriangle(27,m,h,g),p=[-a+l,-o+u,0],m=[-a+l,f-o,0],h=[a-l,f-o,0],g=[a-l,-o+u,0],this.addTriangle(36,g,m,p),this.addTriangle(45,g,h,m),p=[-a+l,o-u,0],m=[-a+l,o-f,0],h=[a-l,o-f,0],g=[a-l,o-u,0],this.addTriangle(54,p,m,g),this.addTriangle(63,m,h,g),!0}return!1}},{key:`drawBorder`,value:function(e,t,n){this.generateBorder(e,t,n)&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,e),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLES,0,this.positions.length/3))}}]),e}()}),"./src/rendering/sprites/darkenCenter.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t,n){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.aspectx=n.aspectx,this.aspecty=n.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.generatePositions(),this.colors=new Float32Array([0,0,0,3/32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`updateGlobals`,value:function(e){this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.generatePositions()}},{key:`generatePositions`,value:function(){this.positions=new Float32Array([0,0,0,-.05*this.aspecty,0,0,0,-.05,0,.05*this.aspecty,0,0,0,.05,0,-.05*this.aspecty,0,0])}},{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      in vec3 aPos;
                                      in vec4 aColor;
                                      out vec4 vColor;
                                      void main(void) {
                                        vColor = aColor;
                                        gl_Position = vec4(aPos, 1.0);
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      in vec4 vColor;
                                      out vec4 fragColor;
                                      void main(void) {
                                        fragColor = vColor;
                                      }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.aPosLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.aColorLocation=this.gl.getAttribLocation(this.shaderProgram,`aColor`)}},{key:`drawDarkenCenter`,value:function(e){e.darken_center!==0&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.colors,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_FAN,0,this.positions.length/3))}}]),e}()}),"./src/rendering/text/titleText.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return i});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=function(){function e(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.texsizeX=n.texsizeX,this.texsizeY=n.texsizeY,this.aspectx=n.aspectx,this.aspecty=n.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions(),this.textTexture=this.gl.createTexture(),this.indexBuf=t.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.vertexBuf=this.gl.createBuffer(),this.canvas=document.createElement(`canvas`),this.canvas.width=this.texsizeX,this.canvas.height=this.texsizeY,this.context2D=this.canvas.getContext(`2d`),this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`generateTitleTexture`,value:function(e){this.context2D.clearRect(0,0,this.texsizeX,this.texsizeY),this.fontSize=Math.floor(16*(this.texsizeX/256)),this.fontSize=Math.max(this.fontSize,6),this.context2D.font=`italic ${this.fontSize}px Times New Roman`;var t=e,n=this.context2D.measureText(t).width;if(n>this.texsizeX){var r=.91*(this.texsizeX/n);t=`${t.substring(0,Math.floor(t.length*r))}...`,n=this.context2D.measureText(t).width}this.context2D.fillStyle=`#FFFFFF`,this.context2D.fillText(t,(this.texsizeX-n)/2,this.texsizeY/2);var i=new Uint8Array(this.context2D.getImageData(0,0,this.texsizeX,this.texsizeY).data.buffer);this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,!0),this.gl.bindTexture(this.gl.TEXTURE_2D,this.textTexture),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.texsizeX,this.texsizeY,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,i),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.bindTexture(this.gl.TEXTURE_2D,null)}},{key:`updateGlobals`,value:function(e){this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.canvas.width=this.texsizeX,this.canvas.height=this.texsizeY}},{key:`buildPositions`,value:function(){for(var e=[],t=0;t<8;t++)for(var n=t*.2857142857142857-1,r=0;r<16;r++){var i=r*.13333333333333333-1;e.push(i,-n,0)}for(var a=[],o=0;o<7;o++)for(var s=0;s<15;s++){var c=s+16*o,l=s+16*(o+1),u=s+1+16*(o+1),d=s+1+16*o;a.push(c,l,d),a.push(l,u,d)}this.vertices=new Float32Array(e),this.indices=new Uint16Array(a)}},{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
       const vec2 halfmad = vec2(0.5);
       in vec2 aPos;
       in vec2 aUv;
       out vec2 uv_orig;
       out vec2 uv;
       void main(void) {
         gl_Position = vec4(aPos, 0.0, 1.0);
         uv_orig = aPos * halfmad + halfmad;
         uv = aUv;
       }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
       precision ${this.floatPrecision} float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv_orig;
       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;
       uniform float textColor;

       void main(void) {
         fragColor = texture(uTexture, uv) * vec4(textColor);
       }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.uvLocation=this.gl.getAttribLocation(this.shaderProgram,`aUv`),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,`uTexture`),this.textColorLoc=this.gl.getUniformLocation(this.shaderProgram,`textColor`)}},{key:`generateUvs`,value:function(e,t,n){for(var r=[],i=0;i<8;i++)for(var a=0;a<16;a++){var o=a/15,s=(i/7-.5)*.75+.5,c=o*2-1,l=s*2-1;e>=1&&(l+=1/this.texsizeY),r.push(c,t?l:-l)}for(var u=Math.max(0,1-e*1.5)**1.8*1.3,d=0;d<8;d++)for(var f=0;f<16;f++){var p=d*16+f;r[p]+=u*.07*Math.sin(n.time*.31+r[p]*.39-r[p+1]*1.94),r[p]+=u*.044*Math.sin(n.time*.81-r[p]*1.91+r[p+1]*.27),r[p]+=u*.061*Math.sin(n.time*1.31+r[p]*.61+r[p+1]*.74),r[p+1]+=u*.061*Math.sin(n.time*.37+r[p]*1.83+r[p+1]*.69),r[p+1]+=u*.07*Math.sin(n.time*.67+r[p]*.42-r[p+1]*1.39),r[p+1]+=u*.087*Math.sin(n.time*1.07+r[p]*3.55+r[p+1]*.89)}for(var m=1.01/(e**.21+.01),h=0;h<r.length/2;h++)r[h*2]*=m,r[h*2+1]*=m*this.invAspecty,r[h*2]=(r[h*2]+1)/2,r[h*2+1]=(r[h*2+1]+1)/2;return new Float32Array(r)}},{key:`renderTitle`,value:function(e,t,n){this.gl.useProgram(this.shaderProgram);var r=this.generateUvs(e,t,n);this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,r,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.uvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.uvLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,this.textTexture),this.gl.uniform1i(this.textureLoc,0),this.gl.uniform1f(this.textColorLoc,e**.3),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0)}}]),e}()}),"./src/rendering/waves/basicWaveform.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return o});var r=n(`./src/rendering/shaders/shaderUtils.js`),i=n(`./src/rendering/waves/waveUtils.js`);function a(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}var o=function(){function e(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.gl=t,this.positions=new Float32Array(1536),this.positions2=new Float32Array(1536),this.oldPositions=new Float32Array(1536),this.oldPositions2=new Float32Array(1536),this.smoothedPositions=new Float32Array(3069),this.smoothedPositions2=new Float32Array(3069),this.color=[0,0,0,1],this.texsizeX=n.texsizeX,this.texsizeY=n.texsizeY,this.aspectx=n.aspectx,this.aspecty=n.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.floatPrecision=r.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.vertexBuf=this.gl.createBuffer()}return function(e,t,n){return t&&a(e.prototype,t),n&&a(e,n),e}(e,[{key:`updateGlobals`,value:function(e){this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      in vec3 aPos;
                                      uniform vec2 thickOffset;
                                      void main(void) {
                                        gl_Position = vec4(aPos + vec3(thickOffset, 0.0), 1.0);
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      out vec4 fragColor;
                                      uniform vec4 u_color;
                                      void main(void) {
                                        fragColor = u_color;
                                      }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,`u_color`),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,`thickOffset`)}},{key:`generateWaveform`,value:function(t,n,r,a,o){var s=o.wave_a,c=(o.bass+o.mid+o.treb)/3;if(c>-.01&&s>.001&&r.length>0){var l=e.processWaveform(r,o),u=e.processWaveform(a,o),d=Math.floor(o.wave_mode)%8,f=Math.floor(o.old_wave_mode)%8,p=o.wave_x*2-1,m=o.wave_y*2-1;this.numVert=0,this.oldNumVert=0;for(var h=t&&d!==f?2:1,g=0;g<h;g++){var _=g===0?d:f,v=o.wave_mystery;(_===0||_===1||_===4)&&(v<-1||v>1)&&(v=v*.5+.5,v-=Math.floor(v),v=Math.abs(v),v=v*2-1);var y=void 0,b=void 0,x=void 0;if(g===0?(b=this.positions,x=this.positions2):(b=this.oldPositions,x=this.oldPositions2),s=o.wave_a,_===0){if(o.modwavealphabyvolume>0){var S=o.modwavealphaend-o.modwavealphastart;s*=(c-o.modwavealphastart)/S}s=Math.clamp(s,0,1),y=Math.floor(l.length/2)+1;for(var C=1/(y-1),w=Math.floor((l.length-y)/2),T=0;T<y-1;T++){var E=.5+.4*u[T+w]+v,D=T*C*2*Math.PI+o.time*.2;if(T<y/10){var O=T/(y*.1);O=.5-.5*Math.cos(O*Math.PI);var k=.5+.4*u[T+y+w]+v;E=(1-O)*k+E*O}b[T*3+0]=E*Math.cos(D)*this.aspecty+p,b[T*3+1]=E*Math.sin(D)*this.aspectx+m,b[T*3+2]=0}b[(y-1)*3+0]=b[0],b[(y-1)*3+1]=b[1],b[(y-1)*3+2]=0}else if(_===1){if(s*=1.25,o.modwavealphabyvolume>0){var A=o.modwavealphaend-o.modwavealphastart;s*=(c-o.modwavealphastart)/A}s=Math.clamp(s,0,1),y=Math.floor(l.length/2);for(var j=0;j<y;j++){var M=.53+.43*u[j]+v,N=l[j+32]*.5*Math.PI+o.time*2.3;b[j*3+0]=M*Math.cos(N)*this.aspecty+p,b[j*3+1]=M*Math.sin(N)*this.aspectx+m,b[j*3+2]=0}}else if(_===2){if(this.texsizeX<1024?s*=.09:this.texsizeX>=1024&&this.texsizeX<2048?s*=.11:s*=.13,o.modwavealphabyvolume>0){var ee=o.modwavealphaend-o.modwavealphastart;s*=(c-o.modwavealphastart)/ee}s=Math.clamp(s,0,1),y=l.length;for(var P=0;P<l.length;P++)b[P*3+0]=u[P]*this.aspecty+p,b[P*3+1]=l[(P+32)%l.length]*this.aspectx+m,b[P*3+2]=0}else if(_===3){if(this.texsizeX<1024?s*=.15:this.texsizeX>=1024&&this.texsizeX<2048?s*=.22:s*=.33,s*=1.3,s*=o.treb*o.treb,o.modwavealphabyvolume>0){var F=o.modwavealphaend-o.modwavealphastart;s*=(c-o.modwavealphastart)/F}s=Math.clamp(s,0,1),y=l.length;for(var I=0;I<l.length;I++)b[I*3+0]=u[I]*this.aspecty+p,b[I*3+1]=l[(I+32)%l.length]*this.aspectx+m,b[I*3+2]=0}else if(_===4){if(o.modwavealphabyvolume>0){var L=o.modwavealphaend-o.modwavealphastart;s*=(c-o.modwavealphastart)/L}s=Math.clamp(s,0,1),(y=l.length)>this.texsizeX/3&&(y=Math.floor(this.texsizeX/3));for(var R=1/y,z=Math.floor((l.length-y)/2),te=.45+.5*(v*.5+.5),ne=1-te,B=0;B<y;B++){var V=2*B*R+(p-1)+u[(B+25+z)%l.length]*.44,H=l[B+z]*.47+m;B>1&&(V=V*ne+te*(b[(B-1)*3+0]*2-b[(B-2)*3+0]),H=H*ne+te*(b[(B-1)*3+1]*2-b[(B-2)*3+1])),b[B*3+0]=V,b[B*3+1]=H,b[B*3+2]=0}}else if(_===5){if(this.texsizeX<1024?s*=.09:this.texsizeX>=1024&&this.texsizeX<2048?s*=.11:s*=.13,o.modwavealphabyvolume>0){var re=o.modwavealphaend-o.modwavealphastart;s*=(c-o.modwavealphastart)/re}s=Math.clamp(s,0,1);var U=Math.cos(o.time*.3),W=Math.sin(o.time*.3);y=l.length;for(var G=0;G<l.length;G++){var K=(G+32)%l.length,q=u[G]*l[K]+l[G]*u[K],ie=u[G]*u[G]-l[K]*l[K];b[G*3+0]=(q*U-ie*W)*(this.aspecty+p),b[G*3+1]=(q*W+ie*U)*(this.aspectx+m),b[G*3+2]=0}}else if(_===6||_===7){if(o.modwavealphabyvolume>0){var ae=o.modwavealphaend-o.modwavealphastart;s*=(c-o.modwavealphastart)/ae}s=Math.clamp(s,0,1),(y=Math.floor(l.length/2))>this.texsizeX/3&&(y=Math.floor(this.texsizeX/3));for(var oe=Math.floor((l.length-y)/2),se=Math.PI*.5*v,J=Math.cos(se),ce=Math.sin(se),Y=[p*Math.cos(se+Math.PI*.5)-J*3,p*Math.cos(se+Math.PI*.5)+J*3],X=[p*Math.sin(se+Math.PI*.5)-ce*3,p*Math.sin(se+Math.PI*.5)+ce*3],Z=0;Z<2;Z++)for(var le=0;le<4;le++){var ue=void 0,de=!1;switch(le){case 0:Y[Z]>1.1&&(ue=(1.1-Y[1-Z])/(Y[Z]-Y[1-Z]),de=!0);break;case 1:Y[Z]<-1.1&&(ue=(-1.1-Y[1-Z])/(Y[Z]-Y[1-Z]),de=!0);break;case 2:X[Z]>1.1&&(ue=(1.1-X[1-Z])/(X[Z]-X[1-Z]),de=!0);break;case 3:X[Z]<-1.1&&(ue=(-1.1-X[1-Z])/(X[Z]-X[1-Z]),de=!0)}if(de){var et=Y[Z]-Y[1-Z],tt=X[Z]-X[1-Z];Y[Z]=Y[1-Z]+et*ue,X[Z]=X[1-Z]+tt*ue}}J=(Y[1]-Y[0])/y,ce=(X[1]-X[0])/y;var nt=Math.atan2(ce,J),rt=Math.cos(nt+Math.PI*.5),it=Math.sin(nt+Math.PI*.5);if(_===6)for(var Q=0;Q<y;Q++){var at=l[Q+oe];b[Q*3+0]=Y[0]+J*Q+rt*.25*at,b[Q*3+1]=X[0]+ce*Q+it*.25*at,b[Q*3+2]=0}else if(_===7){for(var ot=(m*.5+.5)**2,st=0;st<y;st++){var ct=l[st+oe];b[st*3+0]=Y[0]+J*st+rt*(.25*ct+ot),b[st*3+1]=X[0]+ce*st+it*(.25*ct+ot),b[st*3+2]=0}for(var lt=0;lt<y;lt++){var ut=u[lt+oe];x[lt*3+0]=Y[0]+J*lt+rt*(.25*ut-ot),x[lt*3+1]=X[0]+ce*lt+it*(.25*ut-ot),x[lt*3+2]=0}}}g===0?(this.positions=b,this.positions2=x,this.numVert=y,this.alpha=s):(this.oldPositions=b,this.oldPositions2=x,this.oldNumVert=y,this.oldAlpha=s)}var $=.5-.5*Math.cos(n*Math.PI),dt=1-$;this.oldNumVert>0&&(s=$*this.alpha+dt*this.oldAlpha);var en=Math.clamp(o.wave_r,0,1),tn=Math.clamp(o.wave_g,0,1),nn=Math.clamp(o.wave_b,0,1);if(o.wave_brighten!==0){var rn=Math.max(en,tn,nn);rn>.01&&(en/=rn,tn/=rn,nn/=rn)}if(this.color=[en,tn,nn,s],this.oldNumVert>0){if(d===7){for(var an=(this.oldNumVert-1)/(this.numVert*2),on=0;on<this.numVert;on++){var sn=on*an,cn=Math.floor(sn),ln=sn-cn,un=this.oldPositions[cn*3+0]*(1-ln)+this.oldPositions[(cn+1)*3+0]*ln,dn=this.oldPositions[cn*3+1]*(1-ln)+this.oldPositions[(cn+1)*3+1]*ln;this.positions[on*3+0]=this.positions[on*3+0]*$+un*dt,this.positions[on*3+1]=this.positions[on*3+1]*$+dn*dt,this.positions[on*3+2]=0}for(var er=0;er<this.numVert;er++){var tr=(er+this.numVert)*an,nr=Math.floor(tr),rr=tr-nr,ir=this.oldPositions[nr*3+0]*(1-rr)+this.oldPositions[(nr+1)*3+0]*rr,ar=this.oldPositions[nr*3+1]*(1-rr)+this.oldPositions[(nr+1)*3+1]*rr;this.positions2[er*3+0]=this.positions2[er*3+0]*$+ir*dt,this.positions2[er*3+1]=this.positions2[er*3+1]*$+ar*dt,this.positions2[er*3+2]=0}}else if(f===7){for(var or=this.numVert/2,sr=(this.oldNumVert-1)/or,cr=0;cr<or;cr++){var lr=cr*sr,ur=Math.floor(lr),dr=lr-ur,ei=this.oldPositions[ur*3+0]*(1-dr)+this.oldPositions[(ur+1)*3+0]*dr,ti=this.oldPositions[ur*3+1]*(1-dr)+this.oldPositions[(ur+1)*3+1]*dr;this.positions[cr*3+0]=this.positions[cr*3+0]*$+ei*dt,this.positions[cr*3+1]=this.positions[cr*3+1]*$+ti*dt,this.positions[cr*3+2]=0}for(var ni=0;ni<or;ni++){var ri=ni*sr,ii=Math.floor(ri),ai=ri-ii,oi=this.oldPositions2[ii*3+0]*(1-ai)+this.oldPositions2[(ii+1)*3+0]*ai,si=this.oldPositions2[ii*3+1]*(1-ai)+this.oldPositions2[(ii+1)*3+1]*ai;this.positions2[ni*3+0]=this.positions[(ni+or)*3+0]*$+oi*dt,this.positions2[ni*3+1]=this.positions[(ni+or)*3+1]*$+si*dt,this.positions2[ni*3+2]=0}}else for(var ci=(this.oldNumVert-1)/this.numVert,li=0;li<this.numVert;li++){var ui=li*ci,di=Math.floor(ui),ea=ui-di,ta=this.oldPositions[di*3+0]*(1-ea)+this.oldPositions[(di+1)*3+0]*ea,na=this.oldPositions[di*3+1]*(1-ea)+this.oldPositions[(di+1)*3+1]*ea;this.positions[li*3+0]=this.positions[li*3+0]*$+ta*dt,this.positions[li*3+1]=this.positions[li*3+1]*$+na*dt,this.positions[li*3+2]=0}}for(var ra=0;ra<this.numVert;ra++)this.positions[ra*3+1]=-this.positions[ra*3+1];if(this.smoothedNumVert=this.numVert*2-1,i.default.smoothWave(this.positions,this.smoothedPositions,this.numVert),d===7||f===7){for(var ia=0;ia<this.numVert;ia++)this.positions2[ia*3+1]=-this.positions2[ia*3+1];i.default.smoothWave(this.positions2,this.smoothedPositions2,this.numVert)}return!0}return!1}},{key:`drawBasicWaveform`,value:function(e,t,n,r,i){if(this.generateWaveform(e,t,n,r,i)){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.smoothedPositions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,this.color);var a=1;(i.wave_thick!==0||i.wave_dots!==0)&&(a=4),i.additivewave===0?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE);for(var o=i.wave_dots===0?this.gl.LINE_STRIP:this.gl.POINTS,s=0;s<a;s++){var c=2;s===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):s===1?this.gl.uniform2fv(this.thickOffsetLoc,[c/this.texsizeX,0]):s===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,c/this.texsizeY]):s===3&&this.gl.uniform2fv(this.thickOffsetLoc,[c/this.texsizeX,c/this.texsizeY]),this.gl.drawArrays(o,0,this.smoothedNumVert)}if(Math.floor(i.wave_mode)%8==7){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.smoothedPositions2,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc);for(var l=0;l<a;l++){var u=2;l===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):l===1?this.gl.uniform2fv(this.thickOffsetLoc,[u/this.texsizeX,0]):l===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,u/this.texsizeY]):l===3&&this.gl.uniform2fv(this.thickOffsetLoc,[u/this.texsizeX,u/this.texsizeY]),this.gl.drawArrays(o,0,this.smoothedNumVert)}}}}}],[{key:`processWaveform`,value:function(e,t){var n=[],r=t.wave_scale/128,i=t.wave_smoothing,a=r*(1-i);n.push(e[0]*r);for(var o=1;o<e.length;o++)n.push(e[o]*a+n[o-1]*i);return n}}]),e}()}),"./src/rendering/waves/customWaveform.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return o});var r=n(`./src/utils.js`),i=n(`./src/rendering/shaders/shaderUtils.js`),a=n(`./src/rendering/waves/waveUtils.js`),o=function(){function e(t,n,r){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.index=t,this.gl=n,this.pointsData=[new Float32Array(512),new Float32Array(512)],this.positions=new Float32Array(1536),this.colors=new Float32Array(2048),this.smoothedPositions=new Float32Array(3069),this.smoothedColors=new Float32Array(4092),this.texsizeX=r.texsizeX,this.texsizeY=r.texsizeY,this.mesh_width=r.mesh_width,this.mesh_height=r.mesh_height,this.aspectx=r.aspectx,this.aspecty=r.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.floatPrecision=i.default.getFragmentFloatPrecision(this.gl),this.createShader()}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`updateGlobals`,value:function(e){this.texsizeX=e.texsizeX,this.texsizeY=e.texsizeY,this.mesh_width=e.mesh_width,this.mesh_height=e.mesh_height,this.aspectx=e.aspectx,this.aspecty=e.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:`createShader`,value:function(){this.shaderProgram=this.gl.createProgram();var e=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(e,`#version 300 es
                                      uniform float uSize;
                                      uniform vec2 thickOffset;
                                      in vec3 aPos;
                                      in vec4 aColor;
                                      out vec4 vColor;
                                      void main(void) {
                                        vColor = aColor;
                                        gl_PointSize = uSize;
                                        gl_Position = vec4(aPos + vec3(thickOffset, 0.0), 1.0);
                                      }`),this.gl.compileShader(e);var t=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(t,`#version 300 es
                                      precision ${this.floatPrecision} float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      in vec4 vColor;
                                      out vec4 fragColor;
                                      void main(void) {
                                        fragColor = vColor;
                                      }`),this.gl.compileShader(t),this.gl.attachShader(this.shaderProgram,e),this.gl.attachShader(this.shaderProgram,t),this.gl.linkProgram(this.shaderProgram),this.aPosLocation=this.gl.getAttribLocation(this.shaderProgram,`aPos`),this.aColorLocation=this.gl.getAttribLocation(this.shaderProgram,`aColor`),this.sizeLoc=this.gl.getUniformLocation(this.shaderProgram,`uSize`),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,`thickOffset`)}},{key:`generateWaveform`,value:function(e,t,n,i,o,s,c,l){if(c.baseVals.enabled!==0&&e.length>0){var u=Object.assign({},s.mdVSWaves[this.index],s.mdVSFrameMapWaves[this.index],s.mdVSQAfterFrame,s.mdVSTWaveInits[this.index],o),d=c.frame_eqs(u),f=512;this.samples=Object.prototype.hasOwnProperty.call(d,`samples`)?d.samples:f,this.samples>f&&(this.samples=f),this.samples=Math.floor(this.samples);var p=Math.floor(d.sep),m=d.scaling,h=d.spectrum,g=d.smoothing,_=d.usedots,v=d.r,y=d.g,b=d.b,x=d.a,S=s.mdVS.wave_scale;if(this.samples-=p,this.samples>=2||_!==0&&this.samples>=1){var C=h!==0,w=(C?.15:.004)*m*S,T=C?n:e,E=C?i:t,D=C?0:Math.floor((f-this.samples)/2-p/2),O=C?0:Math.floor((f-this.samples)/2+p/2),k=C?(f-p)/this.samples:1,A=(g*.98)**.5,j=1-A;this.pointsData[0][0]=T[D],this.pointsData[1][0]=E[O];for(var M=1;M<this.samples;M++){var N=T[Math.floor(M*k+D)],ee=E[Math.floor(M*k+O)];this.pointsData[0][M]=N*j+this.pointsData[0][M-1]*A,this.pointsData[1][M]=ee*j+this.pointsData[1][M-1]*A}for(var P=this.samples-2;P>=0;P--)this.pointsData[0][P]=this.pointsData[0][P]*j+this.pointsData[0][P+1]*A,this.pointsData[1][P]=this.pointsData[1][P]*j+this.pointsData[1][P+1]*A;for(var F=0;F<this.samples;F++)this.pointsData[0][F]*=w,this.pointsData[1][F]*=w;for(var I=0;I<this.samples;I++){var L=this.pointsData[0][I],R=this.pointsData[1][I];d.sample=I/(this.samples-1),d.value1=L,d.value2=R,d.x=.5+L,d.y=.5+R,d.r=v,d.g=y,d.b=b,d.a=x,c.point_eqs!==``&&(d=c.point_eqs(d));var z=(d.x*2-1)*this.invAspectx,te=(d.y*-2+1)*this.invAspecty,ne=d.r,B=d.g,V=d.b,H=d.a;this.positions[I*3+0]=z,this.positions[I*3+1]=te,this.positions[I*3+2]=0,this.colors[I*4+0]=ne,this.colors[I*4+1]=B,this.colors[I*4+2]=V,this.colors[I*4+3]=H*l}var re=s.mdVSUserKeysWaves[this.index],U=r.default.pick(d,re);return s.mdVSFrameMapWaves[this.index]=U,this.mdVSWaveFrame=d,_===0&&a.default.smoothWaveAndColor(this.positions,this.colors,this.smoothedPositions,this.smoothedColors,this.samples),!0}}return!1}},{key:`drawCustomWaveform`,value:function(e,t,n,r,i,a,o,s){if(s&&this.generateWaveform(t,n,r,i,a,o,s,e)){this.gl.useProgram(this.shaderProgram);var c=this.mdVSWaveFrame.usedots!==0,l=this.mdVSWaveFrame.thick!==0,u=this.mdVSWaveFrame.additive!==0,d,f,p;c?(d=this.positions,f=this.colors,p=this.samples):(d=this.smoothedPositions,f=this.smoothedColors,p=this.samples*2-1),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,d,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,f,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation);var m=1;c?l?this.gl.uniform1f(this.sizeLoc,2+ +(this.texsizeX>=1024)):this.gl.uniform1f(this.sizeLoc,1+ +(this.texsizeX>=1024)):(this.gl.uniform1f(this.sizeLoc,1),l&&(m=4)),u?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);for(var h=c?this.gl.POINTS:this.gl.LINE_STRIP,g=0;g<m;g++){var _=2;g===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):g===1?this.gl.uniform2fv(this.thickOffsetLoc,[_/this.texsizeX,0]):g===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,_/this.texsizeY]):g===3&&this.gl.uniform2fv(this.thickOffsetLoc,[_/this.texsizeX,_/this.texsizeY]),this.gl.drawArrays(h,0,p)}}}}]),e}()}),"./src/rendering/waves/waveUtils.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return r});var r=function(){function e(){if(!(this instanceof e))throw TypeError(`Cannot call a class as a function`)}return function(e,t,n){return n&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e,n),e}(e,null,[{key:`smoothWave`,value:function(e,t,n){for(var r=arguments.length>3&&arguments[3]!==void 0&&arguments[3],i=0,a=0,o,s=1,c=0;c<n-1;c++){o=s,s=Math.min(n-1,c+2);for(var l=0;l<3;l++)t[i*3+l]=e[c*3+l];if(r)for(var u=0;u<3;u++)t[(i+1)*3+u]=(-.15*e[a*3+u]+1.15*e[c*3+u]+1.15*e[o*3+u]+-.15*e[s*3+u])*.5;else{for(var d=0;d<2;d++)t[(i+1)*3+d]=(-.15*e[a*3+d]+1.15*e[c*3+d]+1.15*e[o*3+d]+-.15*e[s*3+d])*.5;t[(i+1)*3+2]=0}a=c,i+=2}for(var f=0;f<3;f++)t[i*3+f]=e[(n-1)*3+f]}},{key:`smoothWaveAndColor`,value:function(e,t,n,r,i){for(var a=arguments.length>5&&arguments[5]!==void 0&&arguments[5],o=0,s=0,c,l=1,u=0;u<i-1;u++){c=l,l=Math.min(i-1,u+2);for(var d=0;d<3;d++)n[o*3+d]=e[u*3+d];if(a)for(var f=0;f<3;f++)n[(o+1)*3+f]=(-.15*e[s*3+f]+1.15*e[u*3+f]+1.15*e[c*3+f]+-.15*e[l*3+f])*.5;else{for(var p=0;p<2;p++)n[(o+1)*3+p]=(-.15*e[s*3+p]+1.15*e[u*3+p]+1.15*e[c*3+p]+-.15*e[l*3+p])*.5;n[(o+1)*3+2]=0}for(var m=0;m<4;m++)r[o*4+m]=t[u*4+m],r[(o+1)*4+m]=t[u*4+m];s=u,o+=2}for(var h=0;h<3;h++)n[o*3+h]=e[(i-1)*3+h];for(var g=0;g<4;g++)r[o*4+g]=t[(i-1)*4+g]}}]),e}()}),"./src/utils.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return r});var r=function(){function e(){if(!(this instanceof e))throw TypeError(`Cannot call a class as a function`)}return function(e,t,n){return n&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e,n),e}(e,null,[{key:`atan2`,value:function(e,t){var n=Math.atan2(e,t);return n<0&&(n+=2*Math.PI),n}},{key:`cloneVars`,value:function(e){return Object.assign({},e)}},{key:`range`,value:function(e,t){var n;return t===void 0?(n=Array(e).keys(),function(e){if(Array.isArray(e)){for(var t=0,n=Array(e.length);t<e.length;t++)n[t]=e[t];return n}}(n)||function(e){if(Symbol.iterator in Object(e)||Object.prototype.toString.call(e)===`[object Arguments]`)return Array.from(e)}(n)||function(){throw TypeError(`Invalid attempt to spread non-iterable instance`)}()):Array.from({length:t-e},function(t,n){return n+e})}},{key:`pick`,value:function(e,t){for(var n={},r=0;r<t.length;r++){var i=t[r];n[i]=e[i]}return n}},{key:`omit`,value:function(e,t){for(var n=Object.assign({},e),r=0;r<t.length;r++){var i=t[r];delete n[i]}return n}}]),e}()}),"./src/visualizer.js":(function(e,t,n){n.r(t),n.d(t,`default`,function(){return a});var r=n(`./src/audio/audioProcessor.js`),i=n(`./src/rendering/renderer.js`),a=function(){function e(t,n,a){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.audio=new r.default(t);var o=n.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});this.baseValsDefaults={decay:.98,gammaadj:2,echo_zoom:2,echo_alpha:0,echo_orient:0,red_blue:0,brighten:0,darken:0,wrap:1,darken_center:0,solarize:0,invert:0,fshader:0,b1n:0,b2n:0,b3n:0,b1x:1,b2x:1,b3x:1,b1ed:.25,wave_mode:0,additivewave:0,wave_dots:0,wave_thick:0,wave_a:.8,wave_scale:1,wave_smoothing:.75,wave_mystery:0,modwavealphabyvolume:0,modwavealphastart:.75,modwavealphaend:.95,wave_r:1,wave_g:1,wave_b:1,wave_x:.5,wave_y:.5,wave_brighten:1,mv_x:12,mv_y:9,mv_dx:0,mv_dy:0,mv_l:.9,mv_r:1,mv_g:1,mv_b:1,mv_a:1,warpanimspeed:1,warpscale:1,zoomexp:1,zoom:1,rot:0,cx:.5,cy:.5,dx:0,dy:0,warp:1,sx:1,sy:1,ob_size:.01,ob_r:0,ob_g:0,ob_b:0,ob_a:0,ib_size:.01,ib_r:.25,ib_g:.25,ib_b:.25,ib_a:0},this.shapeBaseValsDefaults={enabled:0,sides:4,additive:0,thickoutline:0,textured:0,num_inst:1,tex_zoom:1,tex_ang:0,x:.5,y:.5,rad:.1,ang:0,r:1,g:0,b:0,a:1,r2:0,g2:1,b2:0,a2:0,border_r:1,border_g:1,border_b:1,border_a:.1},this.waveBaseValsDefaults={enabled:0,samples:512,sep:0,scaling:1,smoothing:.5,r:1,g:1,b:1,a:1,spectrum:0,usedots:0,thick:0,additive:0},this.renderer=new i.default(o,this.audio,a)}return function(e,t,n){return t&&function(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}(e.prototype,t),e}(e,[{key:`connectAudio`,value:function(e){this.audioNode=e,this.audio.connectAudio(e)}},{key:`disconnectAudio`,value:function(e){this.audio.disconnectAudio(e)}},{key:`loadPreset`,value:function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=Object.assign({},e);n.baseVals=Object.assign({},this.baseValsDefaults,n.baseVals);for(var r=0;r<n.shapes.length;r++)n.shapes[r].baseVals=Object.assign({},this.shapeBaseValsDefaults,n.shapes[r].baseVals);for(var i=0;i<n.waves.length;i++)n.waves[i].baseVals=Object.assign({},this.waveBaseValsDefaults,n.waves[i].baseVals);if(typeof n.init_eqs!=`function`){n.init_eqs=Function(`a`,`${n.init_eqs_str} return a;`),n.frame_eqs=Function(`a`,`${n.frame_eqs_str} return a;`),n.pixel_eqs=n.pixel_eqs_str&&n.pixel_eqs_str!==``?Function(`a`,`${n.pixel_eqs_str} return a;`):``;for(var a=0;a<n.shapes.length;a++)n.shapes[a].baseVals.enabled!==0&&(n.shapes[a]=Object.assign({},n.shapes[a],{init_eqs:Function(`a`,`${n.shapes[a].init_eqs_str} return a;`),frame_eqs:Function(`a`,`${n.shapes[a].frame_eqs_str} return a;`)}));for(var o=0;o<n.waves.length;o++)if(n.waves[o].baseVals.enabled!==0){var s={init_eqs:Function(`a`,`${n.waves[o].init_eqs_str} return a;`),frame_eqs:Function(`a`,`${n.waves[o].frame_eqs_str} return a;`)};s.point_eqs=n.waves[o].point_eqs_str&&n.waves[o].point_eqs_str!==``?Function(`a`,`${n.waves[o].point_eqs_str} return a;`):``,n.waves[o]=Object.assign({},n.waves[o],s)}}this.renderer.loadPreset(n,t)}},{key:`loadExtraImages`,value:function(e){this.renderer.loadExtraImages(e)}},{key:`setRendererSize`,value:function(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};this.renderer.setRendererSize(e,t,n)}},{key:`setInternalMeshSize`,value:function(e,t){this.renderer.setInternalMeshSize(e,t)}},{key:`setOutputAA`,value:function(e){this.renderer.setOutputAA(e)}},{key:`render`,value:function(e){this.renderer.render(e)}},{key:`launchSongTitleAnim`,value:function(e){this.renderer.launchSongTitleAnim(e)}},{key:`toDataURL`,value:function(){return this.renderer.toDataURL()}},{key:`warpBufferToDataURL`,value:function(){return this.renderer.warpBufferToDataURL()}}]),e}()})})})}))(),1),u={mancha:{baseVals:{rating:1,gammaadj:1,decay:1,echo_zoom:1,echo_alpha:.5,additivewave:1,wave_thick:1,modwavealphabyvolume:1,wave_brighten:0,wave_a:2.789,wave_scale:.292,wave_smoothing:0,wave_mystery:.12,modwavealphastart:1,modwavealphaend:1,warpanimspeed:.01,warpscale:100,zoomexp:.92178,zoom:.9901,warp:.01,wave_g:0,ob_size:0,ob_r:.2,ob_a:.1,ib_size:0,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:64,mv_y:48,mv_l:0,mv_b:0,mv_a:0,b1ed:0},shapes:[{baseVals:{enabled:0}},{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,x:.43,y:.42,rad:.15799,ang:.1885,tex_zoom:.87865,r:0,g:1,g2:0,border_a:0},init_eqs_str:`a.q4=0;a.q8=0;`,frame_eqs_str:`a.x=a.q4;a.y=a.q8;`},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.y3=0;a.y1=0;a.xx=0;a.si3=0;a.t1=0;a.x1=0;a.vx3=0;a.q6=0;a.dt=0;a.q1=0;a.q5=0;a.d1=0;a.si1=0;a.vx4=0;a.grav=0;a.x3=0;a.d2=0;a.xx2=0;a.q4=0;a.yy1=0;a.vy4=0;a.dir=0;a.bounce=0;a.x4=0;a.x2=0;a.vy2=0;a.y2=0;a.q2=0;a.m1=0;a.spring=0;a.si2=0;a.vx2=0;a.q3=0;a.resist=0;a.yy=0;a.y4=0;a.q7=0;a.vy3=0;a.xx1=0;a.b1=0;a.q8=0;a.x1=.9;a.y1=.5;a.x2=.5;a.y2=.5;a.x3=.5;a.y3=.5;a.x4=.5;a.y4=.5;`,frame_eqs_str:`a.decay=1;a.xx1=.9*a.xx1+.01*a.bass;a.xx2=.9*a.xx2+.01*a.treb;a.yy1=.94*a.yy1+.0075*(a.treb+a.bass);a.x1=.5+a.xx1-a.xx2;a.y1=.5+a.yy1;a.spring=18;a.grav=1;a.resist=.2;a.bounce=.9;a.dt=.0003;a.vx2=a.vx2*(1-a.resist*a.dt)+a.dt*(a.x1+a.x3-2*a.x2)*a.spring;a.vy2=a.vy2*(1-a.resist*a.dt)+a.dt*((a.y1+a.y3-2*a.y2)*a.spring-a.grav);a.vx3=a.vx3*(1-a.resist*a.dt)+a.dt*(a.x2+a.x4-2*a.x3)*a.spring;a.vy3=a.vy3*(1-a.resist*a.dt)+a.dt*((a.y2+a.y4-2*a.y3)*a.spring-a.grav);a.vx4=a.vx4*(1-a.resist*
a.dt)+a.dt*(a.x3-a.x4)*a.spring;a.vy4=a.vy4*(1-a.resist*a.dt)+a.dt*((a.y3-a.y4)*a.spring-a.grav);a.x2+=a.vx2;a.y2+=a.vy2;a.x3+=a.vx3;a.y3+=a.vy3;a.x4+=a.vx4;a.y4+=a.vy4;a.vx2=.00001<Math.abs(above(a.x2,0))?a.vx2:Math.abs(a.vx2)*a.bounce;a.vx2=.00001<Math.abs(below(a.x2,1))?a.vx2:-Math.abs(a.vx2)*a.bounce;a.vx3=.00001<Math.abs(above(a.x3,0))?a.vx3:Math.abs(a.vx3)*a.bounce;a.vx3=.00001<Math.abs(below(a.x3,1))?a.vx3:-Math.abs(a.vx3)*a.bounce;a.vx4=.00001<Math.abs(above(a.x4,0))?a.vx4:Math.abs(a.vx4)*
a.bounce;a.vx4=.00001<Math.abs(below(a.x4,1))?a.vx4:-Math.abs(a.vx4)*a.bounce;a.vy2=.00001<Math.abs(above(a.y2,0))?a.vy2:Math.abs(a.vy2)*a.bounce;a.vy2=.00001<Math.abs(below(a.y2,1))?a.vy2:-Math.abs(a.vy2)*a.bounce;a.vy3=.00001<Math.abs(above(a.y3,0))?a.vy3:Math.abs(a.vy3)*a.bounce;a.vy3=.00001<Math.abs(below(a.y3,1))?a.vy3:-Math.abs(a.vy3)*a.bounce;a.vy4=.00001<Math.abs(above(a.y4,0))?a.vy4:Math.abs(a.vy4)*a.bounce;a.vy4=.00001<Math.abs(below(a.y4,1))?a.vy4:-Math.abs(a.vy4)*a.bounce;a.q1=a.x1;a.q2=
a.x2;a.q3=a.x3;a.q4=a.x4;a.q5=a.y1;a.q6=a.y2;a.q7=a.y3;a.q8=a.y4;a.zoom=1.004;a.q6=Math.atan2(a.vx4,a.vy4);a.q5=sqrt(a.vx4*a.vx4+a.vy4*a.vy4);`,pixel_eqs_str:`a.dir=-a.q6+Math.asin(1);a.b1=.08;a.m1=45*a.q5;a.t1=.5;a.xx=.5+div(a.q4-.5,a.aspectx);a.yy=1-(.5+div(a.q8-.5,a.aspecty));a.x1=a.xx+Math.cos(a.dir+1.5708)*a.b1;a.y1=a.yy-Math.sin(a.dir+1.5708)*a.b1;a.x2=a.xx-Math.cos(a.dir+1.5708)*a.b1;a.y2=a.yy+Math.sin(a.dir+1.5708)*a.b1;a.d1=sqrt((a.x1-a.x)*(a.x1-a.x)+(a.y1-a.y)*(a.y1-a.y))-2*a.b1;a.si1=1-div(1,1+pow(2,100*-a.d1));a.d2=sqrt((a.x2-a.x)*(a.x2-a.x)+(a.y2-a.y)*(a.y2-a.y))-2*a.b1;a.si2=1-div(1,1+pow(2,100*-a.d2));a.si3=0*-pow(a.q5,
3);a.dx=div(2*(a.si1*Math.sin(a.y1-a.y)*a.m1*a.d1-a.si2*Math.sin(a.y2-a.y)*a.m1*a.d2+a.si3*Math.cos(a.dir)*a.t1),a.aspectx);a.dy=div(2*(-a.si1*Math.sin(a.x1-a.x)*a.m1*a.d1+a.si2*Math.sin(a.x2-a.x)*a.m1*a.d2-a.si3*Math.sin(a.dir)*a.t1),a.aspecty);`,warp:` shader_body { 
  vec3 ret_1;
  vec2 tmpvar_2;
  tmpvar_2 = (texsize.zw * 8.0);
  vec2 tmpvar_3;
  tmpvar_3.x = (((texture (sampler_blur1, 
    (uv + (vec2(1.0, 0.0) * tmpvar_2))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(1.0, 0.0) * tmpvar_2))
  ).xyz * scale1) + bias1)).x;
  tmpvar_3.y = (((texture (sampler_blur1, 
    (uv + (vec2(0.0, 1.0) * tmpvar_2))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(0.0, 1.0) * tmpvar_2))
  ).xyz * scale1) + bias1)).x;
  vec2 tmpvar_4;
  tmpvar_4 = (uv - ((tmpvar_3 * texsize.zw) * 0.5));
  ret_1.x = texture (sampler_fw_main, tmpvar_4).x;
  ret_1.x = (ret_1.x + ((
    (ret_1.x - ((texture (sampler_blur3, tmpvar_4).xyz * scale3) + bias3).x)
   * 0.2) - 0.004));
  ret_1.y = ((texture (sampler_fw_main, uv_orig).y * 0.98) - 0.004);
  vec4 tmpvar_5;
  tmpvar_5.w = 1.0;
  tmpvar_5.xyz = ret_1;
  ret = tmpvar_5.xyz;
 }`,comp:` shader_body { 
  vec2 tmpvar_1;
  tmpvar_1 = (texsize.zw * 4.0);
  vec2 tmpvar_2;
  tmpvar_2.x = (((texture (sampler_blur1, 
    (uv + (vec2(1.0, 0.0) * tmpvar_1))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(1.0, 0.0) * tmpvar_1))
  ).xyz * scale1) + bias1)).x;
  tmpvar_2.y = (((texture (sampler_blur1, 
    (uv + (vec2(0.0, 1.0) * tmpvar_1))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(0.0, 1.0) * tmpvar_1))
  ).xyz * scale1) + bias1)).x;
  vec4 tmpvar_3;
  tmpvar_3.w = 1.0;
  tmpvar_3.xyz = mix ((vec3(0.0, 0.0, 1.0) * texture (sampler_main, uv).x), vec3(1.0, 0.0, 0.0), texture (sampler_main, (uv - tmpvar_2)).yyy);
  ret = tmpvar_3.xyz;
 }`},tunel:JSON.parse(`{"baseVals":{"rating":0,"gammaadj":1.980001,"decay":0.5,"echo_zoom":0.999998,"echo_alpha":0.5,"echo_orient":3,"wave_mode":6,"additivewave":1,"wave_thick":1,"modwavealphabyvolume":1,"wave_brighten":0,"wrap":0,"darken":1,"wave_a":0.001,"wave_scale":2.103075,"wave_smoothing":0.54,"wave_mystery":0.38,"modwavealphastart":0.81,"modwavealphaend":1.4,"warpanimspeed":1.4595,"warpscale":2.0067,"zoom":0.9999,"warp":0.01,"sx":0.9999,"wave_r":0,"wave_g":0,"wave_b":0,"ob_size":0,"ob_b":1,"ob_a":0.3,"ib_size":0.26,"mv_x":64,"mv_y":48,"mv_l":1.85,"mv_r":0.4999,"mv_g":0.4999,"mv_b":0.4999,"mv_a":0,"b1ed":0},"shapes":[{"baseVals":{"enabled":0}},{"baseVals":{"enabled":0}},{"baseVals":{"enabled":0}},{"baseVals":{"enabled":0}}],"waves":[{"baseVals":{"enabled":1,"samples":128,"additive":1,"scaling":0.891519,"smoothing":0,"g":0,"b":0},"init_eqs_str":"a.q24=0;a.q27=0;a.t1=1+.3*(.01*randint(101)-.01*randint(101));a.t2=1+.3*(.01*randint(101)-.01*randint(101));a.t3=1+.3*(.01*randint(101)-.01*randint(101));a.t4=1+.3*(.01*randint(101)-.01*randint(101));a.t5=1+.3*(.01*randint(101)-.01*randint(101));a.t6=1+.3*(.01*randint(101)-.01*randint(101));a.t7=1+.3*(.01*randint(101)-.01*randint(101));a.t8=1+.3*(.01*randint(101)-.01*randint(101));","frame_eqs_str":"","point_eqs_str":"a.x=a.sample;a.y=.5+.01*a.value2;a.a=1*a.q24*mod(a.q27+1,2);a.r=.5+.5*Math.sin(div(a.time,5));a.g=.5+.5*Math.sin(div(a.time,6));a.b=.5+.5*Math.sin(div(a.time,13));"},{"baseVals":{"enabled":1,"samples":128,"thick":1,"scaling":0.891519,"smoothing":0,"r":0,"g":0,"a":0.1},"init_eqs_str":"a.q24=0;a.q27=0;a.t;","frame_eqs_str":"","point_eqs_str":"a.y=a.sample;a.x=.5+.01*a.value2;a.a=1*a.q24*mod(a.q27,2);a.r=.5+.5*Math.sin(div(a.time,7));a.g=.5+.5*Math.sin(div(a.time,9));a.b=.5+.5*Math.sin(div(a.time,11));"},{"baseVals":{"enabled":0}},{"baseVals":{"enabled":0}}],"init_eqs_str":"a.trig2=0;a.prox=0;a.p3z=0;a.index2=0;a.vtrig=0;a.index=0;a.q12=0;a.q18=0;a.q22=0;a.q21=0;a.hy=0;a.q13=0;a.q15=0;a.q6=0;a.rota1=0;a.q1=0;a.dec_med=0;a.q5=0;a.p2z=0;a.trel=0;a.q9=0;a.p1z=0;a.is_beat=0;a.q24=0;a.vx=0;a.dec_slow=0;a.q11=0;a.z0=0;a.q10=0;a.vy=0;a.q4=0;a.q16=0;a.q26=0;a.p2=0;a.avg=0;a.rota=0;a.movez=0;a.q19=0;a.beat=0;a.q17=0;a.vol=0;a.peak=0;a.trig1=0;a.q2=0;a.q27=0;a.q14=0;a.trig3=0;a.speed=0;a.q3=0;a.t0=0;a.hx=0;a.q32=0;a.q7=0;a.q28=0;a.q20=0;a.q8=0;a.prox=1;\\n","frame_eqs_str":"a.dec_med=pow(.8,div(30,a.fps));a.dec_slow=pow(.95,div(30,a.fps));a.beat=Math.max(Math.max(a.bass,a.mid),a.treb);a.avg=a.avg*a.dec_slow+a.beat*(1-a.dec_slow);a.is_beat=above(a.beat,.2+a.avg+a.peak)*above(a.time,a.t0+.2);a.t0=a.is_beat*a.time+(1-a.is_beat)*a.t0;a.peak=a.is_beat*a.beat+(1-a.is_beat)*a.peak*a.dec_med;a.index=mod(a.index+a.is_beat,32);a.index2=mod(a.index2+a.is_beat*bnot(a.index),4);a.q22=a.peak;a.q24=a.is_beat;a.q26=a.bass_att+a.mid_att+a.treb_att;a.vol=a.vol*\\na.dec_med+(1-a.dec_med)*a.q26;a.q27=a.index+1;a.q28=a.index2+1;a.p2=.3*Math.sin(a.time)+.3*Math.cos(div(a.time,3));a.q1=Math.cos(div(3.1416*a.p2,4));a.q2=Math.sin(div(3.1416*a.p2,4));a.q3=-a.q2;a.q4=a.q1;a.vtrig=a.is_beat*bnot(mod(a.index,2));a.vx=a.vx*bnot(a.vtrig)+a.vtrig*(div(randint(100),100)-.5);a.vy=a.vy*bnot(a.vtrig)+a.vtrig*(div(randint(100),100)-.5);a.vx*=below(mod(a.index,15),5);a.vy*=below(mod(a.index,15),5);a.q5=10*a.vx;a.q6=12*a.vy;a.q21=div(1+Math.sin(div(a.time,12)),8)+.01;a.prox-=\\nabove(a.vy,.3)*a.prox*2;a.q32=.5+.2*a.prox;a.monitor=a.prox;a.rota+=30*div(.01*below(mod(a.index,16),8),a.fps);a.rota1=a.rota1*a.dec_med+(1-a.dec_med)*a.rota;a.q7=a.rota1;a.movez+=div(div(1.2,1+Math.abs(a.vx)+Math.abs(a.vy)),a.fps);a.q8=a.movez*(1+div(a.q21,4));a.trig1=a.q24*bnot(mod(a.index,12));a.trig2=a.q24*bnot(mod(a.index+4,12));a.trig3=a.q24*bnot(mod(a.index+8,12));a.trel+=div(a.vol,a.fps);a.z0=1;a.speed=div(a.vol,2);a.hx=Math.sin(a.trel);a.hy=Math.cos(a.trel);a.p1z=bnot(a.trig1)*(a.p1z+div((5+\\na.p1z)*a.speed,a.fps))+a.trig1*a.z0;a.p1z=Math.max(a.p1z,.1);a.q9=div(a.hx,a.p1z);a.q10=div(a.hy,a.p1z);a.q11=a.p1z;a.q12=.1+.02*a.q26*bnot(mod(a.index+2,3))*a.p1z*Math.exp(div(-a.p1z,100));a.p2z=bnot(a.trig2)*(a.p2z+div((5+a.p2z)*a.speed,a.fps))+a.trig2*a.z0;a.p2z=Math.max(a.p2z,.1);a.q13=div(2*a.hx,a.p2z);a.q14=div(-.5*a.hy,a.p2z);a.q15=a.p2z;a.q16=.1+.02*a.q26*bnot(mod(a.index+2,3))*a.p2z*Math.exp(div(-a.p2z,100));a.p3z=bnot(a.trig3)*(a.p3z+div((5+a.p3z)*a.speed,a.fps))+a.trig3*a.z0;a.p3z=Math.max(a.p3z,\\n.1);a.q17=div(-1.4*a.hx,a.p3z);a.q18=div(2*a.hy,a.p3z);a.q19=a.p3z;a.q20=.1+.02*a.q26*bnot(mod(a.index+2,3))*a.p3z*Math.exp(div(-a.p3z,100));","pixel_eqs_str":"","pixel_eqs":"","warp":" shader_body { \\n  vec2 uv6_1;\\n  vec2 uv1_2;\\n  vec2 tmpvar_3;\\n  tmpvar_3 = (uv - 0.5);\\n  float x_4;\\n  x_4 = (abs(tmpvar_3.x) - abs(tmpvar_3.y));\\n  float tmpvar_5;\\n  tmpvar_5 = (14.0 * sqrt((x_4 * x_4)));\\n  uv1_2 = (tmpvar_3 - (clamp (\\n    ((sin(tmpvar_5) / cos(tmpvar_5)) * normalize(tmpvar_3))\\n  , vec2(-2.0, -2.0), vec2(2.0, 2.0)) / 40.0));\\n  uv6_1 = (0.4 * cos((uv1_2 * 4.0)));\\n  vec4 tmpvar_6;\\n  tmpvar_6.w = 1.0;\\n  tmpvar_6.xyz = (((texture (sampler_main, \\n    ((uv1_2 * ((0.95 - \\n      (q28 / 16.0)\\n    ) + (0.4 * tmpvar_5))) + 0.5)\\n  ).xyz + \\n    (vec3((0.003 / sqrt(dot (uv6_1, uv6_1)))) * (1.0 + roam_cos).xyz)\\n  ) * 0.99) - 0.025);\\n  ret = tmpvar_6.xyz;\\n }","comp":"vec2 xlat_mutableKugel1;\\nvec2 xlat_mutableKugel2;\\nfloat xlat_mutablerad1;\\nfloat xlat_mutablerad2;\\nfloat xlat_mutablerad3;\\nvec3 xlat_mutableret2;\\nvec2 xlat_mutablers;\\nvec2 xlat_mutablers0;\\nvec2 xlat_mutablersk;\\nvec2 xlat_mutablerss;\\nvec2 xlat_mutablerss0;\\nvec2 xlat_mutableuv2;\\nvec2 xlat_mutableuv4;\\n shader_body { \\n  vec2 uv_1;\\n  float z_2;\\n  vec3 dots_3;\\n  vec2 uv1_4;\\n  vec3 ret_5;\\n  mat2 tmpvar_6;\\n  tmpvar_6[uint(0)] = _qa.xy;\\n  tmpvar_6[1u] = _qa.zw;\\n  uv_1 = ((uv * aspect.xy) * tmpvar_6);\\n  vec2 tmpvar_7;\\n  tmpvar_7.x = q5;\\n  tmpvar_7.y = q6;\\n  uv_1 = (uv_1 - (0.1 * tmpvar_7));\\n  vec2 tmpvar_8;\\n  tmpvar_8 = (uv_1 - 0.5);\\n  vec2 tmpvar_9;\\n  tmpvar_9.x = q9;\\n  tmpvar_9.y = q10;\\n  xlat_mutablersk = (tmpvar_8 + tmpvar_9);\\n  vec2 tmpvar_10;\\n  tmpvar_10 = normalize(xlat_mutablersk);\\n  xlat_mutablerad1 = (q11 * sqrt(dot (xlat_mutablersk, xlat_mutablersk)));\\n  xlat_mutableuv4 = ((sin(xlat_mutablerad1) / cos(xlat_mutablerad1)) * tmpvar_10);\\n  xlat_mutableKugel1 = (xlat_mutableuv4 * clamp ((8.0 - \\n    (8.0 * xlat_mutablerad1)\\n  ), 0.0, 1.0));\\n  vec2 tmpvar_11;\\n  tmpvar_11.x = q13;\\n  tmpvar_11.y = q14;\\n  xlat_mutablersk = (tmpvar_8 + tmpvar_11);\\n  vec2 tmpvar_12;\\n  tmpvar_12 = normalize(xlat_mutablersk);\\n  xlat_mutablerad2 = (q15 * sqrt(dot (xlat_mutablersk, xlat_mutablersk)));\\n  xlat_mutableuv4 = ((sin(xlat_mutablerad2) / cos(xlat_mutablerad2)) * tmpvar_12);\\n  xlat_mutableKugel2 = (xlat_mutableuv4 * clamp ((8.0 - \\n    (8.0 * xlat_mutablerad2)\\n  ), 0.0, 1.0));\\n  vec2 tmpvar_13;\\n  tmpvar_13.x = q17;\\n  tmpvar_13.y = q18;\\n  xlat_mutablersk = (tmpvar_8 + tmpvar_13);\\n  vec2 tmpvar_14;\\n  tmpvar_14 = normalize(xlat_mutablersk);\\n  xlat_mutablerad3 = (q19 * sqrt(dot (xlat_mutablersk, xlat_mutablersk)));\\n  xlat_mutableuv4 = ((sin(xlat_mutablerad3) / cos(xlat_mutablerad3)) * tmpvar_14);\\n  uv1_4 = (tmpvar_8 + ((\\n    (xlat_mutableKugel2 + xlat_mutableKugel1)\\n   + \\n    (xlat_mutableuv4 * clamp ((8.0 - (8.0 * xlat_mutablerad3)), 0.0, 1.0))\\n  ) * 0.2));\\n  float tmpvar_15;\\n  float tmpvar_16;\\n  tmpvar_16 = (min (abs(\\n    (uv1_4.x / uv1_4.y)\\n  ), 1.0) / max (abs(\\n    (uv1_4.x / uv1_4.y)\\n  ), 1.0));\\n  float tmpvar_17;\\n  tmpvar_17 = (tmpvar_16 * tmpvar_16);\\n  tmpvar_17 = (((\\n    ((((\\n      ((((-0.01213232 * tmpvar_17) + 0.05368138) * tmpvar_17) - 0.1173503)\\n     * tmpvar_17) + 0.1938925) * tmpvar_17) - 0.3326756)\\n   * tmpvar_17) + 0.9999793) * tmpvar_16);\\n  tmpvar_17 = (tmpvar_17 + (float(\\n    (abs((uv1_4.x / uv1_4.y)) > 1.0)\\n  ) * (\\n    (tmpvar_17 * -2.0)\\n   + 1.570796)));\\n  tmpvar_15 = (tmpvar_17 * sign((uv1_4.x / uv1_4.y)));\\n  if ((abs(uv1_4.y) > (1e-08 * abs(uv1_4.x)))) {\\n    if ((uv1_4.y < 0.0)) {\\n      if ((uv1_4.x >= 0.0)) {\\n        tmpvar_15 += 3.141593;\\n      } else {\\n        tmpvar_15 = (tmpvar_15 - 3.141593);\\n      };\\n    };\\n  } else {\\n    tmpvar_15 = (sign(uv1_4.x) * 1.570796);\\n  };\\n  xlat_mutablerss0.x = (tmpvar_15 / 3.1416);\\n  xlat_mutablerss0.y = ((0.1 * q21) / sqrt(dot (uv1_4, uv1_4)));\\n  vec2 tmpvar_18;\\n  tmpvar_18.x = xlat_mutablerss0.x;\\n  tmpvar_18.y = (xlat_mutablerss0.y + time);\\n  xlat_mutablerss = (tmpvar_18 * mat2(0.7, -0.7, 0.7, 0.7));\\n  vec4 tmpvar_19;\\n  tmpvar_19 = vec4(greaterThanEqual ((texture (sampler_pw_noise_lq, \\n    (xlat_mutablerss / 32.0)\\n  ) - 0.5), vec4(0.0, 0.0, 0.0, 0.0)));\\n  vec2 tmpvar_20;\\n  tmpvar_20 = abs((fract(\\n    (xlat_mutablerss * 8.0)\\n  ) - 0.5));\\n  vec2 tmpvar_21;\\n  tmpvar_21.x = xlat_mutablerss0.x;\\n  tmpvar_21.y = (xlat_mutablerss0.y + (time / 4.0));\\n  xlat_mutablerss = (tmpvar_21 * mat2(0.7, -0.7, 0.7, 0.7));\\n  vec2 tmpvar_22;\\n  tmpvar_22 = abs((fract(\\n    (xlat_mutablerss * 8.0)\\n  ) - 0.5));\\n  dots_3 = (vec3((clamp (\\n    (0.04 / sqrt(dot (tmpvar_20, tmpvar_20)))\\n  , 0.0, 1.0) * tmpvar_19.x)) + (clamp (\\n    (0.02 / sqrt(dot (tmpvar_22, tmpvar_22)))\\n  , 0.0, 1.0) * vec4(\\n    greaterThanEqual ((texture (sampler_pw_noise_lq, (xlat_mutablerss / 32.0)) - 0.5), vec4(0.0, 0.0, 0.0, 0.0))\\n  ).x));\\n  dots_3 = (dots_3 * clamp ((0.2 / \\n    abs(xlat_mutablerss0.y)\\n  ), 0.0, 1.0));\\n  dots_3 = (dots_3 * (dots_3 * 0.6));\\n  float tmpvar_23;\\n  tmpvar_23 = (q32 / (uv1_4.y - 0.02));\\n  float tmpvar_24;\\n  tmpvar_24 = clamp ((4.0 / tmpvar_23), 0.0, 1.0);\\n  xlat_mutablers0.x = (uv1_4.x * tmpvar_23);\\n  xlat_mutablers0.y = (tmpvar_23 / 4.0);\\n  xlat_mutablers.x = xlat_mutablers0.x;\\n  xlat_mutablers.y = (xlat_mutablers0.y + (q8 * 3.0));\\n  vec3 tmpvar_25;\\n  tmpvar_25 = vec3((dot (texture (sampler_pw_noise_lq, (0.02 * xlat_mutablers)), vec4(0.32, 0.49, 0.29, 0.0)) - 0.5));\\n  z_2 = (0.2 / (sqrt(\\n    dot (uv1_4, uv1_4)\\n  ) - q21));\\n  xlat_mutableuv2.y = (z_2 + q8);\\n  xlat_mutableuv2.x = (xlat_mutablerss0.x + q7);\\n  ret_5 = (max ((\\n    (texture (sampler_main, fract(xlat_mutableuv2)) / z_2)\\n  .xyz * \\n    (1.0 - (0.5 * tmpvar_24))\\n  ), (tmpvar_25 * tmpvar_24)) + dots_3);\\n  ret_5 = (ret_5 + ((\\n    abs((((\\n      (inversesqrt(xlat_mutablerad1) * tmpvar_10.x)\\n     * roam_sin).xyz + (\\n      (inversesqrt(xlat_mutablerad2) * tmpvar_12.y)\\n     * roam_sin.xzy)) + ((\\n      inversesqrt(xlat_mutablerad3)\\n     * tmpvar_14.x) * roam_sin.zyx)))\\n   * \\n    (0.2 + (tmpvar_25 * tmpvar_24))\\n  ) * (q22 * 2.0)));\\n  xlat_mutableret2 = (vec3(clamp ((\\n    (((0.02 * q22) * q21) / sqrt(dot (uv1_4, uv1_4)))\\n   * \\n    dot (texture (sampler_main, (uv1_4 + 0.5)), vec4(0.32, 0.49, 0.29, 0.0))\\n  ), 0.0, 1.0)) / (sqrt(\\n    dot (uv1_4, uv1_4)\\n  ) + 0.02));\\n  float tmpvar_26;\\n  tmpvar_26 = dot (xlat_mutableret2, vec3(0.32, 0.49, 0.29));\\n  vec3 tmpvar_27;\\n  tmpvar_27.x = 1.0;\\n  tmpvar_27.y = tmpvar_26;\\n  tmpvar_27.z = (tmpvar_26 / 2.0);\\n  ret_5 = (ret_5 + (tmpvar_26 * tmpvar_27));\\n  vec4 tmpvar_28;\\n  tmpvar_28.w = 1.0;\\n  tmpvar_28.xyz = ret_5;\\n  ret = tmpvar_28.xyz;\\n }"}`),medusa:{baseVals:{rating:5,gammaadj:1,decay:.5,echo_zoom:1,echo_orient:3,wave_thick:1,modwavealphabyvolume:1,wave_a:.009,wave_scale:1.554,wave_smoothing:.756,modwavealphastart:1.2,modwavealphaend:1.2,warpanimspeed:.01,warpscale:100,zoomexp:.26311,warp:.01359,wave_r:0,wave_b:0,ob_size:0,ob_a:1,ib_size:.5,ib_r:1,ib_g:1,ib_b:1,mv_x:64,mv_y:48,mv_l:.85,mv_r:.5,mv_g:.5,mv_b:.5,mv_a:0},shapes:[{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,rad:.86644,r:.85,g2:0,border_a:0},init_eqs_str:``,frame_eqs_str:``},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.d=0;a.xx=0;a.w=0;a.cz=0;a.my=0;a.vx=0;a.vy=0;a.mx=0;a.yy=0;`,frame_eqs_str:`a.wave_a=.01;`,pixel_eqs_str:`a.vx=.5+.5*Math.cos(.2*a.time);a.vy=.5+.5*Math.sin(.2*a.time);a.x-=a.vx;a.y-=a.vy;a.d=.04*a.time;a.xx=Math.sin(a.d)*a.x+Math.cos(a.d)*a.y;a.yy=Math.cos(a.d)*a.x-Math.sin(a.d)*a.y;a.x=a.xx;a.y=a.yy;a.cz=.5;a.zoom=.33;a.w=div(1,a.zoom)*(1+sqrt(sqr(a.cz)+sqr(a.x-a.cx)+sqr(a.y-a.cy)));a.dx=(a.x-a.mx)*a.w;a.dy=(a.y-a.my)*a.w;`,warp:` shader_body { 
  vec2 uv_z_1;
  vec3 ret_2;
  vec2 tmpvar_3;
  tmpvar_3 = (1.0 - abs((
    (fract((uv * 0.5)) * 2.0)
   - 1.0)));
  ret_2.x = (texture (sampler_fc_main, tmpvar_3).y * 0.65);
  vec2 tmpvar_4;
  tmpvar_4 = (texsize.zw * 6.0);
  vec2 tmpvar_5;
  vec2 tmpvar_6;
  tmpvar_6 = (uv_orig - 0.5);
  tmpvar_5 = ((tmpvar_6 * 0.996) + 0.5);
  vec2 tmpvar_7;
  tmpvar_7.x = (((texture (sampler_blur1, 
    (tmpvar_5 + (vec2(1.0, 0.0) * tmpvar_4))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (tmpvar_5 - (vec2(1.0, 0.0) * tmpvar_4))
  ).xyz * scale1) + bias1)).z;
  tmpvar_7.y = (((texture (sampler_blur1, 
    (tmpvar_5 + (vec2(0.0, 1.0) * tmpvar_4))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (tmpvar_5 - (vec2(0.0, 1.0) * tmpvar_4))
  ).xyz * scale1) + bias1)).z;
  uv_z_1 = (tmpvar_5 - ((tmpvar_7 * texsize.zw) * 2.0));
  ret_2.z = max (((
    (texture (sampler_fc_main, tmpvar_3).x - 0.5)
   * 3.0) * clamp (
    (1.0 - (sqrt(dot (tmpvar_6, tmpvar_6)) * 3.2))
  , 0.0, 1.0)), texture (sampler_fc_main, uv_z_1).z);
  ret_2.z = (ret_2.z + ((texture (sampler_fc_main, uv_z_1).z - 
    ((texture (sampler_blur1, clamp (uv_z_1, 0.0, 1.0)).xyz * scale1) + bias1)
  .z) * 0.02));
  ret_2.y = (max (texture (sampler_fc_main, mix (uv, uv_orig, vec2(1.0001, 1.0001))).y, texture (sampler_fc_main, uv_orig).z) - 0.008);
  ret_2.z = (ret_2.z * (1.0 + (ret_2.y * 0.024)));
  vec4 tmpvar_8;
  tmpvar_8.w = 1.0;
  tmpvar_8.xyz = ret_2;
  ret = tmpvar_8.xyz;
 }`,comp:` shader_body { 
  vec2 uv_1;
  float ang2_2;
  ang2_2 = (fract((0.9549295 * ang)) / 6.0);
  ang2_2 = (abs((ang2_2 - 0.08333334)) * 6.283185);
  vec2 tmpvar_3;
  tmpvar_3.x = cos(ang2_2);
  tmpvar_3.y = sin(ang2_2);
  uv_1 = (0.5 + ((
    (0.4 * (rad * sqrt(dot (texsize.xy, texsize.xy))))
   * tmpvar_3) * texsize.zw));
  vec2 tmpvar_4;
  tmpvar_4.x = cos((uv_1.y * 100.0));
  tmpvar_4.y = sin((uv_1.x * 120.0));
  uv_1 = (uv_1 + (0.02 * tmpvar_4));
  vec4 tmpvar_5;
  tmpvar_5.w = 1.0;
  tmpvar_5.xyz = (1.4 * pow ((
    clamp (((texture (sampler_blur1, uv_1).xyz * scale1) + bias1), 0.0, 1.0)
   * 
    (texture (sampler_fc_main, uv_1).xyz - ((texture (sampler_blur3, uv_1).xyz * scale3) + bias3))
  ), vec3(0.5, 0.5, 0.5)));
  ret = tmpvar_5.xyz;
 }`},diamante:{baseVals:{rating:4,gammaadj:1.98,decay:.5,echo_zoom:1,echo_alpha:.5,echo_orient:3,wave_mode:7,additivewave:1,modwavealphabyvolume:1,wave_brighten:0,darken:1,wave_a:.001,wave_scale:1.157,wave_smoothing:.63,modwavealphastart:.71,modwavealphaend:1.3,warpscale:1.331,zoom:.9995,warp:.009,wave_r:.65,wave_g:.65,wave_b:.65,ob_size:.5,ob_r:.01,ib_size:.26,mv_x:64,mv_y:48,mv_l:0,mv_a:0,b1x:.7,b1ed:0},shapes:[{baseVals:{enabled:1,sides:14,num_inst:512,rad:.1026,tex_ang:.62832,r2:1,g2:0,a2:1,border_a:0},init_eqs_str:`a.ma=0;a.mx=0;a.my=0;a.r_border=0;a.g_border=0;a.b_border=0;`,frame_eqs_str:`a.ma+=3.1415*above(a.bass,1)*.01*a.bass;a.ma-=3.1415*above(a.treb,1)*.01*a.treb;a.mx+=.0002*Math.cos(a.ma);a.my+=.0002*Math.sin(a.ma);a.mx=.00001<Math.abs(above(a.mx,.9))?.9-a.mx:a.mx;a.my=.00001<Math.abs(above(a.my,.9))?.9-a.my:a.my;a.mx=.00001<Math.abs(below(a.mx,.1))?.9+a.mx:a.mx;a.my=.00001<Math.abs(below(a.my,.1))?.9+a.my:a.my;a.x=a.mx;a.y=a.my;a.rad=div(a.bass+a.treb,100);a.a=above(a.bass+a.mid+a.treb,.8);a.r=div(Math.floor(randint(100)),100);a.g=div(Math.floor(randint(100)),
100);a.b=div(Math.floor(randint(100)),100);a.r2=div(Math.floor(randint(100)),100);a.g2=div(Math.floor(randint(100)),100);a.b2=div(Math.floor(randint(100)),100);a.r_border=div(Math.floor(randint(100)),100);a.g_border=div(Math.floor(randint(100)),100);a.b_border=div(Math.floor(randint(100)),100);`},{baseVals:{enabled:1,sides:23,num_inst:1024,rad:.10262,ang:.43982,tex_ang:.62832,a:.5,r2:1,g2:0,a2:.5,border_a:0},init_eqs_str:`a.ma=0;a.mx=0;a.my=0;a.r_border=0;a.g_border=0;a.b_border=0;`,frame_eqs_str:`a.ma+=3.1415*above(a.bass,1)*.05*a.bass;a.ma-=3.1415*above(a.mid,1)*.05*a.mid;a.mx+=.0001*Math.cos(a.ma);a.my+=.0001*Math.sin(a.ma);a.mx=.00001<Math.abs(above(a.mx,.9))?.9-a.mx:a.mx;a.my=.00001<Math.abs(above(a.my,.9))?.9-a.my:a.my;a.mx=.00001<Math.abs(below(a.mx,.1))?.9+a.mx:a.mx;a.my=.00001<Math.abs(below(a.my,.1))?.9+a.my:a.my;a.x=a.mx;a.y=a.my;a.rad=div(a.bass+a.treb,75);a.a=above(a.bass+a.mid+a.treb,.1);a.r=div(Math.floor(randint(100)),100);a.g=div(Math.floor(randint(100)),
100);a.b=div(Math.floor(randint(100)),100);a.r2=div(Math.floor(randint(100)),100);a.g2=div(Math.floor(randint(100)),100);a.b2=div(Math.floor(randint(100)),100);a.r_border=div(Math.floor(randint(100)),100);a.g_border=div(Math.floor(randint(100)),100);a.b_border=div(Math.floor(randint(100)),100);`},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.d=0;a.n=0;a.z=0;a.n2=0;a.q25=0;a.w2=0;a.q22=0;a.q21=0;a.q29=0;a.j3=0;a.q1=0;a.n1=0;a.v=0;a.w3=0;a.q31=0;a.q23=0;a.q24=0;a.pi=0;a.pi2inv=0;a.j2=0;a.w1=0;a.zz=0;a.vol=0;a.j1=0;a.q27=0;a.maskangle=0;a.q3=0;a.q32=0;a.q28=0;a.q30=0;a.q20=0;a.mtime=0;a.x1=2;a.y1=2;a.z1=2;`,frame_eqs_str:`a.d=20;a.z=4;a.zz=1+0*a.bass_att;a.pi=2*Math.asin(1);a.pi2inv=div(.5,a.pi);a.maskangle=Math.asin(div(1,a.d));a.q32=a.maskangle;a.q31=a.d;a.q30=a.z;a.q29=a.pi2inv;a.q28=a.pi;a.q27=div(1,a.zz);a.v=.4;a.j1=.95*a.j1+sqr(4*a.bass)*a.v;a.j2=.95*a.j2+sqr(4*a.mid)*a.v;a.j3=.95*a.j3+sqr(4*a.treb)*a.v;a.n+=.0152*a.j1;a.n1+=.0152*a.j2;a.n2+=.0152*a.j3;a.vol=.25*(a.bass+a.mid+a.treb);a.vol=a.vol;a.q3=a.vol;a.mtime+=.01*a.vol;a.q1=a.mtime;a.zoom+=.015*a.vol;a.w1=.01*a.n;a.w2=.01*a.n1;a.w3=
.01*a.n2;a.q20=Math.cos(a.w1);a.q21=Math.sin(a.w1);a.q22=Math.cos(a.w2);a.q23=Math.sin(a.w2);a.q24=Math.cos(a.w3);a.q25=Math.sin(a.w3);`,pixel_eqs_str:``,pixel_eqs:``,warp:` shader_body { 
  vec2 tmpvar_1;
  tmpvar_1 = (((uv_orig * texsize.xy) * (texsize_noise_lq.zw * 1.5)) + rand_frame.xy);
  vec4 tmpvar_2;
  tmpvar_2.w = 1.0;
  tmpvar_2.xyz = ((texture (sampler_main, (
    mix (uv_orig, uv, vec2(((dot (texture (sampler_main, 
      mix (uv_orig, uv, vec2(4.0, 4.0))
    ).xyz, vec3(0.32, 0.49, 0.29)) - dot (
      ((texture (sampler_blur2, mix (uv_orig, uv, vec2(-12.0, -12.0))).xyz * scale2) + bias2)
    , vec3(0.32, 0.49, 0.29))) * 12.0)))
   + 
    (((texture (sampler_noise_lq, tmpvar_1) - 0.5).xy * texsize.zw) * 0.5)
  )).xyz + (
    (texture (sampler_noise_lq, tmpvar_1) - 0.5)
   * 0.006).xyz) + -0.0006);
  ret = tmpvar_2.xyz;
 }`,comp:` shader_body { 
  vec2 uv_1;
  vec3 ret2_2;
  vec2 uv2_3;
  vec3 ret_4;
  uv2_3.y = uv.y;
  uv2_3.x = (1.0 - uv.x);
  uv2_3 = (0.5 + ((uv2_3 - 0.5) * 0.98));
  uv_1 = (0.5 + ((uv - 0.5) * 0.98));
  vec2 tmpvar_5;
  tmpvar_5 = (texsize.zw * 4.0);
  vec3 tmpvar_6;
  tmpvar_6 = (((texture (sampler_blur1, 
    (uv_1 + (vec2(1.0, 0.0) * tmpvar_5))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv_1 - (vec2(1.0, 0.0) * tmpvar_5))
  ).xyz * scale1) + bias1));
  vec3 tmpvar_7;
  tmpvar_7 = (((texture (sampler_blur1, 
    (uv_1 + (vec2(0.0, 1.0) * tmpvar_5))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv_1 - (vec2(0.0, 1.0) * tmpvar_5))
  ).xyz * scale1) + bias1));
  vec3 tmpvar_8;
  tmpvar_8.z = 0.0;
  tmpvar_8.x = dot (tmpvar_6, vec3(0.32, 0.49, 0.29));
  tmpvar_8.y = dot (tmpvar_7, vec3(0.32, 0.49, 0.29));
  vec4 tmpvar_9;
  tmpvar_9 = texture (sampler_noisevol_hq, ((vec3(0.05, 0.05, 0.0) * (
    ((uv_1.xyy + (tmpvar_8 * 0.5)) * texsize.xyy)
   * texsize_noisevol_hq.zww)) + (vec3(0.0, 0.0, 0.2) * time)));
  vec2 tmpvar_10;
  tmpvar_10.x = dot (tmpvar_6, vec3(0.32, 0.49, 0.29));
  tmpvar_10.y = dot (tmpvar_7, vec3(0.32, 0.49, 0.29));
  uv_1 = (uv_1 - (tmpvar_10 * 0.04));
  vec2 tmpvar_11;
  tmpvar_11.x = dot (((
    (texture (sampler_blur1, (uv2_3 + (vec2(1.0, 0.0) * tmpvar_5))).xyz * scale1)
   + bias1) - (
    (texture (sampler_blur1, (uv2_3 - (vec2(1.0, 0.0) * tmpvar_5))).xyz * scale1)
   + bias1)), vec3(0.32, 0.49, 0.29));
  tmpvar_11.y = dot (((
    (texture (sampler_blur1, (uv2_3 + (vec2(0.0, 1.0) * tmpvar_5))).xyz * scale1)
   + bias1) - (
    (texture (sampler_blur1, (uv2_3 - (vec2(0.0, 1.0) * tmpvar_5))).xyz * scale1)
   + bias1)), vec3(0.32, 0.49, 0.29));
  uv2_3 = (uv2_3 - (tmpvar_11 * 0.04));
  ret_4 = (abs((
    ((texture (sampler_main, uv_1).xyz + ((texture (sampler_blur1, uv_1).xyz * scale1) + bias1)) - ((texture (sampler_blur2, uv_1).xyz * scale2) + bias2))
   - 
    ((texture (sampler_blur3, uv_1).xyz * scale3) + bias3)
  )) * (dot (tmpvar_9, vec4(0.32, 0.49, 0.29, 0.0)) * 3.0));
  ret2_2 = (abs((
    ((texture (sampler_main, uv2_3).xyz + ((texture (sampler_blur1, uv2_3).xyz * scale1) + bias1)) - ((texture (sampler_blur2, uv2_3).xyz * scale2) + bias2))
   - 
    ((texture (sampler_blur3, uv2_3).xyz * scale3) + bias3)
  )) * (dot (tmpvar_9, vec4(0.32, 0.49, 0.29, 0.0)) * 3.0));
  ret2_2 = (0.5 - pow (ret2_2, vec3(0.5, 0.5, 0.5)));
  ret_4 = (pow (ret_4, vec3(0.5, 0.5, 0.5)) - (0.3 - ret2_2));
  vec4 tmpvar_12;
  tmpvar_12.w = 1.0;
  tmpvar_12.xyz = ret_4;
  ret = tmpvar_12.xyz;
 }`},acido:{baseVals:{rating:0,gammaadj:1,decay:1,echo_zoom:1,echo_orient:2,wave_mode:1,wave_thick:1,wave_brighten:0,wrap:0,wave_a:.004,wave_scale:.01,wave_smoothing:0,wave_mystery:-.44,modwavealphastart:1,modwavealphaend:1,warpanimspeed:1.311,warpscale:8.311,zoomexp:5.20652,warp:.13291,wave_y:.04,ob_size:.005,ob_a:1,ib_size:0,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:0,mv_y:0,mv_l:1,mv_g:.91,mv_b:.71,mv_a:0,b1ed:0},shapes:[{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,y:.75,rad:.07493,tex_zoom:.73458,g:1,g2:0,border_a:0},init_eqs_str:`a.q4=0;a.q8=0;a.vx=0;`,frame_eqs_str:`a.x=a.q4;a.y=a.q8;`},{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,textured:1,x:.7,y:.3,rad:.6623,ang:2.45044,tex_zoom:.74934,g:.1,b:.1,r2:1,g2:.1,b2:.1,a2:1,border_a:0},init_eqs_str:`a.d=0;a.xx=0;a.q4=0;a.yy=0;a.q8=0;a.aang=0;a.xx=.5;a.yy=.4;`,frame_eqs_str:`a.d=sqrt(sqr(a.xx-a.q4)+sqr(a.yy-a.q8));a.xx=.00001<Math.abs(below(a.d,.15))?.4+div(randint(200),1E3):a.xx;a.yy=.00001<Math.abs(below(a.d,.15))?.3+div(randint(400),1E3):a.yy;a.aang=.00001<Math.abs(below(a.d,.12))?div(randint(1E3),1E3):a.aang;a.ang=4*a.aang*Math.asin(1);a.x=a.xx;a.y=a.yy;`},{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,textured:1,x:.43,y:.6,rad:1.16781,ang:5.96903,tex_zoom:.67165,r2:1,g2:0,a2:1,border_a:0},init_eqs_str:`a.d=0;a.xx=0;a.q4=0;a.yy=0;a.q8=0;a.aang=0;a.xx=.5;a.yy=.4;`,frame_eqs_str:`a.d=sqrt(sqr(a.xx-a.q4)+sqr(a.yy-a.q8));a.xx=.00001<Math.abs(below(a.d,.15))?.4+div(randint(200),1E3):a.xx;a.yy=.00001<Math.abs(below(a.d,.15))?.3+div(randint(400),1E3):a.yy;a.aang=.00001<Math.abs(below(a.d,.12))?div(randint(1E3),1E3):a.aang;a.ang=4*a.aang*Math.asin(1);a.x=a.xx;a.y=a.yy;`},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.y3=0;a.y1=0;a.spx3=0;a.x1=0;a.vx3=0;a.q6=0;a.spy2=0;a.dt=0;a.spy3=0;a.q1=0;a.q5=0;a.spx2=0;a.vx4=0;a.spx4=0;a.grav=0;a.x3=0;a.ry4=0;a.xx2=0;a.q4=0;a.spy4=0;a.yy1=0;a.vy4=0;a.bounce=0;a.x4=0;a.x2=0;a.vy2=0;a.y2=0;a.q2=0;a.spring=0;a.vx2=0;a.q3=0;a.resist=0;a.y4=0;a.q7=0;a.vy3=0;a.xx1=0;a.q8=0;a.x1=0;a.y1=0;`,frame_eqs_str:`a.decay=.25;a.xx1=.9*a.xx1+.01*a.bass;a.xx2=.9*a.xx2+.01*a.treb;a.yy1=.94*a.yy1+.0075*(a.treb+a.bass);a.x1=.5+2*(a.xx1-a.xx2);a.y1=.4+a.yy1;a.x1=Math.max(0,Math.min(1,a.x1));a.y1=Math.max(0,Math.min(1,a.y1));a.spring=50;a.grav=2;a.resist=5;a.bounce=.75;a.dt=div(.009,a.fps);a.spx2=(a.x1+a.x3-2*a.x2)*a.spring;a.spy2=(a.y1+a.y3-2*a.y2)*a.spring;a.spx3=(a.x2+a.x4-2*a.x3)*a.spring;a.spy3=(a.y2+a.y4-2*a.y3)*a.spring;a.spx4=(a.x3-a.x4)*a.spring;a.spy4=(a.y3-a.y4)*a.spring;a.vx2=a.vx2*
(1-a.resist*a.dt)+a.dt*a.spx2;a.vy2=a.vy2*(1-a.resist*a.dt)+a.dt*(a.spy2-a.grav);a.vx3=a.vx3*(1-a.resist*a.dt)+a.dt*a.spx3;a.vy3=a.vy3*(1-a.resist*a.dt)+a.dt*(a.spy3-a.grav);a.vx4=a.vx4*(1-a.resist*a.dt)+a.dt*a.spx4;a.vy4=a.vy4*(1-a.resist*a.dt)+a.dt*(a.spy4-a.grav);a.x2+=a.vx2;a.y2+=a.vy2;a.x3+=a.vx3;a.y3+=a.vy3;a.x4+=a.vx4;a.y4+=a.vy4;a.vx2=.00001<Math.abs(above(a.x2,.1))?a.vx2:Math.abs(a.vx2)*a.bounce;a.vx2=.00001<Math.abs(below(a.x2,.9))?a.vx2:-Math.abs(a.vx2)*a.bounce;a.vx3=.00001<Math.abs(above(a.x3,
.1))?a.vx3:Math.abs(a.vx3)*a.bounce;a.vx3=.00001<Math.abs(below(a.x3,.9))?a.vx3:-Math.abs(a.vx3)*a.bounce;a.vx4=.00001<Math.abs(above(a.x4,.1))?a.vx4:Math.abs(a.vx4)*a.bounce;a.vx4=.00001<Math.abs(below(a.x4,.9))?a.vx4:-Math.abs(a.vx4)*a.bounce;a.vy2=.00001<Math.abs(above(a.y2,0))?a.vy2:Math.abs(a.vy2)*a.bounce;a.vy2=.00001<Math.abs(below(a.y2,1))?a.vy2:-Math.abs(a.vy2)*a.bounce;a.vy3=.00001<Math.abs(above(a.y3,0))?a.vy3:Math.abs(a.vy3)*a.bounce;a.vy3=.00001<Math.abs(below(a.y3,1))?a.vy3:-Math.abs(a.vy3)*
a.bounce;a.vy4=.00001<Math.abs(above(a.y4,0))?a.vy4:Math.abs(a.vy4)*a.bounce;a.vy4=.00001<Math.abs(below(a.y4,1))?a.vy4:-Math.abs(a.vy4)*a.bounce;a.q1=a.x1;a.q2=a.x2;a.q3=a.x3;a.q4=a.x4;a.q5=a.y1;a.q6=a.y2;a.q7=a.y3;a.q8=a.y4;a.monitor=a.ry4;a.zoom=1.0004;`,pixel_eqs_str:``,pixel_eqs:``,warp:` shader_body { 
  vec2 my_uv_1;
  vec3 ret_2;
  float tmpvar_3;
  tmpvar_3 = (((texture (sampler_blur2, 
    (uv + vec2(0.005, 0.0))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv - vec2(0.005, 0.0))
  ).xyz * scale2) + bias2)).y;
  float tmpvar_4;
  tmpvar_4 = (((texture (sampler_blur2, 
    (uv + vec2(0.0, 0.005))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv - vec2(0.0, 0.005))
  ).xyz * scale2) + bias2)).y;
  vec2 tmpvar_5;
  tmpvar_5.x = tmpvar_3;
  tmpvar_5.y = tmpvar_4;
  vec2 tmpvar_6;
  tmpvar_6 = (uv - (tmpvar_5 * 0.01));
  ret_2.y = texture (sampler_fc_main, (tmpvar_6 - floor(tmpvar_6))).y;
  ret_2.y = (ret_2.y + ((ret_2.y - 
    ((texture (sampler_blur3, (tmpvar_6 - floor(tmpvar_6))).xyz * scale3) + bias3)
  .y) * 0.1));
  vec2 tmpvar_7;
  tmpvar_7 = floor(uv);
  ret_2.y = (ret_2.y + (0.006 - (
    ((texture (sampler_blur3, (uv - tmpvar_7)).xyz * scale3) + bias3)
  .x * 5.0)));
  ret_2.y = ret_2.y;
  vec2 tmpvar_8;
  tmpvar_8.x = -(tmpvar_4);
  tmpvar_8.y = tmpvar_3;
  my_uv_1 = (tmpvar_8 * 0.05);
  vec2 tmpvar_9;
  tmpvar_9.x = (((texture (sampler_blur2, 
    (uv + vec2(0.01, 0.0))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv - vec2(0.01, 0.0))
  ).xyz * scale2) + bias2)).z;
  tmpvar_9.y = (((texture (sampler_blur2, 
    (uv + vec2(0.0, 0.01))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv - vec2(0.0, 0.01))
  ).xyz * scale2) + bias2)).z;
  my_uv_1 = (my_uv_1 + (uv - (tmpvar_9 * 0.005)));
  ret_2.z = texture (sampler_fw_main, (my_uv_1 - floor(my_uv_1))).z;
  ret_2.z = (ret_2.z + ((ret_2.z - 
    ((texture (sampler_blur3, (my_uv_1 - floor(my_uv_1))).xyz * scale3) + bias3)
  .z) * 0.13));
  ret_2.z = (ret_2.z * 0.95);
  ret_2.z = (ret_2.z + ((0.03 - 
    ((texture (sampler_blur3, (uv - tmpvar_7)).xyz * scale3) + bias3)
  .x) - (texture (sampler_main, 
    (my_uv_1 - floor(my_uv_1))
  ).y * 0.05)));
  ret_2.x = (texture (sampler_main, uv_orig).x - 0.3);
  vec4 tmpvar_10;
  tmpvar_10.w = 1.0;
  tmpvar_10.xyz = ret_2;
  ret = tmpvar_10.xyz;
 }`,comp:` shader_body { 
  vec3 ret_1;
  vec2 tmpvar_2;
  tmpvar_2 = (texsize.zw * 8.0);
  vec3 tmpvar_3;
  tmpvar_3 = (((texture (sampler_blur1, 
    (uv + (vec2(1.0, 0.0) * tmpvar_2))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(1.0, 0.0) * tmpvar_2))
  ).xyz * scale1) + bias1));
  vec3 tmpvar_4;
  tmpvar_4 = (((texture (sampler_blur1, 
    (uv + (vec2(0.0, 1.0) * tmpvar_2))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(0.0, 1.0) * tmpvar_2))
  ).xyz * scale1) + bias1));
  vec2 tmpvar_5;
  tmpvar_5.x = tmpvar_3.y;
  tmpvar_5.y = tmpvar_4.y;
  vec2 tmpvar_6;
  tmpvar_6 = (uv + (tmpvar_5 * 0.1));
  vec4 tmpvar_7;
  tmpvar_7 = texture (sampler_main, uv);
  ret_1 = (((
    ((texture (sampler_blur2, tmpvar_6).xyz * scale2) + bias2)
  .x * 
    clamp ((1.0 - tmpvar_7.z), 0.0, 1.0)
  ) * pow (hue_shader.yxz, vec3(8.0, 8.0, 8.0))) * 3.0);
  ret_1 = (mix (ret_1, (
    pow (hue_shader.yzx, vec3(8.0, 8.0, 8.0))
   * 1.4), vec3((
    (texture (sampler_main, tmpvar_6).x * 0.8)
   + 
    ((texture (sampler_blur1, tmpvar_6).xyz * scale1) + bias1)
  .x))) * clamp ((1.0 - 
    (((texture (sampler_blur1, uv).xyz * scale1) + bias1).y * 4.0)
  ), 0.0, 1.0));
  vec2 tmpvar_8;
  tmpvar_8.x = tmpvar_3.y;
  tmpvar_8.y = tmpvar_4.y;
  vec3 tmpvar_9;
  vec3 tmpvar_10;
  tmpvar_10 = pow (hue_shader, vec3(8.0, 8.0, 8.0));
  tmpvar_9 = mix (mix (ret_1, vec3(1.0, 1.0, 1.0), (
    (tmpvar_10 * texture (sampler_main, clamp ((uv - (tmpvar_8 * 0.04)), 0.0, 1.0)).z)
   * 1.2)), (tmpvar_10.zxy * 1.8), tmpvar_7.yyy);
  ret_1 = tmpvar_9;
  vec4 tmpvar_11;
  tmpvar_11.w = 1.0;
  tmpvar_11.xyz = tmpvar_9;
  ret = tmpvar_11.xyz;
 }`},mandala:{baseVals:{rating:5,gammaadj:1,decay:.965,echo_zoom:1.483827,echo_alpha:.5,echo_orient:3,wave_mode:7,additivewave:1,wave_brighten:0,wrap:0,darken_center:1,darken:1,wave_a:.001,wave_scale:1.285751,wave_smoothing:.63,modwavealphastart:.71,modwavealphaend:1.3,warpanimspeed:.01,warpscale:1.470245,zoomexp:4.778023,zoom:.998162,warp:.01,sx:1.001828,wave_r:.65,wave_g:.65,wave_b:.65,ob_size:.005,ob_r:1,ob_g:.5,ob_b:.5,ob_a:1,ib_size:.5,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:64,mv_y:4.800001,mv_dx:.4,mv_l:1,mv_r:0,mv_g:.5,mv_a:.1},shapes:[{baseVals:{enabled:1,sides:3,additive:1,thickoutline:1,textured:1,x:1,y:.59,rad:.559231,ang:3.39292,tex_zoom:100,r:0,g:1,b:1,g2:0,border_r:0,border_g:0,border_b:0,border_a:1},init_eqs_str:``,frame_eqs_str:`a.x=.1*Math.sin(div(a.time,10))+.5+.1*a.treb_att;`},{baseVals:{enabled:0}},{baseVals:{enabled:1,sides:6,textured:1,x:.3,y:.7,rad:1.089252,ang:.816814,tex_ang:3.141592,tex_zoom:.504215,g:1,b:1,r2:1,b2:1,border_a:0},init_eqs_str:``,frame_eqs_str:``},{baseVals:{enabled:1,sides:3,textured:1,rad:.284278,ang:3.141593,tex_ang:4.900885,tex_zoom:2.987755,g:1,b:1,r2:.95,b2:1,a2:1,border_r:0,border_g:0,border_b:0,border_a:1},init_eqs_str:`a["var"]=0;`,frame_eqs_str:`a.ang=div(a.time,10);a.tex_zoom=3.4+.03*a.bass;a["var"]=above(a.bass_att,.7);a.a=a["var"];a.a2=a["var"];a.border_a=a["var"];`}],waves:[{baseVals:{enabled:1,usedots:1,thick:1,additive:1,r:0,a:.06},init_eqs_str:`a.px=0;a.xoffset2=0;a.py=0;a.xoffset1=0;a.pheight=0;a.pphase=0;a.yspout=0;a.pphase2=0;a.xspout=0;a.lrorient=0;a.yheight=0;`,frame_eqs_str:``,point_eqs_str:`a.xspout=.5;a.yspout=-.01;a.pphase=9999*a.sample*a.sample*.0001;a.pphase2=.1+.01*mod(3349*a.sample*a.sample,100);a.pheight=.002*mod(9893*a.sample,100);a.yheight=.01*mod(1231*a.sample*a.sample,100);a.r=.01*mod(5454*a.sample,100)*Math.abs(Math.sin(.25*a.time));a.g=.01*mod(9954*a.sample,100);a.xoffset1=Math.cos(a.time*a.pphase2+a.pphase)*a.pheight;a.xoffset2=-1*Math.cos(a.time*a.pphase2+a.pphase)*a.pheight;a.lrorient=.00001<Math.abs(below(Math.cos(a.time*a.pphase2+a.pphase),Math.cos((a.time-
.1)*a.pphase2+a.pphase)))?0:1;a.px=.00001<Math.abs(equal(a.lrorient,0))?a.xspout-a.pheight+a.xoffset1:a.xspout+a.pheight-a.xoffset2;a.py=a.yspout+Math.abs(Math.sin(a.time*a.pphase2+a.pphase))*a.yheight;a.x=a.px;a.y=a.py;`},{baseVals:{enabled:1,usedots:1,thick:1,additive:1,r:0},init_eqs_str:`a.pphase=0;a.pheight=0;a.xspout=0;a.yspout=0;a.px=0;a.py=0;`,frame_eqs_str:``,point_eqs_str:`a.pphase=5671*a.sample*Math.cos(.0001*a.time);a.pheight=.005*mod(7654*a.sample,100)*Math.sin(.2*a.time);a.xspout=.00001<Math.abs(below(Math.abs(Math.sin(.2*a.time)),.005))?.3+.01*randint(40):a.xspout;a.yspout=.00001<Math.abs(below(Math.abs(Math.sin(.2*a.time)),.005))?.3+.01*randint(40):a.yspout;a.px=a.xspout+Math.cos(a.time+a.pphase)*a.pheight;a.py=a.yspout+Math.sin(a.time+a.pphase)*a.pheight;a.x=a.px;a.y=a.py;a.a=Math.abs(.3*Math.sin(.2*a.time)+.1*a.treb_att);a.r=2*a.treb;
`},{baseVals:{enabled:1,thick:1,additive:1,b:0},init_eqs_str:`a.n=0;a.yq=0;a.xp=0;a.yr=0;a.xs=0;a.yp=0;a.xr=0;a.q1=0;a.xq=0;a.flip=0;a.ca=0;a.ys=0;a.sa=0;a.zq=0;a.phs=0;a.ang=0;a.tm=0;a.zp=0;a.zr=0;`,frame_eqs_str:``,point_eqs_str:`a.n=6.283*a.sample;a.phs=.2*-a.sample;a.tm=a.q1+4*a.phs;a.flip+=1;a.flip*=below(a.flip,2);a.xp=0;a.yp=(.1*a.flip-.05)*a.sample;a.zp=0;a.ang=20*a.tm+.4*Math.sin(76*a.tm+4*a.time);a.sa=Math.sin(a.ang);a.ca=Math.cos(a.ang);a.xr=a.xp*a.sa+a.yp*a.ca;a.yr=a.xp*a.ca-a.yp*a.sa;a.zr=a.zp;a.xp=a.xr;a.yp=a.yr+.05+.2*(.5*Math.sin(a.tm)+.5)+.05;a.zp=a.zr;a.ang=Math.sin(2*a.tm);a.xq=a.xp;a.sa=Math.sin(a.ang);a.ca=Math.cos(a.ang);a.yq=a.yp*a.sa+a.zp*a.ca;a.zq=a.yp*a.ca-a.zp*a.sa;a.ang=8*a.tm;
a.sa=Math.sin(a.ang);a.ca=Math.cos(a.ang);a.xp=a.xq*a.sa+a.yq*a.ca;a.yp=a.xq*a.ca-a.yq*a.sa;a.zp=a.zq;a.zp-=.3;a.ang=3.14+2.5*Math.sin(2*a.tm-.5);a.xq=a.xp;a.sa=Math.sin(a.ang);a.ca=Math.cos(a.ang);a.yq=a.yp*a.sa+a.zp*a.ca;a.zq=a.yp*a.ca-a.zp*a.sa;a.ang=-1+Math.cos(3*a.tm+.5);a.xp=a.xq*a.sa+a.yq*a.ca;a.yp=a.xq*a.ca-a.yq*a.sa;a.zp=a.zq;a.zp-=.35;a.ang=1.75*Math.cos(1*a.tm)-1.05;a.sa=Math.sin(a.ang);a.ca=Math.cos(a.ang);a.xq=a.xp*a.sa+a.zp*a.ca;a.yq=a.yp;a.zq=a.xp*a.ca-a.zp*a.sa;a.ang=Math.cos(a.tm);
a.xp=a.xq;a.sa=Math.sin(a.ang);a.ca=Math.cos(a.ang);a.yp=a.yq*a.ca-a.zq*a.sa;a.zp=a.yq*a.sa+a.zq*a.ca;a.zp+=1.5;a.xs=div(a.xp,a.zp);a.ys=div(a.yp,a.zp);a.x=a.xs+.5;a.y=1.3*a.ys+.5;a.a=1-a.sample;`},{baseVals:{enabled:0}}],init_eqs_str:`a.vol=0;a.mtime=0;a.q1=0;`,frame_eqs_str:`a.decay=.999;a.wrap=Math.sin(10*a.time);a.mv_dx=a.bass;a.ib_a=.005;a.vol=.25*(a.bass+a.mid+a.treb);a.vol*=a.vol;a.mtime+=.01*a.vol*div(55,a.fps);a.q1=.5*a.time;`,pixel_eqs_str:`a.zoom=1.005-div(a.rad,100);a.rot=div(a.rad,600);a.sy=-1;`,warp:``,comp:``},hiper:{baseVals:{rating:1,decay:.973,echo_zoom:1.047,wave_mode:3,wave_dots:1,wrap:0,darken_center:1,darken:1,wave_a:.9,wave_scale:2.905,wave_smoothing:.627,wave_mystery:-.3,warpscale:2.853,zoomexp:1.23219,zoom:1.08017,warp:.01678,wave_r:.6,wave_g:.6,wave_b:.6,ob_size:0,mv_x:64,mv_y:48,mv_l:0,mv_r:.35,mv_g:.35,mv_b:.35,b1n:.67},shapes:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.q1=0;a.q2=0;a.oldq2=0;`,frame_eqs_str:`a.wave_r+=.4*(.6*Math.sin(.933*a.time)+.4*Math.sin(1.045*a.time));a.wave_g+=.1*(.6*Math.sin(.9*a.time)+.4*Math.sin(.956*a.time));a.wave_b+=.1*(.6*Math.sin(.91*a.time)+.4*Math.sin(.92*a.time));a.mv_r=a.wave_r;a.mv_b=a.wave_b;a.mv_g=a.wave_g;a.q1=.05*div(pow(1+1.2*a.bass+.4*a.bass_att+.1*a.treb+.1*a.treb_att+.1*a.mid+.1*a.mid_att,6),a.fps);a.mv_a=.00001<Math.abs(above(a.bass-1.2,1))?1:a.bass-1.2;a.q2=a.oldq2+.05*div(pow(1+1.2*a.treb+.4*a.treb_att+.1*a.treb+.1*a.treb_att+.1*a.mid+
.1*a.mid_att,6),a.fps);a.oldq2=a.q2;a.monitor=a.q2;`,pixel_eqs_str:`a.zoom+=.1*a.rad*a.q1;`,warp:` shader_body { 
  vec3 ret_1;
  ret_1 = texture (sampler_main, uv).xyz;
  vec2 tmpvar_2;
  tmpvar_2 = (normalize((uv - uv_orig)) * texsize.zw);
  vec4 tmpvar_3;
  tmpvar_3.w = 0.0;
  tmpvar_3.xyz = ret_1;
  vec4 tmpvar_4;
  tmpvar_4.w = 0.0;
  tmpvar_4.xyz = max (tmpvar_3, (texture (sampler_main, (uv + tmpvar_2)) * 0.97)).xyz;
  vec4 tmpvar_5;
  tmpvar_5.w = 0.0;
  tmpvar_5.xyz = max (tmpvar_4, (texture (sampler_main, (uv - tmpvar_2)) * 0.97)).xyz;
  vec4 tmpvar_6;
  tmpvar_6.w = 0.0;
  tmpvar_6.xyz = max (tmpvar_5, (texture (sampler_main, (uv + 
    (tmpvar_2 * 2.0)
  )) * 0.9)).xyz;
  ret_1 = (max (tmpvar_6, (texture (sampler_main, 
    (uv - (tmpvar_2 * 2.0))
  ) * 0.9)).xyz * 0.95);
  vec4 tmpvar_7;
  tmpvar_7.w = 1.0;
  tmpvar_7.xyz = ret_1;
  ret = tmpvar_7.xyz;
 }`,comp:` shader_body { 
  vec2 uv2_1;
  vec3 ret_2;
  uv2_1 = (uv + (vec2(1.0, 0.0) * texsize.zw));
  float tmpvar_3;
  tmpvar_3 = (((texture (sampler_main, uv2_1).xyz + 
    (((texture (sampler_blur1, uv2_1).xyz * scale1) + bias1) * 0.4)
  ) + (
    ((texture (sampler_blur2, uv2_1).xyz * scale2) + bias2)
   * 0.15)) + ((
    (texture (sampler_blur3, uv2_1).xyz * scale3)
   + bias3) * 0.1)).x;
  uv2_1 = (uv + (vec2(-1.0, 0.0) * texsize.zw));
  float tmpvar_4;
  tmpvar_4 = (((texture (sampler_main, uv2_1).xyz + 
    (((texture (sampler_blur1, uv2_1).xyz * scale1) + bias1) * 0.4)
  ) + (
    ((texture (sampler_blur2, uv2_1).xyz * scale2) + bias2)
   * 0.15)) + ((
    (texture (sampler_blur3, uv2_1).xyz * scale3)
   + bias3) * 0.1)).x;
  uv2_1 = (uv + (vec2(0.0, 1.0) * texsize.zw));
  float tmpvar_5;
  tmpvar_5 = (((texture (sampler_main, uv2_1).xyz + 
    (((texture (sampler_blur1, uv2_1).xyz * scale1) + bias1) * 0.4)
  ) + (
    ((texture (sampler_blur2, uv2_1).xyz * scale2) + bias2)
   * 0.15)) + ((
    (texture (sampler_blur3, uv2_1).xyz * scale3)
   + bias3) * 0.1)).x;
  uv2_1 = (uv + (vec2(0.0, -1.0) * texsize.zw));
  vec3 tmpvar_6;
  tmpvar_6.z = 0.14;
  tmpvar_6.x = (tmpvar_3 - tmpvar_4);
  tmpvar_6.y = (tmpvar_5 - ((
    (texture (sampler_main, uv2_1).xyz + (((texture (sampler_blur1, uv2_1).xyz * scale1) + bias1) * 0.4))
   + 
    (((texture (sampler_blur2, uv2_1).xyz * scale2) + bias2) * 0.15)
  ) + (
    ((texture (sampler_blur3, uv2_1).xyz * scale3) + bias3)
   * 0.1)).x);
  ret_2 = (0.5 + (0.5 * normalize(tmpvar_6)));
  vec2 x_7;
  x_7 = (ret_2.xy - 0.5);
  ret_2 = (ret_2 * clamp ((
    sqrt(dot (x_7, x_7))
   * 5.0), 0.0, 1.0));
  ret_2 = ret_2.xxy;
  ret_2 = (ret_2 + 1.15);
  ret_2 = (ret_2 * mix (ret_2, (ret_2 * 
    (((texture (sampler_blur3, uv).xyz * scale3) + bias3) - ((texture (sampler_blur1, uv).xyz * scale1) + bias1))
  ), pow (hue_shader.zyx, ret_2)));
  ret_2 = (ret_2 * ret_2);
  vec4 tmpvar_8;
  tmpvar_8.w = 1.0;
  tmpvar_8.xyz = ret_2;
  ret = tmpvar_8.xyz;
 }`},espiral:{baseVals:{rating:5,gammaadj:1.56,decay:1,echo_zoom:.362,echo_orient:1,wave_thick:1,wave_brighten:0,darken:1,wave_a:.001,wave_scale:1.599,wave_smoothing:0,wave_mystery:-.5,modwavealphastart:2,modwavealphaend:2,warpscale:.107,zoomexp:.1584,fshader:1,warp:.01,wave_r:.51,wave_g:.5,ob_size:0,ob_a:1,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:64,mv_y:48,mv_l:.5,mv_r:0,mv_g:0,mv_b:0,mv_a:0},shapes:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.d=0;a.cx1=0;a.y3=0;a.y1=0;a.cy1=0;a.q12=0;a.x1=0;a.x3=0;a.dir=0;a.t=0;a.r=0;a.x2=0;a.y2=0;a.q11=div(.5,Math.asin(1));`,frame_eqs_str:`a.ib_r=.3*Math.sin(5*a.time)+.7;a.ib_g=.3*Math.sin(4*a.time)+.3;a.ib_b=.5*Math.sin(4*div(a.time,3))+.5;a.wave_r=1-a.ib_r;a.wave_g=1-a.ib_g;a.wave_b=1-a.ib_b;a.wave_x=.5+.3*Math.sin(3*a.time);a.wave_y=.5+.3*Math.cos(2.187*a.time);a.t+=div(2.5,a.fps);a.t=.00001<Math.abs(above(a.t,2))?a.t-2:a.t;a.q12=-a.t;`,pixel_eqs_str:`a.r=div(a.bass,4);a.cx1=.5+.2*Math.sin(.618*a.time);a.cy1=.5+.2*Math.cos(1.618*a.time);a.d=sqrt((a.x-a.cx1)*(a.x-a.cx1)+(a.y-a.cy1)*(a.y-a.cy1));a.dir=a.bass*(a.r*a.r-a.d*a.d)*.3;a.x1=.00001<Math.abs(above(a.d,a.r))?0:Math.sin(a.y-a.cy1)*a.dir;a.y1=.00001<Math.abs(above(a.d,a.r))?0:-Math.sin(a.x-a.cx1)*a.dir;a.cx1=.5+.3*Math.sin(2.618*a.time);a.cy1=.5+.3*Math.cos(3.14*a.time);a.d=sqrt((a.x-a.cx1)*(a.x-a.cx1)+(a.y-a.cy1)*(a.y-a.cy1));a.dir=-a.mid*(a.r*a.r-a.d*a.d)*.3;a.x2=.00001<
Math.abs(above(a.d,a.r))?0:Math.sin(a.y-a.cy1)*a.dir;a.y2=.00001<Math.abs(above(a.d,a.r))?0:-Math.sin(a.x-a.cx1)*a.dir;a.cx1=.5+.4*Math.sin(2.618*-a.time);a.cy1=.5+.4*Math.cos(1.14*-a.time);a.d=sqrt((a.x-a.cx1)*(a.x-a.cx1)+(a.y-a.cy1)*(a.y-a.cy1));a.dir=-a.treb*(a.r*a.r-a.d*a.d)*.3;a.x3=.00001<Math.abs(above(a.d,a.r))?0:Math.sin(a.y-a.cy1)*a.dir;a.y3=.00001<Math.abs(above(a.d,a.r))?0:-Math.sin(a.x-a.cx1)*a.dir;a.dx=a.x1+a.x2+a.x3;a.dy=a.y1+a.y2+a.y3;`,warp:` shader_body { 
  vec4 tmpvar_1;
  tmpvar_1.w = 1.0;
  tmpvar_1.xyz = texture (sampler_main, fract(uv)).xyz;
  ret = tmpvar_1.xyz;
 }`,comp:` shader_body { 
  vec2 tmpvar_1;
  tmpvar_1 = ((uv - 0.5) * aspect.wz);
  float tmpvar_2;
  float tmpvar_3;
  tmpvar_3 = (min (abs(
    (tmpvar_1.x / tmpvar_1.y)
  ), 1.0) / max (abs(
    (tmpvar_1.x / tmpvar_1.y)
  ), 1.0));
  float tmpvar_4;
  tmpvar_4 = (tmpvar_3 * tmpvar_3);
  tmpvar_4 = (((
    ((((
      ((((-0.01213232 * tmpvar_4) + 0.05368138) * tmpvar_4) - 0.1173503)
     * tmpvar_4) + 0.1938925) * tmpvar_4) - 0.3326756)
   * tmpvar_4) + 0.9999793) * tmpvar_3);
  tmpvar_4 = (tmpvar_4 + (float(
    (abs((tmpvar_1.x / tmpvar_1.y)) > 1.0)
  ) * (
    (tmpvar_4 * -2.0)
   + 1.570796)));
  tmpvar_2 = (tmpvar_4 * sign((tmpvar_1.x / tmpvar_1.y)));
  if ((abs(tmpvar_1.y) > (1e-08 * abs(tmpvar_1.x)))) {
    if ((tmpvar_1.y < 0.0)) {
      if ((tmpvar_1.x >= 0.0)) {
        tmpvar_2 += 3.141593;
      } else {
        tmpvar_2 = (tmpvar_2 - 3.141593);
      };
    };
  } else {
    tmpvar_2 = (sign(tmpvar_1.x) * 1.570796);
  };
  vec2 tmpvar_5;
  tmpvar_5.x = ((tmpvar_2 * q11) * 1.5);
  tmpvar_5.y = (((0.666 * 
    log(sqrt(dot (tmpvar_1, tmpvar_1)))
  ) - (tmpvar_2 * q11)) + q12);
  vec4 tmpvar_6;
  tmpvar_6.w = 1.0;
  tmpvar_6.xyz = texture (sampler_main, clamp ((0.5 + (
    (0.5 - abs(((
      fract((tmpvar_5 * 0.5))
     * 2.0) - 1.0)))
   * vec2(0.96, 1.02))), 0.0, 1.0)).xyz;
  ret = tmpvar_6.xyz;
 }`},cristal:{baseVals:{rating:0,gammaadj:1.980001,decay:.5,echo_zoom:.999998,echo_alpha:.5,echo_orient:3,wave_mode:4,additivewave:1,wave_thick:1,modwavealphabyvolume:1,wave_brighten:0,darken:1,wave_a:.001,wave_scale:.527429,wave_smoothing:.45,modwavealphastart:0,modwavealphaend:1.32,warpanimspeed:1.4595,warpscale:2.0067,zoom:.9999,warp:.01,sx:.9999,wave_r:.8,wave_g:.49,ob_size:.015,ob_b:1,ib_size:.26,mv_x:64,mv_y:48,mv_l:1.85,mv_r:.4999,mv_g:.4999,mv_b:.4999,mv_a:0,b1ed:.7},shapes:[{baseVals:{enabled:0}},{baseVals:{enabled:1,sides:100,thickoutline:1,textured:1,x:.26,y:.2,rad:.393173,tex_zoom:.9355,r:0,g:.55,b:.5,a:.7,g2:.4,b2:.4,a2:.7,border_r:.3,border_g:.7,border_b:.8,border_a:0},init_eqs_str:`a.n=0;a.g0=0;a.q22=0;a.y0=0;a.q1=0;a.x0=0;a.q24=0;a.r0=0;a.trig=0;a.q2=0;a.b0=0;a.rad0=0;`,frame_eqs_str:`a.trig=a.q24;a.textured=1;a.additive=a.q24;a.x0=a.x0*bnot(a.trig)+a.trig*(.2+div(randint(100),200));a.y0=a.y0*bnot(a.trig)+a.trig*(.2+div(randint(100),200));a.x0+=div(.1*a.q1*(3+a.q22),a.fps);a.y0+=div(.1*a.q2*(3+a.q22),a.fps);a.x0-=Math.floor(a.x0);a.y0-=Math.floor(a.y0);a.ang=4*a.q1+a.time;a.x=a.x0;a.y=a.y0;a.rad0=a.rad0*bnot(a.trig)+div(a.trig*randint(100),200);a.rad=a.rad0;a.r0=bnot(a.trig)*a.r0+div(a.trig*randint(10),10);a.b0=bnot(a.trig)*a.b0+div(a.trig*randint(10),10);
a.g0=bnot(a.trig)*a.g0+div(a.trig*randint(10),10);a.r0=1;a.b0=1;a.g0=1;a.r=a.r0;a.b=a.b0;a.g=a.g0;a.r2=a.r;a.b2=a.n;a.g2=a.g;`},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.index2=0;a.index=0;a.q22=0;a.q21=0;a.q6=0;a.q1=0;a.dec_med=0;a.trel=0;a.rott=0;a.is_beat=0;a.q31=0;a.q23=0;a.k1=0;a.q24=0;a.dec_slow=0;a.q4=0;a.alt=0;a.q26=0;a.p2=0;a.avg=0;a.trig=0;a.beat=0;a.p1=0;a.peak=0;a.q2=0;a.q27=0;a.q3=0;a.t0=0;a.q28=0;a.q30=0;a.q20=0;a.p4=0;a.step=0;`,frame_eqs_str:`a.dec_med=pow(.7,div(30,a.fps));a.dec_slow=pow(.99,div(30,a.fps));a.beat=Math.max(Math.max(a.bass,a.mid),a.treb);a.avg=a.avg*a.dec_slow+a.beat*(1-a.dec_slow);a.is_beat=above(a.beat,.2+a.avg+a.peak)*above(a.time,a.t0+.2);a.t0=a.is_beat*a.time+(1-a.is_beat)*a.t0;a.peak=a.is_beat*a.beat+(1-a.is_beat)*a.peak*a.dec_med;a.index=mod(a.index+a.is_beat,8);a.index2=mod(a.index2+a.is_beat*bnot(a.index),2);a.q20=a.avg;a.q21=a.beat;a.q22=a.peak;a.q23=a.index;a.q24=a.is_beat;a.q26=a.bass_att+
a.mid_att+a.treb_att;a.q27=a.index+1;a.q28=a.index2;a.k1=a.is_beat*equal(mod(a.index,2),0);a.p1=a.k1*(a.p1+1)+(1-a.k1)*a.p1;a.p2=a.dec_med*a.p2+(1-a.dec_med)*a.p1;a.rott=div(3.1416*a.p2,4);a.q1=Math.cos(a.rott);a.q2=Math.sin(a.rott);a.q3=-a.q2;a.q4=a.q1;a.alt=.2*a.alt+.8*a.q26;a.q26-=a.alt;a.step=a.step+100*Math.max(a.q26-.01,0)+a.q24;a.q30=a.step;a.p4=a.dec_med*a.p4+(1-a.dec_med)*a.q27;a.q31=a.p4;a.trig=a.q24;a.trel=bnot(a.trig)*(a.trel+div(1,a.fps));a.q6=a.trel;a.monitor=a.trel;`,pixel_eqs_str:`a.zoom=1.1;`,warp:` shader_body { 
  vec2 uv_1;
  uv_1 = uv;
  vec2 rs_2;
  vec2 uv6_3;
  vec2 tmpvar_4;
  tmpvar_4 = ((uv_orig - 0.5) * aspect.xy);
  uv6_3 = tmpvar_4;
  vec4 theta_5;
  theta_5 = ((q1 * (
    (6.0 * q2)
   * 
    sqrt(dot (tmpvar_4, tmpvar_4))
  )) + rand_frame);
  vec2 tmpvar_6;
  tmpvar_6 = clamp (((
    sin(theta_5)
   / 
    cos(theta_5)
  ).xy * -(
    normalize((1.0/(tmpvar_4)))
  )), vec2(-8.0, -8.0), vec2(8.0, 8.0));
  rs_2 = tmpvar_6;
  if ((q28 == 1.0)) {
    rs_2 = (tmpvar_6 * cos((
      (tmpvar_4.yx * 3.0)
     * q27)));
  };
  uv_1 = (uv + (rs_2 / 20.0));
  vec2 tmpvar_7;
  tmpvar_7.x = rad;
  tmpvar_7.y = sqrt(dot (tmpvar_4, tmpvar_4));
  uv6_3 = (1.5 * tmpvar_7);
  vec4 tmpvar_8;
  tmpvar_8.w = 1.0;
  tmpvar_8.xyz = ((q24 * (
    ((texture (sampler_main, uv_1).xyz + (vec3((0.01 / 
      sqrt(dot (uv6_3, uv6_3))
    )) * roam_cos.xyz)) * 0.98)
   - 0.02)) + ((1.0 - q24) * texture (sampler_main, (
    (uv_orig - 0.5)
   + 0.5)).xyz));
  ret = tmpvar_8.xyz;
 }`,comp:`vec3 xlat_mutableneu;
vec2 xlat_mutablers0;
vec2 xlat_mutablerss;
vec2 xlat_mutableuv2;
 shader_body { 
  vec2 uv_1;
  vec3 ret1_2;
  vec3 dots_3;
  uv_1 = (uv - 0.5);
  uv_1 = (uv_1 * aspect.xy);
  float tmpvar_4;
  float tmpvar_5;
  tmpvar_5 = (min (abs(
    (uv_1.y / uv_1.x)
  ), 1.0) / max (abs(
    (uv_1.y / uv_1.x)
  ), 1.0));
  float tmpvar_6;
  tmpvar_6 = (tmpvar_5 * tmpvar_5);
  tmpvar_6 = (((
    ((((
      ((((-0.01213232 * tmpvar_6) + 0.05368138) * tmpvar_6) - 0.1173503)
     * tmpvar_6) + 0.1938925) * tmpvar_6) - 0.3326756)
   * tmpvar_6) + 0.9999793) * tmpvar_5);
  tmpvar_6 = (tmpvar_6 + (float(
    (abs((uv_1.y / uv_1.x)) > 1.0)
  ) * (
    (tmpvar_6 * -2.0)
   + 1.570796)));
  tmpvar_4 = (tmpvar_6 * sign((uv_1.y / uv_1.x)));
  if ((abs(uv_1.x) > (1e-08 * abs(uv_1.y)))) {
    if ((uv_1.x < 0.0)) {
      if ((uv_1.y >= 0.0)) {
        tmpvar_4 += 3.141593;
      } else {
        tmpvar_4 = (tmpvar_4 - 3.141593);
      };
    };
  } else {
    tmpvar_4 = (sign(uv_1.y) * 1.570796);
  };
  xlat_mutablers0.x = ((tmpvar_4 / 3.1416) * 2.0);
  xlat_mutablers0.y = (0.02 / sqrt(dot (uv_1, uv_1)));
  vec2 tmpvar_7;
  tmpvar_7.x = xlat_mutablers0.x;
  tmpvar_7.y = (xlat_mutablers0.y + time);
  xlat_mutablerss = (tmpvar_7 * mat2(0.7, -0.7, 0.7, 0.7));
  vec4 tmpvar_8;
  tmpvar_8 = vec4(greaterThanEqual ((texture (sampler_pw_noise_lq, 
    (xlat_mutablerss / 32.0)
  ) - 0.7), vec4(0.0, 0.0, 0.0, 0.0)));
  vec2 tmpvar_9;
  tmpvar_9 = abs((fract(
    (xlat_mutablerss * 8.0)
  ) - 0.5));
  vec2 tmpvar_10;
  tmpvar_10.x = (xlat_mutablers0.x * 2.0);
  tmpvar_10.y = (xlat_mutablers0.y + (time / 2.0));
  xlat_mutablerss = (tmpvar_10 * mat2(0.7, -0.7, 0.7, 0.7));
  vec4 tmpvar_11;
  tmpvar_11 = vec4(greaterThanEqual ((texture (sampler_pw_noise_lq, 
    (xlat_mutablerss / 32.0)
  ) - 0.7), vec4(0.0, 0.0, 0.0, 0.0)));
  vec2 tmpvar_12;
  tmpvar_12 = abs((fract(
    (xlat_mutablerss * 8.0)
  ) - 0.5));
  xlat_mutablerss = tmpvar_12;
  dots_3 = (vec3((clamp (
    (0.04 / sqrt(dot (tmpvar_9, tmpvar_9)))
  , 0.0, 1.0) * tmpvar_8.x)) + (clamp (
    (0.04 / sqrt(dot (tmpvar_12, tmpvar_12)))
  , 0.0, 1.0) * tmpvar_11.x));
  dots_3 = (dots_3 * clamp ((0.04 / 
    abs(((0.01 / xlat_mutablers0.y) - q6))
  ), 0.0, 1.0));
  dots_3 = (dots_3 * (dots_3 * 2.0));
  xlat_mutableneu = (texture (sampler_main, (uv_1 + 0.5)).xyz + ((texture (sampler_blur1, 
    (uv_1 + 0.5)
  ).xyz * scale1) + bias1));
  ret1_2 = max (vec3(0.0, 0.0, 0.0), xlat_mutableneu);
  xlat_mutableuv2.x = ((uv_1.x * -0.9999987) - (uv_1.y * 0.001592548));
  xlat_mutableuv2.y = ((uv_1.x * 0.001592548) + (uv_1.y * -0.9999987));
  xlat_mutableneu = (texture (sampler_main, (xlat_mutableuv2 + 0.5)).xyz + ((texture (sampler_blur1, 
    (xlat_mutableuv2 + 0.5)
  ).xyz * scale1) + bias1));
  ret1_2 = max (ret1_2, xlat_mutableneu);
  xlat_mutableuv2.x = ((uv_1.x * 0.9999949) - (uv_1.y * -0.003185092));
  xlat_mutableuv2.y = ((uv_1.x * -0.003185092) + (uv_1.y * 0.9999949));
  xlat_mutableneu = (texture (sampler_main, (xlat_mutableuv2 + 0.5)).xyz + ((texture (sampler_blur1, 
    (xlat_mutableuv2 + 0.5)
  ).xyz * scale1) + bias1));
  ret1_2 = max (ret1_2, xlat_mutableneu);
  vec4 tmpvar_13;
  tmpvar_13.w = 1.0;
  tmpvar_13.xyz = (ret1_2 + (dots_3 * (1.0 + ret1_2)));
  ret = tmpvar_13.xyz;
 }`},rayos:{baseVals:{rating:0,decay:.973,echo_zoom:1.047463,wave_mode:4,wave_dots:1,wrap:0,darken_center:1,darken:1,wave_a:.9,wave_scale:2.905229,wave_smoothing:.6,wave_mystery:-.3,warpscale:2.853,zoomexp:.999835,zoom:.799682,warp:.016779,wave_r:.6,wave_g:.6,wave_b:.6,ob_size:0,mv_x:64,mv_y:48,mv_l:0,mv_r:.35,mv_g:.35,mv_b:.35},shapes:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.q1=0;`,frame_eqs_str:`a.wave_r+=.4*(.6*Math.sin(.933*a.time)+.4*Math.sin(1.045*a.time));a.wave_g+=.1*(.6*Math.sin(.9*a.time)+.4*Math.sin(.956*a.time));a.wave_b+=.1*(.6*Math.sin(.91*a.time)+.4*Math.sin(.92*a.time));a.mv_r=a.wave_r;a.mv_b=a.wave_b;a.mv_g=a.wave_g;a.q1=.05*div(pow(1+1.2*a.bass+.4*a.bass_att+.1*a.treb+.1*a.treb_att+.1*a.mid+.1*a.mid_att,6),a.fps);a.mv_a=.00001<Math.abs(above(a.bass-1.2,1))?1:a.bass-1.2;`,pixel_eqs_str:`a.zoom=1.01+.15*a.rad*a.q1;`,warp:` shader_body { 
  vec4 tmpvar_1;
  tmpvar_1.w = 1.0;
  tmpvar_1.xyz = (texture (sampler_main, uv).xyz - 0.008);
  ret = tmpvar_1.xyz;
 }`,comp:` shader_body { 
  float ang2_1;
  ang2_1 = ((ang * 0.1591549) + (time * 0.025));
  ang2_1 = (cos((50.26548 * ang2_1)) * 0.023);
  ang2_1 = (ang2_1 * 6.283185);
  vec2 tmpvar_2;
  tmpvar_2.x = cos(ang2_1);
  tmpvar_2.y = sin(ang2_1);
  vec4 tmpvar_3;
  tmpvar_3.w = 1.0;
  tmpvar_3.xyz = texture (sampler_main, (0.5 + ((
    (0.375 * (rad * sqrt(dot (texsize.xy, texsize.xy))))
   * tmpvar_2) * texsize.zw))).xyz;
  ret = tmpvar_3.xyz;
 }`},fuego:{baseVals:{rating:0,gammaadj:1.14,decay:1,echo_zoom:1,wave_mode:1,wave_thick:1,modwavealphabyvolume:1,wave_brighten:0,wrap:0,darken:1,wave_a:.001,wave_scale:.179,wave_smoothing:0,wave_mystery:.3,modwavealphastart:.71,modwavealphaend:1.3,warpscale:1.331,zoomexp:.8195,zoom:1.0697,dy:.006,warp:.01,sx:.9996,wave_g:0,wave_b:0,ob_a:.8,ib_size:0,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:0,mv_y:0,mv_l:1,mv_g:.91,mv_b:.71,mv_a:0},shapes:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],init_eqs_str:`a.q12=0;a.q18=0;a.q6=0;a.q5=0;a.bass_thresh=0;a.wg=0;a.q11=0;a.q10=0;a.wb=0;a.q17=0;a.vol=0;a.q2=0;a.q3=0;a.wr=0;a.q7=0;a.mtime=0;a.q8=0;`,frame_eqs_str:`a.bass_thresh=2*above(a.bass_att,a.bass_thresh)+(1-above(a.bass_att,a.bass_thresh))*(.91*(a.bass_thresh-1.3)+1.3);a.wave_r=.5+.5*(.6*Math.sin(1.3*a.time)+.4*Math.sin(.98*a.time));a.wave_b=.5+.5*(.6*Math.sin(1.1*a.time)+.4*Math.sin(.78*a.time));a.wave_g=.5+.5*(.6*Math.sin(1.2*a.time)+.4*Math.sin(.6*a.time));a.q8=a.wave_r;a.q7=a.wave_b;a.q6=a.wave_g;a.wr=.5+.4*(.6*Math.sin(.2*a.time)+.4*Math.sin(.8*a.time));a.wb=.5+.4*(.6*Math.sin(.377*a.time)+.4*Math.sin(.5*a.time));a.wg=.5+
.4*(.6*Math.sin(.7*a.time)+.4*Math.sin(.4*a.time));a.q10=a.wr;a.q11=a.wb;a.q12=a.wg;a.q10=.8;a.q11=.2;a.q12=.1;a.q18=.01*Math.sin(.1*a.mtime);a.q17=-.01*Math.sin(.254*a.mtime);a.q2=a.bass_thresh;a.vol=.25*(a.bass+a.mid+a.treb);a.vol*=a.vol;a.q3=a.vol;a.q5=.5*a.vol;a.mtime+=.01*a.vol;a.q2=.25*a.mtime;`,pixel_eqs_str:``,pixel_eqs:``,warp:` shader_body { 
  vec3 noise2_1;
  vec3 ret_2;
  vec3 tmpvar_3;
  tmpvar_3 = (((texture (sampler_blur1, uv).xyz * scale1) + bias1) + texture (sampler_main, uv).xyz);
  vec2 tmpvar_4;
  tmpvar_4 = (0.5 + ((uv - 0.5) * (1.0 + 
    (tmpvar_3.y * 0.05)
  )));
  vec2 tmpvar_5;
  tmpvar_5.x = (tmpvar_4.x + pow (tmpvar_3.x, q17));
  tmpvar_5.y = (tmpvar_4.y + pow (tmpvar_3.x, q18));
  vec4 tmpvar_6;
  tmpvar_6 = texture (sampler_fc_main, fract(tmpvar_5));
  vec3 tmpvar_7;
  tmpvar_7.x = q10;
  tmpvar_7.y = q11;
  tmpvar_7.z = q12;
  noise2_1 = (texture (sampler_noise_lq, ((
    (uv_orig * texsize.xy)
   * texsize_noise_lq.zw) + rand_frame.xy)).xyz + ((tmpvar_7 * vec3(rad)) * vol));
  vec3 a_8;
  a_8 = (1.0 - tmpvar_6.xyz);
  ret_2 = (tmpvar_6.xyz + (0.3 * clamp (
    ((a_8.yzx * noise2_1.zxy) - (a_8.zxy * noise2_1.yzx))
  , 0.0, 1.0)));
  ret_2 = (ret_2 * 0.97);
  vec4 tmpvar_9;
  tmpvar_9.w = 1.0;
  tmpvar_9.xyz = ret_2;
  ret = tmpvar_9.xyz;
 }`,comp:` shader_body { 
  vec3 ret_1;
  ret_1 = (texture (sampler_main, uv).xyz * vec3(0.9, 0.3, 0.5));
  ret_1 = (ret_1 * 1.34);
  ret_1 = (ret_1 * ret_1);
  vec4 tmpvar_2;
  tmpvar_2.w = 1.0;
  tmpvar_2.xyz = ret_1;
  ret = tmpvar_2.xyz;
 }`}},d=`#version 300 es
in vec2 a; out vec2 v; void main() { v = a * .5 + .5; gl_Position = vec4( a, 0., 1. ); }`,f=`#version 300 es
precision highp float;
in vec2 v; out vec4 sale;
`,p=`${f}
uniform sampler2D tNuevo, tAntes; uniform float k, dado;
void main() { sale = vec4( mix( texture( tAntes, v ).rgb, texture( tNuevo, vec2( v.x, mix( v.y, 1. - v.y, dado ) ) ).rgb, k ), 1. ); }`,m=`${f}
uniform sampler2D tVis, tLogo;
uniform vec2 res, dedo;
uniform float t, avance, golpe, onda, bajo, fDedo, forma, torsion, fondo, gajos, laser, fuerza, abre, logo, logoY, logoW, aLogo, paso;
uniform vec3 cA, cB;
float h( vec2 p ) { vec3 q = fract( p.xyx * vec3( .1031, .1030, .0973 ) ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float ru( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f );
  return mix( mix( h( i ), h( i + vec2( 1, 0 ) ), f.x ), mix( h( i + vec2( 0, 1 ) ), h( i + 1. ), f.x ), f.y ); }
mat2 gira( float a ) { float s = sin( a ), c = cos( a ); return mat2( c, -s, s, c ); }
vec2 espejo( vec2 u ) { return abs( mod( u, 2. ) - 1. ); }

// Color del visual llevado a la paleta de la escena, con exposición pareja
vec3 visual( vec2 u, float lod ) {
  vec3 c = textureLod( tVis, u, lod ).rgb, m = textureLod( tVis, vec2( .5 ), 9. ).rgb;
  c *= clamp( .30 / ( dot( m, vec3( .333 ) ) + .10 ), .55, 2.2 );
  float l = dot( c, vec3( .35, .45, .2 ) );
  vec3 d = mix( cA, cB, smoothstep( -.22, .30, c.r - c.b * .8 - c.g * .15 ) ) * l * 2.3;
  return mix( c, d, .72 ) + vec3( .9, .97, 1. ) * smoothstep( .62, 1.1, l ) * .8;
}
// Puntos de LED: el color se toma del centro de cada punto, como en una pantalla real
vec3 led( vec2 u, vec2 n, float px, vec2 desde, vec2 escala ) {
  vec2 q = u * n, c = floor( q ) + .5; float cerca = smoothstep( .55, .16, px );
  vec3 col = visual( espejo( desde + mix( u, c / n, cerca ) * escala ), mix( 2.2, 1., cerca ) );
  float punto = smoothstep( .50, .24, length( q - c ) );
  return col * mix( .62, .10 + punto * 1.45, cerca );
}

void main() {
  float mn = min( res.x, res.y );
  vec2 p = ( gl_FragCoord.xy - .5 * res ) / mn, p0 = p;
  // El dedo hunde la imagen y deja una onda
  vec2 d = p - dedo; float r = length( d );
  float hundir = fDedo * exp( -r * r * 9. );
  p -= d * hundir * .75; p += ( d / ( r + .001 ) ) * sin( r * 34. - t * 9. ) * .016 * fDedo * exp( -r * 3.2 );

  vec2 q = p + vec2( sin( t * .31 ), cos( t * .23 ) ) * .05; q *= gira( t * .05 + sin( t * .17 ) * .2 );
  q *= gira( torsion / ( length( q ) + .22 ) * .5 );
  vec2 e = abs( q ) + 1e-4;
  float n = pow( pow( e.x, forma ) + pow( e.y, forma ), 1. / forma ) * 1.9, z = 1. / n;
  vec3 col = vec3( 0. );

  // Pared LED del fondo
  float az = atan( q.y, q.x ), rr = length( q ) * fondo;
  vec2 w = q * fondo * .95;
  if ( gajos > .5 ) { float g = 3.14159 / gajos; float a2 = abs( mod( az + t * .06, 2. * g ) - g ); w = vec2( cos( a2 ), sin( a2 ) ) * rr * .95; }
  vec3 pared = led( w, vec2( 46. ), 46. * fondo * .95 / mn * 1.0, vec2( .5 ) + vec2( sin( t * .13 ), cos( t * .11 ) ) * .12, vec2( 1. ) );

  // Paredes del túnel
  float cara = e.x > e.y ? ( q.x > 0. ? 0. : 1. ) : ( q.y > 0. ? 2. : 3. ), s = e.x > e.y ? q.y / e.x : q.x / e.y;
  float zz = z + avance; vec2 u = vec2( z, s * .5 + .5 );                         // los LED quedan quietos; se mueve lo que muestran
  float px = z * z * 1.9 * 26. / mn;
  vec3 tun = led( u, vec2( 26., 26. ), px, vec2( cara * .37 + avance * .30, 0. ), vec2( .55, .9 ) );
  float panel = h( vec2( floor( zz ), cara * 7. + floor( paso / 4. ) ) );
  tun *= mix( 1., .10, step( panel, .30 ) );                                   // paneles apagados
  float jz = abs( fract( zz ) - .5 ) * 2., js = abs( s ), az2 = z * z * 5. / mn;
  float marco = smoothstep( .955 - az2, .975, jz );                            // estructura
  float canto = smoothstep( .965 - z * 4. / mn, .985, js ) * smoothstep( 3., 9., forma );
  tun *= ( 1. - marco * .9 ) * ( 1. - canto * .8 );
  float viaja = exp( -abs( z - onda * 9. ) * 1.5 ) * ( 1. - onda );            // cada golpe corre por la estructura
  tun += ( marco + canto * .7 ) * ( cB * .10 + vec3( .75, .9, 1. ) * viaja * 1.7 * fuerza );
  tun += tun * viaja * .6 * fuerza;
  float niebla = exp( -z * .16 ); tun = tun * niebla + cA * ( 1. - niebla ) * .09;

  float borde = smoothstep( fondo - .02 * fondo, fondo + .02 * fondo, z );
  float aro = exp( -abs( z - fondo ) / fondo * 26. );
  col = mix( tun, pared * .92, borde ) + aro * mix( cB, vec3( 1. ), .35 ) * ( .40 + golpe * .22 * fuerza );

  // Humo y láseres
  float humo = ru( p0 * 2.6 + vec2( t * .16, -t * .07 ) ) * .6 + ru( p0 * 6.5 - vec2( t * .22, t * .05 ) ) * .4;
  col += mix( cA, vec3( .4, .5, .6 ), .3 ) * smoothstep( .35, .95, humo ) * .085;
  vec2 alto = .5 * res / mn;
  for ( int i = 0; i < 8; i ++ ) {
    float k = float( i ), lado = mod( k, 2. ) * 2. - 1., f = floor( k / 2. );
    vec2 o = vec2( lado * alto.x * 1.04, alto.y * ( .98 - .0 * f ) );
    float pos = h( vec2( k, floor( paso / 2. ) ) ), pos2 = h( vec2( k, floor( paso / 2. ) - 1. ) );
    float ang = mix( pos2, pos, smoothstep( 0., .35, fract( paso / 2. ) ) ) * .9 + f * .13 - .15 + sin( t * .4 + k ) * .06;
    vec2 dir = normalize( vec2( -lado * sin( ang ) , -cos( ang ) ) ), vv = p0 - o;
    float l = dot( vv, dir ), dd = abs( vv.x * dir.y - vv.y * dir.x );
    float rayo = exp( -dd * 520. ) * 1.7 + exp( -dd * 60. ) * .16;
    col += rayo * step( 0., l ) * ( .35 + humo * 1.2 ) * exp( -l * .55 ) * mix( cA + .08, cB + .08, step( .5, fract( k * .5 + f * .5 ) ) ) * laser * ( .85 + golpe * .22 * fuerza );
  }

  // Logo: viene de lejos en capas y los graves lo deforman
  if ( logo > .001 ) {
    vec2 lp = ( gl_FragCoord.xy - vec2( .5 * res.x, res.y * logoY ) ) / ( logoW * res.x );
    lp -= d * hundir * .5 * mn / ( logoW * res.x );
    float fila = floor( ( lp.y + .5 ) * 34. ), azar = h( vec2( fila, floor( paso ) ) );
    float corte = step( .80, azar ) * ( h( vec2( fila, floor( paso ) + 9. ) ) - .5 ) * .13 * golpe * golpe * fuerza * step( mod( floor( paso ), 4. ), .5 );
    lp.x += sin( lp.y * 15. + t * 2.6 ) * .017 * bajo * fuerza + corte;
    lp.y += sin( lp.x * 11. - t * 2.1 ) * .020 * bajo * fuerza;
    lp /= 1. + golpe * .018 * fuerza;
    vec3 ec = vec3( 0. );
    for ( int i = 1; i < 7; i ++ ) {
      float k = ( float( i ) - fract( paso * .25 ) * step( .01, fuerza ) ) ; if ( k <= 0. ) continue;
      vec2 le = lp * ( 1. + k * k * .035 + k * .10 ) * gira( k * .028 * sin( t * .5 ) ); le.y -= k * .012;
      float g = texture( tLogo, vec2( le.x + .5, le.y / aLogo + .5 ) ).g;
      float linea = smoothstep( .34, .46, g ) * smoothstep( .66, .54, g );
      ec += linea * mix( cB, cA, k / 6. ) * ( 1. - k / 7. ) * .80;
    }
    vec2 lu = vec2( lp.x + .5, lp.y / aLogo + .5 ); vec2 lg = texture( tLogo, lu ).rg;
    float dentro = step( 0., lu.x ) * step( lu.x, 1. ) * step( 0., lu.y ) * step( lu.y, 1. );
    col = col * ( 1. - smoothstep( .0, .7, lg.g ) * .80 * logo * dentro );      // sombra propia: siempre se lee
    vec2 gr = lp * 150.; float pts = smoothstep( .62, .30, length( fract( gr ) - .5 ) );
    float cabe = smoothstep( .45, .2, 150. / ( logoW * res.x ) );
    vec3 letra = vec3( .97, .985, 1. ) * mix( 1., .78 + pts * .26, cabe );
    col += ec * logo * ( 1. - lg.r * dentro );
    col += mix( cA, vec3( .3, .8, 1. ), .5 ) * lg.g * ( 1. - lg.r ) * dentro * logo * ( .34 + golpe * .14 * fuerza );
    col = mix( col, letra * 2.4, lg.r * dentro * logo );
  }

  // Entrada: todo negro, y desde el centro se abre un frente de luz
  float frente = abre * 1.9, rd = length( p0 );
  col *= smoothstep( frente + .02, frente - .10, rd );
  col += vec3( .7, .88, 1. ) * exp( -abs( rd - frente ) * 22. ) * smoothstep( 1., .55, abre ) * step( .001, abre ) * 1.3;
  sale = vec4( max( col, 0. ), 1. );
}`,h=`${f}
uniform sampler2D tE; uniform vec2 dir; uniform float corte;
void main() { vec3 c = vec3( 0. ); float s = 0.;
  for ( int i = -5; i <= 5; i ++ ) { float k = exp( -float( i * i ) * .09 ); vec3 x = texture( tE, v + dir * float( i ) ).rgb; c += max( x - corte, 0. ) * k; s += k; }
  sale = vec4( min( c / s, 4. ), 1. ); }`,g=`${f}
uniform sampler2D tE, tB, tS, tM; uniform vec2 res; uniform float t, paso, golpe, fuerza, lectura, luz, freno;
float h( vec2 p ) { vec3 q = fract( p.xyx * vec3( .1031, .1030, .0973 ) ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
void main() {
  vec2 u = v, c = v - .5;
  float cu = floor( paso ), turno = step( abs( mod( cu, 8. ) - 6. ), .5 );          // glitch: algunos golpes, no todos
  float banda = floor( v.y * 18. + h( vec2( cu, 1. ) ) * 7. );
  u.x += step( .78, h( vec2( banda, cu ) ) ) * ( h( vec2( banda, cu + 5. ) ) - .5 ) * .14 * golpe * fuerza * turno * ( 1. - lectura );
  float ab = ( .0012 + golpe * .0045 * fuerza ) * ( 1. - lectura ) * ( .4 + dot( c, c ) * 3. );
  vec3 col = vec3( texture( tE, u + c * ab * 4. ).r, texture( tE, u ).g, texture( tE, u - c * ab * 4. ).b );
  vec3 b = texture( tB, u ).rgb;
  // Seguridad: ninguna zona puede saltar de brillo de golpe. Se compara con su propio promedio reciente, canal por canal.
  vec3 ahora = texture( tS, v ).rgb + b * .55, antes = texture( tM, v ).rgb * 1.1;
  vec3 g = clamp( ( antes + .035 ) / ( ahora + .035 ), .12, 1.5 );
  g = mix( vec3( 1. ), g, freno ); col *= g; b *= g;
  col = mix( col, texture( tS, u ).rgb, lectura * .92 ) + b * .55;
  col = 1. - exp( -col * 1.25 );
  col *= 1. - dot( c, c ) * .75;
  col *= mix( 1., .20, lectura ) * luz;
  col += ( h( gl_FragCoord.xy + fract( t ) * 91. ) - .5 ) * .035;
  sale = vec4( col, 1. );
}`,_=l.default.default??l.default,v={azul:[[.03,.1,1],[1,.04,.16]],frio:[[0,.34,.85],[.55,.95,1]],acido:[[.26,0,.95],[.55,1,.04]],rojo:[[.8,.17,.06],[1,.55,.18]],magenta:[[.1,.05,.95],[1,.05,.62]]},y=[{v:`mancha`,c:`azul`,forma:12,fondo:7,torsion:0,gajos:0,laser:.9},{v:`medusa`,c:`magenta`,forma:2,fondo:1.5,torsion:.5,gajos:6,laser:.35},{v:`tunel`,c:`rojo`,forma:12,fondo:14,torsion:.16,gajos:0,laser:1},{v:`diamante`,c:`acido`,forma:5,fondo:.8,torsion:0,gajos:8,laser:.3},{v:`hiper`,c:`frio`,forma:2,fondo:9,torsion:.3,gajos:0,laser:.6},{v:`acido`,c:`magenta`,forma:12,fondo:3,torsion:-.22,gajos:0,laser:.7},{v:`mandala`,c:`azul`,forma:2.6,fondo:1.1,torsion:.3,gajos:5,laser:.5},{v:`medusa`,c:`rojo`,forma:2,fondo:12,torsion:-.3,gajos:0,laser:.6},{v:`espiral`,c:`frio`,forma:12,fondo:5,torsion:.4,gajos:0,laser:1},{v:`cristal`,c:`magenta`,forma:2,fondo:.8,torsion:0,gajos:4,laser:.35},{v:`rayos`,c:`azul`,forma:12,fondo:2.2,torsion:0,gajos:10,laser:.9},{v:`fuego`,c:`magenta`,forma:3,fondo:11,torsion:-.45,gajos:0,laser:.7}],b=[{d:1.5,vis:640},{d:1.15,vis:512},{d:.85,vis:384},{d:.6,vis:256}];function x({lienzo:n,audio:r,bpm:i,alFallar:a}){let o=n.getContext(`webgl2`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!o)throw Error(`sin WebGL2`);let s=!!(o.getExtension(`EXT_color_buffer_float`)||o.getExtension(`EXT_color_buffer_half_float`));o.getExtension(`OES_texture_float_linear`);let c=(e,t)=>{let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),n},l=e=>{let t=o.createProgram(),n=c(o.VERTEX_SHADER,d),r=c(o.FRAGMENT_SHADER,e);if(o.attachShader(t,n),o.attachShader(t,r),o.bindAttribLocation(t,0,`a`),o.linkProgram(t),!o.getProgramParameter(t,o.LINK_STATUS))throw Error(o.getShaderInfoLog(r)||o.getProgramInfoLog(t));return{p:t,u:new Proxy({},{get:(e,n)=>e[n]??=o.getUniformLocation(t,n)})}},f=l(p),x=l(m),S=l(h),C=l(g);o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);let w=(e=o.LINEAR)=>{let t=o.createTexture();o.bindTexture(o.TEXTURE_2D,t);for(let[t,n]of[[o.TEXTURE_MIN_FILTER,e],[o.TEXTURE_MAG_FILTER,o.LINEAR],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]])o.texParameteri(o.TEXTURE_2D,t,n);return t},T=e=>({x:w(e),f:o.createFramebuffer(),w:0,h:0}),E=(e,t,n,r)=>{t=Math.max(1,Math.round(t)),n=Math.max(1,Math.round(n)),(e.w!==t||e.h!==n)&&(e.w=t,e.h=n,o.bindTexture(o.TEXTURE_2D,e.x),r&&s?o.texImage2D(o.TEXTURE_2D,0,o.RGBA16F,t,n,0,o.RGBA,o.HALF_FLOAT,null):o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,t,n,0,o.RGBA,o.UNSIGNED_BYTE,null),o.bindFramebuffer(o.FRAMEBUFFER,e.f),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e.x,0))},D=[T(o.LINEAR_MIPMAP_LINEAR),T(o.LINEAR_MIPMAP_LINEAR)],O=T(),k=[T(),T()],A=[T(),T()],j=[T(),T()],M=w(),N=1280,ee=e=>{let t=document.createElement(`canvas`);t.width=N,t.height=640;let n=t.getContext(`2d`,{willReadFrequently:!0});return e(n),n},P=new Path2D(t.d),F=1040/t.w,I=(640-t.h*F)/2,L=ee(e=>{e.setTransform(F,0,0,F,120,I),e.fillStyle=`#fff`,e.fill(P,`evenodd`)}),R=ee(e=>{e.shadowColor=`#fff`,e.shadowBlur=42,e.shadowOffsetX=N*2,e.setTransform(F,0,0,F,120-N*2,I),e.fill(P,`evenodd`)}),z=L.getImageData(0,0,N,640),te=R.getImageData(0,0,N,640);for(let e=0;e<z.data.length;e+=4)z.data[e]=z.data[e+3],z.data[e+1]=Math.min(255,te.data[e+3]*1.25),z.data[e+3]=255;let ne=w(o.LINEAR_MIPMAP_LINEAR);o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,z),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.generateMipmap(o.TEXTURE_2D);let B=document.createElement(`canvas`),V,H=0,re={timeByteArray:new Uint8Array(1024),timeByteArrayL:new Uint8Array(1024),timeByteArrayR:new Uint8Array(1024)},U={forma:12,fondo:7,torsion:0,gajos:0,laser:.9,a0:0,a1:0,a2:0,b0:0,b1:0,b2:0,abre:0,logo:1,lejos:0,vel:1,fuerza:1,luz:1,freno:0,pulso:1},W={x:0,y:0,sx:0,sy:0,f:0,fo:0},G=+!!matchMedia(`(pointer: coarse)`).matches,K=0,q=0,ie=!1,ae=!1,oe=0,se=32,J=0,ce=0,Y=0,X=0,Z=0,le=0,ue=0,de=0,et={};function tt(){let e=b[G],t=Math.min(devicePixelRatio,e.d);K=n.width=Math.round(n.clientWidth*t),q=n.height=Math.round(n.clientHeight*t),E(O,K,q,!0),k.forEach(e=>E(e,K/4,q/4,!0)),A.forEach(e=>E(e,K/8,q/8,!0)),j.forEach(e=>E(e,K/8,q/8,!0)),D.forEach(t=>E(t,e.vis,e.vis)),V&&B.width!==e.vis&&(B.width=B.height=e.vis,V.setRendererSize(e.vis,e.vis,{pixelRatio:1}))}let nt=e=>{let[t,n]=v[e];return{a0:t[0],a1:t[1],a2:t[2],b0:n[0],b1:n[1],b2:n[2]}};function rt(t,n){oe=t%y.length;let{v:r,c:i,...a}=y[oe];V.loadPreset(u[r],n?0:2.7),U.gajos=a.gajos,delete a.gajos,e.to(U,{...a,...nt(i),duration:n?0:2.4,ease:`power2.inOut`})}let it=(e,t)=>{o.bindFramebuffer(o.FRAMEBUFFER,t?t.f:null),o.viewport(0,0,t?t.w:K,t?t.h:q),o.useProgram(e.p)},Q=(e,t,n,r)=>{o.activeTexture(o.TEXTURE0+r),o.bindTexture(o.TEXTURE_2D,n),o.uniform1i(e.u[t],r)},at=()=>o.drawArrays(o.TRIANGLES,0,3);function ot(e,t){let n=Math.min(t/1e3,.1);J+=n,Z++;let a=r.hay&&r.sonando&&r.fuente,s=a?Math.max(0,(r.ctx.currentTime-r.inicio)*i/60):J*i/60,c=s%1,l=a?r.graves(n):.8*(1-c)**.8,u=(1-c)**2.6*Math.min(1,l*1.35);Y+=(l-Y)*Math.min(1,n*9),Math.abs(s-de)>4&&(se=Math.floor(s/32+1)*32),de=s,s>=se&&(se+=32,rt(oe+1));let d=Math.min(1,n*7);W.f+=(W.fo-W.f)*Math.min(1,n*4),W.sx+=(W.x-W.sx)*d,W.sy+=(W.y-W.sy)*d;let p=Math.max(1,document.documentElement.scrollHeight-innerHeight),m=Math.min(1,scrollY/(innerHeight*.62)),h=Math.max(0,1-(p-scrollY)/(innerHeight*.6));X+=(Math.max(0,m-h*.35)-X)*Math.min(1,n*6);let g=U.fuerza*U.pulso*(1-X*.7);if(ce+=n*U.vel*(ae?.35:1)*(1-X*.75)*(.65+u*1*U.fuerza),H+=n,!(X>.9&&Z%2)){if(a)V.render({elapsedTime:H});else{for(let e=0;e<1024;e++){let t=128+95*u*Math.sin(e*.05+J*9)+16*Math.sin(e*.61+J*31)*(.4+u);re.timeByteArray[e]=re.timeByteArrayL[e]=t,re.timeByteArrayR[e]=t}V.render({audioLevels:re,elapsedTime:H})}let e=1-Math.exp(-H/(ae?.4:.24));H=0,o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,M),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,B),it(f,D[1]),Q(f,`tAntes`,D[0].x,0),Q(f,`tNuevo`,M,1),o.uniform1f(f.u.k,e),o.uniform1f(f.u.dado,1),at(),D.reverse(),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,D[0].x),o.generateMipmap(o.TEXTURE_2D)}let _=K/q<1,v=x.u;it(x,O),Q(x,`tVis`,D[0].x,0),Q(x,`tLogo`,ne,1),o.uniform2f(v.res,K,q),o.uniform2f(v.dedo,W.sx,W.sy),o.uniform3f(v.cA,U.a0,U.a1,U.a2),o.uniform3f(v.cB,U.b0,U.b1,U.b2);let y={t:J,avance:ce,golpe:u,onda:c,bajo:Y,fDedo:W.f*(1-X),forma:U.forma,torsion:U.torsion,fondo:U.fondo,gajos:U.gajos,laser:U.laser*(ae?.25:1)*(1-X),fuerza:g,abre:U.abre,paso:s,logo:Math.max(0,1-scrollY/(innerHeight*.5))*U.logo,logoY:.56+scrollY/innerHeight*.9,logoW:(_?1.16:Math.min(.86,1.25*q/K))*(1-U.lejos*.94),aLogo:640/N};for(let e in y)o.uniform1f(v[e],y[e]);at();let w=(e,t,n)=>{it(S,e[1]),Q(S,`tE`,O.x,0),o.uniform2f(S.u.dir,n/e[0].w,0),o.uniform1f(S.u.corte,t),at(),it(S,e[0]),Q(S,`tE`,e[1].x,0),o.uniform2f(S.u.dir,0,n/e[0].h),o.uniform1f(S.u.corte,0),at()};w(k,.62,1.4),w(A,0,1.2),it(f,j[1]),Q(f,`tAntes`,j[0].x,0),Q(f,`tNuevo`,A[0].x,1),o.uniform1f(f.u.k,1-Math.exp(-n/.6)),o.uniform1f(f.u.dado,0),at(),j.reverse(),it(C,null),Q(C,`tE`,O.x,0),Q(C,`tB`,k[0].x,1),Q(C,`tS`,A[0].x,2),Q(C,`tM`,j[0].x,3),o.uniform2f(C.u.res,K,q);for(let[e,t]of Object.entries({t:J,paso:s,golpe:u,fuerza:ae?0:U.fuerza*U.pulso,lectura:X,luz:U.luz,freno:U.freno}))o.uniform1f(C.u[e],t);at(),le+=n,ue++,le>1.5&&(et.fps=ue/le,et.q=G,et.fps<38&&G<b.length-1&&(G++,tt()),le=ue=0)}let st=e=>{let t=Math.min(innerWidth,innerHeight);W.x=(e.clientX-innerWidth/2)/t,W.y=-(e.clientY-innerHeight/2)/t,W.fo=1},ct=()=>{W.fo=0};return n.addEventListener(`webglcontextlost`,()=>{e.ticker.remove(ot),a()}),{entrar(){if(ie)return;ie=!0,B.width=B.height=b[G].vis;let t=r.ctx??new OfflineAudioContext(2,44100,44100);if(V=_.createVisualizer(t,B,{width:B.width,height:B.height,pixelRatio:1,textureRatio:1,meshWidth:32,meshHeight:24}),r.an&&V.connectAudio(r.an),tt(),rt(0,!0),ot(0,16),o.getError())throw Error(`WebGL`);addEventListener(`resize`,tt),addEventListener(`pointermove`,st,{passive:!0}),addEventListener(`pointerdown`,st,{passive:!0}),addEventListener(`pointerup`,e=>e.pointerType!==`mouse`&&ct()),addEventListener(`pointercancel`,ct),document.addEventListener(`pointerleave`,ct),document.addEventListener(`visibilitychange`,()=>document.hidden?e.ticker.sleep():e.ticker.wake()),e.ticker.lagSmoothing(0),e.ticker.add(ot),e.timeline().set(U,{abre:0,lejos:.8,vel:1.6,pulso:0,logo:0},0).to(U,{logo:1,duration:.5},.45).to(U,{pulso:1,duration:.8},1.8).to(U,{freno:.95,duration:.4},.5).to(U,{abre:1,duration:1.1,ease:`power2.out`},.25).to(U,{lejos:0,duration:1.25,ease:`expo.out`},.3).to(U,{vel:1,duration:2.4,ease:`power3.out`},.3)},intensidad(t){ae=t,e.to(U,{fuerza:t?.22:1,luz:t?.5:1,duration:.6})},conectar(){V&&r.an&&!this.unido&&(this.unido=!0,V.connectAudio(r.an))},dev:{e:U,escena:rt,medidas:et,ESCENAS:y}}}export{x as preparar};