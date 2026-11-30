const params = new URLSearchParams(window.location.search);

const results = document.getElementById("results");

if (results) {
    let output = "";

    for (const [key, value] of params.entries()) {
        output += `<p><strong>${key}</strong>: ${value}</p>`;
    }

    results.innerHTML = output;
}

let reviewCount =
    Number(localStorage.getItem("reviewCount")) || 0;

reviewCount++;

localStorage.setItem("reviewCount", reviewCount);

const reviewCounter =
    document.getElementById("reviewCounter");

if (reviewCounter) {
    reviewCounter.textContent =
        `Number of Reviews Completed: ${reviewCount}`;
}

const lastModified =
    document.getElementById("lastModified");

if (lastModified) {
    lastModified.textContent =
        document.lastModified;
}