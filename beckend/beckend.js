import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"

import dbConnection from "./database/dbConnection.js"
import authRoutes from "./routes/auth.route.js"
import sellerRoutes from "./routes/seller.routes.js"
import buyerRoutes from "./routes/buyer.routes.js"
import productRouter from "./routes/product.route.js"
import orderRouter from "./routes/order.route.js"
import chatRoute from "./routes/chat.route.js"

dotenv.config()

const app = express()

// in sab jagah se frontend ko allow karna hai
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  process.env.FRONTEND_URL
].filter(Boolean)

app.use(cookieParser())
app.use(cors({
  origin: function (origin, callback) {
    // Postman jaisi requests mein origin nahi hota, unhe bhi allow
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }
    return callback(new Error("Not allowed by CORS"))
  },
  credentials: true
}))
app.use(express.json())

// har request se pehle DB connect (ya cached connection use)
app.use(async function (req, res, next) {
  try {
    await dbConnection()
    next()
  } catch (error) {
    console.error("MongoDB connection failed:", error)
    return res.status(503).json({
      success: false,
      message: "Database unavailable. Check the MongoDB connection settings and network access."
    })
  }
})

app.use("/auth", authRoutes)
app.use("/sellers", sellerRoutes)
app.use("/buyers", buyerRoutes)
app.use("/product", productRouter)
app.use("/orders", orderRouter)
app.use("/api/chat", chatRoute)

app.listen(4000, function () {
  console.log("The server is runing on 4000")
})

export default app