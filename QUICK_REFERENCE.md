# BEANS Development Quick Reference

Quick reference guide for common development tasks in BEANS.

## 🚀 Starting Development

```bash
# Terminal 1: Start Backend
cd src/BEANS.Api
dotnet run

# Terminal 2: Start Frontend
cd frontend
npm run dev
```

Access:
- Backend Swagger: `https://localhost:7001/swagger`
- Frontend: `http://localhost:5173`

## 🔐 Quick Login

Use any email/password (fake auth):
- Email: `admin@example.com`
- Password: `password123`

## 📝 Common Tasks

### Add a New API Endpoint

1. **Create DTOs** in `BEANS.Application/DTOs/`
```csharp
public class NewFeatureDto
{
    public int Id { get; set; }
    public string Name { get; set; }
}
```

2. **Create Entity** in `BEANS.Domain/Entities/`
```csharp
public class NewFeature
{
    public int Id { get; set; }
    public string Name { get; set; }
}
```

3. **Create Repository** in `BEANS.Infrastructure/Repositories/`
```csharp
public class NewFeatureRepository : IRepository<NewFeature>
{
    // Implement IRepository<T>
}
```

4. **Create Service** in `BEANS.Infrastructure/Services/`
```csharp
public class NewFeatureService : INewFeatureService
{
    // Implement service logic
}
```

5. **Create Controller** in `BEANS.Api/Controllers/`
```csharp
[ApiController]
[Route("api/[controller]")]
public class NewFeaturesController : ControllerBase
{
    // Implement endpoints
}
```

6. **Register in DI** in `BEANS.Api/Program.cs`
```csharp
builder.Services.AddScoped<NewFeatureRepository>();
builder.Services.AddScoped<INewFeatureService, NewFeatureService>();
```

7. **Update DbContext** in `BEANS.Infrastructure/Data/AppDbContext.cs`
```csharp
public DbSet<NewFeature> NewFeatures { get; set; }
```

8. **Create Migration**
```bash
cd src/
dotnet ef migrations add AddNewFeature -p BEANS.Infrastructure -s BEANS.Api
dotnet ef database update -p BEANS.Infrastructure -s BEANS.Api
```

### Add a New Frontend Page

1. **Create Component** in `src/pages/`
```jsx
import React from 'react';

const NewPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold">New Page</h1>
    </div>
  );
};

export default NewPage;
```

2. **Add Route** in `src/App.jsx`
```jsx
<Route
  path="/new-page"
  element={
    <ProtectedRoute>
      <NewPage />
    </ProtectedRoute>
  }
/>
```

3. **Add Navigation** in `src/components/Navbar.jsx`
```jsx
<Link to="/new-page" className={isActive('/new-page')}>
  New Page
</Link>
```

### Add a New Component

1. **Create file** in `src/components/`
2. **Export default** the component
3. **Import and use** in other components

Example:
```jsx
import MyComponent from '../components/MyComponent';

function App() {
  return <MyComponent />;
}
```

### Connect to Backend API

1. **Create API client** in `src/api/`
```javascript
import axiosClient from './axiosClient';

const myApi = {
  getAll: () => axiosClient.get('/myendpoint'),
  getById: (id) => axiosClient.get(`/myendpoint/${id}`),
  create: (data) => axiosClient.post('/myendpoint', data),
  update: (id, data) => axiosClient.put(`/myendpoint/${id}`, data),
  delete: (id) => axiosClient.delete(`/myendpoint/${id}`),
};

export default myApi;
```

2. **Use in component**
```jsx
import myApi from '../api/myApi';

function MyComponent() {
  const [data, setData] = useState([]);

  useEffect(() => {
    myApi.getAll().then(res => setData(res.data));
  }, []);

  return <div>{/* ... */}</div>;
}
```

### Use Context (Global State)

```jsx
import { useAlerts } from '../context/AlertsContext';

function MyComponent() {
  const { alerts, addAlert } = useAlerts();

  return <div>{/* Use alerts */}</div>;
}
```

### Add Form Validation

