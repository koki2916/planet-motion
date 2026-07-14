
const c=document.getElementById('orbit');
const ctx=c.getContext('2d');
let a=0;
function draw(){
ctx.clearRect(0,0,c.width,c.height);
ctx.fillStyle='yellow';
ctx.beginPath();
ctx.arc(250,250,18,0,Math.PI*2);
ctx.fill();
ctx.strokeStyle='white';
ctx.beginPath();
ctx.ellipse(250,250,150,110,0,0,Math.PI*2);
ctx.stroke();
const x=250+150*Math.cos(a);
const y=250+110*Math.sin(a);
ctx.fillStyle='deepskyblue';
ctx.beginPath();
ctx.arc(x,y,8,0,Math.PI*2);
ctx.fill();
a+=0.02;
requestAnimationFrame(draw);
}
draw();
