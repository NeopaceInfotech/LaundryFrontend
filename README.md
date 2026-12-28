# Laundry Management System – Frontend

## Overview
This is the frontend application of the Laundry Management System, developed using React.js.

## Technology Stack
- React.js
- JavaScript
- CSS
- Firebase
- Axios / Fetch API

## Installation

```bash
npm install
```

## Environment Configuration

Create a `.env` file in the client directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

Use the appropriate production API URL when deploying.

## Run Development Server

```bash
npm start
```

Frontend runs at:

`http://localhost:3000`

## Production Build

```bash
npm run build
```

The production files are generated inside the `build` directory.

## Important
- Never commit `.env` files.
- Never upload passwords, API secrets or Firebase credentials.
- Keep `node_modules` and `build` out of GitHub.