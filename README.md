# Ocevia Lab - React + TypeScript

This is the React + TypeScript conversion of the Ocevia Lab website.

## Project Structure

```
ocevia-lab-react/
├── public/
│   └── assets/          # All assets (images, fonts, CSS, JS)
├── src/
│   ├── components/      # Reusable components (Header, Footer, etc.)
│   ├── pages/          # Page components (Home, About, Services, etc.)
│   ├── hooks/          # Custom React hooks
│   ├── App.tsx         # Main app component with routing
│   └── main.tsx        # Entry point
└── package.json
```

## Features

- ✅ React 19 with TypeScript
- ✅ React Router for navigation
- ✅ Slick Carousel for sliders
- ✅ WOW.js for animations
- ✅ All original CSS and assets preserved
- ✅ Responsive design maintained

## Installation

```bash
cd ocevia-lab-react
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Pages

- `/` - Home page
- `/about` - About page
- `/service` - Services page
- `/portfolio` - Portfolio page
- `/blog` - Blog page
- `/contact` - Contact page

## Notes

- All assets are in `public/assets/` folder
- CSS files are imported in `src/index.css`
- Original jQuery functionality has been converted to React hooks
- Contact form uses Web3Forms API (update access key in Contact.tsx)
