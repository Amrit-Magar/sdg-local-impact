const recordsList = document.querySelector("#records-list");
const recordsStatus = document.querySelector("#records-status");
const searchInput = document.querySelector("#record-search");
const sourceFilter = document.querySelector("#source-filter");
const recordSort = document.querySelector("#record-sort");
const summary = document.querySelector("#records-summary");

let allRecords = [];
let favouriteIds = [];

const loadFavourites = () => {
    try {
        favouriteIds = JSON.parse(localStorage.getItem("waterFavourites")) || [];
    } catch (error) {
        favouriteIds = [];
    }
};

const saveFavourites = () => {
    localStorage.setItem("waterFavourites", JSON.stringify(favouriteIds));
};

const updateSummary = (records) => {
    const totalDays = records.reduce((total, record) => total + record.daysPerWeek, 0);
    const totalMinutes = records.reduce((total, record) => total + record.durationMinutes, 0);

    const averageDays = records.length ? (totalDays / records.length).toFixed(1) : "0";
    const averageMinutes = records.length ? (totalMinutes / records.length).toFixed(1) : "0";

    summary.innerHTML = `
        <h3>Summary of visible records</h3>
        <p><strong>Records shown:</strong> ${records.length}</p>
        <p><strong>Average supply:</strong> ${averageDays} days per week</p>
        <p><strong>Average supply duration:</strong> ${averageMinutes} minutes</p>
    `;
};

const showRecords = (records) => {
    recordsList.innerHTML = "";

    records.forEach((record) => {
        const card = document.createElement("article");
        card.className = "record-card";

        const isFavourite = favouriteIds.includes(record.id);

        card.innerHTML = `
            <h3>Record ${record.id}</h3>
            <p><strong>Area:</strong> ${record.area}</p>
            <p><strong>Water source:</strong> ${record.source}</p>
            <p><strong>Supply days:</strong> ${record.daysPerWeek} days per week</p>
            <p><strong>Supply duration:</strong> ${record.durationMinutes} minutes</p>
            <p><strong>Reliability:</strong> ${record.reliability}</p>
            <p><strong>Storage:</strong> ${record.storage || "Not recorded"}</p>
            <p><strong>Checked:</strong> ${record.lastChecked}</p>
            <button type="button" class="favorite-button" data-id="${record.id}" aria-pressed="${isFavourite}">
                ${isFavourite ? "Remove from favourites" : "Add to favourites"}
            </button>
        `;

        recordsList.appendChild(card);
    });

    if (records.length === 0) {
        recordsStatus.textContent = "No records match your search. Try changing the search or filter.";
    } else {
        recordsStatus.textContent = `Showing ${records.length} of ${allRecords.length} demo records.`;
    }

    updateSummary(records);
};

const setSourceOptions = (records) => {
    const sources = [...new Set(records.map((record) => record.source))];

    sources.forEach((source) => {
        const option = document.createElement("option");
        option.value = source;
        option.textContent = source;
        sourceFilter.appendChild(option);
    });
};

const filterAndSortRecords = () => {
    const searchText = searchInput.value.toLowerCase();
    const selectedSource = sourceFilter.value;
    const sortOrder = recordSort.value;

    let filteredRecords = allRecords.filter((record) => {
        const recordText = `${record.id} ${record.area} ${record.source} ${record.reliability} ${record.storage || ""}`.toLowerCase();
        const matchesSearch = recordText.includes(searchText);
        const matchesSource = selectedSource === "all" || record.source === selectedSource;

        return matchesSearch && matchesSource;
    });

    if (sortOrder === "low-high") {
        filteredRecords.sort((a, b) => a.daysPerWeek - b.daysPerWeek);
    } else if (sortOrder === "high-low") {
        filteredRecords.sort((a, b) => b.daysPerWeek - a.daysPerWeek);
    }

    showRecords(filteredRecords);
};

const loadRecords = async () => {
    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error("Could not load the data file.");
        }

        allRecords = await response.json();
        setSourceOptions(allRecords);
        filterAndSortRecords();
    } catch (error) {
        recordsStatus.textContent =
            "Sorry, the records could not be loaded. Please try again later.";
        summary.textContent = "The summary is unavailable because the records did not load.";
        console.error(error);
    }
};

recordsList.addEventListener("click", (event) => {
    const button = event.target.closest(".favorite-button");

    if (!button) {
        return;
    }

    const recordId = button.dataset.id;

    if (favouriteIds.includes(recordId)) {
        favouriteIds = favouriteIds.filter((id) => id !== recordId);
    } else {
        favouriteIds.push(recordId);
    }

    saveFavourites();
    filterAndSortRecords();
});

searchInput.addEventListener("input", filterAndSortRecords);
sourceFilter.addEventListener("change", filterAndSortRecords);
recordSort.addEventListener("change", filterAndSortRecords);

loadFavourites();
loadRecords();
