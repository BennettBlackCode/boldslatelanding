{
const panel=$('#conversation')
const form=$('#contact')
const step=$('#step')
const next=$('#advance')
const nextLabel=$('#advance-label')
const back=$('#back')
const error=$('#error')
const captcha=$('#captcha')
const emailHint='You can also email contact@boldslate.com.'
const questions=[
 {key:'role',title:'Where do you work?',options:['Private equity firm','Portfolio company','Another business']},
 {key:'company',title:'What’s the name of your firm or company?',hint:'Tell us which organization you’re with.',type:'text',auto:'organization',max:150,example:'Company name'},
 {key:'workflow',title:'What would you like to automate?',hint:'A short description is enough. Please leave out confidential information and personal data.',type:'textarea',max:2000,example:'Every month our team spends days…'},
 {key:'name',title:'What’s your name?',hint:'Who should we follow up with?',type:'text',auto:'name',max:100,example:'Your name'},
 {key:'email',title:'Where should we reply?',hint:'We’ll follow up by email with a few questions about the work.',type:'email',auto:'email',max:200,example:'you@company.com'}
]
let answers={},index=0,token='',widget=null,pending=false,done=false,scriptPromise,session=0
function save(){
 const field=$('#answer')
 if(field&&questions[index])answers[questions[index].key]=field.value.trim()
}
function removeWidget(){
 session++
 if(widget!==null)window.turnstile?.remove(widget)
 widget=null;token='';captcha.replaceChildren()
}
function loadWidget(){
 if(window.turnstile)return Promise.resolve()
 if(!scriptPromise)scriptPromise=new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
  script.async=true
  script.onload=()=>window.turnstile ? resolve() : reject(new Error("Widget unavailable"))
  script.onerror=()=>{script.remove();scriptPromise=null;reject(new Error('Widget unavailable'))}
  document.head.append(script)
 })
 return scriptPromise
}
const endpoint='/api/contact'
function retry(message){
 removeWidget()
 next.disabled=true
 error.textContent=message+' '
 const button=document.createElement('button')
 button.type='button';button.className='text-link';button.textContent='Try verification again'
 button.onclick=verify
 error.append(button)
}
async function verify(){
 removeWidget()
 const active=session
 error.textContent=''
 next.disabled=true
 captcha.textContent='Loading verification…'
 if(location.protocol==='file:'){
  captcha.textContent='Open the local preview to try Cloudflare verification. '+emailHint
  return
 }
 try{
  const res=await fetch(endpoint,{cache:'no-store',signal:AbortSignal.timeout(12000)})
  if(!res.ok)throw new Error()
  const config=await res.json()
  await Promise.race([loadWidget(),new Promise((_,reject)=>setTimeout(reject,15000))])
  if(active!==session)return
  captcha.innerHTML='<div></div>'+(config.preview?'<small>Local preview · No email will be sent.</small>':'')
  nextLabel.textContent=config.preview?'Test submission':'Send inquiry'
  widget=window.turnstile.render(captcha.firstChild,{
   sitekey:config.sitekey,action:'conversation',theme:'light',
   size:captcha.clientWidth<305?'compact':'normal',
   callback:value=>{
    if(active!==session)return
    token=value;next.disabled=pending;error.textContent=''
   },
   'expired-callback':()=>{if(active===session){token='';next.disabled=true;window.turnstile.reset(widget)}},
   'error-callback':()=>{if(active===session)retry('Verification failed.');return true},
   'timeout-callback':()=>{if(active===session)retry('Verification timed out.')}
  })
 }catch{if(active===session)retry('Couldn’t load verification. '+emailHint)}
}
function display(){
 removeWidget()
 const item=questions[index],last=index===questions.length-1
 const value=answers[item.key]||''
 error.textContent=''
 step.innerHTML=`<div><span class="num">0${index+1} / 0${questions.length}</span><h2 id="question" tabindex="-1">${item.title}</h2>${item.hint?`<p id="help">${item.hint}</p>`:''}</div>`
 const content=step.firstElementChild
 if(item.options){
  content.insertAdjacentHTML('beforeend',`<div class="options" role="group" aria-labelledby="question">${item.options.map((o,i)=>`<button type="button" class="option" aria-pressed="${o===value}"><b>${'ABC'[i]}</b>${o}${icon('check')}</button>`).join('')}</div>`)
  content.querySelectorAll('.option').forEach((button,i)=>button.onclick=()=>{
   answers[item.key]=item.options[i]
   index++;display()
  })
 }else{
  const field=document.createElement(item.type==='textarea'?'textarea':'input')
  field.id='answer';field.required=true;field.name=item.key
  field.setAttribute('aria-labelledby','question')
  field.setAttribute('aria-describedby','help error')
  field.maxLength=item.max;field.placeholder=item.example
  if(item.type!=='textarea'){field.type=item.type;field.autocomplete=item.auto}
  if(item.key==='workflow'&&(answers.topic||answers.sector)){
   const context=document.createElement('span')
   context.className='num';context.textContent=answers.topic||answers.sector;content.append(context)
  }
  field.value=value;content.append(field)
  field.oninput=()=>{if(!last||token)error.textContent='';field.removeAttribute('aria-invalid')}
 }
 $('.progress i').style.width=(index+1)/questions.length*100+'%'
 back.hidden=index===0;back.disabled=false;next.hidden=!!item.options
 nextLabel.textContent=last?'Send inquiry':'Continue'
 next.disabled=last
 if(last)verify()
 ;($('#answer')||$('.option[aria-pressed=true]')||$('.option')).focus({preventScroll:true})
 panel.scrollTop=0
}
function complete(preview){
 removeWidget()
 done=true
 step.innerHTML=`<div><span class="num">BOLD SLATE</span><h2 id="question" tabindex="-1">${preview?'Preview complete.':'Thanks for reaching out.'}</h2><p>${preview?'Turnstile passed the server check. No email was sent or inquiry saved.':'We received your inquiry and will follow up by email.'}</p></div>`
 error.textContent='';back.hidden=true;nextLabel.textContent='Back to Bold Slate';next.disabled=false
 $('#question').focus()
}
back.onclick=()=>{if(!pending&&index>0){save();index--;display()}}
panel.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||pending||done)return
 if(index===0&&/^[abc]$/i.test(e.key)){
  e.preventDefault();document.querySelectorAll('.option')['abc'.indexOf(e.key.toLowerCase())].click()
 }
})
panel.addEventListener('cancel',event=>{if(pending)event.preventDefault()})
panel.addEventListener('close',()=>{save();removeWidget();if(done){answers={};index=0}})
form.onsubmit=async e=>{
 e.preventDefault()
 if(pending)return
 if(done){panel.close();return}
 const field=$('#answer')
 if(!field)return
 save()
 if(!field.value.trim()||!field.validity.valid||(field.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email))){
  error.textContent=field.type==='email'?'Enter a valid email address.':'Please enter an answer to continue.'
  field.setAttribute('aria-invalid','true');field.focus();return
 }
 if(index<questions.length-1){index++;display();return}
 if(!token){error.textContent='Please complete verification first.';return}
 pending=true;next.disabled=back.disabled=field.disabled=panel.querySelector('.dismiss').disabled=true
 nextLabel.textContent='Checking…'
 try{
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...answers,token}),signal:AbortSignal.timeout(18000)})
  const data=await response.json()
  if(!response.ok||!data.ok){retry(data.error||'Please try again.');return}
  complete(data.preview)
 }catch{
  retry('Couldn’t confirm your submission. '+emailHint)
 }finally{
  pending=false;back.disabled=field.disabled=panel.querySelector('.dismiss').disabled=false
  if(!done)nextLabel.textContent='Send inquiry'
 }
}
window.startConversation=(topic,sector,square)=>{
 // Expand the arrow tile into the form without delaying keyboard focus.
 const edges=[square.top,innerWidth-square.right,innerHeight-square.bottom,square.left]
 panel.style.setProperty('--launch-from',edges.map(edge=>Math.round(edge)+'px').join(' '))
 answers.topic=topic||''
 answers.sector=sector||''
 done=false
 panel.showModal()
 display()
}
}
