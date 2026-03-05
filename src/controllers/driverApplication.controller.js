import { Resend } from "resend";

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
  } = formData;

  const formatValue = (val) => (val ? String(val) : "N/A");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 900px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1e40af 0%, #4f46e5 100%); color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .section { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 15px; margin-bottom: 15px; }
        .section h3 { color: #1e40af; margin-top: 0; border-bottom: 2px solid #1e40af; padding-bottom: 10px; }
        .field-group { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 10px; }
        .field { margin-bottom: 10px; }
        .label { font-weight: bold; color: #1f2937; margin-bottom: 3px; font-size: 13px; }
        .value { color: #4b5563; font-size: 14px; padding: 8px; background: white; border-radius: 4px; border-left: 3px solid #3b82f6; }
        .full-width { grid-column: 1 / -1; }
        .subsection { background: white; padding: 12px; margin: 10px 0; border-radius: 6px; border-left: 4px solid #60a5fa; }
        .subsection-title { font-weight: bold; color: #1e40af; margin-bottom: 8px; }
        .field-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; }
        .footer { text-align: center; padding-top: 20px; border-top: 2px solid #e5e7eb; color: #6b7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Driver Application Form Submission</h1>
          <p>Submitted on: ${formatValue(submitted_at)}</p>
        </div>

        <!-- 1. PERSONAL INFORMATION -->
        <div class="section">
          <h3>1. Personal Information</h3>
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

        <!-- 2. EMPLOYMENT HISTORY -->
        <div class="section">
          <h3>2. Employment History (Last 3 Employers)</h3>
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
              : "<p>No employment history provided.</p>"
          }
        </div>

        <!-- 3. DRIVING EXPERIENCE -->
        <div class="section">
          <h3>3. Driving Experience</h3>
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
          <h3>4. Education & Training</h3>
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
          <h3>5. Professional References (3 References)</h3>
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
              : "<p>No references provided.</p>"
          }
        </div>

        <!-- 6. LEGAL & COMPLIANCE -->
        <div class="section">
          <h3>6. Legal & Compliance</h3>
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
          <h3>7. 19-A Compliance Requirements</h3>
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
          <h3>8. Additional Information</h3>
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
          <h3>9. Emergency Contact</h3>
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
          <p>This is an automated email. Please do not reply directly to this message.</p>
          <p>© Health Express Ambulette - Driver Application System</p>
        </div>
      </div>
    </body>
    </html>
  `;
};

// Controller to handle driver application submission
export const submitDriverApplication = async (req, res) => {
  try {
    // Validate that all 3 required files are present
    if (!req.files || !req.files.driverLicense || !req.files.ssnCard || !req.files.physical19A) {
      return res.status(400).json({
        success: false,
        message:
          "All three files are required: driverLicense, ssnCard, and physical19A",
      });
    }

    // Parse form data
    const formData = req.body;

    if (!formData || Object.keys(formData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Form data is required",
      });
    }

    // Add submission timestamp
    formData.submitted_at = new Date().toLocaleString();

    // Initialize Resend with API key
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Validate environment variables
    if (!process.env.RESEND_API_KEY) {
      console.error("❌ RESEND_API_KEY is not set in environment variables");
      return res.status(500).json({
        success: false,
        message: "Email service not configured. RESEND_API_KEY is missing.",
      });
    }

    if (!process.env.COMPANY_EMAIL) {
      console.error("❌ COMPANY_EMAIL is not set in environment variables");
      return res.status(500).json({
        success: false,
        message: "Email service not configured. COMPANY_EMAIL is missing.",
      });
    }

    // Create email attachments from file buffers
    const attachments = [
      {
        filename: req.files.driverLicense[0].originalname,
        content: Buffer.from(req.files.driverLicense[0].buffer).toString("base64"),
      },
      {
        filename: req.files.ssnCard[0].originalname,
        content: Buffer.from(req.files.ssnCard[0].buffer).toString("base64"),
      },
      {
        filename: req.files.physical19A[0].originalname,
        content: Buffer.from(req.files.physical19A[0].buffer).toString("base64"),
      },
    ];

    const fromEmail = process.env.RESEND_FROM_EMAIL || `noreply@${process.env.RESEND_DOMAIN}`;

    console.log("📧 Sending email with:");
    console.log("From:", fromEmail);
    console.log("To:", process.env.COMPANY_EMAIL);
    console.log("Subject:", `New Driver Application - ${formData.fullName}`);
    console.log("Attachments:", attachments.length);

    // Prepare email options
    const emailData = {
      from: fromEmail,
      to: process.env.COMPANY_EMAIL,
      subject: `New Driver Application - ${formData.fullName}`,
      html: formatFormDataToHTML(formData),
      attachments: attachments,
    };

    // Send email using Resend
    console.log("🚀 Sending email via Resend...");
    const response = await resend.emails.send(emailData);

    console.log("📨 Resend Response:", response);

    // Check if email was sent successfully
    if (response.error) {
      console.error("❌ Email sending failed:", response.error);
      return res.status(500).json({
        success: false,
        message: "Failed to send email: " + response.error.message,
        error: response.error,
      });
    }

    console.log("✅ Email sent successfully. ID:", response.data?.id);

    // Return success response
    return res.status(200).json({
      success: true,
      message:
        "Driver application submitted successfully. Files have been received.",
      emailId: response.data?.id,
    });
  } catch (error) {
    console.error("❌ Error in submitDriverApplication:", error);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit driver application",
      details: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};
