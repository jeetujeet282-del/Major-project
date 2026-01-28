if(process.env.NODE_ENV !="production"){
    require("dotenv").config();
}

// console.log(process.env.SECRET);
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
const express= require("express");
const app= express();
const mongoose= require("mongoose");
 const path= require("path");
const ejsMate= require("ejs-mate");
const ExpressError= require("./utils/expresserror.js")
 
 
const methodOverride = require('method-override');
const session= require("express-session");
const {MongoStore}= require("connect-mongo");
const flash= require('connect-flash');
const passport= require("passport");
const LocalStrategy= require("passport-local");
const User= require("./models/user.js");
 

const listingRouter= require("./routes/listing.js");
const reviewRouter= require("./routes/review.js");
const userRouter= require("./routes/user.js");
const wrapAsync = require("./utils/wrapasync.js");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));


app.use(methodOverride('_method'));
app.engine("ejs",ejsMate);
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname,"public")));
 

const dbUrl= process.env.ATLASDB_URL;

main().then((res)=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});
async function main() {
    await mongoose.connect(dbUrl);
    
}


const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET
    },
    touchAfter: 24 * 3600
});


store.on("error",(err)=>{
    console.log("ERROR in MONGO SESSION STORE",err);
})
// setting up session 
const sessionOptions= {
    store,
    secret:process.env.SECRETgit,
    resave: false,
    saveUninitialized: true,
    cookie:{
        expires: Date.now()+7*24*60*60*1000,
        maxAge: 7*24*60*60*1000,
        httpOnly: true, // to prevent cross scripting attacks
    }

};




// jus to test
// app.get("/",(req,res)=>{
//     res.send("hi i'm root");
// });




app.use(session(sessionOptions));
app.use(flash());
// should be written before routes definations 

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



//flash 
app.use((req,res,next)=>{
    res.locals.success= req.flash("success");
    res.locals.updated= req.flash("updated");
    res.locals.deleted= req.flash("deleted");
    res.locals.error= req.flash("error");
    res.locals.edit= req.flash("editError");
    res.locals.currUser= req.user;
    next();
});


// app.get("/demouser",   async (req,res)=>{
//     let fakeUser= new User({
//         email:"jitendder@yahoo.com",
//         username:"deltad_student",
//     });

//     let registeredUser=  await User.register(fakeUser,"helloworld");
//     console.log(registeredUser);
//     res.send(registeredUser);
// });



app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);
 
  

// in case different request
app.use((req,res,next)=>{
    next ( new ExpressError(404, "PAGE NOT FOUND!"));
});

//error handling middleware
app.use((err,req,res,next)=>{
    let {status=500 , message="something went wrong"}= err;
    res.render("error",{message})
    //res.status(status).send(message);
});



























app.listen(8080,()=>{
    console.log("Server is listening at 8080");
});