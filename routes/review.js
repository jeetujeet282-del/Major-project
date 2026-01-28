const express= require("express");
const router= express.Router({mergeParams: true});
const Review= require("../models/review.js");
const wrapAsync= require("../utils/wrapasync.js");
const ExpressError= require("../utils/expresserror.js");

 
const Listing = require("../models/listing");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middelware.js");
const reviewController= require("../controllers/reviews.js");






router.post("/",isLoggedIn ,validateReview,wrapAsync(reviewController.createReview));

// delete route for review

router.delete("/:reviewId",isLoggedIn,isReviewAuthor  , wrapAsync(reviewController.destroyReview));

module.exports= router