const express= require("express");
const router= express.Router();
 
const wrapAsync= require("../utils/wrapasync.js");
const ExpressError= require("../utils/expresserror.js");
 
const Listing = require("../models/listing");
const {isLoggedIn, isOwner, validateListing}= require("../middelware.js");
const multer= require("multer");
const {storage}= require("../cloudconfig.js");
const upload= multer({storage});


const listingController= require("../controllers/listings.js");
// const { findById } = require("../models/review.js");

// validate function 

// "/" ROUTES
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(upload.single("listing[image]"),isLoggedIn,       wrapAsync(listingController.createListing));
    



//new route
router.get("/new",isLoggedIn,listingController.renderNewForm);



// "/id "routes
router.route("/:id")
    .get(  wrapAsync(listingController.showListing))
    .put( validateListing,
    isLoggedIn,isOwner, 
    wrapAsync(listingController.updateListing))
    .delete(  isLoggedIn,wrapAsync(listingController.destroyListing));


//edit route
router.get("/:id/edit",upload.single("listing[image]"),isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm));

//display al details route or display route
//INDEX route
//router.get("/", wrapAsync(listingController.index));



//create : new and create route 
//show route 


 


//create route 
//router.post("/",validateListing,isLoggedIn, wrapAsync(listingController.createListing));




//show route based on id / specific data view 
//READ OPERATION





// Edit route 



//update route 



//DELETE ROUTE  




module.exports= router;