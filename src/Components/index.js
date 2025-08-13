
import express from 'express';
const app=express();
const port = 3000;

app.get("/heal", function(req,res,next){
    console.log("hi from req1")
    next();

},function(req,res){
    console.log("hi from req2");
    res.send("hello this is a the greatest enterprenuer")
})
app.listen(port);