import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
        },
        image: {
            type: String,
        },
        cloudinary_id: {
            type: String,
        }
    },
    { timestamps: true }
);

export default mongoose.model("Movie", movieSchema);