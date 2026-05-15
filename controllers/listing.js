const Listing=require("../models/listing");
const axios = require("axios");


module.exports.index=async(req,res)=>{
    const allListing =await Listing.find({});
    res.render("listings/index.ejs",{allListing});
};

module.exports.renderNewForm=(req,res)=>{
  
    res.render("listings/new.ejs");
};

module.exports.createListing=async(req,res)=>{
   let url =req.file.path;
   let filename=req.file.filename;
    const newListing=new Listing(req.body.listing);
    newListing.owner=req.user._id;
    newListing.image={url,filename};
    const location=req.body.listing.location;
    const geoResponse = await axios.get(
  "https://nominatim.openstreetmap.org/search",
  {
    params: {
      q: location,
      format: "json",
      limit: 1
    },
    headers: {
      "User-Agent": "airbnb-clone-sahil/1.0 (sahilansari.dev@gmail.com)",
      "Accept-Language": "en"
    }
  }
);
    const data=geoResponse.data[0];
    if(!data){
        req.flash("error","Invalid Location");
        return res.redirect("/listings/new");
    }
    const lat=parseFloat(data.lat);
    const lng=parseFloat(data.lon);
    newListing.geometry = {
  type: "Point",
  coordinates: [lng, lat] 
};
    await newListing.save();
    req.flash("success","New Listing Created!");
   
    res.redirect("/listings");
};

module.exports.renderEditForm=async(req,res)=>{
    let {id} =req.params;
    const listing =await Listing.findById(id);
     if(!listing){
        req.flash("error","Listing you requested for does not exist!");
       return res.redirect("/listings");
    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs",{listing,originalImageUrl});
};

module.exports.showListing=async(req,res)=>{
    let {id} =req.params;
    const listing =await Listing.findById(id).populate({path:"reviews",populate:{path:"author",},}).populate("owner");
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
       return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
};

module.exports.updateListing=async (req,res)=>{
   let {id}=req.params;
  
 let listing= await  Listing.findByIdAndUpdate(id,{...req.body.listing});
 if(typeof req.file !=="undefined"){
  let url =req.file.path;
   let filename=req.file.filename;
   listing.image={url,filename};
   await listing.save();
}
  req.flash("success","Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing=async (req,res)=>{
   
    let {id}=req.params;
  await  Listing.findByIdAndDelete(id);
  req.flash("success","Listing Deleted!");
  res.redirect(`/listings`);
};


