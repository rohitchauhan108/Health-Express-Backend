import multer from "multer";

// Use memory storage - files are stored in memory as buffers
const storage = multer.memoryStorage();

// File filter - only allow PDF and specific image types
const fileFilter = (req, file, cb) => {
  const allowedMimes = [
    "application/pdf",
    "image/jpeg",
    "image/jpg",
    "image/png",
  ];

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Only PDF, JPG, JPEG, and PNG files are allowed"
      ),
      false
    );
  }
};

// Create multer instance for driver application uploads
const uploadDriverFiles = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max per file
  },
});

export default uploadDriverFiles;
