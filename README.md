# Movie Cloudinary Project

A complete Node.js application for managing movies with image uploads to Cloudinary.

## Features
- Movie CRUD operations
- Image upload to Cloudinary
- MongoDB database
- Express.js server
- Error handling middleware
- CORS enabled

## Project Structure
```
movie-cloudinary/
├── .env
├── .gitignore
├── app.js
├── package.json
├── config/
│   ├── cloudinary.js
│   └── db.js
├── controller/
│   └── movieController.js
├── middleware/
│   ├── HttpError.js
│   └── upload.js
├── model/
│   └── movieModel.js
└── router/
    └── movieRouter.js
```

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with the following variables:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/movie-cloudinary
   CLOUD_NAME=your_cloud_name
   CLOUD_API_KEY=your_api_key
   CLOUD_API_SECRET=your_api_secret
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Add Movie
- **POST** `/api/movies/add`
- **Content-Type**: `multipart/form-data`
- **Body**:
  - `title` (string, required)
  - `description` (string, optional)
  - `image` (file, required)

### Get All Movies
- **GET** `/api/movies/all`

## Technologies Used
- Node.js
- Express.js
- MongoDB with Mongoose
- Cloudinary for image storage
- Multer for file uploads
- CORS for cross-origin requests
- Dotenv for environment variables

## License
ISC</content>
<parameter name="filePath">c:\Users\Admin\Desktop\krushnal bhatti\NODE-JS\movie-cloudinary\README.md