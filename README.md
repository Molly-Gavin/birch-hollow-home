# Birch Hollow Home

[![Tests](https://github.com/Molly-Gavin/birch-hollow-home/actions/workflows/tests.yml/badge.svg)](https://github.com/Molly-Gavin/birch-hollow-home/actions/workflows/tests.yml)

A demo online store for a fictional Vermont home goods shop, built with React and TypeScript.

**Live site:** https://molly-gavin.github.io/birch-hollow-home/

This is a practice project. No real orders are placed, and the checkout form never sends payment details anywhere.

## Features

- Product grid with category filters that have their own shareable web addresses
- Product detail pages and a not found page, using React Router
- Shopping cart shared across pages with React Context, saved in the browser so it survives a refresh
- Cart page with quantity changes, item removal, and a running subtotal
- Checkout form with validation from Zod and React Hook Form
- Automatic publishing to GitHub Pages with GitHub Actions

## Accessibility

Accessibility was part of the build from the start, measured against WCAG 2.2:

- Every page sets its own title, and focus moves to the main heading after each page change
- Screen readers hear when an item is added to the cart
- Form fields have visible labels, hints, and error messages connected with aria-describedby
- Personal fields use autocomplete (WCAG 1.3.5)
- Clear keyboard focus outlines on every link, button, and field
- Product cards are fully clickable while keeping a single link for screen readers
- Text colors meet WCAG AA contrast

## Testing

The site has automated end to end tests written in TypeScript with Playwright. GitHub runs them on every push, on a desktop screen and a phone screen.

- **Home page:** headings, the product grid, category filters, sold out items, product pages, and the not found page
- **Cart:** adding items, changing quantities, removing items, subtotals, and saving the cart after a refresh
- **Checkout:** error messages for every field, error messages connected to their fields for screen readers, and a complete order
- **Accessibility:** an axe scan of every page against WCAG 2.2 Level AA, including the cart with items and the checkout form with errors showing
- **Focus:** after moving to a new page, focus goes to the main heading

Testing found two real bugs while I was building the site: an automated test caught the category filters missing from the home page, and manual testing found that the footer filter links didn't move focus to the top.

To run the tests on your computer:

    npx playwright install chromium
    npx playwright test

## Built with

- React 19
- TypeScript
- Vite
- React Router
- React Hook Form and Zod
- ESLint
- GitHub Actions and GitHub Pages
- Playwright (end to end testing)
- axe (automated accessibility testing)

## Run it on your computer

You need Node.js 22 or newer.

    npm install
    npm run dev

Then open http://localhost:5173 in your browser.

## Photo credits

- Maple Ridge Wool Throw: Paolo Chiabrando, Unsplash 
- Lakeside Fleece Blanket: Olga Kovalski, Unsplash
- Stoneware Mug: Annie Spratt, Unsplash
- Maple Cutting Board: Sergey Kotenev, Unsplash
- Balsam Fir Candle: Joanna Kosinska, Unsplash
- Sugarhouse Candle: Paolo Nicolello, Unsplash
- Home page banner: Clay Banks, Unsplash