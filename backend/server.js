require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 5000
const DB_URL = process.env.DB_URL

mongoose.connect(DB_URL)
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err))

const User = mongoose.model('User', {
  name: String
})

app.get('/users', async (req, res) => {
  const users = await User.find()
  res.json(users)
})

app.post('/users', async (req, res) => {
  const user = new User(req.body)
  await user.save()
  res.json(user)
})

app.get('/about', (req, res) => {
  res.json({
    name: "YOUR NAME",
    studentId: "YOUR ID",
    class: "YOUR CLASS"
  })
})

app.get('/health', (req, res) => {
  res.json({ status: "ok" })
})

app.listen(PORT, () => console.log("Server running"))
