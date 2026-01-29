# Vin Agency App - Complete Setup Manual

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Running the Application](#running-the-application)
5. [Using the App](#using-the-app)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before starting, ensure you have the following installed:

### Required Software
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (Community Edition) - [Download](https://www.mongodb.com/try/download/community)
- **Android Studio** - [Download](https://developer.android.com/studio)
- **JDK 17** (Java Development Kit)
- **Git** (optional, for version control)

### Android Studio Setup
1. Install Android Studio
2. Open Android Studio → Tools → SDK Manager
3. Install:
   - Android SDK Platform 33 or higher
   - Android SDK Build-Tools
   - Android Emulator
4. Create an Android Virtual Device (AVD):
   - Tools → Device Manager → Create Device
   - Select a phone model (e.g., Pixel 5)
   - Choose a system image (API 33 or higher)
   - Finish setup

### Environment Variables
Add to your system PATH:
- `C:\Users\[YourUsername]\AppData\Local\Android\Sdk\platform-tools`
- `C:\Users\[YourUsername]\AppData\Local\Android\Sdk\tools`

---

## Backend Setup

### Step 1: Verify MongoDB Installation

1. **Check if MongoDB is running:**
   ```powershell
   # Open MongoDB Compass and connect to:
   mongodb://localhost:27017/
   ```

2. **If MongoDB is not running:**
   - Windows: Search for "Services" → Find "MongoDB" → Right-click → Start
   - Or manually start:
     ```powershell
     mongod --dbpath "C:\Program Files\MongoDB\Server\[version]\data"
     ```

### Step 2: Install Backend Dependencies

```powershell
cd D:\projects\vin_agency\backend
npm install
```

### Step 3: Configure Backend

The `.env` file is already configured:
```
PORT=4000
MONGODB_URI=mongodb://localhost:27017/vinagency
```

### Step 4: Start Backend Server

```powershell
cd D:\projects\vin_agency\backend
node server.js
```

**Expected Output:**
```
🚀 Server running on http://localhost:4000
📱 For Android emulator: http://10.0.2.2:4000
✅ Connected to MongoDB
```

**Keep this terminal window open!** The backend must be running for sync to work.

---

## Frontend Setup

### Step 1: Install React Native Dependencies

```powershell
cd D:\projects\vin_agency\VinAgency
npm install
```

### Step 2: Verify Android Configuration

Check that these files exist:
- `android/local.properties` (should have your SDK path)
- `android/app/src/main/AndroidManifest.xml` (should have camera permissions)

### Step 3: Start Metro Bundler

Open a **new terminal** and run:
```powershell
cd D:\projects\vin_agency\VinAgency
npm start
```

**Expected Output:**
```
Metro waiting on http://localhost:8081
```

**Keep this terminal window open!**

---

## Running the Application

### Step 1: Start Android Emulator

1. Open Android Studio
2. Tools → Device Manager
3. Click the ▶️ (Play) button next to your AVD
4. Wait for the emulator to fully boot (you should see the home screen)

### Step 2: Build and Install the App

Open a **third terminal** and run:
```powershell
cd D:\projects\vin_agency\VinAgency
npm run android
```

**What happens:**
- Gradle builds the Android app
- App installs on the emulator
- App launches automatically

**First build takes 2-5 minutes. Subsequent builds are faster.**

### Step 3: Verify App is Running

You should see the login screen with two options:
- Vinayak Agency
- Vinayak Motors

---

## Using the App

### Login
**Test Credentials:**
- Username: `amol`
- Password: `1234`

Select either organization (Agency or Motors) - each has separate data.

### Dashboard Features

1. **View Statistics:**
   - Total Customers
   - Total Orders (coming soon)
   - Revenue (coming soon)
   - Total Products

2. **Quick Actions (via Menu ☰):**
   - Add Customer
   - Add Product
   - Add Category
   - Sync Data

### Adding a Customer

1. Menu → Add Customer
2. Fill in:
   - Name (required)
   - Phone (required)
   - Email (optional)
   - Address (optional)
3. Click "Save Customer"
4. View in: Dashboard → Customer card

### Adding a Product

1. Menu → Add Product
2. Fill in:
   - Category (required)
   - Name (required)
   - Quantity (required)
   - Price (required)
   - Price After Discount (optional)
   - GST Slab (required)
   - Description (optional)
3. **Add Photos:**
   - Click "Add Photos" button
   - Choose "Take Photo" or "Choose from Library"
   - Add up to 5 images
   - Click the ⭐ star button to set main image
4. Click "Save Product"
5. View in: Dashboard → Products card

### Syncing Data to MongoDB

1. Menu → Sync Data
2. Watch the sync status:
   - "Syncing..." → Uploading to database
   - "Synced" → Successfully saved
   - "Failed" → Check backend is running

3. **Verify in MongoDB Compass:**
   - Connect to `mongodb://localhost:27017/`
   - Database: `vinagency`
   - Collections: `customers`, `products`, `categories`

### Managing Data

**Customers:**
1. Dashboard → Total Customers card
2. Search customers by name/phone
3. Click on a customer → View details
4. Edit ✏️ or Delete 🗑️ buttons

**Products:**
1. Dashboard → Total Products card
2. Search products by name/category
3. Click on a product → View all details + images
4. Swipe through images in modal
5. Edit ✏️ or Delete 🗑️ buttons

---

## Troubleshooting

### Backend Issues

**Problem: "Cannot connect to MongoDB"**
```powershell
# Check if MongoDB is running:
# Open MongoDB Compass → Connect to mongodb://localhost:27017/

# If fails, start MongoDB service:
# Windows: Services → MongoDB → Start
```

**Problem: "Port 4000 already in use"**
```powershell
# Find and kill the process:
netstat -ano | findstr :4000
taskkill /PID [ProcessID] /F

# Then restart backend:
cd D:\projects\vin_agency\backend
node server.js
```

**Problem: "Module not found"**
```powershell
cd D:\projects\vin_agency\backend
rm -rf node_modules
npm install
```

---

### Frontend Issues

**Problem: "Metro bundler not running"**
```powershell
# Kill any existing Metro instances:
taskkill /F /IM node.exe

# Restart Metro:
cd D:\projects\vin_agency\VinAgency
npm start
```

**Problem: "Build failed - SDK not found"**
1. Open Android Studio
2. File → Project Structure → SDK Location
3. Copy the Android SDK path
4. Create/edit `android/local.properties`:
   ```
   sdk.dir=C:\\Users\\[YourUsername]\\AppData\\Local\\Android\\Sdk
   ```

**Problem: "App crashes on camera open"**
- The app was already fixed with camera permissions
- If still crashes, go to emulator Settings → Apps → VinAgency → Permissions → Enable Camera

**Problem: "Images not displaying"**
- Check that images were selected successfully
- The image URI should be visible in the thumbnail
- Try selecting from gallery instead of camera

**Problem: "Unable to load script"**
```powershell
# Clear cache and rebuild:
cd D:\projects\vin_agency\VinAgency
npm start -- --reset-cache

# In another terminal:
npm run android
```

**Problem: "App installed but won't open"**
```powershell
# Uninstall and reinstall:
adb uninstall com.vinagency
npm run android
```

---

### Emulator Issues

**Problem: "Emulator won't start"**
1. Close Android Studio
2. Open Task Manager → End all `qemu` processes
3. Restart Android Studio → Start emulator

**Problem: "Emulator is slow"**
1. Android Studio → AVD Manager → Edit your AVD
2. Show Advanced Settings
3. RAM: 4096 MB (minimum)
4. VM heap: 256 MB
5. Enable Hardware Acceleration (HAXM/Hyper-V)

---

## Terminal Checklist

For the app to work properly, you need **3 terminals running simultaneously:**

### Terminal 1: Backend Server
```powershell
cd D:\projects\vin_agency\backend
node server.js
# Should show: ✅ Connected to MongoDB
```

### Terminal 2: Metro Bundler
```powershell
cd D:\projects\vin_agency\VinAgency
npm start
# Should show: Metro waiting on http://localhost:8081
```

### Terminal 3: Android Emulator (one-time per session)
```powershell
cd D:\projects\vin_agency\VinAgency
npm run android
# Builds and installs the app
# This terminal can be closed after app launches
```

---

## Quick Start Command Summary

```powershell
# 1. Start MongoDB (if not auto-started)
# Check MongoDB Compass: mongodb://localhost:27017/

# 2. Terminal 1 - Backend
cd D:\projects\vin_agency\backend
node server.js

# 3. Terminal 2 - Metro (in a new terminal)
cd D:\projects\vin_agency\VinAgency
npm start

# 4. Terminal 3 - Build App (in a new terminal, after emulator is running)
cd D:\projects\vin_agency\VinAgency
npm run android
```

---

## App Features Summary

✅ **Dual Organization Support**
- Vinayak Agency
- Vinayak Motors
- Separate data for each

✅ **Customer Management**
- Add, edit, delete customers
- Search and pagination
- Store contact details

✅ **Product Management**
- Add, edit, delete products
- Multiple images (up to 5)
- Main image selection
- Categories and GST slabs
- Price and discount management
- Stock tracking

✅ **Data Persistence**
- Local storage (AsyncStorage)
- Remote sync (MongoDB)
- Organization-specific data

✅ **Modern UI**
- Material Design 3
- Purple & Orange theme
- Responsive layouts
- Image galleries

---

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Verify all terminals are running
3. Check MongoDB Compass connection
4. Review terminal output for errors

---

## File Structure

```
D:\projects\vin_agency\
├── backend\                    # Node.js Backend
│   ├── models\
│   │   ├── Customer.js
│   │   ├── Product.js
│   │   └── Category.js
│   ├── server.js              # Main server file
│   ├── package.json
│   └── .env                   # Environment config
│
└── VinAgency\                 # React Native App
    ├── android\               # Android native code
    ├── src\
    │   ├── screens\
    │   │   ├── LoginScreen.tsx
    │   │   ├── DashboardScreen.tsx
    │   │   ├── AddCustomerScreen.tsx
    │   │   ├── CustomerListScreen.tsx
    │   │   ├── AddProductScreen.tsx
    │   │   └── ProductListScreen.tsx
    │   ├── components\
    │   │   └── AppDrawer.tsx
    │   └── constants\
    │       ├── organizations.ts
    │       └── api.ts
    ├── App.tsx               # Main app component
    └── package.json
```

---

## Additional Notes

- **Data is saved locally** even without backend running
- **Sync is optional** - app works offline
- **Each organization** has completely separate data
- **Images are stored** as base64 URIs locally
- **Logout** does not delete data, only changes user
