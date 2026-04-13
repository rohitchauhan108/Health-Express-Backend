export const parseJsonFields = (req, res, next) => {
  try {
    const jsonFields = ['employmentHistory', 'references', 'emergencyContact'];
    
    jsonFields.forEach(field => {
      if (req.body[field] && typeof req.body[field] === 'string') {
        try {
          req.body[field] = JSON.parse(req.body[field]);
        } catch (parseErr) {
          console.error(`❌ Failed to parse ${field}:`, parseErr);
          throw new Error(`Invalid JSON format in ${field} field`);
        }
      }
    });
    
    next();
  } catch (error) {
    console.error("❌ JSON parsing middleware error:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Invalid JSON format",
    });
  }
};
