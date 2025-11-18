// 1. User Registration 
// Route: GET /register 
// Show a form with: 
// Username 
// Password 
// Route: POST /register 
// On form submission: 
// Save the user (username and password) in a dummy array 
// Redirect to /login 

// 2. User Login 
// Route: GET /login 
// Show a login form (username + password) 
// Route: POST /login 
// Check if the submitted username/password exists in the dummy array 
// If valid: 
// Set req.session.isAuth = true 
// Redirect to /dashboard 
// If invalid: 
// Show an error message on the login page 

// 3. Dashboard (Protected Route) 
// Route: GET /dashboard 
// Only accessible if the session is active (req.session.isAuth === true) 
// Show a welcome message with the logged-in username 

// 4. Logout 
// Route: GET /logout 
// Destroy the session 
// Redirect to /login 

// ✅ Bonus 
// Prevent duplicate usernames during registration 
// Show a list of all registered users on a separate route like /users 
// ✅ Dummy Data 
// // Dummy user data (in-memory array) 
// const users = [ 
//   { username: "admin", password: "1234" }, 
//   { username: "student1", password: "pass1" }, 
//   { username: "student2", password: "pass2" } 
// ]; 


const express = require('express')
const app = express()
const path = require('path')
const port = 3000
const session = require('express-session')

const users = [
  { username: "admin", password: "1234" },
  { username: "student1", password: "pass1" },
  { username: "student2", password: "pass2" }
];

//
function middleware(req, res, next) {
  if (req.session.isAuth) {
    next()
  } else {
    res.redirect('/login')
  }

}
app.use(express.urlencoded({ extended: true }))

app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false

}))
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))


app.get('/register', (req, res) => {
  res.render('register', { error: null })
})
app.post('/register', (req, res) => {
  const { username, password } = req.body
  const exists = users.find((u) => u.username === username)
  if (exists) {
    return res.send({ error: 'username is already exists' })
  }
  users.push({ username, password })
  res.redirect('/login')
})
app.get('/login', (req, res) => {

  res.render('login', { error: null })
})
app.post('/login', (req, res) => {
  const { username, password } = req.body
  const user = users.find((u) => u.username === username && u.password === password)
  if (user) {
    req.session.isAuth = true
    req.session.username = username
    res.redirect('/dashboard')
  } else {
    res.render('login', { error: "invalid credentials" })
  }
})
app.get('/dashboard', middleware, (req, res) => {

  res.send(`<h1>WElcome,${req.session.username}</h1>
         <a href="/logout">logout</a>`)



})
app.get('/users', (req, res) => {
  res.send(users.map(user => user.username))
})
app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    res.redirect('/login')
  })


})

app.listen(port, () => console.log(`http://localhost:${port}`))