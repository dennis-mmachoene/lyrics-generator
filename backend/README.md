# Universal Songwriter Backend 

## 🚀 Features

### Security Enhancements
- ✅ Helmet.js for security headers
- ✅ Rate limiting on all routes
- ✅ JWT authentication with token expiration
- ✅ NoSQL injection prevention
- ✅ Password hashing with bcrypt
- ✅ Input validation and sanitization
- ✅ CORS configuration
- ✅ Secure password requirements

### Performance Optimizations
- ✅ Response compression
- ✅ Database connection pooling
- ✅ Indexed database queries
- ✅ Request/response logging
- ✅ Retry logic for external APIs
- ✅ Graceful shutdown handling

### Code Quality
- ✅ Custom error handling
- ✅ Winston logging system
- ✅ Soft delete implementation
- ✅ Pagination support
- ✅ Request validation
- ✅ Environment configuration
- ✅ Docker support

## 📦 Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your configuration
nano .env
```

## 🔧 Environment Variables

Create a `.env` file with the following variables:

```env
NODE_ENV=production
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret_minimum_32_characters
GEMINI_API_KEY=your_gemini_api_key
ALLOWED_ORIGINS=https://yourdomain.com
```

## 🏃 Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Docker
```bash
docker-compose up -d
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Lyrics Generation
- `POST /api/lyrics/generate` - Generate lyrics (protected)

### History
- `GET /api/history` - Get conversation history with pagination (protected)
- `GET /api/history/:id` - Get specific conversation (protected)
- `DELETE /api/history/:id` - Delete conversation (protected)
- `DELETE /api/history` - Clear all history (protected)

### Health Check
- `GET /health` - Health check endpoint

## 🔒 Security Best Practices

1. **Always use HTTPS in production**
2. **Set strong JWT_SECRET** (minimum 32 characters)
3. **Configure ALLOWED_ORIGINS** properly
4. **Enable strong password requirements**
5. **Regular security audits**: `npm audit`
6. **Keep dependencies updated**
7. **Monitor logs** for suspicious activity
8. **Use environment-specific configs**

## 📈 Production Checklist

- [ ] Set NODE_ENV=production
- [ ] Use strong JWT_SECRET
- [ ] Configure proper CORS origins
- [ ] Set up MongoDB with authentication
- [ ] Enable HTTPS/SSL
- [ ] Configure reverse proxy (nginx)
- [ ] Set up monitoring (PM2, New Relic, etc.)
- [ ] Configure log rotation
- [ ] Set up automated backups
- [ ] Configure firewall rules
- [ ] Enable rate limiting
- [ ] Set up error tracking (Sentry, etc.)

## 🐳 Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f app

# Stop services
docker-compose down
```

## 📝 Logging

Logs are stored in the `logs/` directory:
- `error.log` - Error level logs
- `combined.log` - All logs

## 🔄 Database Migrations

The application uses soft deletes for conversations. To permanently delete old conversations:

```javascript
// Run in MongoDB shell
db.conversations.deleteMany({ isDeleted: true, timestamp: { $lt: new Date(Date.now() - 90*24*60*60*1000) } })
```

## 🤝 Contributing

1. Follow the ESLint configuration
2. Write tests for new features
3. Update documentation
4. Use conventional commits

## 📄 License

ISC

## 🆘 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ for musicians and songwriters worldwide**