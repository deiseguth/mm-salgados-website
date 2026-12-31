
# M&M Salgados | Digital Ordering Website

A responsive commercial website developed for M&M Salgados,
a local food business based in Maranhão, Brazil.

The project aims to digitize the company's menu, streamline
the ordering process, and improve customer accessibility
through a lightweight, user-friendly web application.

## Project Overview

This project addresses a real-world business need by
providing a digital storefront where customers can browse
products, estimate event catering costs, and submit
customized orders directly through WhatsApp.

The application is built using vanilla web technologies,
with a focus on simplicity, maintainability, and usability.

## Key Features

- Interactive digital product catalog.
- Dynamic product category filtering.
- Shopping cart management.
- Automatic subtotal calculation.
- Persistent cart state using LocalStorage.
- Event catering cost estimator.
- Dynamic service fee calculation.
- WhatsApp ordering integration.
- Google Maps and Instagram integration.
- Responsive layout across desktop, tablet, and mobile.

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Styling and responsive layouts |
| JavaScript (ES6+) | Application logic and interactivity |
| LocalStorage | Client-side data persistence |
| WhatsApp Click to Chat | Order submission |
| Git | Version control |

No external frameworks, runtime dependencies, or build
tools are required.

## Project Structure

```text
mm-salgados/
├── assets/
├── css/
│   └── style.css
├── js/
│   ├── products.js
│   └── app.js
├── index.html
└── README.md
```

## Architecture

The application follows a separation of concerns approach:

- `index.html`: Semantic structure and static content.
- `css/style.css`: Visual identity, layout, and responsiveness.
- `js/products.js`: Product catalog and category data.
- `js/app.js`: Application state, business logic, DOM
  manipulation, and event handling.
- `assets/`: Images and brand resources.

This modular structure simplifies maintenance and future
feature development.

## Business Logic

The application supports two primary customer workflows.

### Product Ordering

1. Browse the digital catalog.
2. Filter products by category.
3. Add products to the shopping cart.
4. Adjust quantities.
5. Review the estimated subtotal.
6. Submit a formatted order through WhatsApp.

### Event Catering

1. Select a product type.
2. Choose the required quantity.
3. Select an optional on-site frying service.
4. Calculate the estimated cost dynamically.
5. Add the quotation to the shopping cart.

Final prices, availability, delivery fees, and payment
arrangements are confirmed directly by the business.

## Getting Started

### Prerequisites

- A modern web browser.
- Visual Studio Code (recommended).
- Live Server extension (optional).

### Running Locally

1. Download or clone the repository.
2. Open the project directory in Visual Studio Code.
3. Open `index.html`.
4. Launch the website using Live Server.

Alternatively, open `index.html` directly in a browser.

No package installation or build process is required.

## Maintainability

Product information, categories, descriptions, and prices
are centralized in `js/products.js`.

Visual customization is managed through CSS custom
properties defined in `css/style.css`.

Application behavior and business rules are maintained
in `js/app.js`.

## Technical Highlights

- Dynamic DOM rendering.
- Event delegation.
- Client-side state management.
- Persistent browser storage.
- Template literals.
- Responsive CSS Grid and Flexbox layouts.
- Dynamic pricing calculations.
- URL encoding for external service integration.
- Separation of data, presentation, and application logic.

## Project Status

Currently in development.

- [x] Core application structure
- [x] Responsive user interface
- [x] Interactive product catalog
- [x] Shopping cart functionality
- [x] LocalStorage integration
- [x] Event catering calculator
- [x] WhatsApp integration
- [x] Codebase refactoring
- [ ] Final functional testing
- [ ] Accessibility audit
- [ ] SEO optimization
- [ ] Client approval
- [ ] Production deployment

## Future Improvements

- Enhanced accessibility and keyboard navigation.
- Search engine optimization.
- Product search functionality.
- Improved image optimization.
- Administrative interface for catalog management.
- Multilingual support.
- Automated testing.

## Author

**Deise Soares**

Software Developer

GitHub: https://github.com/deiseguth

## Copyright

The business name, logo, and commercial images belong
to their respective owners.

This project was developed for M&M Salgados.

