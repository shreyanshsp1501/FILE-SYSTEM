const fs = require("fs")
fs.stat("notes.txt" , (err , stats) =>{
        if(err){
            console.log(err);
            return
        }
        
        console.log("information about [notes.txt]" , stats)
        console.log("size of the file [notes.txt]", stats.size , "bytes")
        console.log("creation time of the file[notes.txt]" , stats.birthtime.toISOString().split("T"))

})


fs.stat("./myfolder1", (err, stats)=>{
    if(err){
        console.log(err);
        return
    }
    console.log(stats.size);
})
