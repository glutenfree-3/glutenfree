const oceanDive = (() => {
  'use strict';

  const stage = document.getElementById('diveFX');
  const canvas = stage.querySelector('canvas');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n, a=0, b=1) => Math.min(b, Math.max(a, n));
  const smooth = (a,b,n) => {
    const f=clamp((n-a)/(b-a));
    return f*f*(3-2*f);
  };
  function randomStream(seed) {
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) | 0;
      return (seed >>> 0) / 4294967296;
    };
  }

  function scene(context) {
    const random = randomStream(71903);
    const shafts = Array.from({length: 11}, () => ({
      x: random(), size: .08 + random()*.2,
      turn: -.42+random()*.72, phase:random()*7, strength:.14+random()*.48
    }));
    const particles = Array.from({length: 145}, () => ({
      x: random(), y: random(), depth: random(), spin: random()*6.283,
      turn: -.5+random(), radius: .45+random()*.9
    })).sort((a,b)=>a.depth-b.depth);
    const beamLayer=document.createElement('canvas');
    const fog=beamLayer.getContext('2d');
    if(!fog)return null;
    let width = 0, height = 0;

    return function draw(time, progress) {
      const nextWidth=stage.clientWidth, nextHeight=stage.clientHeight;
      if(!nextWidth||!nextHeight)return;
      if(nextWidth!==width||nextHeight!==height){
        width=nextWidth;
        height=nextHeight;
        // Soft light benefits more from stable frame rate than extra screen pixels.
        const scale = Math.min(1.5, window.devicePixelRatio||1, 1500/Math.max(width,height));
        canvas.width=Math.round(width*scale);
        canvas.height=Math.round(height*scale);
        context.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
        beamLayer.width=Math.ceil(width/5);
        beamLayer.height=Math.ceil(height/5);
        fog.setTransform(beamLayer.width/width,0,0,beamLayer.height/height,0,0);
      }
      const sink = smooth(0,1,progress);
      const upper = height*(.31-.51*sink);
      const light = Math.pow(1-sink,1.15);
      const source = width*(.58+.05*Math.sin(time*.84));
      const glow = context.createRadialGradient(source,upper*.42,0,source,upper*.42,height*.98+width*.30);
      glow.addColorStop(0,`rgb(${Math.round(11+41*light)} ${Math.round(36+85*light)} ${Math.round(48+87*light)})`);
      glow.addColorStop(.33,`rgb(${Math.round(6+12*light)} ${Math.round(23+32*light)} ${Math.round(32+39*light)})`);
      glow.addColorStop(.74,'#041821');
      glow.addColorStop(1,'#020910');
      context.fillStyle=glow;
      context.fillRect(0,0,width,height);

      // Soft shafts radiate from separate surface patches and fade with depth.
      fog.clearRect(0,0,width,height);
      for(const s of shafts){
        const topX=(s.x*.86+.10)*width;
        const endX=topX+s.turn*width+Math.sin(time*.9+s.phase)*width*.045;
        const length=height*(.68-sink*.39+s.strength*.15);
        const top=upper*.74;
        const spread=width*s.size;
        const beam=fog.createLinearGradient(topX,top,endX,top+length);
        beam.addColorStop(0,`rgba(111,218,219,${light*s.strength*.29})`);
        beam.addColorStop(.35,`rgba(51,128,149,${light*s.strength*.20})`);
        beam.addColorStop(1,'rgba(12,48,61,0)');
        fog.fillStyle=beam;
        fog.beginPath();
        fog.moveTo(topX-spread*.04,top);
        fog.quadraticCurveTo(topX+spread*.08,top+length*.41,endX-spread,top+length);
        fog.quadraticCurveTo(endX,top+length*1.11,endX+spread,top+length);
        fog.quadraticCurveTo(topX+spread*.32,top+length*.38,topX+spread*.035,top);
        fog.fill();
      }

      context.save();
      context.globalCompositeOperation='screen';
      context.filter='blur(5px)';
      context.drawImage(beamLayer,0,0,width,height);
      context.filter='none';

      // Broken refraction across a receding water plane, not a fixed stripes layer.
      if(upper>5&&light>.025){
        const count=35;
        for(let i=0;i<count;i++){
          const row=i/(count-1);
          const y=upper*(.07+.89*row**1.68);
          const curve=(.68+.8*row)*width;
          const phase=row*39+time*(.95+row*.5);
          const wave=(x)=> y + Math.sin(x*11+phase)*upper*(.014+.030*row)
            + Math.sin(x*29-phase*.8)*upper*.018 + Math.sin(x*61+phase*.62)*upper*.007;
          for(let k=0;k<3;k++){
            const start=-.24+k*.44+.13*Math.sin(phase+k*5);
            const length=.2+.10*(1+Math.cos(phase*.6+k*3));
            const x=source+(start-.42)*curve;
            const streak=context.createLinearGradient(x,0,x+length*curve,0);
            streak.addColorStop(0,'rgba(87,193,199,0)');
            streak.addColorStop(.42,`rgba(170,238,229,${light*(.05+.28*row)*(.6+.4*Math.sin(phase+k))})`);
            streak.addColorStop(1,'rgba(87,193,199,0)');
            context.strokeStyle=streak;
            context.lineWidth=.6+row*1.68;
            context.beginPath();
            for(let j=0;j<=16;j++){
              const q=start+length*j/16;
              const v=source+(q-.42)*curve;
              j?context.lineTo(v,wave(q)):context.moveTo(v,wave(q));
            }
            context.stroke();
          }
        }
      }
      context.restore();

      const fall = time*.08 + sink*.47;
      for(const p of particles){
        const distance=p.depth*p.depth;
        const drift=(p.y+1.8-fall*(.22+distance*.98))%1.15-.06;
        const y=drift*height;
        const x=(p.x+Math.sin(time*.8+p.spin)*(.009+.024*distance)+sink*p.turn*distance*.2)*width;
        const alpha=(.08+.36*distance)*(.32+.68*light)*( .45+.55*Math.sin(time*.8+p.spin)**2 );
        const size=p.radius*(.58+distance*1.46);
        if(p.depth>.955){
          context.strokeStyle=`rgba(159,224,217,${alpha*.59})`;
          context.lineWidth=.7;
          context.beginPath();
          context.ellipse(x,y,size*1.29,size*1.8,p.turn,3.82,6.84);
          context.stroke();
        }else{
          context.fillStyle=`rgba(147,212,204,${alpha})`;
          context.beginPath();
          context.ellipse(x,y,size*.68,size*(.73+distance*.72),p.turn*.42,0,Math.PI*2);
          context.fill();
        }
      }

      const shade=context.createRadialGradient(width*.54,height*.34,height*.13,width*.54,height*.44,Math.hypot(width,height)*.63);
      shade.addColorStop(0,'transparent');
      shade.addColorStop(1,`rgba(0,4,12,${.70+sink*.18})`);
      context.fillStyle=shade;
      context.fillRect(0,0,width,height);
      const title = smooth(.35,.74,progress);
      stage.style.setProperty('--dive-arrival',(smooth(.71,1,progress)*.26).toFixed(3));
      stage.style.setProperty('--dive-title-opacity',title.toFixed(3));
      stage.style.setProperty('--dive-title-offset',((1-title)*7).toFixed(2)+'px');
    };
  }

  async function play(reveal) {
    if(reducedMotion.matches||!stage.animate){
      reveal();
      return;
    }
    let context;
    try{context=canvas.getContext('2d',{alpha:false});}catch{ /* optional visual */ }
    if(!context){
      reveal();
      return;
    }
    const draw=scene(context);
    if(!draw){
      reveal();
      return;
    }
    let frame, arrived=false;
    const arrive=()=>{
      if(arrived)return;
      arrived=true;
      reveal();
    };
    stage.hidden=false;
    try{
      const start=performance.now();
      draw(0,0);
      const entrance=stage.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out',fill:'both'});
      await new Promise((resolve,reject)=>{
        function step(now){
          const elapsed=now-start;
          try{draw(elapsed/1000,clamp(elapsed/2030));}
          catch(error){reject(error);return;}
          if(elapsed<2030)frame=requestAnimationFrame(step);
          else resolve();
        }
        frame=requestAnimationFrame(step);
      });
      arrive();
      entrance.cancel();
      await stage.animate([{opacity:1},{opacity:0}],{duration:610,easing:'ease-in-out',fill:'both'}).finished;
    }catch{
      arrive();
    }finally{
      cancelAnimationFrame(frame);
      stage.hidden=true;
      stage.getAnimations().forEach(animation=>animation.cancel());
      // Release the backing store between visits.
      canvas.width=canvas.height=1;
      stage.style.removeProperty('--dive-arrival');
    }
  }
  return {play};
})();
