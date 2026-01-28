const Listing= require("../models/listing.js");
 
const Review= require("../models/review.js");
exports.createReview =  async (req,res,next)=>{
    let listing= await Listing.findById(req.params.id);
    let newReview=  new Review(req.body.review);
    newReview.author= req.user._id;
    listing.reviews.push(newReview._id);
    await newReview.save();
    await listing.save();
    res.redirect(`/listings/${listing._id}`);

};

// destroy review by convenction 
exports.destroyReview= async(req,res)=>{
    let {id,reviewId}= req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId }});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","you have deleted the review");
    res.redirect(`/listings/${id}`);

}