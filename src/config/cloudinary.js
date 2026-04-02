import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const CLOUDINARY_ROOT_FOLDER = "Health Express";

/**
 * Uploads a file buffer to Cloudinary into a specific subfolder within "Health Express".
 * @param {Buffer} buffer - The file buffer to upload.
 * @param {string} subfolder - The name of the subfolder (e.g., "driver-licenses").
 * @returns {Promise<string>} The secure URL of the uploaded file.
 */
export const uploadToCloudinary = (buffer, subfolder = "uncategorized") => {
  return new Promise((resolve, reject) => {
    const fullPath = `${CLOUDINARY_ROOT_FOLDER}/${subfolder}`;
    console.log(`☁️ Uploading to Cloudinary folder: ${fullPath}`);

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: fullPath,
        resource_type: "auto",
      },
      (error, result) => {
        if (error) {
          console.error(`❌ Cloudinary Upload Error in folder ${fullPath}:`, error);
          reject(error);
        } else {
          console.log(`✅ Successfully uploaded to ${result.secure_url}`);
          resolve(result.secure_url);
        }
      }
    );

    uploadStream.end(buffer);
  });
};

export default cloudinary;
