# Engineering Faculty MIS - Hapugala

A Management Information System (MIS) for the Engineering Faculty at Hapugala, built with React, TypeScript, Laravel, and MySQL.

## Project Structure

This project is organized into two main parts:

```
mis-project/
├── frontend/               # React TypeScript frontend
│   ├── src/
│   │   ├── App.tsx        # Main React component
│   │   ├── main.tsx       # React entry point
│   │   └── index.css      # Global styles
│   ├── public/
│   │   └── university-logo.jpeg
│   ├── package.json       # Frontend dependencies
│   ├── vite.config.ts     # Vite configuration
│   └── tsconfig.json      # TypeScript configuration
├── backend/                # Laravel PHP backend
│   ├── app/               # Laravel application logic
│   ├── config/            # Laravel configuration
│   ├── database/          # Database migrations and seeders
│   ├── resources/         # Views and assets
│   ├── routes/            # API and web routes
│   ├── storage/           # File storage
│   ├── tests/             # PHP tests
│   ├── vendor/            # Composer dependencies
│   ├── artisan            # Laravel command line tool
│   ├── composer.json      # PHP dependencies
│   └── .env               # Environment configuration
├── build-frontend.bat     # Frontend build script
└── dev-frontend.bat       # Frontend development script
```

## Features

- **Modern UI/UX**: Clean and responsive design with beautiful animations
- **TypeScript**: Full type safety for better development experience
- **React Frontend**: Modern component-based architecture with separate frontend folder
- **Laravel Backend**: Robust PHP framework for API and authentication
- **MySQL Database**: Reliable data storage

## Current Implementation

### Home Page
- Beautiful login form with email and password fields
- Responsive design that works on all devices
- Loading states and error handling
- Remember me functionality
- Forgot password link (to be implemented)
- Interactive particle animations
- Smooth hover effects and transitions

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Backend**: Laravel 11, PHP 8.2+
- **Database**: MySQL
- **Build Tool**: Vite
- **Package Manager**: npm (frontend), Composer (backend)

## Getting Started

### Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js 18 or higher
- MySQL 8.0 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mis-project
   ```

2. **Install Frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

3. **Install Backend dependencies**
   ```bash
   cd backend
   composer install
   ```

4. **Environment setup**
   ```bash
   cd backend
   cp .env.example .env
   php artisan key:generate
   ```

5. **Database setup**
   ```bash
   cd backend
   php artisan migrate
   ```

6. **Build frontend for production**
   ```bash
   # Use the build script
   build-frontend.bat
   
   # Or manually
   cd frontend
   npm run build
   cd ..
   ```

7. **Start development servers**
   ```bash
   # Start Laravel backend server
   cd backend
   php artisan serve
   
   # In another terminal, start frontend development server (optional)
   dev-frontend.bat
   ```

8. **Access the application**
   - **Backend**: `http://localhost:8000` (serves the React app)
   - **Frontend Dev**: `http://localhost:3000` (for development)

## Development

### Frontend Development

The React frontend is in the `frontend/` directory:

- **Development**: Run `dev-frontend.bat` or `cd frontend && npm run dev`
- **Building**: Run `build-frontend.bat` or `cd frontend && npm run build`
- **Linting**: `cd frontend && npm run lint`

The frontend maintains the exact same visual design as the original Blade template with:
- All animations and particle effects
- Responsive design
- Interactive form elements
- Loading states and success animations

### Backend Development

The Laravel backend is in the `backend/` directory:

- **Controllers**: `backend/app/Http/Controllers/`
- **Models**: `backend/app/Models/`
- **Routes**: `backend/routes/web.php` and `backend/routes/api.php`
- **Views**: `backend/resources/views/`

## Frontend Features

- **React 18** with TypeScript for type safety
- **Vite** for fast development and building
- **Exact visual replication** of the original design
- **Interactive animations** and particle effects
- **Form state management** with React hooks
- **Responsive design** for all devices
- **Ready for API integration** with Laravel backend

## Next Steps

- [ ] Implement Laravel authentication backend
- [ ] Create user management system
- [ ] Add dashboard functionality
- [ ] Implement database models for faculty data
- [ ] Add role-based access control
- [ ] Create API endpoints for data management
- [ ] Connect frontend forms to Laravel API endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
