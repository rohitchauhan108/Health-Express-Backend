import express from "express";
import uploadDriverFiles from "../middlewares/multer.middleware.js";
import { submitDriverApplication } from "../controllers/driverApplication.controller.js";
import { parseJsonFields } from "../middlewares/parseJsonFields.js";

const router = express.Router();

/**
 * POST /api/driver-application
 * 
 * Accepts multipart/form-data with:
 * - Form fields (JSON data)
 * - driverLicense (file)
 * - ssnCard (file)
 * - physical19A (file)
 */
router.post(
  "/driver-application",
  uploadDriverFiles.fields([
    { name: "driverLicense", maxCount: 1 },
    { name: "ssnCard", maxCount: 1 },
    { name: "physical19A", maxCount: 1 },
  ]),
  parseJsonFields,
  submitDriverApplication
);

export default router;
