# Product Management Application

A full-stack web application for managing products with basic CRUD operations, built with React, Node.js, Express, and MongoDB.

## Features

### ✅ Must Have Features
- **Display list of products** - Grid layout showing all products
- **Add new product via form** - Form with validation to create products
- **Delete product with confirmation** - Delete products with user confirmation
- **Sort products by price** - Sort products by price (low to high)
- **Connect all three technologies** - React frontend, Node.js backend, MongoDB database

### ✅ Nice to Have Features (Implemented)
- **Search products by name** - Real-time search functionality
- **Basic form validation** - Client-side validation for all form fields
- **Responsive design** - Mobile-friendly layout
- **Loading states** - Loading spinners and user feedback
- **Error handling** - Proper error messages and handling

## Tech Stack

### Frontend
- **React 18** - UI library with functional components and hooks
- **Axios** - HTTP client for API calls
- **CSS3** - Custom styling with responsive design

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing

## Project Structure

```
product-management-app/
├── backend/
│   ├── controllers/
│   │   └── productController.js
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddProductForm.js
│   │   │   ├── AddProductForm.css
│   │   │   ├── ProductCard.js
│   │   │   ├── ProductCard.css
│   │   │   ├── ProductList.js
│   │   │   ├── ProductList.css
│   │   │   ├── SearchBar.js
│   │   │   └── SearchBar.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   Create a `.env` file in the backend directory with:
   ```
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/product-management-app
   ```
   
   **Note:** If using MongoDB Atlas, replace the MONGO_URI with your connection string.

4. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

The frontend will run on `http://localhost:3000` and automatically proxy API calls to the backend on `http://localhost:5000`.

## API Endpoints

### Products
- `GET /api/products` - Get all products (sorted by price)
- `POST /api/products` - Add new product
- `DELETE /api/products/:id` - Delete product by ID

### Product Schema
```javascript
{
  name: String (required),
  price: Number (required),
  description: String (required),
  category: String (required)
}
```

## Usage

1. **View Products**: Products are displayed in a responsive grid layout
2. **Add Product**: Use the form on the left panel to add new products
3. **Search**: Use the search bar to filter products by name or category
4. **Sort**: Use the dropdown to sort products by price or name
5. **Delete**: Click the delete button on any product card to remove it

## Features in Detail

### Form Validation
- All fields are required
- Price must be a positive number
- Real-time validation feedback
- Success messages on successful operations

### Search Functionality
- Real-time search as you type
- Searches both product name and category
- Case-insensitive search

### Responsive Design
- Mobile-friendly layout
- Grid adapts to screen size
- Touch-friendly buttons and inputs

### Error Handling
- Network error handling
- Form validation errors
- User-friendly error messages
- Loading states for better UX

## Development

### Adding New Features
1. Backend: Add new routes in `routes/productRoutes.js`
2. Frontend: Create new components in `src/components/`
3. Styling: Add CSS files for new components

### Database
The application uses MongoDB with Mongoose for data modeling. The Product model includes:
- Automatic timestamps
- Data validation
- Indexing for better performance

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running locally
   - Check your connection string in `.env`
   - Verify network connectivity if using Atlas

2. **Port Already in Use**
   - Change the PORT in `.env` file
   - Kill processes using the port

3. **CORS Errors**
   - Backend has CORS enabled for development
   - Check that frontend is making requests to correct URL

4. **Module Not Found Errors**
   - Run `npm install` in both frontend and backend directories
   - Clear node_modules and reinstall if needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
