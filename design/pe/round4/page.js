const $=selector=>document.querySelector(selector)
const icon=name=>`<svg aria-hidden="true"><use href="#${name}"/></svg>`
const launchIcon=$('header .action .launch').outerHTML
const capabilities=[
 ['Sales & proposals','Turn discovery calls into draft proposals, update the CRM and follow up with qualified leads.',[
  'Match new leads to existing accounts and route them to the right rep.',
  'Draft a scope of work from the call transcript and your pricing rules.',
  'Flag unanswered proposals and prepare the next follow-up for approval.']],
 ['Client onboarding','Use signed contracts to set up projects, assign owners and request missing materials.',[
  'Pull deliverables and deadlines from the final agreement.',
  'Create the project, assign tasks and prepare a client welcome email.',
  'Check incoming files against the kickoff list and follow up on gaps.']],
 ['Marketing & reporting','Bring campaign data together, catch unusual changes and draft client-ready reports.',[
  'Assemble channel metrics and compare them with the previous period.',
  'Flag unexpected spending or conversion changes for the account lead.',
  'Prepare a first draft of the results and recommendations for each client.']],
 ['Customer support','Sort incoming requests, find the right account history and draft replies for review.',[
  'Group repeat tickets and route urgent issues to a specialist.',
  'Summarize the customer’s history before an agent picks up the thread.',
  'Draft a reply using approved policies and link back to the source.']],
 ['Finance & billing','Match invoices to orders, flag discrepancies and follow up on overdue payments.',[
  'Extract invoice details and compare them with purchase orders.',
  'Send exceptions to the controller with the relevant documents attached.',
  'Prepare account-specific reminders after checking for payments and disputes.']],
 ['Custom systems & more','Connect your tools to automate scheduling, recruiting and reporting across the portfolio.',[
  'Combine sales, billing and support data from each company into one board report and flag missing figures.',
  'Match service requests to available crews by location, skills and schedule.',
  'Compare interview notes with the hiring criteria and flag unanswered questions for the recruiter.']]
]
if($('#cards'))$('#cards').innerHTML=capabilities.map(([name,description],i)=>`<button class="card" aria-haspopup="dialog" aria-label="Explore ${name}">${art[i]}<span class="label">${name}${icon('plus')}</span><span class="copy">${description}</span></button>`).join('')
const detail=$('#detail')
document.querySelectorAll('.card').forEach((card,i)=>card.onclick=()=>{
 const [title,,examples]=capabilities[i]
 $('.detail-copy').innerHTML=`<h2 id="detail-title">${title}<span>.</span></h2><p>Examples of what we can build</p><ul>${examples.map(t=>`<li>${icon('check')}${t}</li>`).join('')}</ul><button class="action" data-start data-topic="${title}">Start a conversation${launchIcon}</button>`
 detail.showModal()
})
const sectors=[
 ['Marketing agencies','M3 12v-2l13-6v14L3 12Zm3 1 2 7h4l-2-6M19 8l3-2m-3 5h3m-3 3 3 2','Keep ad spend on budget.','Check spend against each client’s budget every morning. Show the account lead which campaigns are on track to overspend or leave money unused.'],
 ['Software companies','m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18','Catch renewals at risk.','Bring usage changes, open tickets and contract dates into one briefing so account managers can prioritize renewals and follow up early.'],
 ['Professional services','M2 9h20L12 3 2 9ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20','Keep client files moving.','Read the intake email, check the attachments against the engagement checklist and draft a request for anything the client still owes the team.'],
 ['Home services','M3 11 12 3l9 8v10h-6v-7H9v7H3Z','Follow up on open estimates.','Match unscheduled quotes to recent calls, check the service area and prepare a follow-up for the dispatcher before a lead goes cold.'],
 ['Healthcare services','M8 3h8v5h5v8h-5v5H8v-5H3V8h5Z','Simplify the front desk.','Compare staffing schedules with appointment volume and flag gaps for the practice manager. Start with scheduling data that leaves out patient details.'],
 ['And more','M3 12h.1m8.9 0h.1m8.9 0h.1M3 11a1 1 0 1 0 .1 0m8.9 0a1 1 0 1 0 .1 0m8.9 0a1 1 0 1 0 .1 0','Start with the work itself.','Look for a task that grows with every customer. If someone spends hours moving information between systems, checking documents or chasing approvals, we can map it with you.']
]
const sectorPaths=['marketing-agencies','software','professional-services','home-services','healthcare-services']
if($('#sectors'))$('#sectors').innerHTML=sectors.map(([name,path])=>`<button aria-controls="example"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>${name}${icon('arrow')}</button>`).join('')
const choices=[...document.querySelectorAll('#sectors button')]
function selectSector(i){
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const [name,,heading,desc]=sectors[i]
 $('#example').innerHTML=`<div class="sector-paper">${district(i)}<div class="story"><h3>${heading}</h3><p>${desc}</p><button class="action" data-start data-sector="${name==='And more'?'':name}">Start a conversation${launchIcon}</button>
  <a class="page-link" href="/industries/${sectorPaths[i]?sectorPaths[i]+'/':''}">${sectorPaths[i]?'Explore this industry':'All industries'}${icon('arrow')}</a></div></div>`
}
choices.forEach((b,i)=>b.onclick=()=>selectSector(i))
if(choices.length)selectSector(0)
const menu=$('#menu')
const nav=$('#nav')
const mobileNav=matchMedia('(max-width:920px)')
const industries=$('.industry-nav')
const industryToggle=$('#industry-toggle')
const industryLinks=$('#industry-links')
const destinations=[...industryLinks.querySelectorAll('a')]
let industryMode='',hoverTimer

