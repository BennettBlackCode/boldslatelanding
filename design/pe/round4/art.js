// Draw the linework behind each workflow at the SVG's native scale.
const wave=document.querySelector('[data-net="wave"]')
const funnel=document.querySelector('[data-net="funnel"]')
const orbits=document.querySelector('[data-net="orbits"]')
const svgNS='http://www.w3.org/2000/svg'
function curve(group,point){
  const path=document.createElementNS(svgNS,'path')
  const commands=Array.from({length:65},(_,i)=>{
    const [x,y]=point(i/64)
    return (i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)
  })
  path.setAttribute('d',commands.join(''))
  group.append(path)
}
function surface(group,cols,rows,map){
  if(!group)return
  for(let i=0;i<=cols;i++)curve(group,t=>map(i/cols,t))
  for(let j=0;j<=rows;j++)curve(group,t=>map(t,j/rows))
}
surface(wave,24,12,(u,v)=>[
  18+364*u+10*(2*u-1)*Math.sin(v*Math.PI),
  150+(2*v-1)*(75-27*Math.sin(2*Math.PI*u))
])
surface(funnel,12,16,(u,v)=>[
  200+(u-.5)*(116+196*Math.abs(Math.cos(v*Math.PI))**1.5),
  2+304*v+13*Math.sin(v*Math.PI*2)*(u-.5)**2
])
for(const x of [117,283]){
  surface(orbits,12,10,(u,v)=>[
    x+97*Math.cos(Math.PI*u)*Math.sin(Math.PI*v),
    145+97*Math.cos(Math.PI*v)
  ])
}
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    entries.filter(e=>e.isIntersecting).forEach(({target})=>{
      target.classList.add('playing')
      observer.unobserve(target)
    })
  },{threshold:.45})
  for(const art of document.querySelectorAll('.illustration'))observer.observe(art)
}

