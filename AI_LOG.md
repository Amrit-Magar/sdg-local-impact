# AI Use Log

AI assistance was used during planning, coding, debugging and documentation. The student should review the project, understand the code and be able to explain the final implementation.

## Five important prompts and how the output was used

1. **Prompt:** Help plan a one-page SDG 6 website about local water supply using HTML, CSS and plain JavaScript.
   **Use:** Used to organise the page into an introduction, SDG explanation and records section. The project topic and local context were supplied by the student.

2. **Prompt:** Explain how to load records from a JSON file with JavaScript fetch().
   **Use:** Used as a guide for the asynchronous data-loading function, response check and record rendering.

3. **Prompt:** Add search, source filtering and numeric sorting to the records.
   **Use:** Used to draft the filtering and sorting logic. The student should check how the search text, selected source and sort order work together.

4. **Prompt:** Add a summary using reduce() and save favourite record IDs in localStorage.
   **Use:** Used to draft the summary calculations and browser-based favourites. The student should understand that localStorage belongs to the current browser and is not a shared database.

5. **Prompt:** Add a form with validation and save new entries in localStorage.
   **Use:** Used to draft the form validation, error messages and local saving behaviour. The form does not submit records to a server.

## Example of an unhelpful AI suggestion

An earlier draft used invented sample durations, sources and reliability values. That was not suitable for the field-research requirement. The student later explained that 15 households had actually been visited but the notes were not recorded. The invented entries were replaced with anonymous retrospective reconstructions based only on details the student recalled. Unknown household-level details are marked as not recalled; aggregate findings are explained in `sources.md`.

## Student contribution

The student selected the local topic and supplied the recalled findings: four neighbourhoods, a 10/5 tenant-homeowner split, twice-weekly supply on different days, approximate supply durations, household storage patterns and resident concerns. The student also independently changed the no-results message in `script.js` from “No records match your search. Try changing the search or filter.” to “No matching households found. Try changing your search or filters.” This small wording change makes the message clearer to visitors who do not find matching records. The student saved and committed this change.

## Limitations

AI assistance does not replace field research, browser testing, network evidence or the student's own understanding. Any screenshots and network observations must come from the actual published website.
