# Vin Agency Backend

Backend API for syncing customer, product, and category data with MongoDB.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running on `mongodb://localhost:27017/`

3. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

## API Endpoints

- `GET /` - Health check
- `POST /sync/customers` - Sync customers
- `POST /sync/products` - Sync products
- `POST /sync/categories` - Sync categories
- `GET /data/:organization` - Get all data for an organization

## Environment Variables

Create a `.env` file:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/vinagency
```

## Server URLs

- Local: `http://localhost:4000`
- Android Emulator: `http://10.0.2.2:4000`
