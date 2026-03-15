let fs=require('fs')


if(!fs.existsSync('./newfolder',)){

fs.mkdir('./newfolder',(err)=>{
   if(err){
    console.log(err);
    
   }
    console.log("File Created");
    
})
}
else{
    console.log("File Already Exists");
    
}
