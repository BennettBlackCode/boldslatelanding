import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {contact} from './contact.mjs'

// Public testing credentials from developers.cloudflare.com/turnstile/troubleshooting/testing/
const test={TURNSTILE_SITE_KEY:'1x00000000000000000000AA',TURNSTILE_SECRET_KEY:'1x0000000000000000000000000000000AA'}
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',png:'image/png',svg:'image/svg+xml',jpg:'image/jpeg',ttf:'font/ttf',woff2:'font/woff2'}
createServer(async(req,res)=>{
 try{
  const base='http://'+req.headers.host
  if(!['http://localhost:8744','http://127.0.0.1:8744'].includes(base)){res.writeHead(403).end();return}
  const url=new URL(req.url,base)
  if(url.pathname==='/api/contact'){
   const chunks=[]
   let length=0
   for await(const part of req){
    length+=part.length
    if(length>20000){res.writeHead(413).end();return}
    chunks.push(part)
   }
   const request=new Request(url,{method:req.method,headers:req.headers,body:length?Buffer.concat(chunks):undefined})
   const reply=await contact(request,test,true)
   res.writeHead(reply.status,Object.fromEntries(reply.headers));res.end(await reply.text());return
  }
  if(/^\/(?:about|careers|privacy|terms|(?:blog|industries)(?:\/[a-z0-9-]+)?)$/.test(url.pathname)){
   res.writeHead(308,{Location:url.pathname+'/'+url.search}).end();return
  }
  const file=url.pathname.slice(1)+(url.pathname.endsWith('/')?'index.html':'')
  if(!/^(?:[a-z0-9-]+\/){0,2}index\.html$/.test(file)&&
     !/^(?:(?:style|pages)\.css|(?:art|conversation|page|covers)\.js|assets\/[a-zA-Z0-9.-]+\.(png|jpg|svg|ttf|woff2))$/.test(file)){
   res.writeHead(404).end();return
  }
  const body=await readFile(new URL(file,import.meta.url))
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store'})
  res.end(body)
 }catch(error){res.writeHead(error.code==='ENOENT'?404:500).end()}
}).listen(8744,'127.0.0.1',()=>console.log('Bold Slate preview on http://127.0.0.1:8744/'))
