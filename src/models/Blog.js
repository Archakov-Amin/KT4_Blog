import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Укажите название блога"],
        trim: true
    },
    content: {
        type: String,
        required: [true, "Укажите наполнение блога"],
        trim: true
    },
    images: {
        type: [String],
        default: []
    },
    tags: {
        type: [String],
        default: []
    },

    author: {
        type: Object,
        ref: "User",
        required: true
    }
});

export default mongoose.model("Blog", blogSchema);