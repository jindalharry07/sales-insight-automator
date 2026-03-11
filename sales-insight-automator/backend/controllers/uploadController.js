const parseCSV = require("../services/parserService")
const generateSummary = require("../services/aiService")
const sendEmail = require("../services/emailService")

exports.processFile = async (req, res) => {

  try {

    console.log("FILE:", req.file)
    console.log("BODY:", req.body)

    const email = req.body.email
    const filePath = req.file.path

    const data = await parseCSV(filePath)

    console.log("PARSED DATA:", data)

    const summary = await generateSummary(data)

    console.log("AI SUMMARY:", summary)

    await sendEmail(email, summary)

    res.json({
      message: "Summary sent successfully"
    })

  } catch (err) {

    console.error("ERROR:", err)

    res.status(500).json({
      error: "Processing failed",
      details: err.message
    })

  }

}