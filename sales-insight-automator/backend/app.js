const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const rateLimit = require("express-rate-limit")
const path = require("path")

require("dotenv").config()

const uploadRoutes = require("./routes/uploadRoutes")
const swaggerUi = require("swagger-ui-express")
const swaggerSpec = require("./swagger")

const app = express()

// Security headers
app.use(helmet())

// CORS (IMPORTANT FOR NEXTJS)
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}))

// Body parsing
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})

app.use(limiter)

// Static uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

// Routes
app.use("/api", uploadRoutes)

// Swagger docs
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// Health check
app.get("/", (req, res) => {
  res.send("Sales Insight Automator API Running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})