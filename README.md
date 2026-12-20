# Water Supply in Muskan Chowk

My single-page website for BIT60124 (Assignment 1) looking at household water supply around Muskan Chowk, Radha Krishna Chowk, Milan Chowk, and Tenzing Chowk in Kapan, Kathmandu. It relates to **SDG 6: Clean Water and Sanitation**.

- **Live site:** https://amrit-magar.github.io/sdg-local-impact/
- **Sources:** [sources.md](sources.md)
- **Network report:** [NETWORK.md](NETWORK.md)
- **AI log:** [AI_LOG.md](AI_LOG.md)

## What my site shows
I gathered information from 15 households served by the **Kathmandu Upatyaka Khanepani Limited (KUKL), Mahankalchaur Branch**. Water generally comes twice a week for about 2 to 2.5 hours per supply.
- **Homeowners (`R01`–`R05`):** store water in tanks, which usually lasts until the next supply wave, though supply is still tight.
- **Tenants (`R06`–`R15`):** have a harder time managing between supply days because of limited water and storage.

Records are anonymous—no names, phone numbers, or house addresses are included.

## Features
- Semantic HTML5 layout (`header`, `nav`, `main`, `section`, `article`, `footer`) with accessible labels and keyboard focus styles.
- Responsive CSS3 layout using Flexbox, Grid, custom properties, and media queries.
- Loads records from `data.json` using `fetch()`.
- Search box, area filter, and sorting by supply days working together.
- Live summary panel calculated with `reduce()`.
- Favourites and new form entries saved in `localStorage`.
- Event delegation for favourite buttons (`#records-list` listener).
- Client-side form validation with inline error messages.

## Tech used
Plain HTML5, CSS3, and ES6+ JavaScript. No frameworks or libraries.
