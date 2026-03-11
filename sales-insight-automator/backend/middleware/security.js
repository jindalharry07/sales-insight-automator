const path = require("path")

const validateFile = (req, res, next) => {

  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" })
  }

  const allowed = [".csv", ".xlsx"]

  const ext = path.extname(req.file.originalname).toLowerCase()

  if (!allowed.includes(ext)) {
    return res.status(400).json({
      error: "Only CSV or XLSX files allowed"
    })
  }

  next()
}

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