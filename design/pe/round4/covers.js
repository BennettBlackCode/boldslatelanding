function portfolio(url){
 const cx=311, cy=246
 const deep='#0b2035',glass='#28557e',sky='#87b8df',white='#e5f4ff'
 const city=(x,y,body)=>`<g transform="translate(${x} ${y})" stroke="${sky}" stroke-width="1.4" fill="${deep}" stroke-linejoin="round">
  ${body}
  <path d="M-67 0H67M-47 5H47" fill="none" stroke-width="1.2"/>
  <path d="M-16 10H16" stroke-width=".9"/>
 </g>`
 function panes(x,y,w,h,cols,rows,lit){
  return points(cols*rows,i=>`<rect x="${x+i%cols*(w+4)}" y="${y+Math.floor(i/cols)*(h+5)}" width="${w}" height="${h}" fill="${lit.includes(i)?white:glass}" stroke="none"/>`)
 }
 const door=(x,y,w)=>`<path d="M${x} 0V${y}h${w}V0m-${w/2} 0V${y}" fill="${deep}"/>`
 const faculty=city(196,130,`
  <path d="M-40-7V-50H40V-7ZM-46-7H46V0H-46Z"/>
  <path d="M-48-54L0-78 48-54V-48H-48Z" fill="${white}"/>
  <path d="M-34-55L0-72 34-55Z" fill="${deep}"/>
  <path d="M-34-55L0-72 34-55Z" fill="${url('hatch')}"/>
  ${points(5,i=>`<path d="M${-39+17.5*i} -46h8v4h-2v29h2v4h-8v-4h2v-29h-2Z" fill="${white}" stroke="none"/>`)}
  ${door(-5,-29,10)}`)
 const tower=city(426,130,`
  <path d="M-44 0V-59H44V0"/>
  ${points(5,i=>`<path d="M-43 ${-49+i*10}h86"/>`)}
  <path d="M-29 0V-84H29V0M-19-84V-91H19V-84M8-91V-105" stroke="${white}" stroke-width="2"/>
  ${panes(-23,-78,6,7,5,5,[0,1,4,6,9,12,13,15,17,20,21,24])}
  <path d="M-21-16H21" stroke="${white}" stroke-width="3"/>
  ${door(-12,-13,24)}`)
 const shop=city(82,281,`
  <path d="M-44 0V-59H44V0ZM-46-64H46V-57H-46Z"/>
  <path d="M-23-72H23V-54H-23Z" fill="${white}"/>
  <path d="M-13-63H13" stroke="#245276" stroke-width="3"/>
  ${panes(-38,-32,19,23,1,1,[0])}${panes(19,-32,19,23,1,1,[])}
  <path d="M-31-9v-23m57 23v-23M-43-6h28m30 0h28"/>
  ${door(-12,-30,24)}
  ${points(9,i=>`<path d="M${-40+i*80/9} -49h9L${-38.5+i*11} -34q-5.5 7-11 0Z" fill="${i%2?glass:white}"/>`)}`)
 const clinic=city(540,281,`
  <path d="M-48 0V-49H48V0"/>
  ${panes(-43,-43,8,10,2,2,[2])+panes(23,-43,8,10,2,2,[1,2])}
  <path d="M-19 0V-75H19V0Z" fill="${deep}" stroke="${white}" stroke-width="2"/>
  <path d="M-14-70H14V-42H-14Z" fill="${url('hatch')}"/>
  <path d="M-10-56H10M0-66V-46" stroke="${white}" stroke-width="7"/>
  <path d="M-20-25H20" stroke="${white}" stroke-width="4"/>
  ${door(-11,-22,22)}`)
 const offices=city(196,440,`
  <path d="M-40 0V-81H26V0M-42-82H28M-37-86H23" stroke="${white}" stroke-width="2"/>
  <path d="M-33-77H20V-26H-33Z" fill="${url('hatch')}" stroke="none"/>
  ${panes(-32,-73,7,10,5,3,[1,4,7,8,10,12,13])}
  ${door(-29,-23,18)}
  <path d="M-7 0v-49h52V0M-10-50H48M-9-25H47" stroke="${white}" stroke-width="2"/>
  ${panes(0,-42,10,12,3,1,[0,1])}
  ${door(10,-19,17)}`)
 const studio=city(426,440,`
  <path d="M-46 0V-53H46V0M-35-53V-63H-5V-53M19-53V-59H37V-53"/>
  <path d="M-51-54H51M-51-24H51" stroke="${white}" stroke-width="4"/>
  ${panes(-40,-45,10,15,6,1,[1,2,5])}
  ${door(-10,-20,20)}
  <path d="M-39-17h21V-5H-39ZM18-17h21V-5H18Z" fill="${glass}"/>`)
 const ring=(r,color,dash='')=>`<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${color}" stroke-width="1" ${dash?`stroke-dasharray="${dash}"`:''}/>`
 const routes=[[196,115],[426,115],[528,246],[434,399],[196,368],[94,246]].map(([x,y])=>{
  const dx=x-cx,dy=y-cy
  const path=t=>`M${cx} ${cy}C${cx+.33*dx-t*dy} ${cy+.33*dy+t*dx} ${cx+.63*dx+t*dy} ${cy+.63*dy-t*dx} ${x} ${y}`
  return `<g stroke="#7bb5df" stroke-width="1.2">
   ${points(8,j=>`<path d="${path((j-3.5)*.073)}" opacity=".6"/>`)}
  </g>`
 }).join('')
 const hub=`<g transform="translate(${cx} ${cy})">
  <circle r="80" fill="${deep}" stroke="${sky}" stroke-width="1.2"/>
  <circle r="75" fill="${url('hatch')}" stroke="none" opacity=".75"/>
  <circle r="64" fill="#102c48" stroke="${sky}" stroke-width="1.2"/>
  <use href="#mark" width="70" height="56" x="-35" y="-28" fill="${white}"/>
 </g>`
 return ring(211,'#395777','1 8')+ring(187,'#314e69')+ring(109,'#4d789e','2 6')+ring(94,'#315573')+
  routes+hub+faculty+tower+shop+clinic+offices+studio
}
function signal(url,ribbon){
 // Repeat the actual cutouts of the mark in the outer contours.
 const waves=ribbon(30,t=>`M0 ${85+196*t}C151 ${-25+222*t} 164 ${378-130*t} 312 ${282-79*t}S484 ${117+t*385} 640 ${201+188*t}`)+
  ribbon(26,t=>`M0 ${284+139*t}C98 ${520-327*t} 208 ${259+178*t} 314 ${277-84*t}S534 ${218-243*t} 640 ${91+179*t}`)
 const contours=points(21,i=>{
  const s=(184+9*i)/480
  return `<use href="#slate" transform="scale(${s}) translate(-240 -191)" stroke="#98cefb" stroke-width="${1/s}" opacity="${.82-i*.036}"/>`
 })
 return waves+`<g transform="translate(312 246) rotate(-12)">
   <g fill="none">${contours}</g>
   <rect x="-101" y="-81" rx="7" width="202" height="162" fill="#0b1c30" stroke="#6b9abe" stroke-width="1.4"/>
   <rect x="-79" y="-63" width="158" height="126" fill="${url('hatch')}" opacity=".7"/>
   <use href="#mark" x="-92" y="-73.2" width="184" height="146.4" fill="#e2f2fe"/>
  </g>`
}
function handoff(url){
 const pale='#e6f3ff',mid='#94bfe1',blue='#286a9e',navy='#0c233a'
 const turn=d=>`<path d="${d}" stroke="#7aaed5" stroke-width="1.35" stroke-dasharray="4 5"/>`
 const paths=turn('M256 97H487Q507 97 507 117V344')+turn('M122 232V362Q122 386 146 386H431')+
   `<g stroke="${mid}" stroke-width="1.5"><path d="M478 90l8 7-8 7M500 274l7 8 7-8M294 379l8 7-8 7"/></g>`
 const ticks=points(22,i=>`<path d="M${65+i*24} 32v${i%5?4:9}M${65+i*24} 466v-${i%5?4:9}"/>`)
 const guides=`<g stroke="#6f98bb" stroke-width="1" opacity=".62">
  ${ticks}<path d="M65 32H569M65 466H569"/></g>`
 const check=(x,y)=>`<g transform="translate(${x} ${y})">
  <circle r="12" fill="${blue}"/>
  <path d="M-5 0l3.5 4 7-8" fill="none" stroke="#eff8ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
 </g>`
 const contract=`<g transform="translate(57 65)">
  <path d="M7 225V-7H210L240 23V225Z" fill="#173752" stroke="${mid}" stroke-width="1.3"/>
  <path d="M0 0H201L233 32V231H0Z" fill="${pale}" stroke="${mid}" stroke-width="1.2"/>
  <path d="M201 0V32H233" fill="#aacde7" stroke="#779cba" stroke-width="1.2"/>
  <use href="#mark" x="18" y="16" width="25" height="20" fill="${blue}"/>
  <text class="bs-title" x="18" y="70">Contract signed</text>
  <path d="M18 89H213" stroke="${mid}" stroke-width="1"/>
  <path d="M18 107h187M18 122h169M18 137h181M18 152h78" stroke="#abc7db" stroke-width="5"/>
  <path d="M17 210H140" stroke="#799ebd" stroke-width="1.2"/>
  <path d="M18 197C72 184 79 156 57 171C38 181 26 212 53 198S70 186 66 197C79 183 73 205 88 194Q100 188 110 193Q112 197 25 204L91 200" stroke="${blue}" stroke-width="2.3" stroke-linecap="round"/>
  ${check(135,190)}
 </g>`
 const gantt=`<g transform="translate(223 177)">
  <rect x="-7" y="7" width="244" height="169" rx="4" fill="#020d19" opacity=".22"/>
  <rect width="244" height="169" rx="4" fill="${navy}" stroke="${mid}" stroke-width="1.4"/>
  <text class="bs-title bs-light" x="18" y="36">Project scheduled</text>
  <path d="M0 54H244" stroke="#466988" stroke-width="1"/>
  <g stroke="#355877" stroke-width="1">
   ${points(8,i=>`<path d="M${19+i*29} 66V150"/>`)}
  </g>
  <path d="M62 74V98H140V122H185" stroke="${mid}" stroke-width="1.5"/>
  ${[0,43,121].map((x,i)=>`<g transform="translate(${19+x} ${66+24*i})">
   <rect width="${[74,93,77][i]}" height="15" rx="2" fill="${[mid,'#4b91c7',pale][i]}"/>
   <rect width="${[74,93,77][i]}" height="15" rx="2" fill="${url('hatch')}"/>
  </g>`).join('')}
  <path d="M115 63v74" stroke="${pale}" stroke-width="1.5" stroke-dasharray="3 3"/>
 </g>`
 const invoice=`<g transform="translate(350 316)">
  <rect x="-7" y="6" width="228" height="130" rx="4" fill="#020d19" opacity=".28"/>
  <path d="M0 0H228V130${points(12,()=>`l-9.5 -6-9.5 6`)}Z" fill="${pale}" stroke="${mid}" stroke-width="1.3"/>
  <text x="17" y="36" class="bs-title">Invoice ready</text>
  ${check(197,28)}
  <path d="M17 51H210" stroke="${mid}" stroke-width="1"/>
  <path d="M18 69h98M18 84h71M18 99h88" stroke="#a9c7df" stroke-width="5"/>
  <path d="M165 69h44M181 84h28M156 99h53" stroke="${blue}" stroke-width="5"/>
 </g>`
 return guides+paths+contract+gantt+invoice
}
function flight(url,ribbon){
 const background=`<g transform="translate(321 238)" stroke="#376081" stroke-width=".95">
   <circle r="180" stroke-dasharray="2 5"/>
   <circle r="210" stroke-opacity=".7"/>
   ${points(96,i=>`<path transform="rotate(${i*3.75})" d="M0 -210v${i%4?5:12}"/>`)}
  </g>`
 const wake=ribbon(27,t=>`M0 ${316+t*147}C174 ${550-t*261} 131 ${113+211*t} 384 ${245-t*123}`)+
  ribbon(11,t=>`M0 ${415-t*108}C85 ${235-t*44} 213 ${406-t*77} 347 ${282-t*99}`)
 const marks=`<g stroke="#7aa9ca" stroke-width="1.1" fill="none">
  <path stroke-dasharray="3 6" d="M535 66V396H425M106 171V66H535"/>
  <path d="M526 66h18m-9-9v18M526 396h18m-9-9v18M97 66h18m-9-9v18"/>
  <circle cx="535" cy="66" r="17"/>
 </g>`
 const plane=`<g stroke-linejoin="round" stroke="#b5dcfb" stroke-width="1.6">
  <path d="M254 241L268 364 535 66Z" fill="#2f648e"/>
  <path d="M254 241L268 364 535 66Z" fill="${url('hatch')}"/>
  <path d="M268 364L328 273 535 66Z" fill="#12365a"/>
  <path d="M106 171L535 66 254 241Z" fill="#bedff6"/>
  <path d="M106 171L535 66 254 241Z" fill="${url('hatch')}" opacity=".6"/>
  <path d="M110 172L535 66 132 182Z" fill="#ecf7ff" stroke="none"/>
  <path d="M153 181L407 116M169 189L361 136M190 195L285 167" stroke="#729ec0" stroke-width="3"/>
  <path d="M268 364L290 267 535 66Z" fill="#659ac7"/>
  <path d="M290 267L535 66 425 396Z" fill="#e7f4ff"/>
  <path d="M410 382L535 66 425 396Z" fill="#acceeb" stroke="none"/>
  <path d="M290 267L535 66 311 287Z" fill="#c3def5" stroke="none"/>
  <use href="#slate" fill="#246299" stroke="none" transform="matrix(.143 .127 -.084 .118 355 228)"/>
 </g>`
 return background+wake+marks+plane
}

// Blog covers use the same four illustrations at card and article sizes.
const coverArt={portfolio,signal,handoff,flight}
document.querySelectorAll('[data-cover]').forEach((svg,i)=>{
 engraving(svg,'cover-'+i,coverArt[svg.dataset.cover])
})
