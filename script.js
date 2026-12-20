const recordsList = document.querySelector("#records-list");
const recordsStatus = document.querySelector("#records-status");
const searchInput = document.querySelector("#record-search");
const areaFilter = document.querySelector("#source-filter");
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

    const durations = records
        .map((record) => Number(record.durationMinutes))
        .filter((value) => !Number.isNaN(value));
    const rangeText = durations.length
        ? ` (range: ${Math.min(...durations)}–${Math.max(...durations)} min)`
        : "";

    summary.innerHTML = `
        <h3>Summary</h3>
        <p><strong>Records shown:</strong> ${records.length}</p>
        <p><strong>Average supply:</strong> ${averageDays} days/week</p>
        <p><strong>Average duration:</strong> ${averageMinutes} min${rangeText}</p>
    `;
};

const showRecords = (records) => {
    recordsList.innerHTML = "";

    records.forEach((record) => {
        const {
            id,
            area,
            householdType,
            source,
            daysPerWeek,
            durationMinutes,
            reliability,
            storage,
            lastChecked
        } = record;

        const card = document.createElement("article");
        card.className = "record-card";
        const isFavourite = favouriteIds.includes(id);

        card.innerHTML = `
            <h3>Record ${escapeHTML(id)}</h3>
            <p><strong>Area:</strong> ${escapeHTML(area)}</p>
            <p><strong>Household type:</strong> ${escapeHTML(householdType || "Group summary only")}</p>
            <p><strong>Source:</strong> ${escapeHTML(source)}</p>
            <p><strong>Supply:</strong> ${escapeHTML(daysPerWeek)} days/week (~${escapeHTML(durationMinutes)} min)</p>
            <p><strong>Reliability:</strong> ${escapeHTML(reliability)}</p>
            <p><strong>Storage:</strong> ${escapeHTML(storage || "Not recorded")}</p>
            <p><strong>Checked:</strong> ${escapeHTML(lastChecked)}</p>
            <button type="button" class="favorite-button" data-id="${escapeHTML(id)}" aria-pressed="${isFavourite}">
                ${isFavourite ? "Remove from favourites" : "Add to favourites"}
            </button>
        `;
        recordsList.appendChild(card);
    });

    recordsStatus.textContent = records.length
        ? `Showing ${records.length} of ${allRecords.length} records.`
        : "No matching households found. Try changing your search or filter.";
    updateSummary(records);
};

const setAreaOptions = (records) => {
    const currentValue = areaFilter.value;
    const areas = [...new Set(records.map((record) => record.area))];
    areaFilter.innerHTML = '<option value="all">All areas</option>';

    areas.forEach((area) => {
        const option = document.createElement("option");
        option.value = area;
        option.textContent = area;
        areaFilter.appendChild(option);
    });
    areaFilter.value = areas.includes(currentValue) ? currentValue : "all";
};

const filterAndSortRecords = () => {
    const searchText = searchInput.value.toLowerCase();
    const selectedArea = areaFilter.value;
    const sortOrder = recordSort.value;

    const filteredRecords = allRecords.filter((record) => {
        const recordText = `${record.id} ${record.area} ${record.householdType || ""} ${record.source} ${record.reliability} ${record.storage || ""}`.toLowerCase();
        const matchesSearch = recordText.includes(searchText);
        const matchesArea = selectedArea === "all" || record.area === selectedArea;
        return matchesSearch && matchesArea;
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
        setAreaOptions(allRecords);
        filterAndSortRecords();
    } catch (error) {
        recordsStatus.textContent = "Could not load records. Please refresh and try again.";
        summary.textContent = "Summary unavailable.";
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
        lastChecked: "Added on this device"
    };

    extraRecords.push(newRecord);
    try {
        localStorage.setItem("waterExtraRecords", JSON.stringify(extraRecords));
    } catch (error) {
        extraRecords.pop();
        formStatus.textContent = "Could not save the update in this browser.";
        return;
    }

    allRecords.push(newRecord);
    setAreaOptions(allRecords);
    recordForm.reset();
    formStatus.textContent = "Update saved on this device.";
    filterAndSortRecords();
});

searchInput.addEventListener("input", filterAndSortRecords);
areaFilter.addEventListener("change", filterAndSortRecords);
recordSort.addEventListener("change", filterAndSortRecords);

loadSavedData();
loadRecords();
