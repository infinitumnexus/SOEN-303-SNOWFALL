# Tourism & Safari Booking Platform

A comprehensive Tourism & Safari Booking platform built with Spring Boot microservices and React frontend.

## Project Overview

This platform allows users to explore and book Kenyan safari tours and accommodations. It features:
- Safari tour listings with destinations (Maasai Mara, Amboseli, Tsavo, etc.)
- Hotel and lodge accommodations
- Complete booking system with customer management
- Responsive UI with Kenyan safari theme

## Architecture

### Frontend (React)
- Built with React 18+ and Vite
- Uses React Router for navigation
- State management with Context API + useReducer
- API integration with Axios
- Calendar UI with react-datepicker
- Responsive design with CSS

## Key Features

### Frontend Features
- Functional components with hooks (useState, useEffect, useContext, useReducer, useCallback)
- State management with Context API (BookingContext)
- Custom hooks (useFetch, useLazyFetch)
- API integration using Axios
- Calendar date picker for booking dates
- Loading and error states
- Responsive UI design
- Kenyan context (KES currency, Swahili phrases, Kenyan destinations)

## File Structure

```

├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   └── styles/
│   ├── package.json
│   └── vite.config.js

```

## Running the Application

### Start Frontend
```bash
cd frontend && npm install && npm run dev
```

### Access Points
- Frontend: http://localhost:5000
- Tour Service API: http://localhost:8081/api/tours
- Hotel Service API: http://localhost:8082/api/hotels
- Booking Service API: http://localhost:8083/api/bookings

## API Documentation

Import the Postman collection from `postman/Kenya_Safari_Booking_API.postman_collection.json` for complete API documentation.

## Kenyan Context

- All prices in Kenyan Shillings (KES)
- Safari destinations: Maasai Mara, Amboseli, Tsavo, Lake Nakuru, Samburu
- Swahili phrases: "Karibu"
- Cultural elements: Maasai culture, wildlife safaris, beach resorts
