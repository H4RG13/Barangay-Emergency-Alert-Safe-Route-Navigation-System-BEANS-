# BEANS Setup Checklist

Complete this checklist to ensure BEANS is properly set up on your machine.

## ✅ Prerequisites

- [ ] .NET 8 SDK installed (`dotnet --version` shows 8.0+)
- [ ] Node.js 18+ installed (`node --version` shows 18+)
- [ ] MySQL Server installed and running
- [ ] MySQL user created with password
- [ ] Visual Studio Code installed
- [ ] Git installed

## 🗄️ Database Setup

- [ ] MySQL server is running
- [ ] Can connect to MySQL: `mysql -u root -p`
- [ ] Updated connection string in `src/BEANS.Api/appsettings.json`
- [ ] Tested connection credentials
- [ ] Created initial migration: `dotnet ef migrations add InitialCreate`
- [ ] Applied migration to database: `dotnet ef database update`
- [ ] Verified tables exist in MySQL:
  - [ ] Alerts table
  - [ ] Hazards table
  - [ ] EvacuationCenters table

## 🔧 Backend Setup

- [ ] Navigated to `src/BEANS.Api` directory
- [ ] Ran `dotnet restore` successfully
- [ ] All NuGet packages installed
- [ ] Verified all projects load:
  - [ ] BEANS.Domain
  - [ ] BEANS.Application
  - [ ] BEANS.Infrastructure
  - [ ] BEANS.Api
- [ ] Backend compiles without errors: `dotnet build`
- [ ] Backend runs successfully: `dotnet run`
- [ ] Can access Swagger UI: `https://localhost:7001/swagger`
- [ ] Can see all 3 controllers in Swagger
- [ ] HTTPS warning is expected (self-signed certificate)

## 🎨 Frontend Setup

- [ ] Navigated to `frontend` directory
- [ ] Ran `npm install` successfully
- [ ] All dependencies installed
- [ ] Verified `.env.development` file exists
- [ ] Environment variables are correct:
  - [ ] VITE_API_URL=https://localhost:7001/api
  - [ ] VITE_SIGNALR_URL=https://localhost:7001/hubs/alerts
- [ ] Frontend development server runs: `npm run dev`
- [ ] Can access frontend: `http://localhost:5173`
- [ ] No console errors in browser

## 🔗 Backend-Frontend Connection

- [ ] Both backend and frontend running simultaneously
- [ ] Frontend can load without errors
- [ ] CORS is working (check browser console)
- [ ] Can click through pages without network errors
- [ ] API calls complete successfully (check Network tab)
- [ ] SignalR connects successfully (check console for connection message)

## 🧪 Functional Testing

### Login & Navigation
- [ ] Can reach login page
- [ ] Can enter email and password
- [ ] Can log in (creates fake token)
- [ ] Redirected to dashboard
- [ ] Navigation bar appears
- [ ] All nav links visible for admin role

### Dashboard
- [ ] Dashboard loads without errors
- [ ] Statistics cards display
- [ ] Alerts count is correct
- [ ] Hazards count is correct
- [ ] EvacCenters count is correct

### Map Page
- [ ] Map page loads
- [ ] Map renders (Leaflet)
- [ ] Map is interactive (pan/zoom)
- [ ] Can see alert markers
- [ ] Can see hazard markers (yellow)
- [ ] Can see evac center markers (green)
- [ ] Clicking markers shows popup

### Alerts Page
- [ ] Alerts page loads
- [ ] Shows all alerts
- [ ] Alert cards display correctly
- [ ] Can see alert details (location, time, type)

### Admin Panel

#### Send Alerts
- [ ] "Send Alerts" tab accessible
- [ ] Form has all required fields
- [ ] Can fill in alert details
- [ ] Can submit form
- [ ] Success message appears
- [ ] Form clears after submission
- [ ] New alert appears in list
- [ ] New alert appears on map in real-time

#### Hazards Management
- [ ] "Hazards" tab accessible
- [ ] Existing hazards load
- [ ] Can click "Add Hazard" button
- [ ] Form appears for new hazard
- [ ] Can fill and submit hazard
- [ ] Hazard appears in list
- [ ] Can edit hazard
- [ ] Can delete hazard
- [ ] Confirmation dialog appears before delete

