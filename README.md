# 2006-SCSC-A4

# PropertySearchApp

This is a property search web application that allows prospective home buyers to find residential properties based on proximity to public amenities. Users can search using a map interface, filter results by nearby amenities, and save listings to their profile.

## Features

- Interactive map search with adjustable radius
- Filters for nearby bus stops, carparks, and childcare centres
- Supabase integration for authentication and database operations
- Save and manage favorite properties across sessions
- Modular MVC structure for clean separation of concerns

## Folder Structure

```plaintext
/PropertySearchApp
├── app/              # Routing structure (Next.js pages)
│   ├── login/        # Login page
│   └── saved/        # Saved listings page
├── components/ui/    # Frontend UI components
├── controllers/      # Controllers managing business logic
├── docs/             # Documentation in the form of typedoc
├── lib/types/        # TypeScript types
├── models/           # Supabase-integrated models for data access
└── public/           # Static assets
```


## Technologies Used

- **Next.js** with **TypeScript**
- **Supabase** (PostgreSQL, Auth, RPC)
- **Tailwind CSS** for styling
- **JSDoc** for internal documentation generation

## Getting Started

To run the app locally:

1. Navigate to the project folder:
```bash
cd PropertySearchApp
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```


3. Open your browser and visit:
http://localhost:3000


Make sure your `.env` file is set up with your Supabase project keys.

## Documentation

Documentation for the codebase has already been generated using JSDoc and is available in the `/docs` folder.

As we do not have ownership of this repository, we are unable to configure GitHub Pages to host the documentation.

However, you can view the documentation locally by opening `docs/index.html` in your browser.

## Authentication

Authentication is handled via Supabase’s **magic link system**. Users sign up or log in with their email address and are sent a login link.

## Data Handling

All amenity and property data is retrieved from Supabase using RPC functions and direct queries. Models handle all data-fetching and are structured to follow the Singleton and Template Method patterns.

## Notes

- This repo is intended for academic use under SC2006 Software Engineering.
- To integrate with Telegram or other services, refer to the corresponding scripts in `.github/workflows/`.

Let me know if you'd like to add .env sample variables or a deployment guide next.