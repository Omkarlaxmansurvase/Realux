const express = require("express");
const app = express();
const session = require("express-session");

const sessionOptions={
    secret:"mysecretsession",saveUninitialized:true,resave:false
}


app.use(session(sessionOptions));

app.get("/register",(req,res)=>{
    let {name="anonymous"} = req.query;
    req.session.name=name;
    console.log(req.session.name);
    res.send(name);
});

app.get("/hello",(req,res)=>{
    res.send(`hello,${req.session.name}`)
})





// app.get("/test",(req,res)=>{
//     console.log("test sucessfull");
//     res.send("test done")
// })


// app.get("/reqcount",(req,res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count=1;
//     }
//     res.send(`you sent request ${req.session.count} times`);
// })

app.listen(5000,()=>{
    console.log("listening to port 5000");
});

