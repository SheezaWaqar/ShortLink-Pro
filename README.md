# 🔗 ShortLink Pro

ShortLink Pro is a full-stack URL Shortener application developed primarily to demonstrate REST API development and MySQL database integration using Node.js and Express.js.

Although the main objective of the project is backend API implementation and database connectivity, a modern responsive frontend was also developed to provide a complete user experience and allow easy interaction with the APIs.

---

## 🚀 Features

- Shorten long URLs
- Generate unique short links
- Redirect to the original URL
- Store URLs in MySQL database
- Track click counts
- View all shortened URLs
- Delete shortened URLs
- Copy short URL with one click
- Responsive frontend interface


## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Other Packages
- Express
- MySQL2
- NanoID
- Dotenv
- CORS

---

## 📁 Project Structure

```
ShortLink-Pro
│
├── backend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── utils
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── database.sql
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Open the backend folder

```bash
cd backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

Use the provided `.env.example` file and update your database credentials.

Example:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=shortlink_db
```

### 5. Import the database

Import the included `database.sql` file into MySQL.

### 6. Start the server

```bash
node server.js
```

The backend will run on:

```
http://localhost:3000
```

### 7. Run the frontend

Open:

```
frontend/index.html
```

in your browser.

---

## 📌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/shorten` | Create a short URL |
| GET | `/api/links` | Get all URLs |
| GET | `/api/:shortCode` | Redirect to original URL |
| DELETE | `/api/delete/:id` | Delete a URL |

---

## 🚀 Future Enhancements

- Record detailed click history for every shortened URL
- Track visitor IP addresses and timestamps
- Generate analytics and usage reports
- Add user authentication and personal dashboards
- Support custom short URLs
- Generate QR codes for shortened links

## 👨‍💻 Author

**Sheeza Waqar**

---

## 📄 License

This project is developed for educational and learning purposes.