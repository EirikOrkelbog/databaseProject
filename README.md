# Hotel Booking — Database Project

An Express app backed by a MySQL database where you can browse hotels, add and delete them, and see the rooms that belong to each hotel. Database access goes through Sequelize, using raw SQL queries.

## Tech stack

- **Node.js** + **Express**: web server and routing
- **Sequelize** + **mysql2**: database connection, models and queries
- **EJS**: server-rendered pages
- **Bootstrap 5**: styling

## Getting started

### Prerequisites

- Node.js 18 or newer
- A running MySQL server

### 1. Create the database

Create an empty database in MySQL:

```sql
CREATE DATABASE hotel_db;
```

You don't need to create the tables: the app creates them from the models when it starts (`sequelize.sync()`).

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
ADMIN_USERNAME=your_mysql_user
ADMIN_PASSWORD=your_mysql_password
DATABASE_NAME=hotel_db
DIALECT=mysql
HOST=localhost
PORT=8080
```

`.env` is in `.gitignore` and must never be committed.

### 3. Install and run

```bash
npm install
npm run dev     # restarts automatically when files change
# or
npm start
```

Open <http://localhost:8080/hotels> (use the `PORT` you set).

## Data model

| Table | Columns |
|---|---|
| `hotels` | `id`, `name`, `location` |
| `rooms` | `id`, `capacity`, `pricePerDay`, `HotelId` |
| `users` | `id`, `firstName`, `lastName` |
| `rates` | `value`, `UserId`, `HotelId` |
| `reservations` | `startDate`, `endDate`, `UserId`, `RoomId` |
