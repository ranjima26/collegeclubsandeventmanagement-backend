const mongoose = require("mongoose");

const clubSchema = new mongoose.Schema(
  {
    clubName: { type: String, required: true },
    description: { type: String, required: true },
    clubImage: { type: String, required: true },

    members :[{
      name : {type:String, required:true},
      role : {type:String, required:true}
      

    }]
  },
  
 { timestamps: true }

);

module.exports = mongoose.model("Club", clubSchema);