# quora-posts-crud
# Quora Posts – CRUD Application

A simple Quora-inspired web application built using **Node.js, Express.js, and EJS**. This project allows users to create, view, edit, and delete posts using CRUD operations.

## 🚀 Features

- **View Posts:** Display all available posts.
- **Create Posts:** Add new posts with a username and content.
- **View Post Details:** View individual posts using their unique IDs.
- **Edit Posts:** Update the content of existing posts.
- **Delete Posts:** Remove posts from the application.
- **Unique IDs:** Every post is assigned a unique ID using UUID.

## 🛠️ Technologies Used

- Node.js
- Express.js
- EJS (Embedded JavaScript Templates)
- UUID
- Method-Override
- HTML
- CSS

## 📂 Project Structure

```text
quora-posts-crud/
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   ├── show.ejs
│   └── edit.ejs
│
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

**1. Clone the repository**

```bash
git clone <your-repository-url>
```

**2. Navigate to the project folder**

```bash
cd quora-posts-crud
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the server**

```bash
node index.js
```

**5. Open in your browser**

```text
http://localhost:8080/posts
```

## 🔗 Application Routes

| HTTP Method | Route | Description |
|---|---|---|
| GET | `/posts` | Display all posts |
| GET | `/posts/new` | Display the new post form |
| POST | `/posts` | Create a new post |
| GET | `/posts/:id` | View a specific post |
| GET | `/posts/:id/edit` | Display the edit form |
| PATCH | `/posts/:id` | Update a post |
| DELETE | `/posts/:id` | Delete a post |

## 📌 CRUD Operations

This project implements all four fundamental CRUD operations:

- **Create:** Add new posts.
- **Read:** View all posts and individual post details.
- **Update:** Edit existing post content.
- **Delete:** Remove posts.

## ⚠️ Note

Currently, posts are stored in an in-memory JavaScript array. Therefore, all posts will reset whenever the server restarts.

Database integration can be added in the future to store posts permanently.

## 📚 Learning Outcomes

Through this project, I practiced:

- Creating RESTful routes using Express.js.
- Handling GET, POST, PATCH, and DELETE requests.
- Rendering dynamic web pages using EJS.
- Working with route parameters using `req.params`.
- Handling form data using `express.urlencoded()`.
- Using method-override for PATCH and DELETE requests.
- Generating unique IDs using UUID.

---

**Built as a hands-on project to practice backend development and RESTful CRUD operations using Node.js and Express.js.**
