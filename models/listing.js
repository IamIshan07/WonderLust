const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listiningSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            default: "https://unsplash.com/photos/vegetable-garden-with-plastic-tunnel-cover-uTyUHO7gLPA",
            set: (v) => v === "" ? "YOUR_DEFAULT_URL" : v,
        },
    },
    price: Number,
    location: String,
    country: String
});

const Listing = mongoose.model("Listing", listiningSchema);
module.exports = Listing;