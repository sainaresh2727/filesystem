const fs = require("fs")

// CREATE FILE
fs.writeFile("demo.txt", "Hello Node JS", (err) => {
    if (err) throw err
    console.log("File Created")

    // READ FILE
    fs.readFile("demo.txt", "utf8", (err, data) => {
        if (err) throw err
        console.log("File Content:", data)

        // UPDATE FILE
        fs.appendFile("demo.txt", "\nWelcome to Node JS", (err) => {
            if (err) throw err
            console.log("File Updated")

            // DELETE FILE
            fs.unlink("demo.txt", (err) => {
                if (err) throw err
                console.log("File Deleted")
            })
        })
    })
})

const fs = require("fs")

// CREATE FILE
fs.writeFileSync("demo.txt", "Hello Node JS")
console.log("File Created")

// READ FILE
let data = fs.readFileSync("demo.txt", "utf8")
console.log("File Content:", data)

// UPDATE FILE
fs.appendFileSync("demo.txt", "\nWelcome to Node JS")
console.log("File Updated")

// DELETE FILE
fs.unlinkSync("demo.txt")
console.log("File Deleted")

// CREATE FOLDER
fs.mkdirSync("newfolder")
console.log("Folder Created")

// READ FOLDER
let files = fs.readdirSync("./")
console.log("Folder Files:", files)

// DELETE FOLDER
fs.rmdirSync("newfolder")
console.log("Folder Deleted")