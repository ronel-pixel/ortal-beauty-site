# Ortal Beauty | Client website

A React and TypeScript website developed for a beauty business, combining a customer-facing service portfolio with review management and cloud-hosted images.

## Features

- Service and business information, contact and booking sections.
- Customer testimonials and review submission.
- Admin login and an interface for editing and deleting reviews.
- Firebase-backed review storage and Cloudinary image uploads.
- Component-based organization and client-side routing.

## Technology stack

React · TypeScript · Vite · React Router · Firebase · Cloudinary · Axios

## Project structure

- `src/components/HomepageSections/` — customer-facing content and review submission.
- `src/components/AdminArea/` — admin login and review-management screens.
- `src/Services/` — review CRUD operations and image uploads.
- `src/Firebase/` — Firebase integration.
- `src/Models/` — TypeScript data models.

## Local development

```bash
npm install
npm run dev
```

Configure your own authorized Firebase and Cloudinary development resources before using the connected features.

```bash
npm run lint
npm run build
```

Client data, production credentials and access to administrative systems are not part of this portfolio documentation.
