const {sin,cos,PI}=Math, tau=2*PI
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