const blue='var(--blue)'
const points=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
const sheet=(x,y,w,h,pattern='#fff',outline='#aeb9ca')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${pattern}" stroke="${outline}"/>`
const label=(x,y,str,cls='id')=>`<text x="${x}" y="${y}" class="${cls}">${str}</text>`
const ink=d=>`<path class="accent trace" pathLength="1" d="${d}"/>`
const dot=(x,y,r=3)=>`<circle cx="${x}" cy="${y}" r="${r}" class="active"/>`
const docLines=d=>`<path class="lines" d="${d}"/>`
const badge=(x,y,w,str)=>`<g transform="translate(${x} ${y})">${sheet(0,0,w,26,'var(--blue-25)','var(--blue-300)')}${dot(13,13,2.8)}${label(23,17,str)}</g>`
const cursor=`<path d="m0 0 3 26 6-6 6 11 6-3-6-11 10-1Z" fill="var(--ink)" stroke="white" stroke-width="1.5"/>`
const fine=(content)=>`<g stroke="#d7deea" stroke-width=".85">${content}</g>`
function sketch(i,content){
 return `<svg viewBox="0 0 350 198" class="drawing" aria-hidden="true">
 <defs><pattern id="diags${i}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path stroke="var(--blue-500)" d="M0 0v6" stroke-width="1.6"/></pattern></defs>
 ${content}</svg>`
}
const art=[
  // Call transcript to proposal
  sketch(0,`
    ${fine(points(14,i=>`<path d="M6 ${52+i*7}Q88 ${-20+i*12} 174 ${76+i*4}T344 ${22+i*10}"/>`))}
    ${sheet(125,33,166,136)}${sheet(119,27,166,136)}
    ${label(134,52,'Project proposal')}${docLines('M134 70h128m-128 10h82m-82 10h108M134 107h57m-57 9h80')}
    <path d="M134 142h132" stroke="#bfc9d6"/>
    ${ink('M200 142c44-42 2-11 15 0 6 4 14-21 9-5s6-1 10 0 6 3 9 1 8-4 16-5')}
    <g class="lift">${sheet(33,56,105,81)}${label(45,77,'Sales call')}
     <g stroke="${blue}" stroke-width="2.2">${points(20,i=>{let k=[3,6,11,5,9,14,20,14,6,3,8,11,6,15,9,7,3,4,7,2][i];return `<path d="M${46+i*4.1} ${106-k}v${k*2}"/>`})}</g>
    </g>${badge(236,11,88,'Drafted')}`),
  // A signed contract starts three jobs
  sketch(1,`
   ${fine(points(12,i=>`<ellipse cx="175" cy="99" rx="${165-i*9}" ry="${46+i*4}" transform="rotate(-13 175 99)"/>`))}
   <path d="M107 99h63V33h51m-51 66h51m-51 0v66h51" stroke="#8fa2b9"/>
   ${ink('M107 99h63V33h51M170 99h51')}${dot(170,99,4)}
   ${sheet(18,68,111,61)}${label(32,90,'Agreement')}${label(32,112,'Signed','tiny')}
   ${ink('m97 108 4 4 10-10')}
   <g class="lift">${['Project','Kickoff','Access'].map((s,j)=>`
    <g transform="translate(209 ${j*66+13})">${sheet(0,0,117,40)}
     ${sheet(13,13,14,14,j===2?'white':'var(--blue-50)',j===2?'#b1bacc':blue)}
     ${j<2?ink('m16 20 3 3 6-7'):''}${label(38,24,s)}</g>`).join('')}</g>`),
  // Campaign performance
  sketch(2,`
   ${fine(points(14,i=>`<path d="M8 ${88+i*8} 175 ${5+i*8} 343 ${88+i*8}"/>`))}
   ${sheet(42,24,266,148)}
   ${label(58,48,'Campaign report')}
   <path stroke="#dde3ee" stroke-dasharray="3 4" d="M60 72H290M60 98H290M60 124H290"/>
   ${points(16,i=>{let h=[13,19,15,20,35,26,31,30,43,31,36,48,42,56,48,68][i];return sheet(60+i*14.6,151-h,8,h,i>11?'url(#diags2)':'#e1e6ef','none')})}
   ${ink('M60 130 89 114 105 116 129 96 155 102 175 91 201 98 228 77 246 79 283 52')}
   <path d="M284 52v99" stroke="${blue}" stroke-dasharray="3 3"/>
   <circle cx="284" cy="52" r="9" fill="var(--blue-25)" stroke="${blue}"/>${dot(284,52)}
   <g class="lift">${badge(224,9,111,'Lead volume')}</g>
   <g transform="translate(289 59)">${cursor}</g>`),
  // Service request and response
  sketch(3,`
   ${fine(points(15,i=>`<rect x="${18+i*7}" y="${62-i*2.7}" rx="${35+i*3}" width="${314-i*14}" height="${78+i*5.4}"/>`))}
   ${sheet(35,23,192,82)}
   <circle cx="57" cy="45" r="8" stroke="#abb4c3" fill="#eef1f6"/>
   ${label(75,49,'Support request')}${docLines('M49 68h156M49 79h104')}
   ${ink('M71 105v33h49')}${dot(71,105)}
   <g class="lift">${sheet(106,87,206,89,'white',blue)}
   ${ink('M123 110h14l-6-6m6 6-6 6')}${label(146,114,'Suggested reply')}
   ${docLines('M123 131h163M123 142h140M123 153h88')}
   <g transform="translate(287 161)">${cursor}</g></g>`),
  // Invoice match
  sketch(4,`
   ${fine(points(15,i=>`<path d="M8 ${32+i*10}L183 ${65+i*6} 342 ${10+i*12}"/>`))}
   ${sheet(61,27,144,153)}${sheet(54,20,144,153)}
   ${label(70,44,'Invoice')}${docLines('M70 64h42M70 74h78M70 98h44M70 109h59M70 120h45')}
   <path d="M70 85h111M70 134h111"/>${label(70,156,'Total','tiny')}${label(133,156,'$2,400')}
   ${sheet(125,139,61,23,'var(--blue-50)',blue)}${label(133,155,'$2,400')}
   ${ink('M186 151h63V76')}${dot(249,151)}
   <g class="lift">${sheet(214,41,102,58)}${label(225,61,'PO 0341','tiny')}${label(225,84,'$2,400')}
   ${ink('m288 78 5 5 9-11')}${badge(210,119,92,'Matched')}</g>`),
  // Three data sources feed a single board report.
  sketch(5,`
   ${fine(points(17,i=>`<path d="M6 ${30+i*9}C122 ${-51+i*12} 223 ${246-i*12} 344 ${30+i*9}"/>`))}
   ${[
     ['CRM','M10 23c0-7 14-7 14 0M17 10a3.4 3.4 0 1 0 .01 0'],
     ['Billing','M10 10h14v14l-3-2-4 2-4-2-3 2ZM14 14h6m-6 4h4'],
     ['Support','M10 17a7 7 0 0 1 14 0v4h-3v-5h3m-14 0h3v5h-3v-5M24 21q0 3-6 3']
   ].map(([source,path],i)=>`<g transform="translate(20 ${26+i*56})">
    ${sheet(0,0,89,34)}
    <g stroke="${blue}" stroke-width="1.2" fill="none">
     <path d="${path}"/>
    </g>${label(33,21,source)}</g>`).join('')}
   ${ink('M109 43h15q8 0 8 8v40q0 8 8 8h10M109 155h15q8 0 8-8v-40q0-8 8-8h10M109 99h41M192 99h26m-6-5 6 5-6 5')}
   ${dot(109,43)}${dot(109,99)}${dot(109,155)}
   ${sheet(148,77,44,44,'var(--blue-25)',blue)}
   <use href="#mark" x="157" y="88.5" width="26" height="21" fill="${blue}" stroke="none"/>
   <g class="lift">
    ${sheet(228,38,102,124)}${sheet(223,33,102,124)}
    ${label(235,56,'Board report')}
    <path d="M223 67h102"/>
    ${points(3,i=>`<g transform="translate(236 ${80+i*21})">${ink('M0 3l3 3 6-7')}${docLines('M17 3h'+[54,43,60][i])}</g>`)}
    ${badge(244,142,70,'Ready')}
   </g>`)
]

