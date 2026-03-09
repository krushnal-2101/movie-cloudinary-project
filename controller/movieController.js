import HttpError from "../middleware/HttpError.js";
import movieModel from "../model/movieModel.js";

const createMovie = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        if (!req.file) {
            return next(new HttpError("Image is required", 400));
        }
        const image = req.file.path;
        const cloudinary_id = req.file.filename;

        const movie = new movieModel({
            title,
            description,
            image,
            cloudinary_id
        });

        await movie.save();
        res.status(201).json({ message: "Movie created successfully", movie });
    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};

const getAllMovies = async (req, res, next) => {
    try {
        const movies = await movieModel.find();
        res.json(movies);
    } catch (error) {
        next(new HttpError(error.message, 500));
    }
};

export { createMovie, getAllMovies };   