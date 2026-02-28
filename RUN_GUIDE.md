# How to Run the Equipment Management System

## 📋 Prerequisites
- Java 21 LTS (Already installed at: `C:\Users\win11\.jdk\jdk-21.0.8(1)`)
- Maven 3.9.12 (Already installed at: `C:\Users\win11\.maven\maven-3.9.12`)
- Node.js with npm (Already installed)

## 🚀 Quick Start

### Option 1: Use Startup Script (Recommended)
```powershell
cd "C:\Users\win11\Downloads\equipment-mgmt\equipment-mgmt"
.\start.ps1
```

This will:
1. Build the backend
2. Start the backend on port 8080
3. Start the frontend on port 5173
4. Open the application automatically

### Option 2: Manual Start

#### Step 1: Build the Backend
```powershell
$env:JAVA_HOME = "C:\Users\win11\.jdk\jdk-21.0.8(1)"
cd "C:\Users\win11\Downloads\equipment-mgmt\equipment-mgmt\backend"
mvn clean install -DskipTests
```

#### Step 2: Start the Backend
```powershell
$env:JAVA_HOME = "C:\Users\win11\.jdk\jdk-21.0.8(1)"
java -jar "C:\Users\win11\Downloads\equipment-mgmt\equipment-mgmt\backend\target\equipment-mgmt-0.0.1-SNAPSHOT.jar"
```

**Backend Output:**
```
Started EquipmentMgmtApplication in X.XX seconds
```

#### Step 3: Start the Frontend (in a new terminal)
```powershell
cd "C:\Users\win11\Downloads\equipment-mgmt\equipment-mgmt\frontend"
npm run dev
```

**Frontend Output:**
```
  ➜  Local:   http://localhost:5173/
```

## 🌐 Access the Application

Once both services are running:

### Web Application
- **URL**: http://localhost:5173
- **Purpose**: User interface for managing equipment

### Backend API
- **URL**: http://localhost:8080
- **Purpose**: REST API endpoints

### H2 Database Console
- **URL**: http://localhost:8080/h2-console
- **Username**: sa
- **Password**: (empty)
- **Purpose**: View and manage the H2 database

## 📝 Database Information

### Current Configuration
- **Type**: H2 In-Memory Database
- **Name**: testdb
- **Mode**: update (creates tables if needed, preserves data)
- **Seed Data**: 9 equipment types, 5 equipment items, 3 maintenance logs

### Tables
1. **equipment_types** - Equipment categories (HVAC, Electrical, etc.)
2. **equipment** - Equipment inventory
3. **maintenance_logs** - Maintenance history

## 🔌 API Endpoints

### Equipment
- `GET /api/equipment` - Get all equipment
- `GET /api/equipment?status=Active` - Filter by status
- `POST /api/equipment` - Create equipment
- `PUT /api/equipment/{id}` - Update equipment
- `DELETE /api/equipment/{id}` - Delete equipment

### Equipment Types
- `GET /api/equipment-types` - Get all types

### Maintenance
- `POST /api/maintenance` - Log maintenance
- `GET /api/equipment/{id}/maintenance` - Get maintenance history

## 🧪 Testing the API

### Example: Get Equipment Types
```bash
curl http://localhost:8080/api/equipment-types
```

### Example: Create Equipment
```bash
curl -X POST http://localhost:8080/api/equipment \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Equipment",
    "typeId": 1,
    "status": "Active",
    "lastCleanedDate": "2026-02-28"
  }'
```

## 🛑 Stopping the Application

### Stop Backend
- Press `Ctrl+C` in the backend terminal
- Or run: `Stop-Process -Name "java" -Force`

### Stop Frontend
- Press `Ctrl+C` in the frontend terminal

## 📊 Features

### Equipment Management
- ✅ View all equipment
- ✅ Filter by status (Active, Inactive, Under Maintenance)
- ✅ Create new equipment
- ✅ Edit equipment details
- ✅ Delete equipment
- ✅ View equipment types

### Maintenance Tracking
- ✅ Log maintenance events
- ✅ View maintenance history
- ✅ Track maintenance dates and notes
- ✅ See who performed maintenance

### Business Rules
- Equipment marked as "Active" must have a Last Cleaned Date within 30 days
- Equipment types are pre-populated and managed separately
- Maintenance logs are linked to equipment

## 🔧 Troubleshooting

### Backend won't start
1. **Check Java is installed:**
   ```powershell
   & "C:\Users\win11\.jdk\jdk-21.0.8(1)\bin\java.exe" -version
   ```

2. **Check port 8080 is available:**
   ```powershell
   netstat -ano | findstr :8080
   ```

3. **Rebuild the project:**
   ```powershell
   cd backend
   mvn clean install -DskipTests
   ```

### Frontend won't start
1. **Install dependencies:**
   ```powershell
   cd frontend
   npm install
   ```

2. **Check port 5173 is available:**
   ```powershell
   netstat -ano | findstr :5173
   ```

3. **Clear node_modules:**
   ```powershell
   rm -r node_modules
   npm install
   ```

### API calls failing
1. Verify backend is running: http://localhost:8080
2. Check browser console for errors (F12)
3. Check network tab to see API responses
4. Check CORS configuration is correct

### Database issues
1. Access H2 console: http://localhost:8080/h2-console
2. Check if tables exist
3. Verify seed data is loaded
4. You can manually run SQL queries in the console

## 📚 Project Structure

```
equipment-mgmt/
├── backend/                 # Spring Boot REST API
│   ├── src/main/java/      # Java source code
│   ├── src/main/resources/ # Configuration & SQL scripts
│   └── pom.xml            # Maven dependencies
├── frontend/               # React + Vite web application
│   ├── src/               # React components
│   └── package.json       # npm dependencies
├── db/                    # Database schema
└── start.ps1             # Startup script
```

## 🎯 Technology Stack

**Backend:**
- Java 21 LTS
- Spring Boot 3.2.3
- Spring Data JPA
- Hibernate 6.4.4
- H2 Database
- Maven

**Frontend:**
- React 18.2.0
- Vite 7.3.1
- Tailwind CSS 3.4.1
- Radix UI components

## 💡 Tips

1. **Keep both terminals open** - One for backend, one for frontend
2. **Check logs** - Error messages appear in the terminal
3. **Use H2 Console** - Great for debugging database issues
4. **Browser DevTools** - Use F12 to check frontend issues
5. **Hot Reload** - Frontend reloads on file changes

---

**Status**: ✅ Ready to Use
**Last Updated**: 2026-02-28