// Draw the little architectural scenes for the sector picker.
function district(kind) {
 const project=([x,y,z=0])=>[240+x-y,176+(x+y)*.49-z]
 const poly=(pts,fill='#fff',stroke=blue,w=.86)=>`<polygon points="${pts.map(project).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
 const line=(pts,c=blue,w=.75)=>`<polyline points="${pts.map(project).join(' ')}" stroke="${c}" fill="none" stroke-width="${w}"/>`
 function block(x,y,w,d,h,z=0,colors=['var(--blue-100)','var(--blue-300)','#fff']){
  const X=x+w,Y=y+d,H=z+h
  return poly([[x,Y,z],[X,Y,z],[X,Y,H],[x,Y,H]],colors[0])+
   poly([[X,y,z],[X,Y,z],[X,Y,H],[X,y,H]],colors[1])+
   poly([[x,y,H],[X,y,H],[X,Y,H],[x,Y,H]],colors[2])
 }
 const navy=['var(--blue)','var(--blue-900)','var(--blue-300)']
 function office(x,y,w,d,levels,style=0){
  const h=levels*23
  let out=block(x,y,w,d,h)
  const sides=(side,n)=>points(levels,i=>points(n,j=>{
   const size=(side?w:d)/n, p=j*size+2.6,t=(j+1)*size-2.6,z=5+i*23
   const v=(a,b)=>side?[x+a,y+d,b]:[x+w,y+a,b]
   return poly([v(p,z),v(t,z),v(t,z+13),v(p,z+13)],(i*3+j*2+style)%5===1?'#fff':side?'var(--blue-400)':'var(--blue)')+
    line([v(p+1,z+1),v(p+1,z+12),v(t-1,z+12)],'#fff',.9)
  }))
  out+=sides(true,Math.floor(w/14))+sides(false,Math.floor(d/14))
  out+=points(levels-1,i=>line([[x,y+d,23*i+23],[x+w,y+d,23*i+23],[x+w,y,23*i+23]]))
  return out+block(x-1.5,y-1.5,w+3,d+3,3,h)+block(x+10,y+7,w*.34,d*.42,6,h+3)
 }
 const tree=(x,y)=>{
  const [a,b]=project([x,y])
  return `<g transform="translate(${a} ${b})"><ellipse rx="9" ry="4" fill="var(--blue-100)"/><path d="M0 0v-20" stroke="var(--blue-800)" stroke-width="1.6"/><ellipse cy="-23" rx="10" ry="14" fill="#fff" stroke="${blue}"/>${points(5,i=>`<ellipse cy="-23" rx="${i*2+.7}" ry="14" fill="none" stroke="${blue}" stroke-width=".65"/>`)}</g>`
 }
 let ground=points(15,i=>{
  const a=i*20-140
  return line([[a,-131],[a,131]],'#dde5f4')+line([[-131,a],[131,a]],'#dde5f4')
 })
 ground+=block(-99,-86,198,172,5,-5,['#fff','var(--blue-50)','#fff'])
 ground+=points(18,i=>line([[-95+i*11,-84],[-95+i*11,84]],'var(--blue-100)')+line([[-97,-84+i*10],[97,-84+i*10]],'var(--blue-100)'))
 ground+=tree(-84,-50)+tree(-84,-24)
 let drawing=''
 if(kind===0){
  drawing=office(-64,-45,111,76,3)+office(47,-26,32,55,2)
  drawing+=block(-48,31,81,4,42,25,['#fff','var(--blue)','var(--blue-300)'])
  const [a,b]=project([-7,35,46])
  drawing+=`<g transform="matrix(1 .49 0 1 ${a} ${b})">${points(16,i=>`<path transform="rotate(${i*22.5})" stroke="${blue}" stroke-width="4.5" d="M0-4V-17"/>`)}</g>`
  drawing+=block(-23,31,30,18,2,19,navy)
 }else if(kind===1){
  drawing=office(-61,-50,62,53,4)+office(16,-44,54,71,5)+block(-5,-8,23,19,12,56,navy)+office(-44,10,55,41,2)
 }else if(kind===2){
  drawing=block(-65,-47,130,94,5)+block(-61,-44,122,85,5,5)+block(-57,-41,114,62,55,10)
  drawing+=points(7,i=>block(-54+i*17,28,6,6,54,10)+block(-56+i*17,26,10,10,4,60))
  drawing+=block(-62,-46,124,85,6,64)+poly([[-62,39,70],[62,39,70],[0,39,99]])+poly([[0,-46,99],[62,-46,70],[62,39,70],[0,39,99]],'var(--blue-300)')
  drawing+=poly([[-44,39,74],[44,39,74],[0,39,94]],'var(--blue-100)')
 }else if(kind===3){
  drawing=office(-52,-35,76,66,2)+office(23,-15,49,48,1)
  drawing+=poly([[-58,34,49],[30,34,49],[-14,34,86]])+poly([[-14,-40,86],[30,-40,49],[30,34,49],[-14,34,86]],'var(--blue-400)')
  drawing+=points(18,i=>line([[-14,-39+4*i,86],[30,-39+4*i,49]]))
  drawing+=block(-12,31,16,3,24,0,navy)+block(-21,33,33,10,2,25)+tree(-73,25)
 }else if(kind===4){
  drawing=office(-59,-51,103,76,4)+office(-55,26,67,27,1)+office(44,-34,35,60,2)
  drawing+=block(-35,25,40,3,34,55)
  const [a,b]=project([-15,28,72])
  drawing+=`<path transform="matrix(1 .49 0 1 ${a} ${b})" fill="${blue}" d="M-4-12h8v8h8v8H4v8h-8V4h-8v-8h8Z"/>`
 }else{
  drawing=office(-60,-43,56,48,3)+office(15,-45,52,58,4)+office(-35,13,62,48,2)
 }
 return `<svg viewBox="0 0 480 298" aria-hidden="true" stroke-linejoin="round"><defs><radialGradient id="fog-${kind}"><stop offset=".66" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><mask id="bounds-${kind}"><rect width="100%" height="100%" fill="url(#fog-${kind})"/></mask></defs><g mask="url(#bounds-${kind})">${ground}</g>${drawing}${tree(-63,61)}${tree(77,50)}${tree(77,71)}${tree(56,71)}</svg>`
}

// The two navy illustrations share the same line weights, registration marks
// and engraved ribbons. Light moves across the stationary linework.
function engraving(svg,id,render){
 const h=svg.viewBox.baseVal.height
 const url=key=>`url(#${id}-${key})`
 const defs=`<defs>
  <pattern id="${id}-dots" width="20" height="20" patternUnits="userSpaceOnUse">
   <circle cx="10" cy="10" r="1" fill="#79afda" opacity=".42"/>
  </pattern>
  <pattern id="${id}-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
   <path stroke="#5896c9" stroke-width="1" d="M0 0v5"/>
  </pattern>
  <linearGradient id="${id}-fade">
   <stop stop-color="white" stop-opacity="0"/>
   <stop offset=".16" stop-color="white"/>
   <stop offset=".83" stop-color="white"/>
   <stop offset="1" stop-color="white" stop-opacity="0"/>
  </linearGradient>
  <mask id="${id}-edges" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="${h}">
   <rect width="640" height="${h}" fill="${url('fade')}"/>
  </mask>
 </defs>`
 const cross=(x,y)=>`<path d="M${x-5} ${y}h10m-5-5v10" stroke="#557593" stroke-width="1"/>`
 const guides=`<rect y="25" width="640" height="${h-50}" fill="${url('dots')}" mask="${url('edges')}" opacity=".55"/>`+
  [70,550].map(x=>(id==='prism'&&x===70?'':cross(x,50))+cross(x,h-50)).join('')
 function ribbon(n,path,phase){
  const threads=points(n,i=>`<path d="${path(i/(n-1))}"/>`)
  const glints=phase==null?'':points(3,i=>`<path class="thread-light" pathLength="100" d="${path(.17+i*.33)}" style="--phase:-${phase+i*3.6}s"/>`)
  return `<g mask="${url('edges')}"><g stroke="#72afe0" stroke-width="1" stroke-opacity=".64">${threads}</g>${glints}</g>`
 }
 svg.innerHTML=defs+guides+render(url,ribbon)
}

const layers=['Sales','Proposals','Onboarding','Marketing','Support','Billing','Reporting','Scheduling','Recruiting','Integrations']
const panePosition=i=>({x:74+i*26,y:144-i*12})
function prismScene(url){
 const gradient=(key,stops)=>`<linearGradient id="${url(key).slice(5,-1)}" x1=".12" y1="0" x2=".91" y2="1">
  ${stops.map(([at,tint,alpha])=>`<stop offset="${at}" stop-color="#${tint}" stop-opacity="${alpha}"/>`).join('')}
 </linearGradient>`
 const defs=`<defs>
  ${gradient('pane',[[0,'81caff',.60],[.2,'2b6fb5',.28],[.58,'20528f',.05],[.87,'2662ad',.47],[1,'94d4ff',.89]])}
  ${gradient('edge',[[0,'f3fdff',1],[.24,'629ed3',1],[.43,'4787c7',.83],[.79,'ecf9ff',1],[1,'94cff9',.82]])}
  ${gradient('front',[[0,'ffffff',1],[.27,'bbe1fc',.94],[.52,'e3f5ff',.95],[.83,'8cc2f3',.95],[1,'d9efff',1]])}
 </defs>`
 const construction=`<g stroke="#70a0ca" stroke-width="1" opacity=".55" stroke-dasharray="2 6">
  <path d="M-4 180 394 -4M237 480 605 310M10 376 377 207M40 330 375 492"/>
 </g>`
 // Keep the hit areas independent of the wave so a lifted edge never steals a hover.
 const stack=draw=>points(layers.length,j=>{
  const i=layers.length-1-j
  const {x,y}=panePosition(i)
  return `<g transform="translate(${x} ${y})">${draw(i)}</g>`
 })
 const panes=stack(i=>`<g class="prism-slice" style="--lag:-${i*.36}s">
   <g transform="matrix(.46 .222 0 .53 5 -2.4)">
    <use href="#slate" fill="#0c2846" fill-opacity=".64" stroke="${url('edge')}" stroke-width="3"/>
   </g>
   <g transform="matrix(.46 .222 0 .53 0 0)">
    <use href="#slate" fill="${url(i?'pane':'front')}" stroke="${url('edge')}" stroke-width="3"/>
    <use href="#slate" class="prism-rim" stroke="#ecfaff" stroke-width="4.5"/>
    <use href="#slate" class="prism-light" fill="#a8dfff" fill-opacity=".22" stroke="#e8f7ff" stroke-width="4"/>
   </g>
  </g>`)
 const targets=stack(i=>`<rect class="prism-target" data-layer="${i}" width="480" height="382" transform="matrix(.46 .222 0 .53 0 0)" fill="transparent"/>`)
 return defs+`<g transform="translate(315 246) scale(.94) translate(-304 -244)">
   ${construction}${panes}
   <g class="prism-key">
    <text class="prism-number" x="23" y="43"></text>
    <path d="M59 25 52 46" stroke="#759fc3" stroke-width="1.4"/>
    <text class="prism-caption" x="70" y="43"></text>
    <path class="prism-lead" stroke="#93c6ee" stroke-width="1.25"/>
    <g class="prism-pin"><circle r="6" fill="#081728" stroke="#c4e8ff" stroke-width="1.5"/><circle r="2.5" fill="#e0f3ff"/></g>
   </g>
   ${targets}
  </g>`
}

function activatePrism(svg){
 const panes=[...svg.querySelectorAll('.prism-slice')].reverse()
 const lead=svg.querySelector('.prism-lead'),pin=svg.querySelector('.prism-pin')
 const number=svg.querySelector('.prism-number'),caption=svg.querySelector('.prism-caption')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const last=panes.length-1
 const lift=panes.map(()=>0)
 let active=0,elapsed=0,rest=0,previous=0,frame
 let over=false,keyboard=false,pinned=false,drag=null,swiped=false
 const stopped=()=>reduced.matches||document.documentElement.classList.contains('motion-paused')
 function select(i){
  rest=0
  panes[active].classList.remove('selected')
  active=i
  panes[i].classList.add('selected')
  number.textContent=String(i+1).padStart(2,'0')
  caption.textContent=layers[i]
  svg.setAttribute('aria-valuenow',i+1)
  svg.setAttribute('aria-valuetext',layers[i])
  if(stopped())paint(1)
 }
 function paint(ease){
  panes.forEach((pane,i)=>{
   const distance=Math.abs(i-active)
   const target=distance===0?17:distance===1?4:0
   lift[i]+=(target-lift[i])*ease
   const wave=reduced.matches?0:8*Math.sin(elapsed*.0012-i*.63)
   const y=+(wave-lift[i]).toFixed(2)
   pane.setAttribute('transform',`translate(0 ${y})`)
   if(i===active){
    const corner=panePosition(i)
    const x=corner.x+6,end=corner.y+2+y
    // Angle the leader upward before it reaches the rear edges of the stack.
    lead.setAttribute('d',`M23 60H${Math.min(x,201)}L${x} ${end}`)
    lead.style.opacity=pin.style.opacity=Math.min(1,.08+lift[i]/13)
    pin.setAttribute('transform',`translate(${x} ${end})`)
   }
  })
 }
 function tick(now){
  const delta=previous?Math.min(64,now-previous):0
  previous=now
  elapsed+=delta
  if(!over&&!keyboard&&!pinned&&!drag){
   rest+=delta
   if(rest>2300)select((active+1)%panes.length)
  }
  paint(1-Math.exp(-delta/145))
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame)
  previous=0
  if(reduced.matches)paint(1)
  else if(!stopped()&&!document.hidden&&!svg.classList.contains('offscreen'))frame=requestAnimationFrame(tick)
 }
 const visibility=new MutationObserver(sync)
 for(const el of [document.documentElement,svg])visibility.observe(el,{attributes:true,attributeFilter:['class']})
 document.addEventListener('visibilitychange',sync)
 reduced.addEventListener('change',sync)
 svg.setAttribute('aria-valuemax',panes.length)
 select(0)
 if(!stopped())paint(1)
 sync()

 function choose(i){
  const index=Math.min(last,Math.max(0,i))
  if(index!==active)select(index)
 }
 svg.onpointerover=e=>{
  if(e.pointerType==='touch')return
  over=e.target.matches('.prism-target')
  if(over&&!pinned)choose(+e.target.dataset.layer)
 }
 svg.onpointerleave=()=>{over=false;rest=0}
 // Allow a single, broad horizontal swipe instead of requiring ten precise taps.
 svg.onpointerdown=e=>{
  swiped=false
  if(e.pointerType!=='touch'||!e.isPrimary)return
  const step=svg.getBoundingClientRect().width/16
  drag={x:e.clientX,first:+(e.target.dataset.layer??active),step}
 }
 svg.onpointermove=e=>{
  if(!drag||!e.isPrimary||e.pointerType!=='touch')return
  const delta=Math.round((e.clientX-drag.x)/drag.step)
  if(!swiped&&!delta)return
  swiped=true
  choose(drag.first+delta)
 }
 svg.onpointercancel=()=>{drag=null;swiped=false}
 svg.onpointerup=()=>{
  if(swiped)pinned=true
  drag=null
 }
 svg.onclick=e=>{
  if(swiped){swiped=false;return}
  const i=e.target.dataset.layer
  if(i===undefined){pinned=false;return}
  pinned=!(pinned&&active===+i)
  select(+i)
 }
 svg.onfocus=()=>{keyboard=svg.matches(':focus-visible')}
 svg.onblur=()=>{keyboard=false;pinned=false;rest=0}
 svg.onkeydown=e=>{
  const keys={ArrowLeft:active-1,ArrowDown:active-1,ArrowRight:active+1,ArrowUp:active+1,Home:0,End:last}
  if(e.key==='Escape'){svg.blur();return}
  if(!(e.key in keys))return
  e.preventDefault()
  keyboard=true
  choose(keys[e.key])
 }
}

