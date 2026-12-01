# Cooperative Public Health - Solidarite

A full-stack web application for a Tunisian public-health cooperative. It presents member services and benefits, grants, loans, insurance, educational partnerships, restaurants, contact information, and a member account area.

The interface is primarily in French and Arabic. It is built with React and Vite on the frontend and Express/MySQL on the backend.

## Features

- Cooperative presentation and member information
- Service overview
- Grant and assistance information
- Social loan and seniority calculator
- Insurance offers
- Educational and commercial partnerships
- Restaurant benefits and location information
- Contact form interface
- Member registration and login
- Protected member profile route
- Responsive navigation and page layouts

## Screenshots

### Home and Main Sections

| Home page | FAQ |
|---|---|
| ![Home page](docs/screenshots/01-home.png) | ![FAQ page](docs/screenshots/02-faq.png) |

| Services | Social loan |
|---|---|
| ![Services page](docs/screenshots/03-services.png) | ![Social loan page](docs/screenshots/04-loans.png) |

### Benefits and Cooperative Services

| Seniority calculator | Educational partnerships |
|---|---|
| ![Seniority calculator](docs/screenshots/05-seniority-calculator.png) | ![Educational partnerships](docs/screenshots/06-partnerships.png) |

| Vehicle insurance | Restaurant benefits |
|---|---|
| ![Vehicle insurance](docs/screenshots/07-insurance.png) | ![Restaurant benefits](docs/screenshots/08-restaurants.png) |

### Search, Member Area and Contact

| Restaurant search and list | Member profile |
|---|---|
| ![Restaurant search](docs/screenshots/12-restaurants-search.png) | ![Member profile](docs/screenshots/10-member-profile.png) |

| Restaurant cards | Contact page |
|---|---|
| ![Restaurant cards](docs/screenshots/09-restaurants-list.png) | ![Contact page](docs/screenshots/11-contact.png) |

## Tech Stack

### Frontend

- React 19
- Vite 8
- React Router
- Axios
- Bootstrap 5
- Lucide React and React Icons
- Leaflet / React Leaflet
- CSS

### Backend

- Node.js
- Express 5
- MySQL
- CORS
- Nodemon

## Project Structure

```text
firstP/
├── public/                 # Public browser assets
├── docs/
│   └── screenshots/        # Organized project screenshots
├── server/
│   ├── server.js           # Express API and MySQL connection
│   ├── setupDB.js          # MySQL database/table setup script
│   └── package.json
├── src/
│   ├── components/         # Reusable UI components
│   ├── context/            # Authentication context
│   ├── data/               # Static service and offer data
│   ├── elements/           # Client management elements
│   ├── pages/              # Application pages
│   ├── routes/             # Protected route component
│   └── services/           # API service layer
├── images/                 # Source image assets
├── package.json
└── vite.config.js
```

## API Endpoints

The Express server runs at `http://localhost:5000`.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/login` | Authenticate a member |
| `POST` | `/register` | Create a member login |
| `POST` | `/add_user` | Create client details and login credentials |
| `GET` | `/clients` | Retrieve client details |

## Database

The backend expects a MySQL database named `client`.

The default database configuration in `server/server.js` is:

```text
Host: localhost
Port: 3306
User: root
Password: (empty)
Database: client
```

The setup script creates the required tables:

- `client_details`: member details such as name, surname, age, and gender
- `login`: usernames and passwords

### Password Security Notice

The current educational project stores passwords as plain text and does not use a session or JWT authentication system. Before deploying publicly, add password hashing (for example, bcrypt or Argon2), environment variables, input validation, HTTPS, and a secure session or token system.

## Prerequisites

- Node.js 18 or newer
- npm
- MySQL or MariaDB

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd server
npm install
cd ..
```

### 4. Create the MySQL database

Connect to MySQL and run:

```sql
CREATE DATABASE client;
```

Then update `server/server.js` if MySQL does not use the default host, port, username, password, or database name.

### 5. Initialize the tables

Run the setup script from the project root:

```bash
node server/setupDB.js
```

This creates the `client_details` and `login` tables and inserts the test account:

```text
Username: shaima
Password: 123456
```

The test account is for local development only.

## Running the Project

Start the backend:

```bash
cd server
npm start
```

The API will be available at `http://localhost:5000`.

In a second terminal, start the frontend:

```bash
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## Available Frontend Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Available Backend Scripts

Inside `server/`:

| Command | Description |
|---|---|
| `npm start` | Start `server.js` with Node.js |
| `npm run dev` | Start the server with Nodemon |

## Routes

| Route | Description |
|---|---|
| `/` | Home page |
| `/services` | Cooperative services |
| `/grants` | Grants and assistance |
| `/loans` | Social loans |
| `/insurance` | Insurance offers |
| `/partnerships` | Educational partnerships |
| `/restaurants` | Restaurant benefits |
| `/contact` | Contact page |
| `/login` | Member login |
| `/register` | Member registration |
| `/espace-adherent/profile` | Protected member profile |
| `/clients` | Client management page |

## Current Status and Limitations

- Most public offers use local frontend data.
- The contact form currently uses a simulated frontend response.
- The frontend API service contains placeholders for a future Spring Boot REST API.
- Authentication is connected to the local Express/MySQL backend.
- Database credentials should be moved to environment variables before deployment.
- Passwords must be hashed before the project is used in production.

## Production Improvements

- Hash passwords with Argon2 or bcrypt
- Use environment variables for database credentials and API URLs
- Add server-side validation and rate limiting
- Use secure JWT or session authentication
- Add database migrations and seed files
- Integrate the contact form with a real mail or backend service
- Replace mock offer data with a database-backed API
- Add automated tests and CI/CD

## Future Perspectives

The project can evolve into a complete digital platform for cooperative members. Future perspectives include a database-backed administration area, secure authentication with password protection, online applications for grants and loans, personalized member dashboards, real-time notifications, and integration with a production REST API. The platform may also add mobile support and tools for managing partnerships and member services more efficiently.

## Author

Project developed for the Cooperative Public Health - Solidarite.
