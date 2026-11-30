# Experiment 9: User Authentication using Node.js, Express, MongoDB and JWT

## Aim
To implement user registration, login and logout using Node.js, Express.js, MongoDB and JWT (JSON Web Token).

## Technologies Used
- Node.js and Express.js (backend)
- MongoDB with Mongoose (database)
- bcryptjs (password hashing)
- jsonwebtoken (JWT)
- HTML, CSS, JavaScript (frontend)

## Folder Structure
```
exp9-jwt-auth
|-- config/db.js          MongoDB connection
|-- middleware/auth.js    checks the JWT token
|-- models/User.js        user schema
|-- routes/auth.js        register, login, profile, logout routes
|-- public/               frontend files
|   |-- index.html        register page
|   |-- login.html        login page
|   |-- dashboard.html    page after login
|   |-- style.css
|   |-- register.js
|   |-- login.js
|   |-- dashboard.js
|-- server.js             main file
|-- package.json
|-- .env.example
|-- .gitignore
|-- README.md
```

## Requirements
1. Node.js installed (download from https://nodejs.org, choose LTS). Check with `node -v`
2. MongoDB. Use ONE of these two:
   - Option A: MongoDB Community Server installed on your laptop (https://www.mongodb.com/try/download/community)
   - Option B: Free MongoDB Atlas cluster (https://www.mongodb.com/atlas)

## How to Run (Step by Step)
1. Extract the ZIP file and open the `exp9-jwt-auth` folder in VS Code.
2. Open the terminal in VS Code (Terminal > New Terminal).
3. Install the packages:
   ```
   npm install
   ```
4. Create a file named `.env` in the main folder. Copy everything from `.env.example` into it.
5. Edit the `.env` file:
   - `MONGO_URI`
     - Local MongoDB: keep `mongodb://127.0.0.1:27017/authdb`
     - Atlas: paste your own connection string (Atlas > Connect > Drivers) and put your database user password in it
   - `JWT_SECRET`: write any long random text, for example `mysecretkey12345abcde`
6. If you use local MongoDB, make sure the MongoDB service is running.
7. Start the server:
   ```
   npm start
   ```
   You should see `Server running on http://localhost:5000` and `MongoDB connected`.
8. Open http://localhost:5000 in the browser.

## How to Test
1. Register a new user on the first page.
2. You will go to the login page. Login with the same email and password.
3. The dashboard shows your name and email.
4. Click Logout. You return to the login page.
5. Try opening http://localhost:5000/dashboard.html after logout. It sends you back to login because there is no token.

## How It Works
- Register: the password is hashed with bcrypt and saved in MongoDB.
- Login: the password is checked, and the server sends a JWT token valid for 1 hour.
- The token is saved in the browser's localStorage.
- Dashboard: the token is sent in the `Authorization` header. The middleware checks it before sending the profile.
- Logout: the server route replies with a message and the browser deletes the token.

## API Routes
| Method | Route | Work |
|--------|-------|------|
| POST | /api/register | create a new user |
| POST | /api/login | login and get a token |
| GET | /api/profile | get logged in user (needs token) |
| POST | /api/logout | logout (needs token) |

## Files to Upload to GitHub
Upload:
- server.js, package.json, .env.example, .gitignore, README.md
- config, middleware, models, routes, public folders

Do NOT upload:
- `node_modules` folder (anyone can create it with `npm install`)
- `.env` file (it has your secret key and database password)
(The `.gitignore` file already stops these two from being uploaded.)

## Common Problems
- `MongoDB connection failed`: MongoDB is not running, or `MONGO_URI` is wrong. For Atlas, also add your IP in Network Access.
- `secretOrPrivateKey must have a value`: `JWT_SECRET` is missing in `.env`.
- `Port already in use`: change `PORT` in `.env`.
