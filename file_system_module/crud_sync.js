const fs = require("fs")

fs.writeFileSync("notes.txt" , "my name is anthony gunjawish")

data = fs.readFileSync("notes.txt")

console.log(`read data: ${data}`)

fs.appendFileSync("notes.txt" , "ECE-2A")

fs.renameSync("notes.txt")
