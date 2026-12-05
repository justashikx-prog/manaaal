(function(){
var cv=$('bg'),ctx=cv.getContext('2d'),W,H,dpr,flowers=[],petals=[];
var hues=[330,345,5,20,280,300,50];
function size(){dpr=window.devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
size();addEventListener('resize',size);
function plant(x,y){
  if(flowers.length>60)flowers.shift();
  var sc=Math.min(1.8,Math.max(1,Math.min(W,H)/420));
  flowers.push({x:x,y:y,g:0,hue:hues[Math.floor(Math.random()*hues.length)],n:6+Math.floor(Math.random()*4),r:(16+Math.random()*14)*sc,ph:Math.random()*6.28});
}
function burst(n){for(var k=0;k<n;k++)setTimeout(function(){plant(Math.random()*W,H*(0.3+Math.random()*0.55));},150*k);}
window.Garden={plant:plant,burst:burst};
function draw(){
  ctx.clearRect(0,0,W,H);
  var t=Date.now()/1000;
  flowers.forEach(function(f){
    f.g=Math.min(f.g+0.012,2);
    var sp=Math.min(f.g,1),bp=Math.max(0,f.g-1);
    var sway=Math.sin(t*1.2+f.ph)*6;
    var tx=f.x+sway*sp,ty=H-(H-f.y)*sp;
    ctx.strokeStyle='#4caf50';ctx.lineWidth=3;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(f.x,H);ctx.quadraticCurveTo(f.x-sway,(H+ty)/2,tx,ty);ctx.stroke();
    if(bp>0){
      var e=1-Math.pow(1-bp,3),r=f.r*e;
      ctx.save();ctx.translate(tx,ty);ctx.rotate(Math.sin(t+f.ph)*0.1);
      for(var i=0;i<f.n;i++){
        ctx.save();ctx.rotate(i*6.2832/f.n);
        ctx.fillStyle='hsl('+f.hue+',85%,'+(68+i%2*6)+'%)';
        ctx.beginPath();ctx.ellipse(0,-r*0.9,r*0.4,r*0.95,0,0,6.2832);ctx.fill();ctx.restore();
      }
      ctx.fillStyle='#ffd54f';ctx.beginPath();ctx.arc(0,0,r*0.35,0,6.2832);ctx.fill();ctx.restore();
    }
  });
  petals.forEach(function(p){
    p.y+=p.v;p.x+=Math.sin(t*2+p.s)*0.6;p.a+=0.03;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle='hsla('+p.h+',85%,75%,.8)';
    ctx.beginPath();ctx.ellipse(0,0,4,7,0,0,6.2832);ctx.fill();ctx.restore();
    if(p.y>H+10){p.y=-10;p.x=Math.random()*W;}
  });
  requestAnimationFrame(draw);
}
for(var i=0;i<22;i++)petals.push({x:Math.random()*W,y:Math.random()*H,v:0.5+Math.random()*0.8,s:Math.random()*6,a:0,h:hues[i%hues.length]});
burst(6);
draw();
addEventListener('pointerdown',function(e){
  if(e.target.closest&&e.target.closest('.card,.letter,button,input,label'))return;
  plant(e.clientX,Math.min(e.clientY,H-40));
});
})();
