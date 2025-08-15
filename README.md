# Movie Search App (Vite + React + Tailwind)

A simple React app to search and view movie details using the OMDb API.

## Quick Start

1) **Unzip** this project:
```bash
unzip movie-search-app.zip
cd movie-search-app
```

2) **Install dependencies**:
```bash
npm install
```

3) **Add your OMDb API key**:
- Create a file named `.env.local` in the project root with:
```
VITE_OMDB_API_KEY=YOUR_OMDB_API_KEY_HERE
```
- Get a free API key: https://www.omdbapi.com/apikey.aspx

4) **Run the dev server**:
```bash
npm run dev
```
- Open the URL shown in your terminal (usually http://localhost:5173).

## Scripts
- `npm run dev` – start development server
- `npm run build` – build for production
- `npm run preview` – preview the production build

## Project Structure
```
src/
  components/
    SearchBar.jsx
    MovieCard.jsx
    MovieList.jsx
  pages/
    Home.jsx
    MovieDetails.jsx
  App.jsx
  main.jsx
  index.css
```

## Tech
- React + React Router
- Axios for HTTP
- TailwindCSS for styling
- Vite for tooling

## Notes
- Environment variable is accessed as `import.meta.env.VITE_OMDB_API_KEY` inside the app.
- If images are missing, a local `/placeholder.png` is used.
