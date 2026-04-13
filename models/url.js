
const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    shortId: {
        type: String,
        required: true,
        unique: true
    },
    redirectURL: {
        type: String,
        required: true,
        set: (value) => {
            // Auto-add https:// if missing
            if (!value.startsWith("http://") && !value.startsWith("https://")) {
              return "https://" + value;
            }
            return value;
        }
    },
    visitHistory: [ { timestamp: { type: Number }} ],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
    },
  }, 
  {timestamps: true}
);

const URL = mongoose.model("url", urlSchema);

module.exports = URL;
