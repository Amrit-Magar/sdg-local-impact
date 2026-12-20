# Water Supply in Muskan Chowk

## About the project

This is a student project about water supply availability and reliability in Muskan Chowk, Kapan, Kathmandu. It is connected to **Sustainable Development Goal 6: Clean Water and Sanitation**.

The project will collect local information about the water sources people use, how often water is supplied, how long each supply lasts and how reliable it is.

## Why this topic?

Water is needed for daily household activities such as drinking, cooking and cleaning. Looking at how regularly water is available can help describe the situation in the local area.

## Intended audience

The main audience is people living in and around Muskan Chowk, along with anyone interested in local water supply and SDG 6.

## Current website features

- A short introduction to the project.
- An explanation of SDG 6 and why water availability matters.
- A global drinking-water statistic with a link to the World Health Organization.
- A records section that loads clearly labelled fictional demo entries from `data.json`.
- A search box that checks record IDs, areas, sources and reliability.
- A water-source filter that works together with search.
- Sorting by supply days, from fewest to most or most to fewest.
- A summary that recalculates the number of visible records and average supply figures using `reduce()`.
- Favourite buttons on record cards; selected record IDs are saved in `localStorage` and remain after a refresh.
- Demo records reflect the locally described twice-weekly supply pattern and household storage in jars, bottles and other containers.
- A responsive layout for smaller screens.

## Technology

The project is being built with HTML5, CSS3 and plain JavaScript, without front-end frameworks.

## Project status

The website can now load and display 15 fictional demo entries from `data.json` using JavaScript `fetch()`. These are for development and testing only, not survey findings. They must be replaced with at least 15 genuine local records before submission. The twice-weekly supply pattern and storage description were provided as local context for these demo examples, not verified household survey results.

## Source

- World Health Organization, [Drinking-water](https://www.who.int/news-room/fact-sheets/detail/Drinking-water).

## Repository

[View the project on GitHub](https://github.com/Amrit-Magar/sdg-local-impact)


## Data collection files

- `data.json` currently contains fictional demo entries for development. Replace them with genuine local records before submission.
- `sources.md` records the origin and collection date for each real record.
- `DATA_COLLECTION_TEMPLATE.md` is the blank field sheet for collecting the local information.

The current demo entries are not survey findings and must not be presented as real research.
