# MIS Frontend

This is the React TypeScript frontend for the Engineering Faculty Management Information System.

## Features

- Modern React 18 with TypeScript
- Vite for fast development and building
- Exact same visual design as the original Blade template
- Responsive design
- Interactive animations and particle effects
- Form validation and state management

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

### Development

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

To build the application for production:

```bash
npm run build
```

The built files will be output to `../public/frontend/` directory, which will be served by Laravel.

### Linting

To run ESLint:

```bash
npm run lint
```

## Project Structure

```
frontend/
├── public/                 # Static assets
│   └── university-logo.jpeg
├── src/                    # Source code
│   ├── App.tsx            # Main application component
│   ├── main.tsx           # React entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
└── .eslintrc.cjs          # ESLint configuration
```

## Integration with Laravel

The frontend is designed to work with the Laravel backend:

- API calls are proxied to `http://localhost:8000/api/*`
- Built files are served from Laravel's public directory
- The main Blade template loads the React application

## Development Notes

- The application maintains the exact same visual design as the original Blade template
- All animations and interactions are preserved
- Form state is managed with React hooks
- The application is ready for integration with Laravel authentication APIs 