function showIndustries(mode=''){
 clearTimeout(hoverTimer)
 industryMode=mode
 industryLinks.hidden=!mode
 industryToggle.setAttribute('aria-expanded',!!mode)
}

function toggleNav(open){
 if(!open)showIndustries()
 menu.setAttribute('aria-expanded',open)
 nav.classList.toggle('visible',open)
}
mobileNav.addEventListener('change',()=>{
 if(mobileNav.matches!==nav.classList.contains('visible'))toggleNav(false)
})
industries.addEventListener('pointerenter',e=>{
 if(mobileNav.matches||e.pointerType!=='mouse')return
 clearTimeout(hoverTimer)
 if(!industryMode)hoverTimer=setTimeout(()=>showIndustries('hover'),70)
})
industries.addEventListener('pointerleave',e=>{
 if(mobileNav.matches||e.pointerType!=='mouse')return
 clearTimeout(hoverTimer)
 if(industryMode&&industryMode!=='keys')hoverTimer=setTimeout(()=>showIndustries(),240)
})
industryToggle.addEventListener('click',e=>{
 // A click following a hover keeps the choices available.
 if(!industryMode||industryMode==='hover')showIndustries(e.detail?'press':'keys')
 else showIndustries()
})
industries.addEventListener('keydown',e=>{
 const index=destinations.indexOf(e.target)
 if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
 if(index<0&&!['ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 showIndustries('keys')
 const last=destinations.length-1
 const columns=getComputedStyle($('.industry-options')).gridTemplateColumns.split(' ').length
 let next=index
 if(e.key==='Home')next=0
 if(e.key==='End')next=last
 if(e.key==='ArrowRight')next=index+1
 if(e.key==='ArrowLeft')next=index-1
 if(e.key==='ArrowDown')next=index<0?0:Math.min(index+columns,last)
 if(e.key==='ArrowUp')next=index<0?last:index===last?last-1:index-columns
 if(next<0||next>last)industryToggle.focus()
 else destinations[next].focus()
})
document.addEventListener('focusin',e=>{
 if(industryLinks.contains(e.target)&&e.target.matches(':focus-visible')){
  clearTimeout(hoverTimer)
  industryMode='keys'
 }else if(!industries.contains(e.target))showIndustries()
 if(!nav.contains(e.target)&&e.target!==menu&&nav.classList.contains('visible'))toggleNav(false)
})
// Close the menus when the header scrolls out of view.
new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting)toggleNav(false)
}).observe($('header'))
document.addEventListener('click',event=>{
 if(menu.contains(event.target)){
  const open=menu.getAttribute('aria-expanded')==='false'
  toggleNav(open)
  if(open&&event.detail===0)nav.querySelector('a').focus()
 }else if(!industryToggle.contains(event.target))toggleNav(false)
 if(event.target.closest('.dismiss'))event.target.closest('dialog').close()
 const cta=event.target.closest('[data-start]')
 if(cta){
  const square=cta.querySelector('.launch').getBoundingClientRect()
  if(detail.open)detail.close()
  startConversation(cta.dataset.topic,cta.dataset.sector||document.body.dataset.industry,square)
 }
})
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return
 if(industryMode){
  showIndustries()
  industryToggle.focus({preventScroll:true})
 }else if(nav.classList.contains('visible')){
  toggleNav(false)
  menu.focus()
 }
})
detail.addEventListener('click',e=>{
 if(e.target===detail){
  const r=detail.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)detail.close()
 }
})

// The reading column stays visible on larger screens and folds away on mobile.
const contents=document.querySelector('.contents details')
if(contents){
 const narrow=matchMedia('(max-width:850px)')
 const headings=[...document.querySelectorAll('.prose h2[id]')]
 const links=[...contents.querySelectorAll('li a')]
 const fit=()=>contents.open=!narrow.matches
 fit()
 narrow.addEventListener('change',fit)
 const syncHeading=()=>{
  const i=headings.findLastIndex(h=>h.getBoundingClientRect().top<=110)
  links.forEach((link,n)=>{
   if(i===n)link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
  })
 }
 addEventListener('scroll',syncHeading,{passive:true})
 syncHeading()
}
