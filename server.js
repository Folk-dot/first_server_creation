const {createServer}=require('node:http');
const fs=require('node:fs');

const host='localhost';
const port=8080;

const server=createServer((req,res)=>{
    const path=req.url==='/'?'./index.html':`.${req.url}.html`;
    fs.readFile(`${path}`,'utf-8',(err,data)=>{
        if(err){
            fs.readFile('./404.html','utf-8',(err,notfoundData)=>{
                if(err){
                    res.statusCode=500;
                    res.setHeader('Content-Type','text/plain');
                    res.end('Not Found');
                    return
                }
                res.statusCode=404;
                res.setHeader('Content-Type','text/html');
                res.end(notfoundData);
            })
            return
        }
        res.statusCode=200;
        res.setHeader('Content-Type','text/html');
        res.end(data)
    })
})

server.listen(port,host,()=>{
    console.log(`Server running at http://${host}:${port}`);
})