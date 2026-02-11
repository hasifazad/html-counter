const analyzeBtn = document.getElementById("analyzeBtn");
const tbody = document.getElementById("result");

analyzeBtn.addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: countTags
    });

    const tagCount = results[0].result;

    renderTable(tagCount);
});

function renderTable(tagCount) {
    tbody.innerHTML = "";

    const sortedTags = Object.entries(tagCount)
        .sort((a, b) => b[1] - a[1]); // Descending order

    sortedTags.forEach(([tag, count]) => {
        const row = document.createElement("tr");
        row.innerHTML = `
      <td>${tag}</td>
      <td>${count}</td>
    `;
        tbody.appendChild(row);
    });
}

// This function runs inside the webpage
function countTags() {
    const allElements = document.querySelectorAll("*");
    const tagCount = {};

    allElements.forEach(el => {
        const tag = el.tagName.toLowerCase();
        tagCount[tag] = (tagCount[tag] || 0) + 1;
    });

    return tagCount;
}
