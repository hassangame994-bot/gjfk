const mongoose = require("mongoose");
const schema = mongoose.Schema();
const chat = mongoose.model("chats",{
    id:String,
    messages:[String],
});
module.exports = chat