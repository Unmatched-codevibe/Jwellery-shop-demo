# Mahalakshmi Jewellers & Co.

A responsive jewellery storefront built with React, Vite, and Node.js/Express.

## Run the store locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run local
```

This builds the React site, starts the Node.js server on an available local port, and opens the store in your browser. Keep the terminal window open while using the site; press `Ctrl+C` to stop it.

On Windows, you can also double-click `OPEN-STORE.cmd` after installing dependencies. For development with hot reload, run `npm run dev` and open the Vite URL shown in the terminal.

## Project contents

- `src/`: React storefront and product catalog
- `public/`: store branding and showroom image
- `server.js`: Express API and production static file server
- `start-store.js`: chooses an available local port and can open the browser

Appointment requests and newsletter sign-ups are saved to local `data/*.ndjson` files. Newsletter delivery and payments need external service connections. Product names and INR prices are sample catalog content. Product photography and web fonts load from the internet.
