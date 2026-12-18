// Shared by the loopback preview and the Worker handler. Only the preview
// server supplies the test keys. The production path always requires email.
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
const text=(value,max)=>typeof value==='string'&&value.length<=max?value.trim():''
const line=(v,max)=>text(v,max).replace(/[\r\n]+/g,' ')

export async function contact(request,env,preview=false){
 const url=new URL(request.url)
 const local=['127.0.0.1','localhost'].includes(url.hostname)
 if(preview&&!local)return json({error:'Preview unavailable.'},403)
 const keys=env.TURNSTILE_SITE_KEY&&env.TURNSTILE_SECRET_KEY
 if(!keys||(!preview&&(!env.EMAIL||!env.CONTACT_FROM||!env.CONTACT_TO||env.TURNSTILE_SECRET_KEY.includes('0000000000000000')))){
  return json({error:'Contact form is not configured.'},503)
 }
 if(request.method==='GET')return json({sitekey:env.TURNSTILE_SITE_KEY,preview})
 if(request.method!=='POST')return json({error:'Method not allowed.'},405)
 const origin=request.headers.get('origin')
 if(origin&&origin!==url.origin)return json({error:'Please submit from this site.'},403)
 if(!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Expected JSON.'},415)
 if(Number(request.headers.get('content-length'))>20000)return json({error:'Request too large.'},413)
 const d=await request.json().catch(()=>null)
 if(!d)return json({error:'Invalid request.'},400)
 const name=line(d.name,100),company=line(d.company,150),role=line(d.role,64)
 const workflow=text(d.workflow,2000),email=text(d.email,200),token=text(d.token,2048)
 if(!name||!company||!workflow||!['Private equity firm','Portfolio company','Another business'].includes(role)||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||/[\r\n,;<>]/.test(email)){
  return json({error:'Please check your answers.'},400)
 }
 if(!token||(preview&&token!=='XXXX.DUMMY.TOKEN.XXXX'))return json({error:'Verification required.'},403)
 let verdict
 try{
  const response=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
   method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:token}),signal:AbortSignal.timeout(9000)
  })
  if(!response.ok)throw new Error()
  verdict=await response.json()
 }catch{return json({error:'Verification unavailable. Please retry.'},503)}
 if(!verdict.success||(!preview&&(verdict.action!=='conversation'||verdict.hostname!==url.hostname))){
  return json({error:'Verification failed. Please retry.'},403)
 }
 if(preview)return json({ok:true,preview:true})
 try{
  await env.EMAIL.send({
   from:{name:'Bold Slate',email:env.CONTACT_FROM},to:env.CONTACT_TO,replyTo:email,
   subject:'Bold Slate inquiry from '+company,
   text:[name,email,company,role,line(d.topic,100),line(d.sector,100),'',workflow].filter(x=>x!==undefined).join('\n')
  })
 }catch{return json({error:'Delivery failed. Please email contact@boldslate.com.'},502)}
 return json({ok:true})
}
export default {
 fetch(request,env){
  if(new URL(request.url).pathname==='/api/contact')return contact(request,env)
  return env.ASSETS.fetch(request)
 }
}
