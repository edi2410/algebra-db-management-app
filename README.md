# 🧩 Advanced Client Scripting Project — Database Management App

## 📖 Overview
This project is a **database management application** built with **React** and **Redux Toolkit** as part of the *Advanced Client Scripting* course.

It allows:
- Anonymous users to view a list of customers (name, surname, email, phone, city)
- Registered users to **add, edit, and delete**:
    - Customers
    - Customer bills
    - Bill items

The app supports sorting, searching, and pagination (10, 20, 50 rows), and is fully responsive — working across desktop and mobile devices.

---

## 🧰 Tech Stack

### ⚙️ Core
- **React 19** — SPA (Single Page Application) with component-based structure
- **Vite** — fast modern build tool for React
- **Redux Toolkit + Redux Persist** — global state management and data persistence
- **React Router DOM** — multi-view navigation (SPA routing)
- **Axios** — HTTP client for API communication

### 🎨 UI & Styling
- **Tailwind CSS** — responsive and modern styling
- **shadcn/ui** — for pre-styled components built on top of Radix primitives
- **Lucide React Icons** — modern, clean icon set
- **Sonner** — toast notifications
- **tw-animate-css** — simple animations for better UX

---

## 🧠 Learning Outcomes

### ✅ LO1 — ES5 Usage
- Implemented ES5 JavaScript concepts such as functions, callbacks, and module imports.
- DOM manipulation handled automatically by React components.

### ✅ LO2 — ES6 Usage
The project demonstrates:
- `let` and `const` for variable declarations
- **Arrow functions** for concise logic
- **Template literals** for dynamic strings (e.g., API URLs)
- **Destructuring** for cleaner props and state handling
- **Classes and modules** (ES6 module imports/exports used across slices and components)
- **React for dynamic styling** via Tailwind class manipulation and conditional classes

### ✅ LO3 — Understanding React
React was chosen because it:
- Allows a **component-based architecture**
- Enables **SPA navigation** without full page reloads
- Simplifies **DOM updates** and **state synchronization**
- Provides **reactive UI updates** when Redux state changes

### ✅ LO4 — Use of React Libraries
At least **three React libraries** are used (more in fact):
1. `react-router-dom` — for SPA routing
2. `@reduxjs/toolkit` & `react-redux` — state management
3. `shadcn/ui` (with Radix primitives) — UI components
4. `redux-persist` — saves Redux data after page reload
5. `sonner` — notification handling
6. `lucide-react` — icons

---

## 🧩 Features

### 👤 Anonymous User
- Can view all customers
- Can search, sort, and paginate results

### 🔐 Authenticated User
- Can add, edit, and delete customers
- Can manage bills and bill items
- Has persistent login state via `redux-persist`

### 📱 Responsive Design
- Fully responsive layout using **TailwindCSS**
- Mobile-friendly navigation and dialogs

---

## 💾 Data Management
- API communication handled via **Axios**
- Global app state handled by **Redux Toolkit slices** (`createSlice`, `createAsyncThunk`)
- State persistence handled by **Redux Persist** (`localStorage`)
- Async loading states and error handling built-in

---

## 🚀 Getting Started

#### 1️⃣ Clone the repository
```bash
git clone https://github.com/yourusername/dma.git
cd dma
```
#### 2️⃣ Install dependencies
```bash
npm install
```

#### 3️⃣ Run the development server
```bash
npm run dev
```

#### 4️⃣ Build for production
```bash
npm run build
```

#### 5️⃣ Preview the build
```bash
npm run preview
```

## 🔑 Authentication

The application uses **JWT-based authentication**.
- Users log in through the `/auth/login` endpoint.
- The received JWT token is securely stored in **`sessionStorage`**.
- All subsequent API requests automatically include this token in the `Authorization` header via Axios interceptors.
- If the token is invalid or expired, the user is automatically redirected to the login page and notified with a toast message.

---

## 🗄️ Backend

The backend part of the project is located in the **`/api`** folder.  
It contains a simple RESTful API built to handle all CRUD operations for customers, bills, and related entities.


## 🌐 API Endpoints

All data operations are handled through RESTful API endpoints hosted at `http://localhost:3000`.  
Below is an overview of the key endpoints:

| Resource       | URL                             |
|----------------|----------------------------------|
| **Auth Login** | `/auth/login`                    |
| **Register**   | `/auth/register`                 |
| **Customer**   | `/Customer`                      |
| **Bill**       | `/Bill`                          |
| **Bill Items** | `/BillItem`                      |
| **City**       | `/City`                          |
| **Product**    | `/Product`                       |
| **Category**   | `/Category`                      |
| **Subcategory**| `/SubCategory`                   |

All API requests are made through a custom-configured **Axios** instance (`api.js`) which handles:
- Automatic JWT token injection
- Base URL configuration
- Centralized error handling
- Toast notifications for errors or unauthorized access

---

## 🔄 State Persistence

The application uses **Redux Persist** to save key parts of the Redux state (e.g. `auth`, `ui`) to `localStorage`.  
This ensures:
- The user remains logged in after a page reload
- UI preferences are restored automatically
- State is rehydrated seamlessly on app startup

Configuration is done in `store.js` using `persistReducer` and `PersistGate` in the app’s root component.

---

## 🧮 Example Features

- **Customer Sorting:** by ID, Name, Email, or City
- **Pagination Control:** choose to display 10, 20, or 50 customers per page
- **Search Box:** filter customers dynamically by name, email, or other fields
- **Dialog Forms:** add, edit, or delete entities via confirmation modals
- **Mobile-Friendly Design:** fully responsive and optimized for smaller screens
---



## 👨‍💻 Author
**Student:** *Edi Graovac*  
**Course:** Advanced Client Scripting  
**Year:** 2025  
