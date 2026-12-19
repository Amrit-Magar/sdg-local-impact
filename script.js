const recordsList = document.querySelector("#records-list");
const recordsStatus = document.querySelector("#records-status");
const searchInput = document.querySelector("#record-search");
const sourceFilter = document.querySelector("#source-filter");
const recordSort = document.querySelector("#record-sort");

let allRecords = [];

const showRecords = (records) => {
    recordsList.innerHTML = "";

    records.forEach((record) => {
        const card = document.createElement("article");
        card.className = "record-card";

        card.innerHTML = `
            <h3>Record ${record.id}</h3>
            <p><strong>Area:</strong> ${record.area}</p>
            <p><strong>Water source:</strong> ${record.source}</p>
            <p><strong>Supply days:</strong> ${record.daysPerWeek} days per week</p>
            <p><strong>Supply duration:</strong> ${record.durationMinutes} minutes</p>
            <p><strong>Reliability:</strong> ${record.reliability}</p>
            <p><strong>Checked:</strong> ${record.lastChecked}</p>
        `;

        recordsList.appendChild(card);
    });

    if (records.length === 0) {
        recordsStatus.textContent = "No records match your search. Try changing the search or filter.";
    } else {
        recordsStatus.textContent = `Showing ${records.length} of ${allRecords.length} demo records.`;
    }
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
        const recordText = `${record.id} ${record.area} ${record.source} ${record.reliability}`.toLowerCase();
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
        console.error(error);
    }
};

searchInput.addEventListener("input", filterAndSortRecords);
sourceFilter.addEventListener("change", filterAndSortRecords);
recordSort.addEventListener("change", filterAndSortRecords);

loadRecords();
