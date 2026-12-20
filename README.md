# Blood Donor Directory

A Java Full Stack mini project to store and search blood donors.

**Student:** Lalitha Kamidi   **Roll No:** 23A31A4207

## Problem
In emergencies, people search WhatsApp groups and call contacts one by one to find blood donors. This app keeps all donors in one place and lets anyone filter them by blood group and city.

## Features
- Add a new donor (Create)
- View all donors (Read)
- Edit donor details (Update)
- Delete a donor (Delete)
- Filter by blood group and search by city
- Form validation (required fields, 10-digit phone number)
- Green / red availability badge

## Technologies
| Layer | Technology |
|---|---|
| Frontend | React (Vite), Axios, CSS |
| Backend | Spring Boot 4, Spring Data JPA, Java 21 |
| Database | MySQL 8.4 |

## Architecture
React (port 5173) -> REST API (Spring Boot, port 8080) -> MySQL (port 3306)

## Database
Database: `blood_donor_db`, table: `donors`
(id, name, blood_group, city, phone, last_donation_date, available)

## REST APIs
| Method | URL | Purpose |
|---|---|---|
| GET | /api/donors | Get all donors |
| POST | /api/donors | Add a donor |
| PUT | /api/donors/{id} | Update a donor |
| DELETE | /api/donors/{id} | Delete a donor |

## Main files
- `Donor.java` - Entity, maps to the donors table
- `DonorRepository.java` - database operations
- `DonorController.java` - REST APIs
- `application.properties` - MySQL connection settings
- `App.jsx` - React UI and API calls
- `App.css` - styling

## How to run
1. Start MySQL.
2. Backend: `./mvnw spring-boot:run` (inside blooddonor folder)
3. Frontend: `npm run dev` (inside frontend folder)
4. Open http://localhost:5173