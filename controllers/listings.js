const Listing = require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});



exports.index= async (req,res)=>{
    const allListing= await Listing.find();
    res.render("listing/index",{allListing});
};



exports.renderNewForm= (req,res)=>{
   
    res.render("listing/new");
};



exports.createListing= async(req,res,next)=>{

    let response= await  geocodingClient.forwardGeocode({
    query: req.body.listing.location,
    limit: 1
    }).send();
    console.log();
    // res.send("done");

  
    let url= req.file.path;
    
    let filename=req.file.filename;
    // console.log(url,"......",filename);
    let listing = new Listing(req.body.listing);
    listing.owner= req.user._id;
    listing.image={url,filename};
    listing.geometry= response.body.features[0].geometry

    let savedListing=await listing.save();
    console.log(savedListing);

    req.flash("success", "New Listing Created");
    res.redirect("/listings");
} ;



exports.showListing= async (req,res,next)=>{
    let {id}= req.params;
    const listing =  await Listing.findById(`${id}`).populate({path:"reviews",populate:{path: "author"},}).populate("owner");
     console.log(listing);

    if(!listing){
        req.flash("error","Listing does not exist!");
         return res.redirect("/listings");
    }
    res.render("listing/show",{listing});
} ;


exports.renderEditForm=async(req,res,next)=>{
    let {id}= req.params;
    const listing =  await Listing.findById(`${id}`);
    if(!listing){
        req.flash("editError","listing you want to edit doesn't exist")
       return res.redirect("/listings")
    }
    let originalImageUrl=listing.image.url;
       originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250");
    res.render("listing/edit",{listing,originalImageUrl});
};


exports.updateListing=async(req,res,next)=>{
    let {id}= req.params;
    let listing= await Listing.findByIdAndUpdate(id,{...req.body.listing});

    if(typeof req.file!== "undefined"){
    let url= req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};

    await listing.save();
    }
    req.flash("updated","you have updated the list");
    res.redirect(`/listings/${id}`);
};


exports.destroyListing= async (req,res,next)=>{
    let {id}= req.params;
    await   Listing.findByIdAndDelete(`${id}`);
    req.flash("deleted", "you have deleted the list")
    res.redirect("/listings");
};