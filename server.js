
const express=require("express");
const app=express();
const file=require("./modules/fileHandler");

app.set("view engine","ejs");
app.use(express.static("public"));
app.use(express.urlencoded({extended:true}));

app.get("/",async(req,res)=>{
 const employees=await file.read();
 let totalSalary=employees.reduce((s,e)=>s+e.salary,0);
 let totalTax=totalSalary*0.12;
 let net=totalSalary-totalTax;
 res.render("index",{employees,totalSalary,totalTax,net});
});

app.post("/add",async(req,res)=>{
 const {name,department,salary}=req.body;
 const employees=await file.read();
 employees.push({id:Date.now(),name,department,salary:Number(salary)});
 await file.write(employees);
 res.redirect("/");
});

app.get("/delete/:id",async(req,res)=>{
 let employees=await file.read();
 employees=employees.filter(e=>e.id!=req.params.id);
 await file.write(employees);
 res.redirect("/");
});

app.get("/edit/:id",async(req,res)=>{
 const employees=await file.read();
 const emp=employees.find(e=>e.id==req.params.id);
 res.render("edit",{emp});
});

app.post("/edit/:id",async(req,res)=>{
 const {name,department,salary}=req.body;
 let employees=await file.read();
 employees=employees.map(e=>{
   if(e.id==req.params.id){
     return {id:e.id,name,department,salary:Number(salary)};
   }
   return e;
 });
 await file.write(employees);
 res.redirect("/");
});

app.listen(3000,()=>console.log("http://localhost:3000"));
