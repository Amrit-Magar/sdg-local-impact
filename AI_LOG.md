# AI Use Log

I used AI during different parts of this project, mainly when planning the website, writing and understanding code, fixing problems and preparing the documentation. I did not use every suggestion exactly as it was given. I checked the changes, tested the website and made adjustments when something did not fit the project.

## Five important prompts and how I used the output

1. **Prompt:** Help me plan a one-page SDG 6 website about water supply in my local area using HTML, CSS and JavaScript.  
   **How I used it:** I used the suggestions to plan the main sections of the website, including the introduction, information about SDG 6 and the household records. I chose the topic and provided the details about my neighbourhood.

2. **Prompt:** Explain how I can load records from a JSON file using JavaScript fetch().  
   **How I used it:** I used the explanation and code suggestions to load the records from `data.json` and display them on the page. I also tested whether the data loaded correctly on the published website.

3. **Prompt:** Help me add search, source filters and sorting to the household records.  
   **How I used it:** I used the suggested JavaScript logic to add these features. I checked that searching, filtering and sorting worked with the records shown on the website.

4. **Prompt:** Show me how to calculate a summary with reduce() and save favourite records using localStorage.  
   **How I used it:** I used the examples to understand and add the summary calculations and favourites feature. I learned that localStorage saves information in the visitor's own browser, so it is not a shared database.

5. **Prompt:** Help me add a form with validation and save submitted entries in localStorage.  
   **How I used it:** I used the suggestions to add form validation, display error messages and save entries in the browser. The form does not send information to a server, and I kept that limitation in mind.

## Example of an unhelpful AI suggestion

One suggestion from AI was to use made-up information for the household records, such as water supply durations, water sources and reliability values. I realised that this would not be right for an assignment that required field research. I had visited 15 households, but I had not properly written down all their answers at the time. Instead of presenting invented details as real answers, I used only the information I could remember. I kept the records anonymous and marked details I could not remember as unknown. I also explained the limitations of the information in `sources.md`.

## My contribution

I chose the topic because water supply is an issue in my neighbourhood. I provided the details I remembered from visiting households in Muskan Chowk and the nearby areas. These included the four neighbourhoods, the approximate number of tenants and homeowners, the twice-weekly water supply, how long the supply usually lasts, how people store water and the concerns residents have raised.

I also changed the no-results message in `script.js). The original message was "No records match your search. Try changing the search or filter." I changed it to "No matching households found. Try changing your search or filters." I felt the new wording was clearer and more suitable for this website. I made and committed this change myself.

## Limitations

AI helped me with explanations, code suggestions and debugging, but I still needed to check and test the results. The household information has limits because I did not keep complete notes from the visits. The website's form saves entries only in the visitor's browser; it does not send them to a server. The screenshots and network details in the project documentation were taken from the actual published website. I should also be able to explain the code and features myself, rather than relying only on the AI-generated explanations.
