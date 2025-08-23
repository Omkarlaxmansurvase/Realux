const express = require("express");
const router = express.Router({mergeParams:true});
const WrapAsync = require("../utils/WrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
// const {reviewSchema} = require("../schema.js");
const Review = require("../models/review.js");   
const Listing=require("../models/listing.js");
const{isLoggedIn,validateReview} = require("../middleware.js")
const reviewController = require("../Controllers/review.js")


// // Delete Review Route
// router.delete("/:reviewId", WrapAsync(async (req, res) => {
//     let { id, reviewId } = req.params;

//     // Remove review reference from the listing
//     await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

//     // Delete the review itself
//     await Review.findByIdAndDelete(reviewId);

//     req.flash("success", "Review Deleted!");
//     res.redirect(`/listings/${id}`);
// }));




router.post("/",isLoggedIn,validateReview,WrapAsync(reviewController.newReview))

module.exports = router;