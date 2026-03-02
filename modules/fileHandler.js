
const fs=require("fs").promises;
const path=require("path");
const filePath=path.join(__dirname,"..","employees.json");

async function read(){
 try{
  const d=await fs.readFile(filePath,"utf-8");
  return JSON.parse(d||"[]");
 }catch(e){return [];}
}

async function write(data){
 await fs.writeFile(filePath,JSON.stringify(data,null,2));
}

module.exports={read,write};


