# Plantsy 🌱

A plant shop app built with React. The frontend is connected to a `json-server` backend, so plants are loaded from and saved to a database.

## Screenshot

![Plantsy app](./public/screenshot.png)

## Features

- See all plants when the page loads
- Add a new plant by submitting the form (saved to the backend)
- Mark a plant as "Out of Stock" (this does not persist after a refresh)
- Search plants by name (not case-sensitive)

## Technologies

- React (useState, useEffect)
- Vite
- json-server
- Vitest and React Testing Library

## Getting Started

1. Fork and clone this repository
2. Install dependencies:

   ```
   npm install
   ```

3. Start the backend (runs on port 6001):

   ```
   npm run server
   ```

4. In a second terminal, start the React app:

   ```
   npm run dev
   ```

5. Run the tests:

   ```
   npm run test
   ```

## Author

Allan Mageri