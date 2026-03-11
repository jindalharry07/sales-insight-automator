const express = require("express")
const multer = require("multer")

const uploadController = require("../controllers/uploadController")
const { validateFile, validateEmail } = require("../middleware/security")

const router = express.Router()

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/")
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname)
  }
})

const upload = multer({ storage: storage })

router.post(
  "/upload",
  upload.single("file"),
  validateFile,
  validateEmail,
  uploadController.processFile
)

module.exports = router