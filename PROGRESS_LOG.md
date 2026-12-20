# Project Progress Log

This log records work that has actually been completed. Planned work is kept separate from completed work.

## Day 1 – 15 December 2026

### Work completed
- Created the GitHub repository: `sdg-local-impact`.
- Cloned the repository to the computer and opened it in VS Code.
- Created the starting files: `index.html`, `style.css` and `script.js`.
- Added the initial HTML page structure with a header, navigation, main area, sections and footer.
- Added basic CSS colours, spacing and a mobile media query.
- Installed the Live Server extension and opened the page in a browser.
- Checked the page at a 360px mobile viewport.
- Committed and pushed the initial project files and website structure.

### Git history
- `2a9363d` – Initial commit.
- `e26ddff` – Create initial project files.
- `6495fa1` – Create initial website structure and styling.

## Day 2 – 16 December 2026

### Work completed
- Reworked the page content to explain the purpose of the local water-supply study.
- Added a section explaining SDG 6 and why safe, available water matters.
- Added the WHO global figure that 74% of the world's population used safely managed drinking-water services in 2024, with a link to the source.
- Made it clear that the global figure is not local research data.
- Kept the local records section as a placeholder until real information is collected.
- Organised the page into About, SDG 6 and Records sections, with matching navigation links.
- Improved spacing and text readability in the CSS.
- Used Flexbox for the navigation and added a second responsive media query.
- Updated this README with the project topic, audience, current features, technology and status.
- Added this progress log.

### Work still to do
- Collect at least 15 genuine local water-supply records.
- Record where and when each record was collected in `sources.md`.
- Create `data.json` and load the records using JavaScript `fetch()`.
- Build the search, category filter, sorting, summary and favourites features.
- Add and validate the report/update form.
- Complete accessibility checks, testing and the remaining assignment requirements.
- Publish and test the website with GitHub Pages.
- Prepare `NETWORK.md`, the required screenshots and the AI usage log.

### Assistance note
AI assistance was used for planning, explanations, code review and drafting some website content. The student should review the wording, understand the code and make their own edits before submission. The separate `AI_LOG.md` will record the required prompts and examples of assistance accurately.

## Day 3 – 17 December 2026

### Work completed
- Created an empty `data.json` file ready for genuine local records. No sample records were added.
- Created `sources.md` with a source-entry template for documenting where and when each record is collected.
- Created `DATA_COLLECTION_TEMPLATE.md` with the fields needed for the local study and a blank record form.
- Included privacy guidance: use anonymous IDs and general locations, not names, phone numbers or exact home addresses.
- Updated the README to explain the purpose of the three data-collection files and make clear that the dataset is still empty.
- Kept the progress log honest: preparing the collection process is complete, but collecting the 15 real records is still pending.

### Work still to do
- Collect at least 15 genuine local water-supply records.
- Add each verified record to `data.json` and its source details to `sources.md`.
- Load the records using JavaScript `fetch()`.
- Build the search, category filter, sorting, summary and favourites features.
- Add and validate the report/update form.
- Complete accessibility checks, testing and the remaining assignment requirements.
- Publish and test the website with GitHub Pages.
- Prepare `NETWORK.md`, the required screenshots and the AI usage log.

### Important
The collection sheet and source template are preparation materials only. They do not count as collected research. At least 15 local records must come from genuine checks or conversations; no sample or made-up records will be presented as collected data.

## Day 4 – 18 December 2026

### Work completed
- Added 15 fictional demo entries to `data.json` to test the page. They are clearly labelled as demo data and are not survey results.
- Used anonymous sample IDs rather than inventing named respondents.
- Linked the external `script.js` file to the page with the `defer` attribute.
- Used JavaScript `fetch()` to load the JSON file and check the response.
- Used an async function and `await` to wait for the data.
- Created one HTML article card for each record using a template literal and DOM methods.
- Added a friendly status message for loading and failed data requests.
- Added a visible warning that the sample entries are fictional and must be replaced before submission.
- Used CSS Grid for the record cards and kept responsive layouts for different screen widths.
- Updated the README to describe the current demo functionality.

