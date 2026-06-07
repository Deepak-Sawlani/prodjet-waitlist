const requiredFields = {
  student: ["fullName", "email", "phone", "collegeName"],
  brand: ["fullName", "email", "phone", "brandName", "industry", "companySize", "contactPerson"],
  college: ["fullName", "email", "phone", "collegeName", "city", "studentCount"],
};

const validUserTypes = Object.keys(requiredFields);

function validateRegistration(req, res, next) {
  const { userType, ...fields } = req.body;

  if (!userType || !validUserTypes.includes(userType)) {
    return res.status(400).json({
      message: `userType must be one of: ${validUserTypes.join(", ")}`,
    });
  }

  const missing = requiredFields[userType].filter(
    (field) => !fields[field] || !String(fields[field]).trim()
  );

  if (missing.length > 0) {
    return res.status(400).json({
      message: `Missing required fields: ${missing.join(", ")}`,
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(fields.email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  next();
}

module.exports = { validateRegistration };