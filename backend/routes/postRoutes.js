const express = require("express");
const multer = require("multer");
const path = require("path");
const postController = require("../controllers/postController");

const router = express.Router();

// ✅ Setup multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads")); // ✅ absolute path
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});


const upload = multer({ storage });

// ✅ Routes
router.post("/", upload.single("image"), postController.createPost);
router.get("/", postController.getAllPosts);
router.get("/:id", postController.getPost);
router.put("/like/:id", postController.likePost);
router.post("/comment/:id", postController.addComment);
router.delete("/comment/:postId/:commentId", postController.deleteComment);
router.delete("/:id", postController.deletePost);

module.exports = router;
