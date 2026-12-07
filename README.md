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

## Pages and endpoints

| Method | URL | Body (JSON) | Description |
|---|---|---|---|
| GET | `/hotels` | | Hotel list page |
| POST | `/hotels` | `{ "Name": "...", "Location": "..." }` | Add a hotel |
| DELETE | `/hotels` | `{ "id": 1 }` | Delete a hotel |
| GET | `/rooms` | | All rooms |
| GET | `/rooms/:hotelId` | | Rooms for one hotel |
| POST | `/rooms` | `{ "Capacity": 2, "PricePerDay": 99.5, "HotelId": 1 }` | Add a room |
| DELETE | `/rooms` | `{ "id": 1 }` | Delete a room |

Requests with a JSON body need the header `Content-Type: application/json`.

## Data model

```
Hotel 1 ──── * Room                     each room belongs to one hotel (rooms.HotelId)
User  * ──── * Hotel   through Rate         a user rates a hotel (value 1–5)
User  * ──── * Room    through Reservation  a user books a room (startDate, endDate)
```

| Table | Columns |
|---|---|
| `hotels` | `id`, `name`, `location` |
| `rooms` | `id`, `capacity`, `pricePerDay`, `HotelId` |
| `users` | `id`, `firstName`, `lastName` |
| `rates` | `value`, `UserId`, `HotelId` |
| `reservations` | `startDate`, `endDate`, `UserId`, `RoomId` |

## Project structure

```
bin/www              starts the server
app.js               Express setup and route registration
models/              Sequelize models and relationships (index.js connects to the database)
services/            database logic: HotelService, RoomService (raw SQL)
routes/              Express routes: read the request, call a service, send the response
views/               EJS templates
public/javascripts/  browser scripts (add and delete hotels)
public/stylesheets/  CSS
```

A request flows **route → service → database**, and the route then renders a view with the result.
