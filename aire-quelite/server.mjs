import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'

const tipos={html:'text/html',css:'text/css',js:'text/javascript'}
const server=createServer(({url,method},res)=>{
  if(method!=='GET'||!/^\/(sal|lima)\.(html|css|js)$/.test(url))return res.writeHead(404).end()
  let data
  try {data=readFileSync('dist'+url)}
  catch {return res.writeHead(404).end()}
  res.writeHead(200,{'Content-Type':tipos[url.split('.')[1]]+'; charset=utf-8','X-Content-Type-Options':'nosniff'})
  res.end(data)
})
server.listen(Number(process.env.WEB_TEST_PORT??8080),'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/'
  if(process.send)process.send({url})
  else console.log(url+'lima.html',url+'sal.html')
})
