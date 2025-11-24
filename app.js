if(process.env.NODE_ENV != "production"){
    require('dotenv').config();
}



console.log(process.env.SECRET);

const express = require("express");
const mongoose = require("mongoose");
const app=express();
const Listing=require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const WrapAsync = require("./utils/WrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("./schema.js");
const Review = require("./models/review.js");   

const session  = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash")
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

// const MONGO_URL="mongodb://127.0.0.1:27017/Realux";
const dbUrl = process.env.ATLASDB_URL;



main().then((res)=>{
    console.log("connected to databse");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(dbUrl);

  
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));  // this are parser which understand the data which is going to be stored into the DB
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/Public")));

const store = MongoStore.create({
    mongoUrl : dbUrl,
    crypto:{
        secret : process.env.SECRET,
    },
    touchAfter: 24*3600,       // time period in seconds
});                             // aur ye store session ko mongodb me store krta hai

store.on("error",()=>{
    console.log("session store error",err);
})

const sessionOptions = {
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie :{
        expires:Date.now() + 7 *24 * 60 * 60 *1000,
        maxAge:7 *24 * 60 * 60 *1000,
        httpOnly:true,
    },
};


// app.get("/",(req,res)=>{
//     res.send("root");
// });

app.get('/', (req, res) => {
  res.redirect('/listings');
});


app.use(session(sessionOptions));   
app.use(flash())

app.use(passport.initialize())
app.use(passport.session())
passport.use(new LocalStrategy(User.authenticate()))

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

// app.get("/demouser",async(req,res)=>{
//     let fakeUser = new User({
//         email:"abc@gmail.com",
//         username:"omkar",
//     });
//     let registeredUser = await User.register(fakeUser,"helloworld");
//     res.send(registeredUser);
// })

app.use("/listings",listingsRouter)
app.use("/listings/:id/reviews",reviewsRouter)
app.use("/",userRouter);

app.use((req, res, next) => {
    res.locals.currUser = req.user || null;
    next();
});


app.all(/.*/,(req,res,next)=>{
    next(new ExpressError(404,"page not found"));
})


app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).render("error.ejs",{message})
    
    // res.status(statusCode).render("error", { message, statusCode });
});






app.listen(3000,()=>{
    console.log("connected to server");
});