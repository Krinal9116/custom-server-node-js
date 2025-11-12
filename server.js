const http=require('http');
const port=8000;
const fs=require('fs');

const serverHandler=(req,res)=>{
    let fileName="";
    switch(req.url){
        case"/":
        fileName="./home.html";
        break;

        case"/about":
        fileName="./about.html";
        break;

        case"/service":
        fileName="./service.html";
        break;

        default:
        fileName="./404-error.html";
        break;


    }
    fs.readFile(fileName,(err,result)=>{
    if(!err){
        res.end(result)
    }
    // res.end(result);
})
}


const server=http.createServer(serverHandler);
server.listen(port,(err)=>{
    if(err){
       
         console.log("server not running");
    }
 console.log(`server running on http://localhost:8000/`);
    
})