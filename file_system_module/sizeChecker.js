const fs = require("fs")

function sizeChecker(filename){
    const limit = 2
    const stats = fs.statSync(filename)

    if(stats.size > limit){
        console.log(`file should be less than ${limit}`);
    }
        
    else{
        console.log("file has been submitted");
    }
    
}
sizeChecker("notes.txt")
