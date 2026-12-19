const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d')
const {sin,cos,PI}=Math, tau=2*PI
const colors=getComputedStyle(canvas)
ctx.canvas.width=ctx.canvas.height=1200
ctx.translate(600,580)
ctx.fillStyle=colors.getPropertyValue('--paper').trim()
ctx.strokeStyle=colors.getPropertyValue('--ink').trim()
ctx.lineWidth=2
function point(t,a){
  const r=2+cos(3*t)
  return [r*cos(2*t+a),r*sin(2*t+a),sin(3*t)]
}
function draw(a){
  ctx.clearRect(-600,-580,1200,1200)
  const rings=[]
  for(let j=0;j<350;j++){
    const t=tau*j/350,[x,y,z]=point(t,a)
    const [u,v,w]=point(t+.001,a)
    // Project a circular cross section normal to the curve onto the screen.
    const angle=Math.atan2(v-y,u-x)+PI/2
    const ratio=Math.abs(w-z)/Math.hypot(u-x,v-y,w-z)
    rings.push({x,y,z,angle,ratio})
  }
  for(const {x,y,angle,ratio} of rings.sort((p,q)=>p.z-q.z)){
    ctx.beginPath()
    ctx.ellipse(x*148,y*148,119,119*ratio,angle,0,tau)
    ctx.fill()
    ctx.stroke()
  }
}
let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches, angle=-.36
const button=document.querySelector('figcaption button')
function label(){
  button.textContent=playing?'Ⅱ':'▶'
  button.setAttribute('aria-label',playing?'Pause animation':'Play animation')
}
button.onclick=()=>{playing=!playing;label()}
label()
draw(angle)
setInterval(()=>{
  if(playing && !document.hidden && canvas.getBoundingClientRect().bottom>0) draw(angle+=.003)
},40)
function line(id,points){
  const path=document.createElementNS('http://www.w3.org/2000/svg','polyline')
  path.setAttribute('points',points.join(' '))
  path.setAttribute('stroke','currentColor')
  path.setAttribute('fill','none')
  path.setAttribute('stroke-width','.65')
  document.getElementById(id).append(path)
}
for(let j=0;j<42;j++){
  const a=j*tau/42
  line('network',Array.from({length:121},(_,k)=>{
    const t=k*tau/120
    return [220+134*cos(t)+36*cos(3*t+a),105+52*sin(2*t)+35*sin(3*t+a)]
  }))
}
function surface(x,y){
  return [220+84*(x-y),112+34*(x+y)-54*cos(4*x)*Math.exp(-3*(x*x+y*y))]
}
for(let j=-16;j<=16;j++) for(const swap of [true,false]){
  line('surface',Array.from({length:65},(_,k)=>{
    const x=j/16,y=k/32-1
    return swap?surface(x,y):surface(y,x)
  }))
}
