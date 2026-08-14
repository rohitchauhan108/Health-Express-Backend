import { Resend } from "resend";
import { uploadToCloudinary } from "../config/cloudinary.js";

// Format form data to HTML email template
const formatFormDataToHTML = (formData) => {
  const {
    fullName,
    phoneNumber,
    address,
    city,
    state,
    zipCode,
    email,
    dob,
    ssn,
    licenseNumber,
    licenseState,
    licenseExpiry,
    cdlClass,
    endorsement,
    vehicleTypes,
    yearsExperience,
    certifications,
    accident1Date,
    accident1Description,
    accident2Date,
    accident2Description,
    highSchoolDiploma,
    certificationsTraining,
    defensiveDriving,
    defensiveDrivingDate,
    backgroundCheckConsent,
    drivingRecord,
    drugTestConsent,
    medicalReport,
    annualReview,
    felonyConviction,
    felonyExplanation,
    physicalExamDate,
    visionTestDate,
    article19ACertification,
    preServiceTraining,
    roadTestDate,
    availability,
    workWeekends,
    specialSkills,
    emergencyContact,
    employmentHistory,
    references,
    submitted_at,
    fileUrls, // Added for Cloudinary links
  } = formData;

  const formatValue = (val) => (val ? String(val) : "N/A");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #374151; background: #f3f4f6; }
        .container { max-width: 900px; margin: 0 auto; background: white; }
        
        /* Header Styles */
        .header { 
          background: linear-gradient(135deg, #1E40AF 0%, #1E40AF 100%); 
          color: white; 
          padding: 40px 20px; 
          text-align: center;
          border-bottom: 5px solid #6B21A8;
        }
        .header h1 { font-size: 28px; font-weight: 700; margin-bottom: 8px; }
        .header p { font-size: 14px; opacity: 0.9; }
        .submission-badge { 
          display: inline-block; 
          background: rgba(255, 255, 255, 0.2); 
          padding: 6px 12px; 
          border-radius: 20px; 
          font-size: 12px; 
          margin-top: 10px;
        }
        
        /* Main Content */
        .content { padding: 30px 20px; }
        
        /* Documents section */
        .documents-section {
          background: linear-gradient(135deg, #f0f9ff 0%, #f8fafc 100%);
          border-left: 4px solid #1E40AF;
          border-radius: 6px;
          padding: 20px;
          margin-bottom: 25px;
        }
        .documents-section h3 { color: #1E40AF; font-size: 16px; margin-bottom: 12px; font-weight: 600; }
        .documents-section ul { list-style: none; }
        .documents-section li { 
          margin-bottom: 8px; 
          padding: 8px 0;
          border-bottom: 1px solid #e5e7eb;
        }
        .documents-section li:last-child { border-bottom: none; }
        
        /* Section Styles */
        .section { 
          margin-bottom: 25px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          overflow: hidden;
        }
        .section-header {
          background: linear-gradient(135deg, #1E40AF 0%, #1e3a8a 100%);
          color: white;
          padding: 15px 20px;
          border-bottom: 3px solid #6B21A8;
        }
        .section-header h3 { 
          margin: 0;
          font-size: 16px; 
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .section-number {
          background: rgba(255, 255, 255, 0.2);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 700;
        }
        
        .section-content { padding: 20px; }
        
        /* Field Styles */
        .field-group { 
          display: grid; 
          grid-template-columns: 1fr 1fr; 
          gap: 20px; 
          margin-bottom: 15px;
        }
        .field { margin-bottom: 0; }
        .label { 
          font-weight: 600; 
          color: #374151; 
          margin-bottom: 6px; 
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #6B21A8;
        }
        .value { 
          color: #4b5563; 
          font-size: 14px; 
          padding: 10px; 
          background: #f9fafb; 
          border-radius: 4px; 
          border-left: 3px solid #1E40AF;
        }
        .full-width { grid-column: 1 / -1; }
        
        /* Subsection Styles */
        .subsection { 
          background: #f9fafb; 
          padding: 15px; 
          margin: 15px 0; 
          border-radius: 6px; 
          border-left: 4px solid #6B21A8;
        }
        .subsection-title { 
          font-weight: 600; 
          color: #1E40AF; 
          margin-bottom: 12px; 
          font-size: 14px;
        }
        .field-row { 
          display: grid; 
          grid-template-columns: 1fr 1fr 1fr; 
          gap: 15px; 
          margin-bottom: 15px;
        }
        .field-row:last-child { margin-bottom: 0; }
        
        /* Footer Styles */
        .footer { 
          text-align: center; 
          padding: 25px 20px;
          border-top: 2px solid #e5e7eb; 
          color: #6b7280; 
          font-size: 12px;
          background: #f9fafb;
        }
        .footer p { margin: 5px 0; }
        
        /* Link Styles */
        .document-link { 
          color: #1E40AF; 
          text-decoration: none; 
          font-weight: 600;
          display: inline-block;
          padding: 8px 12px;
          background: #eff6ff;
          border-radius: 4px;
          border-left: 3px solid #1E40AF;
          transition: all 0.3s ease;
        }
        .document-link:hover { 
          background: #dbeafe;
          color: #6B21A8;
        }
        
        /* Responsive */
        @media (max-width: 600px) {
          .field-group { grid-template-columns: 1fr; }
          .field-row { grid-template-columns: 1fr; }
          .header h1 { font-size: 22px; }
          .content { padding: 20px 15px; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Driver Application Received</h1>
          <p>Health Express Ambulette</p>
          <div class="submission-badge">📋 Submitted on ${formatValue(submitted_at)}</div>
        </div>
        
        <div class="content">

        <!-- 0. UPLOADED DOCUMENTS -->
        <div class="documents-section">
          <h3>📄 Uploaded Documents</h3>
          <ul>
            ${fileUrls?.driverLicense ? `<li><a href="${fileUrls.driverLicense}" class="document-link" target="_blank">🪪 View Driver's License</a></li>` : ''}
            ${fileUrls?.ssnCard ? `<li><a href="${fileUrls.ssnCard}" class="document-link" target="_blank">🆔 View SSN Card</a></li>` : ''}
            ${fileUrls?.physical19A ? `<li><a href="${fileUrls.physical19A}" class="document-link" target="_blank">📋 View Physical 19-A</a></li>` : ''}
          </ul>
        </div>

        <!-- 1. PERSONAL INFORMATION -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">1</span>Personal Information</h3>
          </div>
          <div class="section-content">
          <div class="field-group">
            <div class="field">
              <div class="label">Full Name</div>
              <div class="value">${formatValue(fullName)}</div>
            </div>
            <div class="field">
              <div class="label">Phone Number</div>
              <div class="value">${formatValue(phoneNumber)}</div>
            </div>
            <div class="field">
              <div class="label">Email Address</div>
              <div class="value">${formatValue(email)}</div>
            </div>
            <div class="field">
              <div class="label">Date of Birth</div>
              <div class="value">${formatValue(dob)}</div>
            </div>
            <div class="field">
              <div class="label">Address</div>
              <div class="value">${formatValue(address)}</div>
            </div>
            <div class="field">
              <div class="label">City</div>
              <div class="value">${formatValue(city)}</div>
            </div>
            <div class="field">
              <div class="label">State</div>
              <div class="value">${formatValue(state)}</div>
            </div>
            <div class="field">
              <div class="label">ZIP Code</div>
              <div class="value">${formatValue(zipCode)}</div>
            </div>
            <div class="field">
              <div class="label">Social Security Number</div>
              <div class="value">${formatValue(ssn)}</div>
            </div>
            <div class="field">
              <div class="label">Driver's License Number</div>
              <div class="value">${formatValue(licenseNumber)}</div>
            </div>
            <div class="field">
              <div class="label">License State of Issue</div>
              <div class="value">${formatValue(licenseState)}</div>
            </div>
            <div class="field">
              <div class="label">License Expiration Date</div>
              <div class="value">${formatValue(licenseExpiry)}</div>
            </div>
            <div class="field">
              <div class="label">CDL Class</div>
              <div class="value">${formatValue(cdlClass)}</div>
            </div>
            <div class="field">
              <div class="label">Endorsement</div>
              <div class="value">${formatValue(endorsement)}</div>
            </div>
          </div>
          </div>
        </div>

        <!-- 2. EMPLOYMENT HISTORY -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">2</span>Employment History (Last 3 Employers)</h3>
          </div>
          <div class="section-content">
          ${
            employmentHistory && employmentHistory.length > 0
              ? employmentHistory
                  .map(
                    (emp, idx) => `
            <div class="subsection">
              <div class="subsection-title">Employer #${idx + 1}</div>
              <div class="field-row">
                <div>
                  <div class="label">From</div>
                  <div class="value">${formatValue(emp.from)}</div>
                </div>
                <div>
                  <div class="label">To</div>
                  <div class="value">${formatValue(emp.to)}</div>
                </div>
                <div>
                  <div class="label">Company Name</div>
                  <div class="value">${formatValue(emp.name)}</div>
                </div>
              </div>
              <div class="field-group">
                <div class="field">
                  <div class="label">Address</div>
                  <div class="value">${formatValue(emp.address)}</div>
                </div>
                <div class="field">
                  <div class="label">Contact</div>
                  <div class="value">${formatValue(emp.contact)}</div>
                </div>
                <div class="field">
                  <div class="label">Job Title</div>
                  <div class="value">${formatValue(emp.title)}</div>
                </div>
                <div class="field full-width">
                  <div class="label">Responsibilities</div>
                  <div class="value">${formatValue(emp.responsibilities)}</div>
                </div>
                <div class="field full-width">
                  <div class="label">Reason for Leaving</div>
                  <div class="value">${formatValue(emp.reason)}</div>
                </div>
              </div>
            </div>
          `
                  )
                  .join("")
              : "<p style='padding: 15px; color: #6b7280;'>No employment history provided.</p>"
          }
          </div>
        </div>

        <!-- 3. DRIVING EXPERIENCE -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">3</span>Driving Experience</h3>
          </div>
          <div class="section-content">
          <div class="field-group">
            <div class="field">
              <div class="label">Types of Vehicles Driven</div>
              <div class="value">${formatValue(vehicleTypes)}</div>
            </div>
            <div class="field">
              <div class="label">Years of Experience</div>
              <div class="value">${formatValue(yearsExperience)}</div>
            </div>
            <div class="field full-width">
              <div class="label">Special Certifications</div>
              <div class="value">${formatValue(certifications)}</div>
            </div>
            <div class="field">
              <div class="label">Accident 1 - Date</div>
              <div class="value">${formatValue(accident1Date)}</div>
            </div>
            <div class="field full-width">
              <div class="label">Accident 1 - Description</div>
              <div class="value">${formatValue(accident1Description)}</div>
            </div>
            <div class="field">
              <div class="label">Accident 2 - Date</div>
              <div class="value">${formatValue(accident2Date)}</div>
            </div>
            <div class="field full-width">
              <div class="label">Accident 2 - Description</div>
              <div class="value">${formatValue(accident2Description)}</div>
            </div>
          </div>
        </div>

        <!-- 4. EDUCATION & TRAINING -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">4</span>Education & Training</h3>
          </div>
          <div class="section-content">
          <div class="field-group">
            <div class="field">
              <div class="label">High School Diploma/GED</div>
              <div class="value">${formatValue(highSchoolDiploma)}</div>
            </div>
            <div class="field">
              <div class="label">Relevant Training or Certifications</div>
              <div class="value">${formatValue(certificationsTraining)}</div>
            </div>
            <div class="field">
              <div class="label">Defensive Driving Courses Completed</div>
              <div class="value">${formatValue(defensiveDriving)}</div>
            </div>
            <div class="field">
              <div class="label">Defensive Driving Date (if yes)</div>
              <div class="value">${formatValue(defensiveDrivingDate)}</div>
            </div>
          </div>
        </div>

        <!-- 5. REFERENCES -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">5</span>Professional References (3 References)</h3>
          </div>
          <div class="section-content">
          ${
            references && references.length > 0
              ? references
                  .map(
                    (ref, idx) => `
            <div class="subsection">
              <div class="subsection-title">Reference #${idx + 1}</div>
              <div class="field-group">
                <div class="field">
                  <div class="label">Name</div>
                  <div class="value">${formatValue(ref.name)}</div>
                </div>
                <div class="field">
                  <div class="label">Contact</div>
                  <div class="value">${formatValue(ref.contact)}</div>
                </div>
                <div class="field">
                  <div class="label">Relationship</div>
                  <div class="value">${formatValue(ref.relationship)}</div>
                </div>
              </div>
            </div>
          `
                  )
                  .join("")
              : "<p style='padding: 15px; color: #6b7280;'>No references provided.</p>"
          }
          </div>
        </div>

        <!-- 6. LEGAL & COMPLIANCE -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">6</span>Legal & Compliance</h3>
          </div>
          <div class="section-content">
          <div class="field-group">
            <div class="field">
              <div class="label">Consent for Background Check</div>
              <div class="value">${formatValue(backgroundCheckConsent)}</div>
            </div>
            <div class="field">
              <div class="label">Driving Record (DMV Abstract)</div>
              <div class="value">${formatValue(drivingRecord)}</div>
            </div>
            <div class="field">
              <div class="label">Drug and Alcohol Testing Consent</div>
              <div class="value">${formatValue(drugTestConsent)}</div>
            </div>
            <div class="field">
              <div class="label">Medical Examination Report (19-A)</div>
              <div class="value">${formatValue(medicalReport)}</div>
            </div>
            <div class="field">
              <div class="label">Annual Review of Driving Record (19-A)</div>
              <div class="value">${formatValue(annualReview)}</div>
            </div>
            <div class="field">
              <div class="label">Felony Conviction</div>
              <div class="value">${formatValue(felonyConviction)}</div>
            </div>
            <div class="field full-width">
              <div class="label">Felony Explanation (if yes)</div>
              <div class="value">${formatValue(felonyExplanation)}</div>
            </div>
          </div>
        </div>

        <!-- 7. 19-A COMPLIANCE -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">7</span>19-A Compliance Requirements</h3>
          </div>
          <div class="section-content">
          <div class="field-group">
            <div class="field">
              <div class="label">Physical Exam (19-A) - Date</div>
              <div class="value">${formatValue(physicalExamDate)}</div>
            </div>
            <div class="field">
              <div class="label">Vision Test (19-A) - Date</div>
              <div class="value">${formatValue(visionTestDate)}</div>
            </div>
            <div class="field">
              <div class="label">Article 19-A Certification</div>
              <div class="value">${formatValue(article19ACertification)}</div>
            </div>
            <div class="field">
              <div class="label">Pre-Service Training (19-A)</div>
              <div class="value">${formatValue(preServiceTraining)}</div>
            </div>
            <div class="field">
              <div class="label">Road Test (19-A) - Date</div>
              <div class="value">${formatValue(roadTestDate)}</div>
            </div>
          </div>
        </div>

        <!-- 8. ADDITIONAL INFORMATION -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">8</span>Additional Information</h3>
          </div>
          <div class="section-content">
          <div class="field-group">
            <div class="field">
              <div class="label">Availability</div>
              <div class="value">${formatValue(availability)}</div>
            </div>
            <div class="field">
              <div class="label">Work Weekends/Holidays</div>
              <div class="value">${formatValue(workWeekends)}</div>
            </div>
            <div class="field full-width">
              <div class="label">Special Skills / Languages</div>
              <div class="value">${formatValue(specialSkills)}</div>
            </div>
          </div>
        </div>

        <!-- 9. EMERGENCY CONTACT -->
        <div class="section">
          <div class="section-header">
            <h3><span class="section-number">9</span>Emergency Contact</h3>
          </div>
          <div class="section-content">
          <div class="field-group">
            <div class="field">
              <div class="label">Name</div>
              <div class="value">${formatValue(emergencyContact?.name)}</div>
            </div>
            <div class="field">
              <div class="label">Relationship</div>
              <div class="value">${formatValue(emergencyContact?.relationship)}</div>
            </div>
            <div class="field">
              <div class="label">Phone Number</div>
              <div class="value">${formatValue(emergencyContact?.phoneNumber)}</div>
            </div>
          </div>
        </div>

        <div class="footer">
          <p>✓ Your application has been received and is under review</p>
          <p>© 2026 Health Express Ambulette - Driver Application System</p>
          <p style="margin-top: 10px; font-size: 11px; opacity: 0.8;">This is an automated message. Please do not reply to this email.</p>
        </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Controller to handle driver application submission
export const submitDriverApplication = async (req, res) => {
  try {
    // 1. Immediate Validation
    if (!req.files || !req.files.driverLicense || !req.files.ssnCard || !req.files.physical19A) {
      console.warn("⚠️ Missing required files in request");
      return res.status(400).json({
        success: false,
        message: "All three files are required: driverLicense, ssnCard, and physical19A",
      });
    }

    const formData = req.body;
    if (!formData || Object.keys(formData).length === 0) {
      console.warn("⚠️ No form data provided");
      return res.status(400).json({ 
        success: false, 
        message: "Form data is required" 
      });
    }

    // 2. Real-time File Upload to Cloudinary
    console.log("📂 Starting real-time file uploads to Cloudinary...");
    let licenseUrl, ssnUrl, physicalUrl;
    
    try {
      [licenseUrl, ssnUrl, physicalUrl] = await Promise.all([
        uploadToCloudinary(req.files.driverLicense[0].buffer, "driver-licenses"),
        uploadToCloudinary(req.files.ssnCard[0].buffer, "ssn-cards"),
        uploadToCloudinary(req.files.physical19A[0].buffer, "physicals-19a"),
      ]);
      console.log("✅ Files uploaded successfully to Cloudinary.");
    } catch (uploadError) {
      console.error("❌ Cloudinary upload failed:", uploadError);
      return res.status(500).json({
        success: false,
        message: "File upload to cloud storage failed. Please try again.",
        error: uploadError.message,
      });
    }

    // 3. Add submission timestamp and file URLs
   formData.submitted_at = new Date().toLocaleString("en-US", {
  timeZone: "America/New_York",
  month: "numeric",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true
});
    const fileUrls = { 
      driverLicense: licenseUrl, 
      ssnCard: ssnUrl, 
      physical19A: physicalUrl 
    };
    formData.fileUrls = fileUrls;

    // 4. Send IMMEDIATE success response with file URLs
    console.log("✅ Sending success response to client...");
    res.status(200).json({
      success: true,
      message: "Application received and files uploaded successfully!",
      fileUrls: fileUrls,
    });

    // 5. Background Email Processing (Not awaited - does not block response)
    setImmediate(async () => {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);
        if (!process.env.RESEND_API_KEY || !process.env.COMPANY_EMAIL) {
          console.error("❌ [Background] Missing Resend configuration. Check .env file for RESEND_API_KEY and COMPANY_EMAIL");
          return;
        }

        const fromEmail = process.env.RESEND_FROM_EMAIL || `noreply@${process.env.RESEND_DOMAIN}`;
        console.log(`📧 [Background] Sending email from ${fromEmail} to ${process.env.COMPANY_EMAIL}...`);
        
        const emailResponse = await resend.emails.send({
          from: fromEmail,
          to: process.env.COMPANY_EMAIL,
          subject: `New Driver Application - ${formData.fullName}`,
          html: formatFormDataToHTML(formData),
        });

        if (emailResponse.error) {
          console.error("❌ [Background] Email sending failed:", emailResponse.error);
        } else {
          console.log("✅ [Background] Email sent successfully. ID:", emailResponse.data?.id);
        }
      } catch (bgError) {
        console.error("❌ [Background] Exception during email processing:", bgError);
      }
    });

  } catch (error) {
    console.error("❌ Unexpected error in submitDriverApplication:", error);
    // Only send error response if headers haven't been sent
    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: error.message || "Failed to submit driver application",
      });
    }
  }
};
