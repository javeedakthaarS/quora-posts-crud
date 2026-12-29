const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const { v4:uuidv4 }=require('uuid');
const methodoverride=require("method-override");

app.use(express.urlencoded({extended:true}));
app.use(methodoverride("_method"));

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
let posts=[
    {
        id:uuidv4(),
        username:"apnacollege",
        content:"i love coding",
    },
    {
        id:uuidv4(),
        username:"javeed Akthaar",
        content:"no work is imp to achive success",
    },
    {
        id:uuidv4(),
        username:"rahulkumar",
        content:"i got selected for my 1st internship",
    },
    {
        id:uuidv4(),
        username:"akash",
        content:"i got good cgpa and no backlogs",
    },
]

app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
})

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
})

app.post("/posts",(req,res)=>{
    let{username,content}=req.body;
    let id=uuidv4();
    posts.push({id,username,content});
    console.log(req.body)
    res.redirect("/posts");
})

app.get("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=> id==p.id);
    console.log(post);
    res.render("show.ejs",{post});
})

app.patch("/posts/:id",(req,res)=>{
    let {id}=req.params;
    let newcontent=req.body.content;
     let post=posts.find((p)=> id==p.id);
     post.content=newcontent;
     console.log(post);
      res.redirect("/posts");
    
})

app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p)=> id==p.id);
      console.log(post);
    res.render("edit.ejs",{post}) 
   

})

app.delete("/posts/:id",(req,res)=>{
     let {id}=req.params;
    posts=posts.filter((p)=> id!=p.id);
    console.log(posts);
    res.redirect("/posts");
    

})

app.listen(port,()=>{
    console.log("listening to port :8080");
})