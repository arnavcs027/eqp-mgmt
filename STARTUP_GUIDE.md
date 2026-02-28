# Equipment Management System - Startup Guide

## 🚀 Application is Now Running!

### Backend (Spring Boot API)
- **Status**: ✅ Running
- **URL**: http://localhost:8080
- **Port**: 8080
- **Database**: H2 In-Memory Database
- **JAR**: `backend/target/equipment-mgmt-0.0.1-SNAPSHOT.jar`

#### Available Endpoints:
- `GET /api/equipment` - Get all equipment
- `GET /api/equipment?status=Active` - Filter by status
- `POST /api/equipment` - Create new equipment
- `PUT /api/equipment/{id}` - Update equipment
- `DELETE /api/equipment/{id}` - Delete equipment
- `GET /api/equipment-types` - Get equipment types
- `POST /api/maintenance` - Log maintenance
- `GET /api/equipment/{id}/maintenance` - Get maintenance history

#### H2 Console:
- **URL**: http://localhost:8080/h2-console
- **Database**: testdb
- **User**: sa
- **Password**: (empty)

### Frontend (React Application)
- **Status**: ✅ Running
- **URL**: http://localhost:5173
- **Port**: 5173
- **Framework**: React 18.2.0 + Vite 7.3.1
- **Styling**: Tailwind CSS

## 📊 Database Schema

### Tables:
1. **equipment_types** - Equipment categories
   - 9 pre-loaded types (HVAC, Electrical, Plumbing, etc.)

2. **equipment** - Equipment inventory
   - 5 sample equipment items for testing

3. **maintenance_logs** - Maintenance history
   - 3 sample maintenance records

## 🧪 Testing the Application

### 1. Access the Web Application
Navigate to: http://localhost:5173

### 2. Test Features:
- View all equipment
- Filter equipment by status (Active, Inactive, Under Maintenance)
- Create new equipment
- Update equipment details
- Delete equipment
- Log maintenance events
- View maintenance history

### 3. Check API Directly
Use Postman, curl, or VS Code REST Client to test:
```bash
# Get all equipment
curl http://localhost:8080/api/equipment

# Get equipment types
curl http://localhost:8080/api/equipment-types

# Create equipment
curl -X POST http://localhost:8080/api/equipment \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Equipment","typeId":1,"status":"Active","lastCleanedDate":"2026-02-28"}'
```

### 4. View Database
Visit: http://localhost:8080/h2-console
- Query tables using SQL
- View seed data

## ⚙️ Configuration

### Backend Configuration (application.properties)
```properties
# H2 Database
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa

# Hibernate
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect

# Server
server.port=8080

# CORS
spring.mvc.cors.allowed-origins=http://localhost:5173

# H2 Console
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

### Frontend Configuration (vite.config.js)
- Development server on port 5173
- Hot module replacement enabled
- CSS bundling with Tailwind

## 📋 Technology Stack

### Backend
- **Java**: 21 (LTS)
- **Spring Boot**: 3.2.3
- **Database**: H2 (in-memory for development)
- **Build Tool**: Maven 3.9.12
- **ORM**: JPA/Hibernate

### Frontend
- **React**: 18.2.0
- **Vite**: 7.3.1
- **Tailwind CSS**: 3.4.1
- **Radix UI**: Component library
- **Lucide React**: Icons

## 🔒 Security Notes

### Development Configuration:
- CORS enabled for localhost:5173
- H2 console available (disable in production)
- No authentication configured (for demo purposes)

### Production Recommendations:
1. Use PostgreSQL instead of H2
2. Implement authentication/authorization
3. Disable H2 console
4. Update CORS configuration
5. Use environment-specific configurations
6. Enable HTTPS
7. Implement API rate limiting

## 🛑 Stopping the Application

### Backend:
- Press `Ctrl+C` in the backend terminal
- Or kill the Java process

### Frontend:
- Press `Ctrl+C` in the frontend terminal
- Or close the development server

## 📝 Notes

- Database is in-memory and will reset on application restart
- Seed data is automatically loaded on startup
- All timestamps use current server time
- Frontend CORS is configured for development

## 🔧 Troubleshooting

### Backend won't start
1. Ensure Java 21 is installed: `java -version`
2. Check port 8080 is available
3. Review error logs in terminal

### Frontend won't start
1. Ensure Node.js and npm are installed
2. Run `npm install` if dependencies missing
3. Check port 5173 is available
4. Clear browser cache if pages don't load

### API calls failing
1. Verify backend is running (check port 8080)
2. Check CORS configuration
3. Review browser console for errors
4. Check network tab in browser DevTools

---

**Last Updated**: 2026-02-28
**Status**: Ready for Testing ✅
