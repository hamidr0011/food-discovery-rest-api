# Food Home Filter System

The Food Home Filter System is a full-stack mobile application designed to streamline restaurant discovery and selection. Built with a React Native (Expo) frontend and a Node.js (Express) backend, the system allows users to fetch a dynamic list of restaurants from a MySQL database and filter them in real-time based on cuisine types.

The project demonstrates a clean separation of concerns, robust data fetching patterns, and a responsive mobile user interface.

## System Architecture

The following diagram illustrates the high-level architecture and data flow of the application:

```mermaid
graph TD
    A[Mobile Client - React Native/Expo] <--> B[REST API - Node.js/Express]
    B <--> C[(Database - MySQL)]
    
    subgraph Frontend
    A1[Filtered Lists]
    A2[Cuisine Selector]
    A1 --- A
    A2 --- A
    end
    
    subgraph Backend
    B1[Restaurant Controller]
    B2[Database Pool]
    B1 --- B
    B2 --- B
    end
```

## Key Features

- **Dynamic Restaurant Listing**: Fetches and displays a real-time list of restaurants including name, cuisine type, and professional ratings.
- **Advanced Cuisine Filtering**: Implements a client-side filtering mechanism using React `useMemo` for high-performance UI updates without redundant network calls.
- **Automated Host Detection**: The frontend automatically detects the environment (Android Emulator, iOS Simulator, or Web) to configure the base API URL dynamically.
- **Relational Data Management**: Utilizes a MySQL backend for persistent storage and efficient data retrieval.

## Technology Stack

### Frontend
- **Framework**: React Native (Expo)
- **State Management**: React Hooks (useState, useEffect, useMemo)
- **UI Components**: SafeAreaView, FlatList, Pressable for interactive filtering
- **Networking**: Fetch API with dynamic host resolution

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Middleware**: CORS (Cross-Origin Resource Sharing)
- **Database Driver**: mysql2/promise for asynchronous database operations

### Database
- **Engine**: MySQL
- **Schema**: Relational model for restaurant entities

## API Documentation

### Get All Restaurants
Retrieves the complete list of restaurants from the database, ordered by rating.

- **URL**: `/restaurants`
- **Method**: `GET`
- **Response Format**: `JSON`
- **Response Example**:
```json
[
  {
    "id": 1,
    "name": "Seoul Spoon",
    "cuisine": "Korean",
    "rating": 4.7
  }
]
```

## Database Schema

The database `task_05_food_home_filter` contains a single table `restaurants` with the following definition:

```sql
CREATE TABLE IF NOT EXISTS restaurants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(140) NOT NULL,
  cuisine VARCHAR(80) NOT NULL,
  rating DECIMAL(2,1) NOT NULL
);
```

## Installation and Setup

### Prerequisites
- Node.js (v16.x or higher)
- MySQL Server
- Expo Go (for mobile testing) or Android/iOS Emulator

### Backend Setup
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Import the `schema.sql` into your MySQL instance.
4. Ensure your MySQL credentials match the configuration in `server.js` (default: root/no password).
5. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. Scan the QR code with Expo Go or run on an emulator.

## Project Structure

```text
.
├── backend
│   ├── package.json        # Backend dependencies
│   ├── schema.sql          # Database initialization
│   └── server.js           # Express server and API routes
├── frontend
│   ├── App.js              # Main mobile application logic
│   ├── app.json            # Expo configuration
│   └── package.json        # Frontend dependencies
└── README.md               # Project documentation
```

## License
This project was developed as part of a Mobile Application Development (MAD) assignment.
