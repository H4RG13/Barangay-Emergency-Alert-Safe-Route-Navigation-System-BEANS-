# BEANS File Directory - Quick Lookup

Use this file to quickly find any file in the BEANS project.

## 📂 Root Files (c:\Practice-Intern\CSharp-practice\BEANS)

```
BEANS/
├── START_HERE.md                 ← 🎯 Read this first!
├── INDEX.md                      ← Documentation index
├── README.md                     ← Project overview
├── INSTALLATION.md               ← Setup guide
├── SETUP_CHECKLIST.md            ← Verification
├── QUICK_REFERENCE.md            ← Developer guide
├── ARCHITECTURE.md               ← Technical design
├── PROJECT_SUMMARY.md            ← Complete reference
├── COMPLETION_REPORT.md          ← This report
├── FILE_DIRECTORY.md             ← This file
├── .gitignore                    ← Git ignore
└── BEANS.code-workspace          ← VS Code workspace
```

## 🎯 Where to Find What You Need

| I need to... | File Location |
|---------|--------------|
| Get started | START_HERE.md |
| Find documentation | INDEX.md |
| Setup BEANS | INSTALLATION.md |
| Verify setup | SETUP_CHECKLIST.md |
| Develop features | QUICK_REFERENCE.md |
| Understand design | ARCHITECTURE.md |
| See all files | PROJECT_SUMMARY.md |
| Check progress | COMPLETION_REPORT.md |

---

## 🔙 Backend Files

### C# Project Files
```
src/BEANS.Api/BEANS.Api.csproj
src/BEANS.Application/BEANS.Application.csproj
src/BEANS.Infrastructure/BEANS.Infrastructure.csproj
src/BEANS.Domain/BEANS.Domain.csproj
```

### Domain Layer (Entities & Value Objects)
```
src/BEANS.Domain/
├── BEANS.Domain.csproj
├── Entities/
│   ├── Alert.cs              ← Alert entity
│   ├── Hazard.cs             ← Hazard entity
│   └── EvacuationCenter.cs   ← Evacuation center entity
└── ValueObjects/
    └── Coordinates.cs        ← Coordinates value object
```

### Application Layer (DTOs & Interfaces)
```
src/BEANS.Application/
├── BEANS.Application.csproj
├── DTOs/
│   ├── AlertDto.cs           ← Alert DTOs
│   ├── HazardDto.cs          ← Hazard DTOs
│   └── EvacCenterDto.cs      ← Evacuation center DTOs
└── Services/
    └── IServices.cs          ← Service interfaces
```

### Infrastructure Layer (Data Access & Services)
```
src/BEANS.Infrastructure/
├── BEANS.Infrastructure.csproj
├── Data/
│   └── AppDbContext.cs       ← EF Core DbContext
├── Repositories/
│   └── Repositories.cs       ← All repositories
├── Services/
│   └── Services.cs           ← Service implementations
└── Migrations/
    └── .gitkeep              ← EF migrations folder
```

### API Layer (Controllers, Hub, Config)
```
src/BEANS.Api/
├── BEANS.Api.csproj
├── Program.cs                ← Entry point & DI setup
├── appsettings.json          ← Configuration
├── appsettings.Development.json
├── Properties/
│   └── launchSettings.json   ← Launch settings
├── Controllers/
│   ├── AlertsController.cs       ← Alerts endpoints
│   ├── HazardsController.cs      ← Hazards endpoints
│   └── EvacCentersController.cs  ← Evac centers endpoints
└── Hubs/
    └── AlertsHub.cs          ← SignalR hub
```

---

## 🎨 Frontend Files

### Root Frontend Files
```
frontend/
├── package.json              ← NPM dependencies
├── vite.config.js            ← Build configuration
├── tailwind.config.js        ← Tailwind setup
├── postcss.config.js         ← PostCSS config
├── .env                      ← Environment variables
├── .env.development          ← Dev environment
├── .env.production           ← Production environment
├── .gitignore                ← Git ignore
└── public/
    └── index.html            ← HTML entry point
```

### Frontend Source Files
```
frontend/src/
├── main.jsx                  ← React entry point
├── App.jsx                   ← Main app component
├── index.css                 ← Global styles
│
├── api/                      ← API clients
│   ├── axiosClient.js        ← HTTP client
│   ├── alertApi.js           ← Alert API
│   ├── hazardApi.js          ← Hazard API
│   ├── evacApi.js            ← Evacuation center API
│   └── authApi.js            ← Authentication API
│
├── components/               ← Reusable components
│   ├── Navbar.jsx            ← Navigation
│   ├── Toast.jsx             ← Notifications
│   ├── MapView.jsx           ← Leaflet map
│   └── LoadingSpinner.jsx    ← Loading indicator
│
├── context/                  ← Global state
│   └── AlertsContext.jsx     ← Alerts state
│
├── hooks/                    ← Custom hooks
│   └── useAlertsSignalR.jsx  ← SignalR hook
│
└── pages/                    ← Page components
    ├── Login.jsx             ← Login page
    ├── Register.jsx          ← Registration page
    ├── Dashboard.jsx         ← Dashboard
    ├── MapPage.jsx           ← Map page
    ├── Alerts.jsx            ← Alerts list
    └── AdminPanel/           ← Admin pages
        ├── AdminPanel.jsx    ← Admin dashboard
        ├── SendAlert.jsx     ← Alert form
        ├── Hazards.jsx       ← Hazard CRUD
        └── EvacCenters.jsx   ← Evac center CRUD
```

---

## 📊 Database Files

