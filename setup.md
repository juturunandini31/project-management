# Quick Setup Guide

## 1. Backend Setup

Create a `.env` file in the `backend` directory:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/product-management-app
```

Then run:
```bash
cd backend
npm install
npm start
```

## 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

## 3. MongoDB

Make sure MongoDB is running locally, or use MongoDB Atlas and update the MONGO_URI in the .env file.

## 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Features Available

✅ Display list of products  
✅ Add new product via form  
✅ Delete product with confirmation  
✅ Sort products by price  
✅ Search products by name  
✅ Form validation  
✅ Responsive design  
✅ Error handling  
✅ Loading states
