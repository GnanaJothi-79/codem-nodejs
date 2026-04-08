const fs=require('fs');
const readStream=fs.createReadStream('source.txt');
const writeStream=fs.createWriteStream('destination.txt');
console.log("Piping started...");
console.log("Data flowing from source.txt to destination.txt");
readStream.pipe(writeStream);
writeStream.on('finish',()=>{
    console.log("Pipe complete — destination.txt written successfully");
});
readStream.on('error',(err)=>{
    console.error("Error reading file:",err.message);
});
writeStream.on('error',(err)=>{
    console.error("Error writing file:",err.message);
});