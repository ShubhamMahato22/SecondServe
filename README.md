# SecondServe Backend API

A comprehensive backend API for the SecondServe food delivery platform, built with Node.js, Express, and MongoDB.

## Features

- 🔐 **Authentication & Authorization**: JWT-based auth with refresh tokens
- 👥 **User Management**: Consumer, supplier, and admin user types
- 🏪 **Supplier Management**: Business profiles, verification, and ratings
- 🍽️ **Food Item Management**: Inventory, categories, and geolocation search
- 📦 **Order Management**: Order creation, tracking, and status updates
- ⭐ **Review System**: Food item and supplier reviews with moderation
- 📍 **Geolocation Services**: Distance calculations and nearby search
- 📧 **Email Services**: Verification, password reset, and notifications
- 🛡️ **Security**: Input validation, rate limiting, and CORS protection

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Express-validator
- **Security**: Helmet, CORS, Rate Limiting
- **Email**: Nodemailer
- **File Upload**: Multer

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd SecondServe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   Create a `.env` file in the root directory with the following variables:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/secondserve
   
   # JWT Secrets
   JWT_SECRET=your-super-secret-jwt-key
   JWT_REFRESH_SECRET=your-super-secret-refresh-key
   JWT_EXPIRE=15m
   JWT_REFRESH_EXPIRE=7d
   
   # Email (SMTP)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   
   # Server
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - User logout
- `GET /api/auth/verify-email/:token` - Verify email address
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password/:token` - Reset password

### Users
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/change-password` - Change password
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID (admin only)
- `PATCH /api/users/:id/status` - Update user status (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)
- `GET /api/users/stats` - Get user statistics (admin only)

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `GET /api/suppliers/:id` - Get supplier by ID
- `POST /api/suppliers/nearby` - Get nearby suppliers
- `GET /api/suppliers/profile` - Get current supplier profile
- `POST /api/suppliers/profile` - Create/update supplier profile
- `PATCH /api/suppliers/:id/rating` - Update supplier rating
- `PATCH /api/suppliers/:id/verify` - Verify supplier (admin only)
- `GET /api/suppliers/stats` - Get supplier statistics (admin only)

### Food Items
- `GET /api/food-items` - Get all food items
- `POST /api/food-items/nearby` - Get nearby food items
- `POST /api/food-items` - Create food item (supplier only)
- `PATCH /api/food-items/:id/reserve` - Reserve food item

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders
- `GET /api/orders/supplier` - Get supplier orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status
- `PATCH /api/orders/:id/cancel` - Cancel order
- `GET /api/orders/stats` - Get order statistics

### Reviews
- `POST /api/reviews` - Create new review
- `GET /api/reviews/food-item/:id` - Get food item reviews
- `GET /api/reviews/supplier/:id` - Get supplier reviews
- `GET /api/reviews/user` - Get user reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review
- `GET /api/reviews/stats` - Get review statistics (admin only)

## Database Models

### User
- Profile information (name, email, phone, organization)
- Authentication (password, JWT tokens)
- Address and preferences
- Verification status and ratings

### Supplier
- Business information (name, type, description)
- Operating hours and payment methods
- Location with geospatial indexing
- Certifications and specialties

### FoodItem
- Item details (name, description, category)
- Pricing and quantity
- Location and expiration
- Status and supplier reference

### Order
- Order items and total amount
- Delivery information and status
- Payment details and timestamps
- User and supplier references

### Review
- Rating (1-5 stars) and comment
- Review type (food item or supplier)
- Moderation status and helpful votes
- User and item/supplier references

## Middleware

### Authentication
- `protect` - Verify JWT token and attach user to request
- `authorize` - Check user permissions for specific routes
- `optionalAuth` - Optional authentication for public routes

### Validation
- `validate` - Check express-validator results
- `validateObjectId` - Validate MongoDB ObjectId format
- `validateCoordinates` - Validate latitude/longitude values

### Error Handling
- `errorHandler` - Global error handling middleware
- `asyncHandler` - Wrapper for async route handlers
- `notFound` - 404 handler for undefined routes

## Security Features

- **JWT Authentication** with refresh tokens
- **Password Hashing** using bcrypt
- **Input Validation** with express-validator
- **Rate Limiting** to prevent abuse
- **CORS Protection** for cross-origin requests
- **Helmet Security** headers
- **Request Sanitization** to prevent injection attacks

## Error Handling

The API uses a consistent error response format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "fieldName",
      "message": "Validation message",
      "value": "invalidValue"
    }
  ]
}
```

## Development

### Code Style
- ESLint configuration for consistent code style
- Prettier for code formatting
- Standard JavaScript coding conventions

### Testing
```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Linting
```bash
# Check for linting issues
npm run lint

# Fix auto-fixable issues
npm run lint:fix
```

## Production Deployment

1. **Environment Variables**
   - Set `NODE_ENV=production`
   - Use strong JWT secrets
   - Configure production MongoDB URI
   - Set up production email service

2. **Security**
   - Enable HTTPS
   - Configure CORS origins
   - Set up rate limiting
   - Enable compression

3. **Monitoring**
   - Set up logging
   - Monitor performance
   - Set up error tracking
   - Health check endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
