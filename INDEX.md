# BEANS - Documentation Index

Welcome to BEANS! This is your guide to all documentation.

## 📚 Documentation Files (Start Here!)

### 1. **README.md** - Project Overview
   - What is BEANS?
   - Architecture overview
   - Technology stack
   - Quick links to other resources
   - **Start here if**: You're new to the project

### 2. **INSTALLATION.md** - Step-by-Step Setup Guide
   - Complete installation instructions
   - Backend setup (C# / ASP.NET)
   - Frontend setup (React / Vite)
   - Database configuration
   - Testing the application
   - Troubleshooting guide
   - **Start here if**: You're setting up BEANS for the first time

### 3. **SETUP_CHECKLIST.md** - Interactive Checklist
   - Complete checklist for verification
   - Prerequisites check
   - Database setup confirmation
   - Backend setup confirmation
   - Frontend setup confirmation
   - Functional testing steps
   - Final verification
   - **Start here if**: You've completed setup and need to verify everything works

### 4. **QUICK_REFERENCE.md** - Developer Quick Guide
   - Common development tasks
   - Code snippets for new features
   - Adding endpoints
   - Creating pages
   - Working with APIs
   - Database queries
   - Best practices
   - **Use this when**: You're developing and need quick answers

### 5. **ARCHITECTURE.md** - Technical Architecture
   - System architecture diagram
   - Clean architecture layers
   - Data flow diagrams
   - Component hierarchy
   - State management
   - API communication patterns
   - Error handling
   - **Use this when**: You need to understand the system design

### 6. **PROJECT_SUMMARY.md** - Complete File Reference
   - All files created
   - Technology stack summary
   - Statistics
   - Features implemented
   - Dependencies list
   - Database schema
   - What's next
   - **Use this when**: You need a complete reference of what was built

## 🗂️ How to Use This Project

### For First-Time Users:
1. Read **README.md** (5 min)
2. Follow **INSTALLATION.md** (30-60 min)
3. Check **SETUP_CHECKLIST.md** (10 min)
4. Keep **QUICK_REFERENCE.md** bookmarked

### For Development:
1. Use **QUICK_REFERENCE.md** for common tasks
2. Consult **ARCHITECTURE.md** for design decisions
3. Refer to **PROJECT_SUMMARY.md** for file locations

### For Troubleshooting:
1. Check **INSTALLATION.md** troubleshooting section
2. Review **ARCHITECTURE.md** data flow diagrams
3. Check **QUICK_REFERENCE.md** debugging tips

---

## 📂 Project Structure

```
BEANS/
├── Documentation (You are here)
│   ├── README.md                 ← Project overview
│   ├── INSTALLATION.md           ← Setup guide
│   ├── SETUP_CHECKLIST.md        ← Verification checklist
│   ├── QUICK_REFERENCE.md        ← Developer guide
│   ├── ARCHITECTURE.md           ← Technical design
│   ├── PROJECT_SUMMARY.md        ← Complete reference
│   └── INDEX.md                  ← This file
│
├── Backend (src/)
│   ├── BEANS.Domain/             ← Entities & Value Objects
│   ├── BEANS.Application/        ← DTOs & Service Interfaces
│   ├── BEANS.Infrastructure/     ← DbContext & Repositories
│   └── BEANS.Api/                ← Controllers & SignalR Hub
│
└── Frontend (frontend/)
    ├── src/
    │   ├── api/                  ← API Clients
    │   ├── components/           ← Reusable Components
    │   ├── context/              ← Global State
    │   ├── hooks/                ← Custom Hooks
    │   └── pages/                ← Page Components
    └── public/                   ← Static Files
```

---

## 🚀 Quick Start (TL;DR)

```bash
# Terminal 1: Backend
cd src/BEANS.Api
# Edit appsettings.json with your MySQL password
dotnet ef database update
dotnet run

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

Then visit:
- Frontend: http://localhost:5173
- Backend API: https://localhost:7001/swagger

---

## 🎯 What You Can Do

✅ **View Alerts**: See all emergency alerts in a list  
✅ **Interactive Map**: View alerts, hazards, and evacuation centers on Leaflet map  
✅ **Send Alerts**: Create and broadcast new alerts (Admin)  
✅ **Manage Hazards**: Add, edit, delete hazards (Admin)  
✅ **Manage Evacuation Centers**: Add, edit, delete evac centers (Admin)  
✅ **Real-time Updates**: Receive alerts instantly via SignalR  
✅ **Authentication**: Login/register (fake auth for demo)  

---

## 🔧 Tech Stack at a Glance

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18 | UI Framework |
| | Vite | Build Tool |
| | TailwindCSS | Styling |
| | Leaflet | Maps |
| | Axios | HTTP Client |
| | SignalR | Real-time |
| **Backend** | ASP.NET Core 8 | Web Framework |
| | EF Core | ORM |
| | MySQL | Database |
| | SignalR | Real-time Hub |
| **Architecture** | Clean Arch | Design Pattern |
| | Repository | Data Access |
| | DI Container | Dependency Injection |

---

## 📞 Need Help?

| Issue | Solution |
|-------|----------|
| Database won't connect | Check INSTALLATION.md > Backend Setup |
| Frontend won't load | Check INSTALLATION.md > Frontend Setup |
| API not responding | Verify backend is running on port 7001 |
| SignalR won't connect | Check CORS settings in Program.cs |
| Migrations failed | See INSTALLATION.md > Troubleshooting |
| Port already in use | Change port in launchSettings.json |
| How to add new endpoint? | See QUICK_REFERENCE.md > Add API Endpoint |
| How to add new page? | See QUICK_REFERENCE.md > Add Frontend Page |
| Want to understand design? | Read ARCHITECTURE.md |

---

## 🎓 Learning Paths

### Path 1: Just Want to Run It
1. INSTALLATION.md (Setup)
2. SETUP_CHECKLIST.md (Verify)
3. Done! Start using the app

### Path 2: Want to Develop Features
1. INSTALLATION.md (Setup)
2. SETUP_CHECKLIST.md (Verify)
3. QUICK_REFERENCE.md (Learn patterns)
4. Start coding features

### Path 3: Want to Understand Everything
1. README.md (Overview)
2. ARCHITECTURE.md (Design)
3. INSTALLATION.md (Setup)
4. PROJECT_SUMMARY.md (Reference)
5. QUICK_REFERENCE.md (Development)
6. Dive into the code!

### Path 4: Just Troubleshooting
1. INSTALLATION.md > Troubleshooting section
2. QUICK_REFERENCE.md > Debugging tips
3. ARCHITECTURE.md > Data flow diagrams
4. Check browser/backend console

---

## 💾 Database

### Connection String Format
```
Server=localhost;Database=BEANS;Uid=root;Pwd=your_password;
```

### Tables
- **Alerts**: Emergency alerts with location
- **Hazards**: Identified hazards (fire, flood, landslide)
- **EvacuationCenters**: Evacuation center information

### Migrations
Run migrations automatically on startup via `Program.cs`

---

## 🔐 Default Credentials

**Note**: Authentication is fake for demo purposes

```
Email: any@email.com
Password: anything
Role: admin (always)
```

**To implement real auth**: See QUICK_REFERENCE.md

---

## 📊 Project Statistics

- **Total Files**: 60+
- **Lines of Code**: 5,000+
- **API Endpoints**: 18
- **React Components**: 15
- **Database Tables**: 3
- **Documentation Pages**: 6

---

## ✨ Key Features

### Core Functionality
- ✅ Real-time alert broadcasting
- ✅ Interactive mapping
- ✅ CRUD for hazards
- ✅ CRUD for evacuation centers
- ✅ Admin dashboard
- ✅ User authentication
- ✅ Error handling
- ✅ Responsive design

### Technical Features
- ✅ Clean Architecture
- ✅ Dependency Injection
- ✅ Entity Framework Core
- ✅ Repository Pattern
- ✅ SignalR WebSockets
- ✅ CORS Configuration
- ✅ Swagger Documentation
- ✅ TailwindCSS Styling

---

## 🚀 Next Steps After Setup

1. **Customize**: Update colors, logos, text
2. **Add Data**: Insert real hazard and evacuation center data
3. **Test**: Try all features from SETUP_CHECKLIST.md
4. **Develop**: Add new features using QUICK_REFERENCE.md
5. **Deploy**: Follow deployment best practices
6. **Monitor**: Set up logging and monitoring

---

## 📖 External Resources

### Backend
- [ASP.NET Core Docs](https://docs.microsoft.com/aspnet/core)
- [Entity Framework Core](https://docs.microsoft.com/ef/core)
- [SignalR Docs](https://docs.microsoft.com/aspnet/core/signalr)

### Frontend
- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [TailwindCSS](https://tailwindcss.com)
- [Leaflet Maps](https://leafletjs.com)

### Architecture
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)

---

## 🎉 You're All Set!

Everything is ready to use. Pick a documentation file based on what you need:

| I want to... | Read this |
|--------------|-----------|
| Get started | README.md |
| Set up BEANS | INSTALLATION.md |
| Verify setup | SETUP_CHECKLIST.md |
| Develop features | QUICK_REFERENCE.md |
| Understand design | ARCHITECTURE.md |
| See all files | PROJECT_SUMMARY.md |

---

**Last Updated**: January 28, 2026  
**Project Status**: ✅ Complete & Ready  

Happy coding! 🚀