```jsx
const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};
  if (!formData.name) newErrors.name = 'Name is required';
  if (!formData.email) newErrors.email = 'Email is required';
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleSubmit = (e) => {
  e.preventDefault();
  if (!validate()) return;
  // Submit form
};
```

### Show Toast Notification

```jsx
import Toast from '../components/Toast';

function MyComponent() {
  const [toast, setToast] = useState(null);

  const handleAction = () => {
    try {
      // Do something
      setToast({ type: 'success', message: 'Success!' });
    } catch (error) {
      setToast({ type: 'error', message: 'Error!' });
    }
  };

  return (
    <>
      <button onClick={handleAction}>Click</button>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}
```

## 🗂️ File Organization

### Backend Structure
```
BEANS.Api/
├── Controllers/        # API endpoints
├── Hubs/              # SignalR hubs
├── Properties/        # Launch settings
├── Program.cs         # DI & middleware setup
└── appsettings.json   # Configuration

BEANS.Application/
├── DTOs/              # Data transfer objects
└── Services/          # Service interfaces

BEANS.Infrastructure/
├── Data/              # EF Core DbContext
├── Repositories/      # Data access
└── Services/          # Service implementations

BEANS.Domain/
├── Entities/          # Domain models
└── ValueObjects/      # Value objects
```

### Frontend Structure
```
frontend/src/
├── api/               # API clients
├── components/        # Reusable components
├── context/           # Global state
├── hooks/             # Custom hooks
├── pages/             # Page components
├── App.jsx            # Main app
└── main.jsx           # Entry point
```

## 🔍 Debugging Tips

### Backend
```csharp
// Add breakpoint
System.Diagnostics.Debugger.Break();

// Log debug info
_logger.LogDebug("Debug message: {0}", variable);

// Exception details
catch (Exception ex)
{
    _logger.LogError(ex, "Error details");
}
```

### Frontend
```javascript
// Console logging
console.log('Debug:', data);
console.error('Error:', error);

// React DevTools
// Install React DevTools browser extension

// Vite debug
// Add ?__inspect to URL

// Check network
// Open DevTools → Network tab
```

## 📊 Database Queries

### Using EF Core

```csharp
// Get all
var items = await _context.Items.ToListAsync();

// Get by ID
var item = await _context.Items.FindAsync(id);

// Filter
var items = await _context.Items.Where(i => i.Active).ToListAsync();

// Order
var items = await _context.Items.OrderBy(i => i.Name).ToListAsync();

// Include related
var items = await _context.Items.Include(i => i.Details).ToListAsync();

// Add
_context.Items.Add(new Item { Name = "Test" });

// Update
_context.Items.Update(item);

// Delete
_context.Items.Remove(item);

// Save
await _context.SaveChangesAsync();
```

## 🎯 Project Structure Overview

```
BEANS/
├── src/
│   ├── BEANS.Domain/        (Entities, ValueObjects)
│   ├── BEANS.Application/   (DTOs, Interfaces)
│   ├── BEANS.Infrastructure/(DbContext, Repositories, Services)
│   └── BEANS.Api/           (Controllers, Hubs, Program.cs)
├── frontend/                (React + Vite + Tailwind)
├── README.md               (Project documentation)
├── INSTALLATION.md         (Setup guide)
└── QUICK_REFERENCE.md      (This file)
```

## 💡 Best Practices

- ✅ Use dependency injection for services
- ✅ Implement error handling
- ✅ Log important operations
- ✅ Use async/await
- ✅ Validate user input
- ✅ Use meaningful names
- ✅ Comment complex logic
- ✅ Keep components small
- ✅ Reuse components
- ✅ Test before committing

## 🚨 Common Mistakes

- ❌ Not awaiting async calls
- ❌ Modifying state directly
- ❌ Forgetting error handling
- ❌ Not updating migrations
- ❌ Hardcoding URLs/credentials
- ❌ Missing null checks
- ❌ Infinite loops in useEffect

## 📞 Getting Help

- Check README.md for overview
- Check INSTALLATION.md for setup issues
- Check logs: `dotnet run` output or browser console
- Google the error message
- Check official documentation

---

**Happy Coding!** 🎉
