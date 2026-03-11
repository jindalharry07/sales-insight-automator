const path = require("path")

// Validate uploaded file type
const validateFile = (req, res, next) => {

  if (!req.file) {
    return res.status(400).json({
      error: "No file uploaded"
    })
  }

  const allowedTypes = [".csv", ".xlsx"]
  const ext = path.extname(req.file.originalname).toLowerCase()

  if (!allowedTypes.includes(ext)) {
    return res.status(400).json({
      error: "Only CSV or XLSX files allowed"
    })
  }

  next()
}

// Validate email
const validateEmail = (req, res, next) => {

  const { email } = req.body

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!email || !emailRegex.test(email)) {
    return res.status(400).json({
      error: "Invalid email address"
    })
  }

  next()
}

module.exports = {
  validateFile,
  validateEmail
}