# Demo Sainsburys - React Auth0 Application

A React application demonstrating Auth0 authentication with API integration using BuildShip endpoints.

Built with **Vite** for fast development and optimized builds.

## Features

- User authentication (login/logout)
- Protected routes
- User profile display
- Authenticated API calls to external endpoints
- Token-based security

## Installation

```bash
npm install
# or
yarn install
```

## Configuration

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your Auth0 credentials:
   ```env
   VITE_AUTH0_DOMAIN=your-auth0-domain.auth0.com
   VITE_AUTH0_CLIENT_ID=your-auth0-client-id
   VITE_AUTH0_AUDIENCE=your-api-identifier
   ```

   Get these values from your Auth0 Dashboard:
   - **Domain**: Your Auth0 domain
   - **Client ID**: From your Auth0 application settings
   - **Audience**: Your API identifier (optional, for API calls)

## Development

Start the development server:

```bash
npm run dev
# or
yarn dev
```

The app will be available at `http://localhost:3000`

## Build

```bash
npm run build
# or
yarn build
```

## Preview

Preview the production build locally:

```bash
npm run preview
# or
yarn preview
```
