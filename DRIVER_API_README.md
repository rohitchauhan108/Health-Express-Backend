# Driver Application Backend API

Complete backend API for the Health Express Ambulette driver application system with Cloudinary file upload and Resend email support.

## Features

✅ **Instant Success Response** - Returns success immediately after receiving data, processing files and emails in the background for a faster user experience.
✅ **Cloudinary Integration** - Automatically uploads driver license, SSN card, and physical 19-A to Cloudinary.
✅ **Resend Email Service** - Sends beautifully formatted HTML emails with Cloudinary file links (no large attachments).
✅ **Multipart Form Data Handling** - Accepts JSON form data and file uploads.
✅ **File Validation** - Validates file types (PDF, JPG, JPEG, PNG) and size (max 5MB).
✅ **Clean Architecture** - Well-organized routes, controllers, and middleware.

## Project Structure

```
src/
├── config/
│   ├── cloudinary.js          # Cloudinary configuration & upload utility
├── controllers/
│   ├── driverApplication.controller.js  # Driver application logic
│   └── contact.controller.js            # Contact/Service form logic
├── middlewares/
│   ├── multer.middleware.js    # File upload middleware
│   └── parseJsonFields.js      # JSON parsing for multipart form fields
├── routes/
│   ├── driver.routes.js        # Driver application endpoints
│   └── contact.routes.js       # Contact & Service form endpoints
index.js                         # Express server entry point
.env                            # Environment variables
```

## Installation

### 1. Install Dependencies

```bash
cd "Health Express Backend"
npm install
```

### 2. Configure Environment Variables

Update the `.env` file with your configuration:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Resend Configuration
RESEND_API_KEY=re_your_api_key
RESEND_FROM_EMAIL=noreply@yourdomain.com
RESEND_DOMAIN=yourdomain.com

# Company Email Address (where applications will be sent)
COMPANY_EMAIL=company@healthexpressambulette.com
```

## Running the Server

```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### POST `/api/driver-application`

Submits a driver application with form data and file uploads.

**Behavior:** Returns success immediately; uploads files to Cloudinary and sends email in the background.

**Request:**
- **Method:** POST
- **Content-Type:** multipart/form-data
- **Body:**
  - `driverLicense` (file) - Required
  - `ssnCard` (file) - Required
  - `physical19A` (file) - Required
  - Other form fields as form data

### POST `/api/contact`

Submits a contact or service request.

**Behavior:** Returns success immediately; sends email in the background.

**Request:**
- **Method:** POST
- **Content-Type:** application/json
- **Body:** `{ name, email, phone, location, date, time, message, formType }`

## Frontend Integration

The frontend forms automatically:
1. Send data to the backend.
2. Receive an immediate "Success" response.
3. Redirect or show a success message without waiting for file uploads or email delivery.

**Environment Variable in Frontend (.env.local):**
```env
VITE_API_URL=http://localhost:5000
```
