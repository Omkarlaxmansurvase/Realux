const Listing = require("../models/listing")
const WrapAsync = require("../utils/WrapAsync.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({accessToken:mapToken});

module.exports.index=async(req,res)=>{
   const  allListings = await Listing.find({});
   res.render("../views/listings/index.ejs",{allListings});
}

module.exports.renderNewForm = (req,res)=>{
    console.log(req.user)
    
    res.render("listings/new.ejs");
}

module.exports.showListing = async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id)
  .populate("owner")
  .populate({
    path: "reviews",
    populate: { path: "author" }
  });
    if(!listing){
        req.flash("error","listing you seareched doesnot exist");
        res.redirect("/listings");
    }
    console.log(listing)
    res.render("listings/show.ejs",{listing})
}

module.exports.newPost = async (req,res,next)=>{
  let response = await  geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1,
})
  .send();
  
  let url = req.file.path;
    let filename = req.file.filename;
    
    const newlisting = new Listing(req.body.listing);
    newlisting.owner = req.user._id;
    newlisting.image={url,filename}
    newlisting.geometry = response.body.features[0].geometry;
   let savedListing= await newlisting.save();
   console.log(savedListing)
    req.flash("success","New Listing Created!");
    res.redirect("/listings");
}

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  if(!listing){
    req.flash("error","listing you requested for doesnot exist");
    res.redirect("/listings")
  }
  let originalImgUrl = listing.image.url;
  originalImgUrl=originalImgUrl.replace("/upload","/upload/h_300,w_250");
  res.render("listings/edit.ejs", { listing,originalImgUrl });
}

module.exports.updateListing = WrapAsync(async (req,res)=>{
    let {id}= req.params;
    let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing},{new:true});  
    
    if( typeof req.file !=="undefined"){  
      
      let url = req.file.path;
      let filename = req.file.filename;
      listing.image ={url,filename};
      await listing.save(); 
    }
    req.flash("success","listing is updated")
    res.redirect(`/listings/${id}`);
})

module.exports.deleteListing = WrapAsync(async (req,res)=>{
    
    let {id}=req.params;
    let deleteListing=await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    req.flash("success"," Listing Deleted!");
    res.redirect("/listings");
})