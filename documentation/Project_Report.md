# Harambee Platform - System Documentation

## 1. System Overview
**Harambee** is a crowdfunding platform designed to simulate community fundraising (similar to M-Pesa donations). It consists of two main parts:
*   **Backend (Spring Boot)**: Manages data, processes donations, and enables the API.
*   **Frontend (React)**: Provides the user interface for viewing projects and making donations.

### Architecture
`Frontend (React)` <--> `API (JSON)` <--> `Backend (Spring Boot)` <--> `Database (H2 In-Memory)`

---

## 2. File Structure & Functions

### Backend (`/backend`)
Located in `src/main/java/com/harambee/backend/`:

| File | Type | Function |
| :--- | :--- | :--- |
| **`BackendApplication.java`** | Entry Point | Starts the Spring Boot application. |
| **`config/CorsConfig.java`** | Configuration | Allows the Frontend (port 5173/5174) to talk to the Backend (port 8080). |
| **`config/DataSeeder.java`** | Utility | Automatically checks if the DB is empty and adds sample projects on startup. |
| **`controller/ProjectController.java`** | API Layer | Handles HTTP requests for Projects (e.g., `GET /api/projects`). |
| **`controller/DonationController.java`** | API Layer | Handles HTTP requests for Donations (e.g., `POST /api/donate`). Contains the validation logic. |
| **`model/Project.java`** | Entity | Defines the Project database table structure (id, name, target, currentAmount). |
| **`model/Donation.java`** | Entity | Defines the Donation database table structure (id, amount, donor, timestamp). |
| **`repository/ProjectRepository.java`** | Data Access | Interface that provides methods to save/find Projects in the DB. |
| **`repository/DonationRepository.java`** | Data Access | Interface that provides methods to save/find Donations in the DB. |
| **`resources/application.properties`** | Config | Database settings and server port configuration. |

### Frontend (`/frontend`)
Located in `src/`:

| File | Function |
| :--- | :--- |
| **`main.jsx`** | The entry point that renders the React app into the HTML `root`. |
| **`App.jsx`** | The main page. It fetches data, manages state (loading, modal open/close), and coordinates the layout. |
| **`api.js`** | Contains functions (`fetchProjects`, `submitDonation`) to communicate with the Backend. |
| **`components/ProjectCard.jsx`** | A reusable UI component that displays a single project's details and progress bar. |
| **`components/DonationModal.jsx`** | The pop-up form for entering donation details (Amount, Phone Number). |
| **`index.css`** | Global styles, fonts, and Tailwind directives. |
| **`tailwind.config.js`** | Configuration for styling (colors, fonts, animations). |
| **`postcss.config.js`** | Plugin configuration required to process Tailwind CSS. |

---

## 3. Workflows

### A. Viewing Projects (Load Data)
1.  **User** opens the app.
2.  **`App.jsx`** calls `fetchProjects()` from `api.js`.
3.  **Frontend** sends `GET http://localhost:8080/api/projects`.
4.  **`ProjectController`** receives the request and asks `ProjectRepository` for all projects.
5.  **Database** returns the list.
6.  **Backend** sends JSON back to Frontend.
7.  **`App.jsx`** updates its state and renders a `ProjectCard` for each project.

### B. Making a Donation
1.  **User** clicks "Donate via M-Pesa" on a card.
2.  **`DonationModal`** opens. User enters Amount (e.g., 500) and Phone.
3.  **User** clicks "Pay Now".
4.  **`App.jsx`** calls `submitDonation()` from `api.js`.
5.  **Frontend** sends `POST http://localhost:8080/api/donate` with the data.
6.  **`DonationController`** validates the input (amount > 0).
7.  **Backend** updates the `Project`'s current amount and saves the `Donation` record.
8.  **Backend** returns a success message.
9.  **`App.jsx`** closes the modal, shows a success message, and re-fetches data to update the progress bars.

---

## 4. Usage Guide

### Prerequisites
*   Java 17+
*   Node.js 18+

### 5. Command Cheatsheet

#### First Time Setup
Run these commands once to install dependencies.

**Backend:**
```bash
cd backend
./mvnw clean install
```

**Frontend:**
```bash
cd frontend
npm install
```

#### Running the App (Daily Usage)
You need two separate terminals.

**Terminal 1: Start Backend**
```bash
cd backend
./mvnw spring-boot:run
```
*   Server will start at: `http://localhost:8080`

**Terminal 2: Start Frontend**
```bash
cd frontend
npm run dev
```
*   Server will start at: `http://localhost:5173`

#### Troubleshooting Commands
*   **Kill port 8080 (Linux/Mac):** `lsof -t -i:8080 | xargs kill -9`
*   **Kill port 5173 (Linux/Mac):** `lsof -t -i:5173 | xargs kill -9`
