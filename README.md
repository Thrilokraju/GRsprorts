# GR Sports - Premium Sports Facility Booking System

GR Sports is a modern web application for managing sports facility bookings, equipment inventory, and user memberships. It provides a seamless experience for users to book courts, purchase equipment, and view their certificates.

## 🚀 Tech Stack & Versions

The project is built using the following core technologies and libraries:

| Technology         | Version    | Purpose                                      |
| ------------------ | ---------- | -------------------------------------------- |
| **React**          | ^18.2.0    | Frontend UI library                          |
| **Vite**           | ^5.2.0     | Next Generation Frontend Tooling             |
| **TypeScript**     | ^5.2.2     | Typed Superset of JavaScript                 |
| **Ant Design**     | ^5.12.2    | Enterprise-class UI Design Language & Library |
| **react-router-dom** | ^6.20.1  | Declarative routing for React                |
| **Recharts**       | ^2.10.3    | Composable charting library                  |
| **Day.js**         | ^1.11.10   | Lightweight date & time manipulation         |
| **Tailwind CSS**   | (Integrated via classNames) | Utility-first CSS framework (Styling approach) |

---

## 📦 Data Payloads & Structures

For detailed information on the data structures and payloads used in this application (User, Booking, SportsItem, Service), please refer to the dedicated [PAYLOADS.md](./PAYLOADS.md) file.

## 🔄 Project Flow

The application serves two primary user roles: **Customers** and **Admins**. Below is the high-level flow for the Customer journey.

```mermaid
graph TD
    A[Landing Page] -->|Login/Sign Up| B(User Dashboard)
    
    subgraph Booking Service
    B --> C{Choose Service}
    C -->|Badminton/Cricket| D[Select Date & Slot]
    D --> E[Make Payment]
    E --> F[Booking Confirmed]
    end
    
    subgraph Sports Store
    B --> G[Browse Equipment]
    G --> H[View Details]
    H --> I[Check Stock & Location]
    end
    
    subgraph Profile & History
    B --> J[My Bookings]
    J --> K[View History]
    K --> L[Download Invoice]
    end
```

### 1. Customer Journey
*   **Authentication:** Secure Login/Sign-up to access the platform.
*   **Facility Booking:** Browse available sports facilities, select specific time slots, and complete booking with payment.
*   **Sports Store:** Explore inventory, check real-time stock availability, and view product details including location.
*   **Management:** View past bookings, check status (Confirmed/Pending), and download professional invoices.

### 2. Admin Journey
*   **Dashboard:** View platform analytics, revenue stats, and inventory overview.
*   **Booking Management:** Oversee all user bookings, manage schedules, and handling cancellations.
*   **Inventory Control:** Manage stock levels for the sports store.

## 🛠️ scripts

-   `npm run dev` - Start development server
-   `npm run build` - Build for production
-   `npm run lint` - Run ESLint checks
-   `npm run preview` - Preview production build