```
MySQL Database: BEANS

Tables:
- Alerts              ← Alert records
- Hazards            ← Hazard records
- EvacuationCenters  ← Evacuation center records

Configuration: src/BEANS.Api/appsettings.json
Migrations: src/BEANS.Infrastructure/Migrations/
```

---

## 📖 Documentation Files Breakdown

### Getting Started
- **START_HERE.md** - Read this first! (15 min read)
- **README.md** - Project overview (15 min read)
- **INSTALLATION.md** - Step-by-step setup (Follow entire guide)

### Learning
- **ARCHITECTURE.md** - System design & diagrams (30 min read)
- **QUICK_REFERENCE.md** - Common tasks & snippets (30 min read)
- **PROJECT_SUMMARY.md** - Complete file reference (20 min read)

### Verification
- **SETUP_CHECKLIST.md** - Verify everything works (After setup)
- **COMPLETION_REPORT.md** - Project completion stats

### Navigation
- **INDEX.md** - Documentation index
- **FILE_DIRECTORY.md** - This file

---

## 🔍 Finding Specific Items

### By Feature
| Feature | File Location |
|---------|--------------|
| Alert CRUD | src/BEANS.Api/Controllers/AlertsController.cs |
| Hazard CRUD | src/BEANS.Api/Controllers/HazardsController.cs |
| Evac Center CRUD | src/BEANS.Api/Controllers/EvacCentersController.cs |
| Real-time alerts | src/BEANS.Api/Hubs/AlertsHub.cs |
| Database config | src/BEANS.Api/appsettings.json |
| Frontend login | frontend/src/pages/Login.jsx |
| Admin panel | frontend/src/pages/AdminPanel/AdminPanel.jsx |
| Map display | frontend/src/components/MapView.jsx |
| API calls | frontend/src/api/ |
| Global state | frontend/src/context/AlertsContext.jsx |

### By Technology
| Technology | File Location |
|-----------|--------------|
| Entity Framework | src/BEANS.Infrastructure/Data/AppDbContext.cs |
| SignalR | src/BEANS.Api/Hubs/AlertsHub.cs |
| React Router | frontend/src/App.jsx |
| TailwindCSS | frontend/tailwind.config.js |
| Axios | frontend/src/api/axiosClient.js |
| Leaflet Maps | frontend/src/components/MapView.jsx |

### By Layer
| Layer | Location |
|-------|----------|
| Domain | src/BEANS.Domain/ |
| Application | src/BEANS.Application/ |
| Infrastructure | src/BEANS.Infrastructure/ |
| API/Presentation | src/BEANS.Api/ |
| Frontend UI | frontend/src/components/ |
| Frontend Pages | frontend/src/pages/ |
| Frontend State | frontend/src/context/ |
| Frontend API | frontend/src/api/ |

---

## 🚀 Quick Navigation

### For Setup
1. START_HERE.md
2. INSTALLATION.md
3. Follow step-by-step instructions

### For Development
1. QUICK_REFERENCE.md
2. ARCHITECTURE.md
3. Find the file you need using this directory

### For Troubleshooting
1. INSTALLATION.md (Troubleshooting section)
2. QUICK_REFERENCE.md (Debugging tips)
3. ARCHITECTURE.md (Data flow diagrams)

---

## 📞 File Organization by Purpose

### Configuration Files
- appsettings.json - Backend database config
- .env files - Frontend environment variables
- package.json - Frontend dependencies
- vite.config.js - Frontend build
- tailwind.config.js - Styling
- launchSettings.json - Backend run config

### Code Files
- *.cs files - Backend logic
- *.jsx files - Frontend components
- *.js files - Frontend utilities

### Documentation Files
- *.md files - All documentation

### Git Files
- .gitignore - Ignore patterns

### Workspace Files
- *.code-workspace - VS Code setup

---

## 💡 Pro Tips

1. **Use VS Code**: Open BEANS.code-workspace for organized setup
2. **Search Files**: Use Ctrl+P in VS Code to find files
3. **Read First**: Always read START_HERE.md first
4. **Bookmark**: Bookmark QUICK_REFERENCE.md for development
5. **Index**: Use INDEX.md as your documentation guide
6. **Checklist**: Use SETUP_CHECKLIST.md to verify everything

---

## 📋 File Count Summary

| Category | Files | Examples |
|----------|-------|----------|
| C# Code | 17 | Controllers, Services, Entities |
| React Code | 18 | Components, Pages, Hooks |
| Configuration | 12 | JSON, JS, ENV files |
| Documentation | 9 | MD files |
| **TOTAL** | **56+** | All types |

---

## ✅ Important Files Checklist

Essential files you must know about:

- [ ] START_HERE.md - Read first!
- [ ] INSTALLATION.md - Setup guide
- [ ] src/BEANS.Api/appsettings.json - Database config
- [ ] frontend/.env.development - Frontend config
- [ ] src/BEANS.Api/Program.cs - Backend setup
- [ ] frontend/src/App.jsx - Frontend routing
- [ ] QUICK_REFERENCE.md - Development help
- [ ] ARCHITECTURE.md - Design understanding

---

## 🎯 Next Steps

1. Read [START_HERE.md](./START_HERE.md)
2. Follow [INSTALLATION.md](./INSTALLATION.md)
3. Use this file to find what you need
4. Reference [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) while developing
5. Review [ARCHITECTURE.md](./ARCHITECTURE.md) when needed

---

**Last Updated**: January 28, 2026  
**Status**: ✅ Complete  

Happy exploring! 🎉
