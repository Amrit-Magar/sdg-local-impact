# Water Supply in Muskan Chowk

## About
A student project about household water availability in Muskan Chowk, Kapan, Kathmandu. It relates to Sustainable Development Goal 6: Clean Water and Sanitation.

The project considers the water source, weekly supply frequency, supply duration, reliability and household storage. Supply schedules can differ between neighbourhoods.

## Website features
- Semantic HTML page with About, SDG 6, records and update sections.
- Responsive CSS using Flexbox and Grid, with mobile and desktop media queries.
- JSON records loaded from `data.json` with JavaScript `fetch()`.
- Case-insensitive search, source filtering and sorting by supply days.
- Summary calculations using `reduce()`.
- Favourite records saved in browser `localStorage`.
- A form that checks new entries and saves them in browser `localStorage`.
- Event delegation for favourite buttons.
- Friendly messages for missing records and form errors.

## Data status and limitations
The records currently in `data.json` are fictional examples for development and testing. They are not survey responses and must not be presented as collected research. The twice-weekly supply pattern and household storage description were supplied as local context for the demonstration. Different neighbourhoods may receive water on different days.

The form saves additions only in the browser that submitted them. It does not send information to a server or update the shared `data.json` file.

For a research submission, replace the demo entries with verified records and document each source and collection date in `sources.md`. Do not add invented names or contact details.

## Technology
HTML5, CSS3 and plain JavaScript ES6+. No front-end frameworks or chart libraries.

## Source
World Health Organization, [Drinking-water](https://www.who.int/news-room/fact-sheets/detail/Drinking-water).

## Repository
[GitHub repository](https://github.com/Amrit-Magar/sdg-local-impact)
