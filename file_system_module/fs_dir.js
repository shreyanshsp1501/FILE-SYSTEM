const fs = require (`fs`)
fs.mkdir("./myfolder1/myfolder2/myfolder3" , {recursive: true} ,(err)=>{
    if (err){
        console.log(err);
        return
    }
    
    console.log("directory created successfully");
    fs.writeFile("hello.txt", "the" , (err)=>{
        if (err){
            console.log(err);
            return
        }
        
         console.log("file created successfully");
    })
    
    fs.readdir("./myfolder" , (err , files)=>{
        if(err){
            console.log(err);
            return
        }
        
        console.log("directory content" , files);
    })
    
})
