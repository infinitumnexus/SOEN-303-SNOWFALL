# Tourism & Safari Booking Platform

A comprehensive Tourism & Safari Booking platform built with Spring Boot microservices and React frontend.

## Project Overview

This platform allows users to explore and book Kenyan safari tours and accommodations. It features:
- Safari tour listings with destinations (Maasai Mara, Amboseli, Tsavo, etc.)
- Hotel and lodge accommodations
- Complete booking system with customer management
- Responsive UI with Kenyan safari theme

## Architecture

### Backend (Spring Boot Microservices)
Three independent microservices, each with its own H2 in-memory database:

1. **Tour Service** (Port 8081)
   - Manages safari tours and destinations
   - Entities: Tour, Destination (Many-to-Many relationship)
   - Database: H2 in-memory (tourdb)

2. **Hotel Service** (Port 8082)
   - Manages hotels, lodges, and rooms
   - Entities: Hotel, Room (One-to-Many relationship)
   - Database: H2 in-memory (hoteldb)

3. **Booking Service** (Port 8083)
   - Manages bookings and customers
   - Entities: Booking, Customer (Many-to-One relationship)
   - Uses RestTemplate for inter-service communication
   - Database: H2 in-memory (bookingdb)


## Key Features

### Backend Features
- RESTful CRUD operations on all entities
- JPA relationships (One-to-Many, Many-to-Many, Many-to-One)
- Proper error handling with GlobalExceptionHandler
- HTTP status codes (200, 201, 204, 400, 404, 500)
- CORS configured for frontend integration
- Dependency injection with @Autowired and @Service
- Data validation with Jakarta Validation

## File Structure

```
├── backend/
│   ├── tour-service/
│   │   └── src/main/java/com/safari/tourservice/
│   │       ├── controller/
│   │       ├── service/
│   │       ├── repository/
│   │       ├── model/
│   │       ├── exception/
│   │       └── config/
│   ├── hotel-service/
│   │   └── src/main/java/com/safari/hotelservice/
│   │       └── (same structure)
│   └── booking-service/
│       └── src/main/java/com/safari/bookingservice/
│           └── (same structure + dto/)

```

## Running the Application

### Start Backend Services
Each service runs independently:
```bash
cd backend/tour-service && mvn spring-boot:run
cd backend/hotel-service && mvn spring-boot:run
cd backend/booking-service && mvn spring-boot:run
```


## API Documentation

Import the Postman collection from `postman/Kenya_Safari_Booking_API.postman_collection.json` for complete API documentation.

## Kenyan Context

- All prices in Kenyan Shillings (KES)
- Safari destinations: Maasai Mara, Amboseli, Tsavo, Lake Nakuru, Samburu
- Swahili phrases: "Karibu"
- Cultural elements: Maasai culture, wildlife safaris, beach resorts
