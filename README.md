# Water Supply in Muskan Chowk

## About
A student project about household water availability around Muskan Chowk, Radha Krishna Chowk, Milan Chowk and Tenzing Chowk, Kapan, Kathmandu. It relates to Sustainable Development Goal 6: Clean Water and Sanitation.

The recalled survey involved 15 households: 5 in Muskan Chowk, 3 in Radha Krishna Chowk, 4 in Milan Chowk and 3 in Tenzing Chowk. The overall household split was approximately 10 tenants and 5 homeowners. Water generally arrived twice weekly, with different supply days across neighbourhoods. Recalled supply duration was about two hours on one day and two and a half hours on the other. Storage recollections included bottles, jars and buckets, rooftop tanks and one underground tank.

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
The records in `data.json` are anonymous retrospective reconstructions from the student's recollection of 15 household visits. The area allocation is 5 households in Muskan Chowk, 3 in Radha Krishna Chowk, 4 in Milan Chowk and 3 in Tenzing Chowk. The original notes were not recorded, so some details are aggregate findings rather than verified household-by-household answers. The source was believed to be government/municipal supply but was not confirmed. See `sources.md` for the recalled findings and limitations. Do not treat approximate durations or aggregate counts as exact individual measurements.

The form saves additions only in the browser that submitted them. It does not send information to a server or update the shared `data.json` file.

The dataset uses anonymous IDs only. It does not include respondent names, phone numbers or exact home addresses. Unknown individual details are marked as not recalled rather than invented.

## Technology
HTML5, CSS3 and plain JavaScript ES6+. No front-end frameworks or chart libraries.

## Source
World Health Organization, [Drinking-water](https://www.who.int/news-room/fact-sheets/detail/Drinking-water).

## Repository
[GitHub repository](https://github.com/Amrit-Magar/sdg-local-impact)
