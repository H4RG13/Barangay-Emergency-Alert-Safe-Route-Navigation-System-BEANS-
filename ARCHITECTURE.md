# BEANS Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + Vite)                 │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │ Browser (http://localhost:5173)                     │    │
│  └──────────────────┬──────────────────────────────────┘    │
│                     │                                        │
│     ┌───────────────┴──────────────────┐                    │
│     │                                  │                    │
│  ┌──▼──────────┐               ┌──────▼───────┐             │
│  │  REST API   │               │  SignalR WS  │             │
│  │ (Axios)     │               │ (Real-time)  │             │
│  └──┬──────────┘               └──────┬───────┘             │
│     │                                 │                     │
│  ┌──▼────────────────────────────────▼──┐                  │
│  │  Components + Pages + Context + Hooks │                  │
│  │  - Dashboard                          │                  │
│  │  - Map (Leaflet)                      │                  │
│  │  - Alerts List                        │                  │
│  │  - Admin Panel (CRUD)                 │                  │
│  └──────────────────────────────────────┘                   │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                           │
                           │ HTTPS/WSS
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              BACKEND (ASP.NET Core 8)                        │
│         (https://localhost:7001)                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  API Layer (Controllers + SignalR Hub)              │   │
│  │  - AlertsController  (GET/POST/PUT/DELETE)         │   │
│  │  - HazardsController (GET/POST/PUT/DELETE)         │   │
│  │  - EvacCentersController (GET/POST/PUT/DELETE)    │   │
│  │  - AlertsHub (SignalR)                             │   │
│  └────────────────┬─────────────────────────────────────┘   │
│                   │                                         │
│  ┌────────────────▼──────────────────────────────────────┐  │
│  │  Application Layer (Services)                        │  │
│  │  - AlertService                                     │  │
│  │  - HazardService                                    │  │
│  │  - EvacCenterService                                │  │
│  │  - DTOs (Data Transfer Objects)                     │  │
│  └────────────────┬──────────────────────────────────────┘  │
│                   │                                         │
│  ┌────────────────▼──────────────────────────────────────┐  │
│  │  Infrastructure Layer (Repositories)                 │  │
│  │  - AlertRepository                                  │  │
│  │  - HazardRepository                                 │  │
│  │  - EvacCenterRepository                             │  │
│  │  - AppDbContext (EF Core)                           │  │
│  └────────────────┬──────────────────────────────────────┘  │
│                   │                                         │
│  ┌────────────────▼──────────────────────────────────────┐  │
│  │  Domain Layer (Entities)                             │  │
│  │  - Alert                                            │  │
│  │  - Hazard                                           │  │
│  │  - EvacuationCenter                                 │  │
│  │  - Coordinates (Value Object)                       │  │
│  └──────────────────────────────────────────────────────┘  │
│                   │                                         │
└───────────────────┼─────────────────────────────────────────┘
                    │
                    │ SQL
                    │
                    ▼
        ┌───────────────────────┐
        │   MySQL Database      │
        │   (Port 3306)         │
        ├───────────────────────┤
        │ - Alerts Table        │
        │ - Hazards Table       │
        │ - EvacCenters Table   │
        └───────────────────────┘
```

## Clean Architecture Layers

```
┌─────────────────────────────────────────┐
│     BEANS.Api (Web API Layer)          │
│  - Controllers, SignalR Hub, Middleware │
│  - Entry point (Program.cs)             │
│  - Configuration (appsettings.json)     │
└──────────────┬──────────────────────────┘
               │ Depends on
               ▼
┌─────────────────────────────────────────┐
│   BEANS.Infrastructure (Persistence)    │
│  - EF Core, DbContext                   │
│  - Repositories (IRepository pattern)    │
│  - Service implementations              │
│  - Database migrations                  │
└──────────────┬──────────────────────────┘
               │ Implements
               ▼
┌─────────────────────────────────────────┐
│   BEANS.Application (Business Logic)    │
│  - Service interfaces                   │
│  - DTOs                                 │
│  - Data contracts                       │
└──────────────┬──────────────────────────┘
               │ Uses
               ▼
┌─────────────────────────────────────────┐
│     BEANS.Domain (Core Logic)          │
│  - Entities (Alert, Hazard, etc.)      │
│  - Value Objects (Coordinates)          │
│  - Business rules                       │
│  - Domain logic                         │
└─────────────────────────────────────────┘
```

## Data Flow - Create Alert

```
Frontend:
  User fills form → Submit
       │
       ▼
  AlertService (API Client)
  alertApi.createAlert(data)
       │
       ▼
  Axios POST /api/alerts
       │
       │
Backend:
       ▼
  AlertsController.CreateAlert()
       │
       ▼
  IAlertService.CreateAlertAsync()
       │
       ▼
  AlertService.CreateAlertAsync()
  (Maps DTO → Entity)
       │
       ▼
  AlertRepository.AddAsync()
  (EF Core operation)
       │
       ▼
  AppDbContext.Alerts.Add()
  AppDbContext.SaveChangesAsync()
       │
       ▼
  MySQL INSERT
       │
       ▼
  Return AlertDto
       │
       │
Frontend:
       ▼
  Response received
  Update UI / Context
  Show Toast notification
  Broadcast via SignalR
```

## Real-time Alert Flow - SignalR

```
Admin sends alert via Admin Panel
       │
       ▼
AlertsController.CreateAlert()
       │
       ▼
Save to Database
       │
       ▼
SignalR Hub - SendAlert(alertDto)
       │
       └─────────┬──────────────┐
               (broadcast)      │
                 │              │
       ┌─────────▼────────┐    │
       │  Connected       │    │
       │  Clients         │    │
       │  (Browsers)      │    │
       └─────────┬────────┘    │
             ▼                  │
    AlertsHub.ReceiveAlert()   │
    (event listener)           │
             │                 │
             ▼                 │
    Context.useAlerts()        │
    addAlert(alert)            │
             │                 │
             ▼                 │
    Update UI in real-time     │
    (No page refresh needed)   │
             
    All users see alert instantly!
```

## Component Hierarchy

```
App
├── Navbar
│   ├── Navigation Links
│   └── User Menu
├── Protected Routes
│   ├── Dashboard
│   │   └── Statistics Cards
│   ├── MapPage
│   │   └── MapView (Leaflet)
│   ├── Alerts
│   │   └── Alert Cards List
│   └── AdminPanel
│       ├── SendAlert Form
│       ├── Hazards Management
│       │   ├── Hazard Form
│       │   └── Hazard List
│       └── EvacCenters Management
│           ├── Center Form
│           └── Center List
├── Login
├── Register
├── Toast (Notification)
└── LoadingSpinner
```

## State Management Flow

```
Global State (Context API)
    │
    ├── AlertsContext
    │   ├── alerts: Alert[]
    │   ├── loading: boolean
    │   ├── error: string | null
    │   ├── addAlert(alert)
    │   ├── removeAlert(id)
    │   ├── updateAlert(alert)
    │   └── clearAlerts()
    │
    └── useAlerts() Hook
        └── Used in: Alerts page, Map page, Admin panel
        
Local State (Component)
    │
    ├── FormData (useState)
    ├── Loading (useState)
    └── Toast (useState)
```

## API Communication Pattern

```
Frontend Component
       │
       ├─ HTTP Request (Axios)
       │   POST /api/alerts
       │   Headers: { Authorization, Content-Type }
       │
       ▼
Backend Controller
       │
       ├─ Route: [HttpPost] CreateAlert()
       ├─ Validate input
       ├─ Call service layer
       │
       ▼
Business Logic (Service)
       │
       ├─ Map DTO → Entity
       ├─ Apply business rules
       ├─ Call repository
       │
       ▼
Data Access (Repository)
       │
       ├─ Use DbContext
       ├─ Execute DB query
       ├─ Save changes
       │
       ▼
Database (MySQL)
       │
       └─ Execute SQL command
       
Response Flow (Reverse)
       │
       ▼
Return mapped DTO + HTTP 200/201
       │
       ▼
Frontend receives response
       │
       ├─ Update state
       ├─ Show success toast
       └─ Refresh UI
```

## Deployment Architecture (Future)

```
┌─────────────────────────────────────────────┐
│          Client Browsers                    │
└──────────────────┬──────────────────────────┘
                   │
        ┌──────────┴──────────┐
        │                     │
        ▼                     ▼
   ┌─────────────┐    ┌──────────────┐
   │  CDN/Nginx  │    │  Load        │
   │  (Static)   │    │  Balancer    │
   └─────────────┘    └──────┬───────┘
                             │
                ┌────────────┴────────────┐
                │                        │
                ▼                        ▼
        ┌────────────────┐     ┌────────────────┐
        │  App Server 1  │     │  App Server 2  │
        │ (BEANS.Api)    │     │  (BEANS.Api)   │
        └────────┬───────┘     └────────┬───────┘
                 │                      │
                 └──────────┬───────────┘
                            │
                            ▼
                   ┌─────────────────┐
                   │  RDS MySQL      │
                   │  (Multi-AZ)     │
                   └─────────────────┘
```

## Error Handling Flow

```
API Request
    │
    ├─ Validation Error
    │  └─ Return 400 Bad Request
    │
    ├─ Not Found
    │  └─ Return 404 Not Found
    │
    ├─ Server Error
    │  ├─ Log exception
    │  └─ Return 500 Internal Server Error
    │
    └─ Success
       ├─ Return 200/201
       └─ Send data

Frontend
    │
    └─ Response Interceptor
       ├─ 401: Redirect to login
       ├─ Other errors: Show toast
       └─ Success: Update UI
```

---

## Key Architectural Decisions

✅ **Clean Architecture**: 4-layer separation for maintainability  
✅ **Repository Pattern**: Abstract data access  
✅ **Dependency Injection**: Loose coupling  
✅ **Async/Await**: Non-blocking operations  
✅ **SignalR**: Real-time capability without polling  
✅ **Context API**: Simple state management without Redux  
✅ **TailwindCSS**: Utility-first CSS approach  
✅ **React Router**: Client-side routing  

---

This architecture ensures:
- **Scalability**: Easy to add new features
- **Maintainability**: Clear separation of concerns
- **Testability**: Services can be mocked
- **Performance**: Efficient data flow
- **Security**: Input validation, error handling
