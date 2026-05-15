const mongoose =require("mongoose");
const Schema =mongoose.Schema;
const Review=require("./review.js");

const listingSchema = new Schema({
    title: {
        type:String,
        required:true
    },
    description:String,
     image:{
        filename:String,
        url:  String,
          
    },

    price: {
    type: Number,
    required: true,
    min: [0, "Price must be a positive number"],
    validate: {
        validator: Number.isFinite,
        message: "Price must be a valid number"
    }
},
    location:String,
    country:String,
 owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },

    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"Review",
        },
    ], 
    geometry: {
  type: {
    type: String,
    enum: ["Point"],
    required: true
  },
  coordinates: {
    type: [Number], // [lng, lat]
    required: true
  }
}
});
listingSchema.post("findOneAndDelete" ,async (listing) =>{
    if(listing){
        await Review.deleteMany({_id:{$in: listing.reviews}});
    }
});

const Listing=mongoose.model("Listing", listingSchema);
module.exports =Listing;