#### Evacuation Centers
- [ ] "Evacuation Centers" tab accessible
- [ ] Existing centers load
- [ ] Can click "Add Center" button
- [ ] Form appears for new center
- [ ] Can fill and submit center
- [ ] Center appears in list
- [ ] Can edit center
- [ ] Can delete center
- [ ] Capacity information displays

## 🔐 Authentication

- [ ] Fake auth working (login with any email/password)
- [ ] Token stored in localStorage
- [ ] User info stored in localStorage
- [ ] User displays in navbar after login
- [ ] Logout removes token
- [ ] Protected routes redirect to login when not authenticated

## 🚨 Error Handling

- [ ] API errors show error toast
- [ ] Network failures handled gracefully
- [ ] Loading states work correctly
- [ ] No unhandled promise rejections in console
- [ ] Can recover from errors

## 📱 UI/UX

- [ ] All pages responsive on different screen sizes
- [ ] Tailwind styling applies correctly
- [ ] Colors are consistent
- [ ] Buttons are clickable
- [ ] Forms are user-friendly
- [ ] Toast notifications appear and disappear
- [ ] Loading spinner works
- [ ] Navigation is intuitive

## 🔍 Development Tools

- [ ] VS Code can open project folder
- [ ] C# extension works (if using backend)
- [ ] Can set breakpoints in backend
- [ ] Can debug backend
- [ ] Browser DevTools work
- [ ] Can inspect React components
- [ ] Network tab shows API calls
- [ ] Console shows no major errors

## 📚 Documentation

- [ ] README.md read and understood
- [ ] INSTALLATION.md followed successfully
- [ ] QUICK_REFERENCE.md bookmarked
- [ ] ARCHITECTURE.md reviewed
- [ ] PROJECT_SUMMARY.md consulted

## 🚀 Ready to Develop

- [ ] Backend compiles without warnings
- [ ] Frontend builds without errors
- [ ] Can modify code and see live reload
- [ ] Can create new components
- [ ] Can call API endpoints
- [ ] Can run migrations
- [ ] Understand project structure
- [ ] Know where to add new features

## 🐛 Troubleshooting Done

- [ ] Verified MySQL is running
- [ ] Verified ports 7001 (backend) and 5173 (frontend) are available
- [ ] Checked database connection string
- [ ] Verified environment variables
- [ ] Checked browser console for errors
- [ ] Checked backend console for errors
- [ ] Verified CORS is enabled
- [ ] All NuGet and NPM packages updated

## 📝 Notes & Customizations

Document any custom changes made:

```
[ ] Changed database name: _______________
[ ] Changed backend port: _______________
[ ] Changed frontend port: _______________
[ ] Modified MySQL credentials: yes/no
[ ] Added custom entities: _______________
[ ] Customized styling: _______________
[ ] Other changes: _______________
```

## ✨ Optional Enhancements

- [ ] Installed browser DevTools extensions (React DevTools)
- [ ] Set up auto-formatter (Prettier)
- [ ] Set up linter
- [ ] Created git repository
- [ ] Made initial commit
- [ ] Set up VS Code settings
- [ ] Created .vscode/settings.json

## 🎓 Learning Resources

- [ ] Reviewed ASP.NET Core documentation
- [ ] Reviewed Entity Framework Core documentation
- [ ] Reviewed React documentation
- [ ] Reviewed TailwindCSS documentation
- [ ] Reviewed Leaflet.js documentation
- [ ] Reviewed SignalR documentation

---

## ✅ Final Checklist

- [ ] All prerequisites met
- [ ] Database setup complete
- [ ] Backend running successfully
- [ ] Frontend running successfully
- [ ] Can log in
- [ ] Can create alerts
- [ ] Can manage hazards
- [ ] Can manage evac centers
- [ ] Map displays correctly
- [ ] Real-time updates work
- [ ] UI is responsive
- [ ] No console errors
- [ ] Ready to start development

---

## 🎉 Setup Complete!

If all items are checked, your BEANS application is ready for development!

**Next steps:**
1. Review QUICK_REFERENCE.md for common tasks
2. Start implementing your features
3. Refer to ARCHITECTURE.md when adding new functionality
4. Read INSTALLATION.md if you encounter issues

**Happy Coding!** 🚀

---

**Checklist Date**: _______________  
**Completed By**: _______________  
**Notes**: 

