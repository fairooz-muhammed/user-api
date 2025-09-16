# User Management API

A simple RESTful API built with **Node.js** and **Express.js** for managing users using in-memory data storage.  
It demonstrates routing, middleware, data manipulation, pagination, sorting, filtering, and statistics.

## 🛠 Installation
1. Clone this repository:
   
   git clone <repo-url>
   cd user-api

2. Install dependencies:

    npm install

##  Usage
Start the server:
   
   npm start

For development with auto-reload:

    npm run dev


##  API Endpoints
Get Users
    GET /api/users
        Query parameters:
            page (default 1)
            limit (default 10)
            sortBy (fname or location)
            sortOrder (asc or desc)
            fname (case-insensitive match)
            location (case-insensitive match)