### Work still to do
- Replace all demo entries with at least 15 genuine local records and document their sources.
- Add search, category filtering, sorting and a summary calculated with `reduce`.
- Add favourites using `localStorage`.
- Build and validate the report/update form, including saving new records.
- Add event delegation for card interactions.
- Test the website, accessibility and responsive layouts.
- Publish and test the website with GitHub Pages; complete `NETWORK.md` and `AI_LOG.md`.

### Data integrity note
The 15 entries in `data.json` are invented test examples only. They must not be described as collected survey responses or submitted as real research.

## Day 5 – 19 December 2026

### Work completed
- Added a search field to find records by ID, area, water source or reliability.
- Made search case-insensitive so uppercase and lowercase text both work.
- Added a water-source dropdown populated from the loaded JSON records.
- Made the search and source filter work together.
- Added sorting by supply days per week in ascending and descending order.
- Added a message for cases where no records match the current search and filter.
- Added accessible labels to the search, filter and sorting controls.
- Updated the layout so the controls fit smaller screens and sit in columns on wider screens.
- Updated the README with the new features and clarified that the data is still fictional demo material.

### Work still to do
- Add a summary calculated with `reduce` that changes with the visible records.
- Add favourites using `localStorage`.
- Build and validate the report/update form, including saving new records.
- Add event delegation for card interactions.
- Replace demo entries with at least 15 genuine local records and document their sources.
- Test the website, accessibility and responsive layouts.
- Publish and test the website with GitHub Pages; complete `NETWORK.md` and `AI_LOG.md`.

### Data integrity note
The records remain fictional demo examples for development only. They are not survey responses.


## Day 6 – 20 December 2026

### Work completed
- Added a summary panel showing the number of currently visible records and average supply days and duration.
- Used JavaScript `reduce()` to calculate the summary values.
- Made the summary recalculate when the search text, source filter or sort selection changes.
- Added a favourite button to each record card.
- Used event delegation on the records container to handle favourite clicks.
- Saved favourite record IDs in `localStorage` so they remain selected after a page refresh.
- Added visible focus styling for the favourite buttons.
- Updated the fictional demo entries to reflect the locally described twice-weekly supply pattern and storage in jars, bottles and other household containers.
- Kept the records anonymous and clearly marked as demo data; no fictional names or contact details were added.

### Work still to do
- Replace demo entries with at least 15 genuine local records and document their sources.
- Build and validate the report/update form, including saving new records.
- Test the website, accessibility and responsive layouts.
- Publish and test the website with GitHub Pages; complete `NETWORK.md`, screenshots and `AI_LOG.md`.

### Data integrity note
The twice-weekly pattern and storage description were supplied as local context for the demo examples. The 15 entries remain fictional test records, not independently verified household survey responses.

## Final submission work – 20 December 2026

### Work completed
- Added a local update form with required fields, number limits and inline validation messages.
- Added browser-side saving for new form entries using localStorage.
- Added page metadata, a navigation label and clearer descriptions of the local context.
- Prepared the AI use log and network report template.

### Remaining evidence and research
- The current JSON entries are fictional test data, not 15 genuine household records.
- The AI log and network report must be reviewed and completed with actual student actions and observations.
- GitHub Pages deployment, browser testing, Lighthouse results and network screenshots must be verified before submission.


## Retrospective survey reconstruction – 20 December 2026

### Work completed
- Reconstructed the 15 anonymous household entries from the student's recollection of visits around Muskan Chowk, Radha Krishna Chowk, Milan Chowk and Tenzing Chowk.
- Recorded the recalled overall split of approximately 10 tenants and 5 homeowners.
- Recorded twice-weekly water supply with different days by neighbourhood and approximate durations of 120 and 150 minutes.
- Documented recalled storage counts and resident concerns, while marking unknown household-level details as not recalled.
- Replaced the earlier fictional demo values and updated `data.json`, `sources.md`, `index.html`, `README.md`, `AI_LOG.md` and the record display.

### Data limitation
The original notes were not recorded. The dataset is a retrospective reconstruction, not a set of verbatim household answers. Aggregate findings are not assigned to specific households where the student could not recall the individual details. The source is believed to be government/municipal supply but remains unconfirmed.
