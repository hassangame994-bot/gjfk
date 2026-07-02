const mongoose = require("mongoose");
const schema = new mongoose.Schema();
const sign = mongoose.model("signs",{
    name:String,
    email:String,
    messages:[String],
    users:[String]
});
module.exports = sign