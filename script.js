const recordsList = document.querySelector("#records-list");
const recordsStatus = document.querySelector("#records-status");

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

    recordsStatus.textContent = `Showing ${records.length} demo records.`;
};

const loadRecords = async () => {
    try {
        const response = await fetch("data.json");

        if (!response.ok) {
            throw new Error("Could not load the data file.");
        }

        const records = await response.json();
        showRecords(records);
    } catch (error) {
        recordsStatus.textContent =
            "Sorry, the records could not be loaded. Please try again later.";
        console.error(error);
    }
};

loadRecords();
