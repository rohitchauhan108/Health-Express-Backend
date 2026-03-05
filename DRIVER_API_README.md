# Driver Application Backend API

Complete backend API for the Health Express Ambulette driver application system with file upload and email attachment support.

## Features

✅ **Multipart Form Data Handling** - Accepts JSON form data and file uploads  
✅ **File Upload with Multer** - Memory storage (no disk persistence)  
✅ **Email with Attachments** - Uses Nodemailer to send formatted HTML emails with PDF/image attachments  
✅ **File Validation** - Validates file types (PDF, JPG, JPEG, PNG) and size (max 5MB)  
✅ **CORS Support** - Configured for frontend access  
✅ **Clean Architecture** - Well-organized routes, controllers, and middleware  
✅ **Production-Ready** - Proper error handling and security measures

## Project Structure

```
src/
├── config/
│   ├── db.js
│   └── nodemailer.js          # Email transporter configuration
├── controllers/
│   └── driverApplication.controller.js  # Main business logic
├── middlewares/
│   └── multer.middleware.js    # File upload middleware
├── models/
├── routes/
│   └── driver.routes.js        # Driver application endpoints
└── utils/

index.js                         # Express server entry point
.env                            # Environment variables
.env.example                    # Example environment variables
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

# SMTP Configuration (Email Server)
SMTP_HOST=smtp.gmail.com        # Your email provider's SMTP host
SMTP_PORT=587                   # SMTP port (587 for TLS, 465 for SSL)
SMTP_USER=your-email@gmail.com  # Your email address
SMTP_PASS=your-app-password     # Your email app password (NOT regular password)

# Company Email Address (where applications will be sent)
COMPANY_EMAIL=company@healthexpressambulette.com
```

### 3. Gmail Configuration (Recommended)

If using Gmail:

1. Enable 2-Factor Authentication on your Google Account
2. Generate an **App Password**:
   - Go to [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
   - Select "Mail" and "Windows Computer" (or your device type)
   - Copy the generated 16-character password
   - Use this password in `SMTP_PASS` (not your regular Gmail password)
3. Use these settings:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-16-character-app-password
   ```

## Running the Server

```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### POST `/api/driver-application`

Submits a driver application with form data and file attachments.

**Request:**
- **Method:** POST
- **Content-Type:** multipart/form-data
- **Body:**
  - All form fields as form data
  - `driverLicense` (file) - Required, max 5MB
  - `ssnCard` (file) - Required, max 5MB
  - `physical19A` (file) - Required, max 5MB

**Accepted File Formats:**
- PDF: `application/pdf`
- JPG: `image/jpeg`, `image/jpg`
- PNG: `image/png`

**Response:**

Success (HTTP 200):
```json
{
  "success": true,
  "message": "Driver application submitted successfully. Files have been received."
}
```

Error (HTTP 400/500):
```json
{
  "success": false,
  "message": "Error description here"
}
```

**Example cURL Request:**

```bash
curl -X POST http://localhost:5000/api/driver-application \
  -F "fullName=John Doe" \
  -F "phoneNumber=555-123-4567" \
  -F "email=john@example.com" \
  -F "driverLicense=@/path/to/license.pdf" \
  -F "ssnCard=@/path/to/ssn.jpg" \
  -F "physical19A=@/path/to/physical.pdf"
```

## Frontend Integration

The frontend React form (`DriverForm.jsx`) automatically:

1. Collects all driver application data
2. Handles file uploads with validation
3. Sends all data to the backend via `multipart/form-data`
4. Displays success/error messages

**Environment Variable in Frontend (.env.local):**

```env
VITE_API_URL=http://localhost:5000
```

## Email Template

The backend generates a beautifully formatted HTML email containing:

- **All driver information** organized by section
- **Employment history** with previous employer details
- **References** and emergency contact information
- **19-A compliance** documentation details
- **Attached files:** Driver License, SSN Card, Physical 19-A

The email is sent to the `COMPANY_EMAIL` address with all three document files as attachments.

## File Handling

- **Storage:** Files are stored in memory (RAM) only
- **No Disk Persistence:** Files are deleted after email is sent
- **Security:** Only allowed file types are accepted
- **Size Limit:** 5MB maximum per file
- **Memory Safe:** Suitable for production use without disk space concerns

## Error Handling

The API validates and handles:

- ✅ Missing required files
- ✅ Invalid file types
- ✅ File size exceed limits
- ✅ Missing form data
- ✅ Email sending failures
- ✅ SMTP configuration errors

## Security Features

- ✅ File type validation (whitelist approach)
- ✅ File size limits
- ✅ CORS protection
- ✅ Environment variable secrets
- ✅ No file persistence (prevents security vulnerabilities)
- ✅ Error messages don't expose sensitive data

## Troubleshooting

### "Email configuration missing" Error
- Ensure all SMTP_* variables are set in `.env`
- Restart the server after updating `.env`

### "Failed to submit application" Error
- Check SMTP credentials
- Verify email server is accessible
- For Gmail, ensure App Password is used (not regular password)

### File Upload Fails
- Verify file type is in allowed list (PDF, JPG, JPEG, PNG)
- Check file size is under 5MB
- Ensure multipart/form-data headers are set

### CORS Issues
- Check `FRONTEND_URL` in `.env` matches your frontend URL
- For development, this should be `http://localhost:5173`

## Performance

- **Memory Safe:** Files stored in RAM (deleted after use)
- **Non-Blocking:** Async email sending
- **Scalable:** Ready for production deployment
- **Efficient:** No disk I/O operations

## Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `SMTP_HOST` | Email server host | `smtp.gmail.com` |
| `SMTP_PORT` | Email server port | `587` |
| `SMTP_USER` | Email account username | `your-email@gmail.com` |
| `SMTP_PASS` | Email account password/app-password | `your-16-char-password` |
| `COMPANY_EMAIL` | Destination email address | `company@example.com` |

## License

ISC

## Support

For issues or questions, please refer to the project documentation or contact the development team.
