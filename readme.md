# Asset Management System

A web-based Asset Management System built with **Node.js**, **Express.js**, **PostgreSQL**, and **Sequelize ORM** following the **MVC Architecture with Service Layer**.

The application helps organizations manage employees and company assets by tracking asset assignments, returns, scrapped assets, and maintaining complete asset history.

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- Pug (Jade)
- Bootstrap 5
- CSS
- DataTables.net
- dotenv

---

## Architecture

This project follows the **MVC Architecture** with a **Service Layer**.

```text
Routes
   │
Controllers
   │
Services
   │
Models
   │
PostgreSQL
```

---

## Features

- User Authentication
- Employee Management
- Asset Category Management
- Asset Management
- Asset Assignment
- Asset Return
- Asset Scrap
- Asset History

---

## Project Structure

```text
asset-management/
│
├── config/
├── controllers/
├── middleware/
├── migrations/
├── models/
├── public/
├── routes/
├── seeders/
├── services/
├── views/
│
├── app.js
├── package.json
└── .env
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/Raghu30M/asset-management.git
cd asset-management
```

### Install dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=asset_management
DB_USER=postgres
DB_PASSWORD=your_password

LOGIN_USERNAME=admin
LOGIN_PASSWORD=Admin@123
```

### Run Database Migrations

```bash
npx sequelize-cli db:migrate
```

### Start the Development Server

```bash
npm run dev
```

or

```bash
npm start
```

---