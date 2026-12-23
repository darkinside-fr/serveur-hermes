require('http').createServer((q,s)=>{s.writeHead(200,{'Content-Type':'text/plain'});s.end('ok')}).listen(process.env.PORT||3000)
