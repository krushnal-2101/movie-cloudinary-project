import express from "express";
import uploads from "../middleware/upload.js";
import { createMovie, getAllMovies } from "../controller/movieController.js";

const router = express.Router();

router.post("/add", uploads.single("image"), createMovie);
router.get("/all", getAllMovies);

export default router;