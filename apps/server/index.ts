import express from "express"
import documents from "./routes/document.js"

const app = express()
const port = 4000

app.use('/api/documents', documents)

app.listen(port, () => {
  console.log(`Listening on port ${port}`)
})