function portfolioScene(url,ribbon){
 const waves=ribbon(24,t=>`M0 ${132+t*126}C160 ${-36+t*242} 171 ${98+t*199} 319 ${176-t*42}S521 ${76+222*t} 640 ${118+t*92}`,1.2)
 const dark='#0b2035',glass='#275379',paper='#d8ecfc',line='#89bbdf'
 const hatch=url('hatch')
 // Draw the elevations on a common baseline, with a few offices lit in each.
 function windows(x,y,cols,rows,w,h,dx,dy,lit){
  return points(rows*cols,i=>{
   const delay=lit.indexOf(i)
   const light=delay<0?'':` class="window-light" style="--phase:-${(x+delay*17)%96/10}s"`
   return `<rect x="${x+i%cols*dx}" y="${y+Math.floor(i/cols)*dy}" width="${w}" height="${h}" fill="${delay<0?glass:paper}"${light}/>`
  })
 }
 const office=`<g transform="translate(89 0)">
  <g fill="${dark}" stroke="${line}" stroke-width="1.3">
   <path d="M18 156V140H48V156M76 156V148H100V156"/>
   <path d="M0 263V160H121V263"/>
   <path d="M-3 154H124V161H-3Z" fill="${paper}"/>
   <path d="M-3 223H124V229H-3Z" fill="${paper}"/>
  </g>
  <path d="M0 162H121V223H0Z" fill="${hatch}" opacity=".58"/>
  ${windows(9,170,6,2,13,18,18,26,[0,1,4,8,9])}
  <g stroke="${line}" stroke-width="1.15">
   <path d="M8 257V235H41V257ZM80 257V235H113V257ZM47 263V235H74V263M60 235V263"/>
   <path d="M24 235v22m73-22v22" />
  </g>
 </g>`
 const tower=`<g transform="translate(249 0)">
  <g stroke="${line}" stroke-width="1.25" fill="${dark}">
   <path d="M107 77V45M104 62H110M31 77V68H114V77"/>
   <path d="M0 263V123H145V263" />
   <path d="M15 263V76H130V263" />
  </g>
  <path d="M15 76H130V263H15Z" fill="${hatch}"/>
  <path d="M24 263V85H121V263" fill="${dark}"/>
  ${windows(28,89,7,7,10,15,13,20,[1,5,6,10,11,15,16,21,24,25,26,34,38,40,43,44,48])}
  ${points(6,i=>`<path d="M0 ${133+i*21}h15m115 0h15" stroke="${line}" stroke-width="1.2"/>`)}
  <path d="M13 263V76H132V263M23 263V85H122V263" stroke="${paper}" stroke-width="3"/>
  <path d="M30 263V238H115V263M46 238v25m16-25v25m21-25v25m16-25v25" stroke="${line}" stroke-width="1.4"/>
  <rect x="28" y="228" width="89" height="6" fill="${paper}"/>
 </g>`
 const firm=`<g transform="translate(429 0)">
  <g fill="${dark}" stroke="${line}" stroke-width="1.25">
   <path d="M3 251V162H130V251Z"/>
   <path d="M-6 162L66 126 139 162V168H-6Z"/>
   <path d="M10 159L66 132 123 159Z" fill="${hatch}"/>
   <path d="M-2 168H135V178H-2Z" fill="${paper}"/>
   <path d="M-1 250H134V256H-1ZM-6 256H139V263H-6Z"/>
  </g>
  ${windows(15,188,4,1,15,44,29,0,[1,3])}
  ${points(5,i=>`<path d="M${3+29*i} 180h10v5h-2v57h2v6h-10v-6h2v-57h-2Z" fill="${paper}"/>`)}
  ${points(4,i=>`<path d="M${15+i*29} 202h15m-15 15h15" stroke="${dark}" stroke-width="1.8"/>`)}
 </g>`
 const ground=`<g stroke="${line}" stroke-width="1" mask="${url('edges')}">
  <path d="M0 264H640M80 270H560"/>
  ${points(51,i=>`<path d="M${20+i*12} 277v${i%5?3:7}" opacity=".65"/>`)}
 </g>`
 // Enlarge the buildings around the center of the street, preserving the faded margins.
 return `<g transform="translate(0 19)">
  ${waves}
  <g transform="translate(320 264) scale(1.055) translate(-320 -264)">${office}${tower}${firm}</g>
  ${ground}
 </g>`
}

