# AI Use Log

I used AI tools (ChatGPT and Gemini) to help plan the site, understand JavaScript concepts, and debug issues while building this assignment. I reviewed the code, changed parts that did not fit my actual data, and pushed the final files myself.

## 5 main prompts I used
1. **Planning the layout:** Asked how to structure a one-page SDG 6 water-supply site with only HTML5, CSS3, and plain ES6+ JavaScript. I used the outline to set up the header, nav, About, SDG 6, records, and update-form sections.
2. **Loading JSON with `fetch()`:** Asked for an example of loading `data.json` asynchronously with error handling. I adapted it to load my 15 household records and show a clear message if loading fails.
3. **Search, filter, and sort:** Asked how to combine text search, a dropdown filter, and numeric sorting inside one function. I adjusted it to filter by neighbourhood/area instead of water source so the dropdown actually separates my four chowks.
4. **Summary with `reduce()` and `localStorage`:** Asked how to compute averages with `reduce()` and save favourites in `localStorage`. I fixed the summary output so it calculates the actual min–max duration range from the visible cards instead of using a hardcoded string.
5. **Form validation and saving entries:** Asked how to validate form inputs in JS and save user-submitted records in `localStorage`. I used `checkValidity()` with inline error messages below each field.

## Where the AI was wrong or unhelpful
- Earlier drafts suggested filling in invented individual household values, which I rejected because I wanted to keep my data tied to what I actually collected.
- The AI originally set up the dropdown to filter by `source`, which became useless because all 15 households share KUKL (Mahankalchaur Branch). I switched it to filter by **area** (`Muskan Chowk`, `Radha Krishna Chowk`, `Milan Chowk`, `Tenzing Chowk`).
- The AI also wrote repetitive third-person disclaimers across every card and left an unused template file (`DATA_COLLECTION_TEMPLATE.md`) and a `.demo-warning` class name in the repo. I rewrote the text in first person, shortened the cards, renamed the class to `.data-note`, and deleted the unused file.

## Changes I made myself
- Corrected `data.json` so **R01–R05** are homeowners (with water tanks) and **R06–R15** are tenants (limited storage), all linked to **KUKL Mahankalchaur Branch**.
- Switched the filter dropdown in `script.js` from source to area and replaced the hardcoded duration range in `updateSummary()` with a dynamic calculation.
- Rewrote `README.md`, `sources.md`, and the About section in my own voice, and removed `DATA_COLLECTION_TEMPLATE.md` while resolving the Git merge conflict.
- Changed the no-results message in `script.js` so it reads more clearly when no households match.
