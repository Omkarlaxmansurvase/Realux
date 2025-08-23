const express = require("express");
const router = express.Router();
const WrapAsync = require("../utils/WrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema} = require("../schema.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");
const listingController = require("../Controllers/listing.js")

const multer  = require('multer')
const {storage} = require("../CloudConfig.js")
const upload = multer({ storage }) // used when handling with  the files

//Router.route(used to handle routes with same paths)  (CONTAINS INDEX ROUTE AND CREATE ROUTE)
router.route("/")
.get(WrapAsync(listingController.index))
.post(isLoggedIn,validateListing,upload.single('listing[image][url]'),WrapAsync(listingController.newPost));



//new route is added before show route coz when it is added after the show route it consider /new as id 
router.get("/new",isLoggedIn,listingController.renderNewForm);


//(CONTAINS SHOW,UPDATE AND DELETE ROUTE)
router.route("/:id")
.get(WrapAsync(listingController.showListing))
.put(isLoggedIn,isOwner,upload.single('listing[image][url]'),validateListing,listingController.updateListing )
.delete(isLoggedIn,isOwner,listingController.deleteListing);


router.get("/:id/edit",isLoggedIn,isOwner,WrapAsync(listingController.renderEditForm))

module.exports = router;