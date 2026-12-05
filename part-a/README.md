# Daily Brew — Part A (Alternative design)

A second, independently styled implementation of the Part A product-page task using HTML, CSS and vanilla JavaScript.

## Run locally
The page fetches JSON files, so run it through a local web server rather than opening `index.html` directly.

**Python**
```bash
python -m http.server 8000
```
Then visit http://localhost:8000

Or open the folder in VS Code and use the Live Server extension.

## View the second product
- Classic: http://localhost:8000/
- Hazelnut: http://localhost:8000/?product=hazelnut

## Requirements covered
- Product content comes from JSON rather than being hard-coded in HTML.
- The same template renders Classic and Hazelnut products.
- Product data includes price, MRP, benefits, ingredients, serving guidance, four FAQs and reviews.
- Promotion message, code and active dates are stored in `products/promotion.json`.
- JavaScript displays the promotion only when enabled and today's date is within the configured date range.
- Mobile-first responsive layout includes a 375px-friendly single-column layout.
- Demo add-to-bag interaction updates a visible item count.

## Files
- `index.html`: semantic page structure and content placeholders.
- `style.css`: visual design and responsive breakpoints.
- `script.js`: JSON loading, rendering, date checks and demo bag interaction.
- `products/classic.json`: first product content.
- `products/hazelnut.json`: second product content.
- `products/promotion.json`: promotion configuration.

## Safe release plan
Preview in staging, validate product JSON and offer dates, test both products at desktop and 375px widths, and check accessibility and browser errors. Release gradually behind a feature flag, monitor errors and conversions, and keep the previous page version ready for rollback.

## Next steps
Connect the bag button to a real cart API, replace demo copy with approved product/legal content, add automated tests for promotion date boundaries, and source approved product photography.