const prismHero=document.querySelector('.machine')
if(prismHero){
 engraving(prismHero,'prism',prismScene)
 activatePrism(prismHero)
}
const skylineArt=document.querySelector('.landscape')
if(skylineArt)engraving(skylineArt,'network',portfolioScene)
for(const el of document.querySelectorAll('[data-district]'))el.innerHTML=district(Number(el.dataset.district))

if('IntersectionObserver' in window){
 const visibility=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries) target.classList.toggle('offscreen',!isIntersecting)
 })
 for(const scene of document.querySelectorAll('.flow')) visibility.observe(scene)
}

// A single pause setting covers the workflow, Austin and portfolio scenes.
const motionControls=Array.from(document.querySelectorAll('.flow'),scene=>{
 const control=document.createElement('button')
 control.type='button'
 control.className='motion-toggle'
 control.setAttribute('aria-label','Pause illustrations')
 control.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10m6-10v10"/><path d="M4 2l10 6-10 6Z"/></svg>'
 control.addEventListener('click',()=>{
  const paused=document.documentElement.classList.toggle('motion-paused')
  for(const button of motionControls) button.setAttribute('aria-label',paused?'Play illustrations':'Pause illustrations')
 })
 scene.after(control)
 return control
})

// Austin from across the lake. Draw repeated floors and bridge spans at SVG scale.
function austin(){
 const pale='var(--blue-100)',mid='var(--blue-400)'
 const tower=(x,y,w,pattern='rows')=>{
  const h=138-y
  const windows=pattern==='rows'
   ?points(Math.floor(h/5),i=>`<path d="M0 ${4+i*5}h${w}"/>`)
   :points(Math.floor((w-1)/5),i=>`<path d="M${3+i*5} 0v${h}"/>`)
  return `<g transform="translate(${x} ${y})">
   <path d="M0 0h${w}v${h}H0Z" fill="white"/>
   <path d="M${w} 0l8 3v${h-3}h-8Z" fill="${mid}"/>
   <g stroke-width=".86" stroke="var(--blue-500)">${windows}</g></g>`
 }
 // Every row repeats over 120 units, the exact distance the current travels per cycle.
 const ripples=[
  '17 16 8 20 26 33', '6 27 18 9 7 21 12 20', '9 8 31 26 14 32',
  '25 18 5 8 14 50', '7 33 19 10 11 15 9 16', '21 16 12 11 29 31',
  '30 9 6 29 14 32', '7 19 32 11 8 43', '18 9 8 32 24 29'
 ]
 const currents=points(ripples.length,i=>`
  <path class="river-current" d="M0 ${170+i*6}h724" stroke-dasharray="${ripples[i]}"
   stroke-dashoffset="${i*37}" opacity="${i===8 ? .45 : .78}" style="--period:${9+(i*5)%9}s"/>`)
 const paddler=(x,lag=0)=>`<g transform="translate(${x} 0)" style="--lag:${lag}s">
  <g class="river-person">
   <circle cy="-11.5" r="2.4"/>
   <path d="M-2.8 0V-6.3Q-2.5-9 .4-8.6Q2-8.4 2.3-6L3-2 9-1 10 1Z"/>
   <path d="M0-7 2-5 5-6" fill="none" stroke-width="1.9"/>
   <path d="M-1.7-6 1-4" stroke="white" stroke-width=".9"/>
   <g transform="translate(5 -6)">
    <g class="river-blade" transform="rotate(-44)">
     <path d="M0-10V10" stroke-width="1.5"/>
     <path d="M0 7.5v3.5M0-7.5v-3.5" stroke-width="3.2"/>
    </g>
   </g>
  </g>
 </g>`
 function kayak(tandem){
  const length=tandem?35:26
  const hull=`M-${length} -1Q0 1 ${length} -1L${length-6} 3Q0 6 ${6-length} 3Z`
  // The fixed positions are also the still version for reduced motion.
  return `<g class="river-boat${tandem?' returning':''}" transform="translate(${tandem?408:114} 0)" style="--start:${tandem?-10:-4}s;--beat:${tandem?2.45:1.95}s">
   <g transform="${tandem?'translate(0 205) scale(-1 1)':'translate(0 181) scale(.77)'}" fill="${blue}" stroke-linecap="round">
    <g transform="translate(${-length+4} 4)">
     <path class="river-wake" d="M2-2h-22M-5 1h-30M2 3h-12m-5 0h-7" stroke="var(--blue-500)" fill="none"/>
    </g>
    <path d="M${7-length} 7h${length}m5 0h9m-30 3h14" opacity=".38" stroke-width="1.5"/>
    <path d="${hull}"/>
    ${tandem?paddler(-13)+paddler(10,-.16):paddler(-3)}
   </g>
  </g>`
 }
 const skyline=`<defs>
   <linearGradient id="horizon"><stop stop-color="white" stop-opacity="0"/><stop offset=".12" stop-color="white"/><stop offset=".88" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
   <mask id="shore"><rect width="600" height="224" fill="url(#horizon)" stroke="none"/></mask>
   <pattern id="floors" patternUnits="userSpaceOnUse" width="5" height="5"><rect width="5" height="5" fill="white" stroke="none"/><path d="M0 2h5" stroke="var(--blue-500)" stroke-width=".85"/></pattern>
  </defs>
  <g mask="url(#shore)">
   <circle cx="340" cy="71" r="56" fill="var(--blue-100)" stroke="none"/>
   <g fill="var(--blue-50)" stroke="var(--blue-300)">
    ${points(32,i=>`<rect x="${i*20}" y="${97+17*Math.sin(i*9)-28*Math.sin(i*.098)}" width="25" height="72"/>`)}
    <path d="M55 58h48m-19-6h33M234 35h26m-9-7h31M468 47h45m-68 6h45M348 20h19" stroke-linecap="round"/>
   </g>
   ${tower(41,100,25)}${tower(79,78,22,'cols')}
   <path d="M103 136V91Q124 42 159 35V136Z" fill="url(#floors)"/>
   <path d="M159 35l8 10v91h-8Z" fill="${mid}"/>
   <path d="M109 133Q120 68 158 36" stroke-width="1.6"/>
   ${tower(150,102,49,'cols')}
   <path d="M188 138V73h-8V45h7V16h38v29h7v38h-6v55Z" fill="url(#floors)"/>
   <path d="M195 16V9h23v7Z" fill="${pale}"/>
   <path d="M180 45h52m-44 28h37v10h7M187 31h38m-45 27h52" stroke-width="1.8"/>
   <path d="M217 16h8v29h-8ZM224 45h8v38h-8ZM218 84h8v47h-8Z" fill="${mid}"/>
   ${tower(204,93,45)}${tower(265,36,23,'cols')}
   <path d="M265 36V27Q281 22 288 29v7Z" fill="${pale}"/>
   ${tower(287,74,32)}${tower(325,100,30,'cols')}${tower(347,66,26)}
   <path d="M386 132V60h6V47h5V29l16 15 16-15v18h5v13h6v72Z" fill="url(#floors)"/>
   <path d="M397 29v24l16 15 16-15V29l-16 15Z" fill="${pale}"/>
   <path d="M404 136V60l9 8 9-8v76Z" fill="${mid}"/>
   <path d="M413 44v88M392 48l5 5m32 0 5-5" stroke-width="1.4"/>
   ${tower(455,84,43,'cols')}${tower(428,107,44)}${tower(521,91,23)}
   <g fill="white">${points(50,i=>`<circle cx="${i*12}" cy="${133+3*Math.sin(i)}" r="${8+3*Math.cos(3*i)}"/>`)}</g>
   <path d="M0 135h600v89H0Z" fill="var(--sky)" stroke="none"/>
   <path d="M0 135h600v4H0Z" fill="${pale}"/>
   ${points(10,i=>`<g transform="translate(${i*68-40} 139)">
    <path d="M0 0v25h5Q34-12 63 25h5V0Z" fill="${pale}"/>
    <path d="M6 25Q34-7 62 25" stroke-width="1.8"/>
    <path d="M-4 26v-5h8v5ZM0-4v-10" fill="white"/>
    <circle cy="-15" r="1.65" fill="${blue}"/>
   </g>`)}
   <path d="M0 131h600M0 165h600"/>
   <g stroke="${mid}" stroke-linecap="round">${currents}</g>
   ${kayak(false)}${kayak(true)}
   <path d="M302 49q6-2 9 3 3-5 9-3m5-10q4-1 7 3 3-4 7-3m112 22q5-1 8 3 3-4 8-3" stroke-width="1.5"/>
  </g>`
 return skyline
}
for(const el of document.querySelectorAll('.austin'))el.innerHTML=austin()
