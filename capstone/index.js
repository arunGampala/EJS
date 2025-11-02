import express from "express";
import bodyparser from "body-parser";
const app = express();
const port = 3000;
app.use(express.static("public"));
app.use(bodyparser.urlencoded({extended:true}));
app.get("/",(req,res) =>
{
    res.render("index.ejs");
});
app.get("/salsa",(req,res)=>
{
    res.render("salsa.ejs");
});
app.get("/newpost",(req,res)=>
{
    res.render("newpost.ejs");
});
var postnm;
app.post("/postcreate",(req,res)=>
{
    console.log("hello posted");
    let nameis = req.body.name;
    let postis = req.body.blog;
    postnm = postis;
    res.render("index.ejs",{post:postis,name:nameis});
});
app.get("/createdone",(req,res) => {

    res.render("created.ejs",{postname:postnm});
});
app.listen(port,()=>
{
    console.log("listening on port 3000");
});
