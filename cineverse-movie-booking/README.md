# CineVerse — Advanced Movie Ticket Booking Website

A polished, responsive movie ticket booking **frontend demo** built with HTML, CSS and vanilla JavaScript. No framework, package installation or build step is required.

## Features

- Responsive cinema-inspired design for desktop, tablet and mobile
- Featured hero area with three interactive slides
- Movie cards with ratings, genre, language, duration and starting prices
- Genre filters, language filters and live movie search
- Movie watchlist saved in `localStorage`
- Booking flow with cinema selection, five date options and showtime selection
- Interactive seat map with occupied seats, selected seats and an eight-seat limit
- Automatic ticket total calculation
- Confirmation ticket with generated booking reference
- Offer-code copy buttons, city selector, profile demo, toast notifications
- Accessible labels, semantic sections and reduced-motion support

## Project files

```text
cineverse-movie-booking/
├── index.html    # Website structure and dialogs
├── style.css     # Full design system and responsive layout
├── script.js     # Movie data, filters, watchlist, booking and seats
└── README.md     # Setup and customization guide
```

## Run locally

### Option 1 — Open directly
1. Download and extract the ZIP.
2. Open the `cineverse-movie-booking` folder.
3. Double-click `index.html` to open it in Chrome, Edge, Firefox or another modern browser.

### Option 2 — VS Code Live Server
1. Open the folder in Visual Studio Code.
2. Install the **Live Server** extension if needed.
3. Right-click `index.html` and choose **Open with Live Server**.

No `npm install` or compilation is required.

## How to test

1. Use the genre chips or search field to filter movies.
2. Change the language selector and press **Find movies**.
3. Save a movie with the heart button; refresh the page to verify the watchlist is retained.
4. Click **Book tickets** on any movie.
5. Select a cinema, date and showtime, then choose **Choose seats**.
6. Select available seats and check the total. Occupied seats are disabled.
7. Confirm the demo booking and review the confirmation ticket.
8. Try copying an offer code or changing the demo city.

## Customize

- Edit the `movies` array near the top of `script.js` to change titles, genres, languages, ratings, ticket prices and image URLs.
- Replace poster and hero image URLs with your own local images or licensed image URLs.
- Change the cinema options in `index.html`.
- Adjust colors and typography in the `:root` section of `style.css`.
- The seat map currently generates six rows with ten seats per row. Change `buildSeatMap()` in `script.js` to adjust the layout and occupied-seat list.

## Important limitations

This is a frontend-only demonstration. It does **not** connect to a real cinema, ticket inventory, payment gateway, account system or booking database. Seat availability is simulated, booking references are generated in the browser, and no payment is collected. For production use, add a secure backend/API, server-side seat locking, persistent booking records, authentication and a payment provider. Online images and Google Fonts require an internet connection; replace them with local assets for an offline demo.
