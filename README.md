# Shopify Product Favorites App

A modern, mobile-first Shopify app built with Node.js, React, Vite, and Tailwind CSS. Features a beautiful mosaic product grid with favorites functionality stored in localStorage.

## Features

- **Mobile-First Design**: Responsive layout optimized for mobile devices
- **Mosaic Product Grid**: Beautiful grid layout that adapts to different screen sizes
- **Favorites System**: Mark products as favorites with a simple heart icon
- **LocalStorage Persistence**: Favorites are saved locally and persist across sessions
- **Filter Products**: Toggle between all products and favorites
- **Modern UI**: Built with Tailwind CSS for a clean, modern look
- **Fast Development**: Vite for lightning-fast hot module replacement

## Tech Stack

### Backend
- Node.js
- Express.js
- Shopify API SDK
- CORS enabled

### Frontend
- React 18
- Vite
- Tailwind CSS
- Custom React Hooks

## Project Structure

```
my-shopify/
├── server/
│   └── index.js          # Express server with Shopify API integration
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx        # App header with filters
│   │   │   ├── ProductCard.jsx   # Individual product card
│   │   │   └── ProductGrid.jsx   # Product grid layout
│   │   ├── hooks/
│   │   │   ├── useFavorites.js   # Favorites management hook
│   │   │   └── useProducts.js    # Products fetching hook
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # App entry point
│   │   └── index.css             # Global styles with Tailwind
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── package.json
└── .env.example
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Shopify store (for production use)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd my-shopify
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Configure environment variables**

   Copy `.env.example` to `.env` and fill in your Shopify credentials:
   ```bash
   cp .env.example .env
   ```

   Update the following variables in `.env`:
   ```
   SHOPIFY_API_KEY=your_api_key_here
   SHOPIFY_API_SECRET=your_api_secret_here
   SHOPIFY_SCOPES=read_products,write_products
   SHOPIFY_HOST=your_app_url_here
   SHOPIFY_SHOP=your-shop.myshopify.com
   PORT=3000
   ```

### Development

1. **Run the development server**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend API on `http://localhost:3000`
   - Frontend dev server on `http://localhost:5173`

2. **Access the app**

   Open your browser and navigate to `http://localhost:5173`

### Building for Production

1. **Build the client**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## Features in Detail

### Product Grid

The product grid uses CSS Grid with responsive breakpoints:
- Mobile: 2 columns
- Tablet: 3 columns
- Desktop: 4-5 columns

### Favorites Management

Favorites are managed through a custom React hook (`useFavorites`) that:
- Loads favorites from localStorage on mount
- Saves favorites to localStorage on every change
- Provides methods to toggle, check, and clear favorites

### Product Card

Each product card features:
- Product image with hover effects
- Product title and price
- Favorite button with animated heart icon
- Responsive design

### Header

The sticky header includes:
- App branding
- Favorites counter
- Filter buttons (All Products / Favorites)

## Customization

### Colors

The app uses Shopify's brand colors. You can customize them in `client/tailwind.config.js`:

```js
colors: {
  shopify: {
    green: '#008060',
    'green-dark': '#004c3f',
    'green-light': '#50b83c',
  },
}
```

### Mock Data

For development, the app uses mock product data. You can customize it in `client/src/hooks/useProducts.js`.

## Shopify Integration

To connect to a real Shopify store:

1. Create a Shopify app in your Partner Dashboard
2. Set up OAuth authentication (replace mock auth in `server/index.js`)
3. Update environment variables with your app credentials
4. Install the app on your Shopify store

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- [ ] Search functionality
- [ ] Product filtering by category/price
- [ ] Product quick view modal
- [ ] Sync favorites across devices (backend storage)
- [ ] User authentication
- [ ] Shopping cart integration
- [ ] Product recommendations

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
