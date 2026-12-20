const fs = require("fs")
fs.writeFile("notes.txt" , "jai dada parshuram" , (err)=>{
    if(err){
        console.log(err);
        return
    }
    
    console.log("data successfully written in the file notes.txt")
})

fs.readFile("notes.txt" , "utf-8" , (err , data)=>{
    if(err){
        console.log(err)
        return
    }
    console.log(data);
})

const updateData = "HELLO ECE-2A" ;
fs.appendFile("notes.txt" , updateData , (err)=>{
    if (err){
    console.log(err);
    return;
}
    
console.log ("file updates successfully")
}) 


fs.rm("notes.txt" , (err)=>{
    if(err){console.log(err)}
}) h
