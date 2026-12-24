// Keep the shipped Three.js runtime. Replace the old building and seating sections
// by their stable delimiters before Three batches geometry by material.
export function assemble(html, booth, views, building='', renderer) {
  function section(from, until, source){
    const i=html.indexOf(from), j=html.indexOf(until,i+from.length)
    if(i<0||j<0)throw Error('Room section missing '+from)
    html=html.slice(0,i)+source+html.slice(j)
  }
  if(renderer)section('var Qi=new ni(', 'document.body.prepend(Qi.domElement)', renderer)
  section('st="Floor";xe(8947072','function Hs(',building)
  section('st="Side galleries";for(let i of[-1,1])Hs','st="Ceiling";','')
  section('for(let e=0;e<21;e++)','location.hash==',`
    if(i<0)for(let z of [-1.2,1.41,2.3])Mc(-7.55,0,z,Math.PI/2)
    for(let row=0;row<18;row++)for(let t=0;t<8;t++)
      Mc(i*(1.57+.525*t),0,-4.58-.84*row-(row>=6?1.85:0))
    for(let j=0;j<12;j++) Mc(i*(j*.54+.27),0,-23.52)
    for(let j=0;j<7;j++)for(let t=0;t<9;t++)
      Mc(i*(.4+t*.52),3.16,-13.06-j*.86)
    for(let j=0;j<21;j++){
      let z=.28-j*.55
      Mc(i*6.72,3.16,z,-i*1.36)
      if(i<0||z>-8.3) Mc(i*7.36,3.16,z,-i*1.36)
    }
   }
`)
  section('o_.forEach(([i,e,t],n)=>','var _o=','')
  section('st="Flowers";','st="Chair";','')
  // Spread clustered device IDs and keep their exact targets connected.
  section('window.markers=()=>{','window.viewTop=',`
const lines=document.createElementNS('http://www.w3.org/2000/svg','svg')
lines.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
document.body.insertBefore(lines,document.body.firstElementChild.nextSibling)
window.markers=()=>{
 const used=[]
 let connectors=''
 for(const b of labels){
  const p=$i(...b.point).project(pn)
  b.hidden=Math.abs(p.x)>.99||Math.abs(p.y)>.99||Math.abs(p.z)>1
  if(b.hidden)continue
  const u=(1+p.x)*innerWidth/2,v=(1-p.y)*innerHeight/2
  let found=false
  for(let ring=0;ring<10&&!found;ring++){
   const count=ring?8*ring:1
   for(let j=0;j<count;j++){
    const a=j*Math.PI*2/count
    const x=Math.min(innerWidth-36,Math.max(36,u+ring*58*Math.sin(a)))
    const y=Math.min(innerHeight-17,Math.max(17,v-ring*30*Math.cos(a)))
    if(used.some(([i,k])=>Math.abs(i-x)<60&&Math.abs(k-y)<28))continue
    used.push([x,y]);found=true
    b.style.left=x+'px';b.style.top=y+'px'
    if(Math.hypot(x-u,y-v)>13)connectors+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+b.style.borderColor+'" stroke-width="1.1"/><circle cx="'+u+'" cy="'+v+'" r="2.5" fill="white"/>'
    break
   }
  }
  if(!found)b.hidden=true
 }
 lines.innerHTML=connectors
}
`)
  // Clear the view between the console and the drum shield.
  return html.replace('xe(601204,i*5.665,3.25,1.61,.03,6.5,2.52)','xe(0x202442,i*5.665,4.85,1.61,.03,3.3,2.52)')
    .replace('xe(kn,0,.48,.52','xe(kn,0,.03,-1.89')
    .replace('xe(kn,0,1,.325','xe(kn,0,.55,-2.085')
    .replace('xe(kn,i*.27,1,.52','xe(kn,i*.27,.55,-1.89')
    .replace('xe(kn,0,.77,.52','xe(kn,0,.32,-1.89')
    .replace('kn,0,1.52,.52','kn,0,1.07,-1.89')
    .replace('new no(16775935,15324096,1.73)','new no(0xfffcfb,0x9b89a2,1.22)')
    .replace('new so(16774367,1.38)','new so(0xfff4eb,1.88)')
    .replace('22,10);e.position.set(0,5.4','14,10);e.position.set(0,5.05')
    .replace('var pn=new St',`for(const [x,y,z,c,k] of [[-7.6,2.39,-1.4,0xd7eaff,2.6],[-7.6,2.39,2,0xffe4ce,2.5],[-7,6,-3.8,0xabc8ff,8],[1,5.65,1,0xffdaac,12]]){
       const lamp=new Os(c,k,5);lamp.position.set(x,y,z);zn.add(lamp)
    }var pn=new St`)
    .replace('var ci={};function Sc',()=>booth+'\nvar ci={};function Sc')
    .replace('Math.atan(.46*Math.max(1,1.3/pn.aspect))','Math.atan(({site:.29,open:.29,campus:.356,aerial:.29,orbit:.57,top:.57}[currentView]||.57)*Math.max(1,({site:1.04,open:1.04,campus:1.04,aerial:1.34}[currentView]||1.36)/pn.aspect))')
    .replace('65,1,.035,150','65,1,.035,340')
    .replace('16,.14,28','17.8,.14,28')
    .replace('8942958,Zh=743861','0x433838,Zh=0x232840')
    .replace('xe(477081,0','xe(0x20223c,0')
    .replace('parent.paintRoom();})();',()=>views+'\nparent.paintRoom();})();')
}
