import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";

import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "movie_show",
        format: "webp"
    }
});

const uploads = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

export default uploads;

