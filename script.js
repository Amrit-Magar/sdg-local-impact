const recordsList = document.querySelector("#records-list");
const recordsStatus = document.querySelector("#records-status");
const searchInput = document.querySelector("#record-search");
const sourceFilter = document.querySelector("#source-filter");
const recordSort = document.querySelector("#record-sort");
const summary = document.querySelector("#records-summary");
const recordForm = document.querySelector("#record-form");
const formStatus = document.querySelector("#form-status");

let allRecords = [];
let favouriteIds = [];
let extraRecords = [];

const loadSavedData = () => {
    try {
        favouriteIds = JSON.parse(localStorage.getItem("waterFavourites")) || [];
        extraRecords = JSON.parse(localStorage.getItem("waterExtraRecords")) || [];
        if (!Array.isArray(favouriteIds)) favouriteIds = [];
        if (!Array.isArray(extraRecords)) extraRecords = [];
    } catch (error) {
        favouriteIds = [];
        extraRecords = [];
    }
};

const saveFavourites = () => {
    try {
        localStorage.setItem("waterFavourites", JSON.stringify(favouriteIds));
    } catch (error) {
        recordsStatus.textContent = "Your browser could not save favourites.";
    }
};

const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => {
    const replacements = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return replacements[character];
});

const updateSummary = (records) => {
    const totalDays = records.reduce((total, record) => total + Number(record.daysPerWeek), 0);
    const totalMinutes = records.reduce((total, record) => total + Number(record.durationMinutes), 0);
    const averageDays = records.length ? (totalDays / records.length).toFixed(1) : "0";
    const averageMinutes = records.length ? (totalMinutes / records.length).toFixed(1) : "0";

    summary.innerHTML = `
        <h3>Summary of visible records</h3>
        <p><strong>Records shown:</strong> ${records.length}</p>
        <p><strong>Average supply:</strong> ${averageDays} days per week</p>
        <p><strong>Approx. supply duration midpoint:</strong> ${averageMinutes} minutes (recalled range: about 120–150 minutes)</p>
    `;
};

const showRecords = (records) => {
    recordsList.innerHTML = "";

    records.forEach((record) => {
        const card = document.createElement("article");
        card.className = "record-card";
        const isFavourite = favouriteIds.includes(record.id);

        card.innerHTML = `
            <h3>Record ${escapeHTML(record.id)}</h3>
            <p><strong>Respondent:</strong> ${escapeHTML(record.respondent || "Not recorded")}</p>
            <p><strong>Area:</strong> ${escapeHTML(record.area)}</p>
            <p><strong>Household type:</strong> ${escapeHTML(record.householdType || "Not recalled individually")}</p>
            <p><strong>Water source:</strong> ${escapeHTML(record.source)}</p>
            <p><strong>Supply days:</strong> ${escapeHTML(record.daysPerWeek)} days per week</p>
            <p><strong>Approx. supply duration:</strong> ${escapeHTML(record.durationMinutes)} minutes</p>
            <p><strong>Duration note:</strong> ${escapeHTML(record.durationNote || "Not recorded")}</p>
            <p><strong>Reliability:</strong> ${escapeHTML(record.reliability)}</p>
            <p><strong>Storage:</strong> ${escapeHTML(record.storage || "Not recorded")}</p>
            <p><strong>Checked:</strong> ${escapeHTML(record.lastChecked)}</p>
            <button type="button" class="favorite-button" data-id="${escapeHTML(record.id)}" aria-pressed="${isFavourite}">
                ${isFavourite ? "Remove from favourites" : "Add to favourites"}
            </button>
        `;
        recordsList.appendChild(card);
    });

    recordsStatus.textContent = records.length
        ? `Showing ${records.length} of ${allRecords.length} available records.`
        : "No matching households found. Try changing your search or filters.";
    updateSummary(records);
};

const setSourceOptions = (records) => {
    const currentValue = sourceFilter.value;
    const sources = [...new Set(records.map((record) => record.source))];
    sourceFilter.innerHTML = '<option value="all">All sources</option>';

    sources.forEach((source) => {
        const option = document.createElement("option");
        option.value = source;
        option.textContent = source;
        sourceFilter.appendChild(option);
    });
    sourceFilter.value = sources.includes(currentValue) ? currentValue : "all";
};

const filterAndSortRecords = () => {
    const searchText = searchInput.value.toLowerCase();
    const selectedSource = sourceFilter.value;
    const sortOrder = recordSort.value;

    let filteredRecords = allRecords.filter((record) => {
        const recordText = `${record.id} ${record.respondent || ""} ${record.area} ${record.householdType || ""} ${record.source} ${record.reliability} ${record.storage || ""}`.toLowerCase();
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
        if (!response.ok) throw new Error("Could not load the data file.");
        const fileRecords = await response.json();
        allRecords = [...fileRecords, ...extraRecords];
        setSourceOptions(allRecords);
        filterAndSortRecords();
    } catch (error) {
        recordsStatus.textContent = "The records could not be loaded. Please refresh the page and try again.";
        summary.textContent = "The summary is unavailable because the records did not load.";
        console.error(error);
    }
};

recordsList.addEventListener("click", (event) => {
    const button = event.target.closest(".favorite-button");
    if (!button) return;

    const recordId = button.dataset.id;
    if (favouriteIds.includes(recordId)) {
        favouriteIds = favouriteIds.filter((id) => id !== recordId);
    } else {
        favouriteIds.push(recordId);
    }
    saveFavourites();
    filterAndSortRecords();
});

const showFieldError = (fieldId, message) => {
    document.querySelector(`#${fieldId}-error`).textContent = message;
};

recordForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const area = document.querySelector("#new-area");
    const source = document.querySelector("#new-source");
    const days = document.querySelector("#new-days");
    const duration = document.querySelector("#new-duration");
    const reliability = document.querySelector("#new-reliability");
    const storage = document.querySelector("#new-storage");

    const fields = [
        { field: area, error: "area", message: "Enter a general neighbourhood or area." },
        { field: source, error: "source", message: "Choose a water source." },
        { field: days, error: "days", message: "Enter a number from 0 to 7." },
        { field: duration, error: "duration", message: "Enter a duration between 1 and 1440 minutes." },
        { field: reliability, error: "reliability", message: "Choose the supply reliability." }
    ];

    let isValid = true;
    fields.forEach((item) => {
        const invalid = !item.field.checkValidity();
        showFieldError(item.error, invalid ? item.message : "");
        if (invalid) isValid = false;
    });

    showFieldError("storage", "");
    if (!isValid) {
        formStatus.textContent = "Please check the highlighted fields.";
        return;
    }

    const newRecord = {
        id: `U${Date.now()}`,
        area: area.value.trim(),
        source: source.value,
        daysPerWeek: Number(days.value),
        durationMinutes: Number(duration.value),
        reliability: reliability.value,
        storage: storage.value.trim() || "Not recorded",
        lastChecked: "Added by website visitor"
    };

    extraRecords.push(newRecord);
    try {
        localStorage.setItem("waterExtraRecords", JSON.stringify(extraRecords));
    } catch (error) {
        extraRecords.pop();
        formStatus.textContent = "This browser could not save the update. Check your storage settings.";
        return;
    }

    allRecords.push(newRecord);
    setSourceOptions(allRecords);
    recordForm.reset();
    formStatus.textContent = "Update saved on this device.";
    filterAndSortRecords();
});

searchInput.addEventListener("input", filterAndSortRecords);
sourceFilter.addEventListener("change", filterAndSortRecords);
recordSort.addEventListener("change", filterAndSortRecords);

loadSavedData();
loadRecords();
