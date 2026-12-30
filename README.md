<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&height=160&color=4d1015&text=Mahalakshmi%20Jewellers&fontColor=ffffff&fontSize=38" alt="Mahalakshmi Jewellers" width="100%"></p>

# Mahalakshmi Jewellers

<p align="center"><a href="https://raw.githack.com/Unmatched-codevibe/Jwellery-shop-demo/gh-pages/index.html"><img src="https://img.shields.io/badge/OPEN_LIVE_STORE-2ea44f?style=for-the-badge" alt="OPEN LIVE STORE"></a></p>

![React](https://img.shields.io/badge/React-149ECA?style=flat-square&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-222222?style=flat-square&logo=express&logoColor=white)

[![Preview](docs/preview.jpg)](https://raw.githack.com/Unmatched-codevibe/Jwellery-shop-demo/gh-pages/index.html)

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

---

<p align="center">More projects: <a href="https://github.com/Unmatched-codevibe?tab=repositories">@Unmatched-codevibe</a></p>
