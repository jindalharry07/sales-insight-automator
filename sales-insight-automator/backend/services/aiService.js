const { GoogleGenerativeAI } = require("@google/generative-ai")

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

const generateSummary = async (data) => {

  const model = genAI.getGenerativeModel({ model: "gemini-pro" })

  const prompt = `
  Analyze this sales data and create an executive summary.

  Data:
  ${JSON.stringify(data)}
  `

  const result = await model.generateContent(prompt)

  return result.response.text()
}

module.exports = generateSummary