const http=require('node:http'), fs=require('node:fs'), os=require('node:os'), path=require('node:path');
const port=Number(process.env.PORT || 4871);
function lan(){
 const nets=os.networkInterfaces(), addrs=['en0','en1',...Object.keys(nets)].flatMap(n=>nets[n]||[]);
 return addrs.find(a=>a.family==='IPv4' && !a.internal && /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address))?.address;
}
const types={'.html':'text/html','.js':'application/javascript','.svg':'image/svg+xml','.css':'text/css','.woff2':'font/woff2','.txt':'text/plain'};
http.createServer(async (req,res)=>{
 const u=new URL(req.url,'http://localhost'), fail=()=>{res.writeHead(404);res.end()};
 if(!['GET','HEAD'].includes(req.method)) return fail();
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 if(u.pathname==='/lan'){
   let addr=lan();res.setHeader('Content-Type','application/json');return res.end(JSON.stringify({url:addr?'http://'+addr+':'+port+'/':null}));
 }
 const name=u.pathname==='/'?'/index.html':u.pathname;
 if(!/^\/(fonts\/)?[\w-]+\.[a-z0-9]+$/.test(name)||!types[path.extname(name)])return fail();
 fs.readFile(path.join(__dirname,'docs',name),(err,data)=>{if(err)return fail();res.setHeader('Content-Type',types[path.extname(name)]);res.end(data)});
}).listen(port,'0.0.0.0',()=>console.log('http://localhost:'+port+'  http://'+lan()+':'+port));
