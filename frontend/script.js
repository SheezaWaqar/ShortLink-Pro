const API_URL = "http://localhost:3000/api";

const originalUrl = document.getElementById("originalUrl");
const shortenBtn = document.getElementById("shortenBtn");
const resultCard = document.getElementById("resultCard");
const shortUrl = document.getElementById("shortUrl");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");
const urlTableBody = document.getElementById("urlTableBody");
const totalLinks = document.getElementById("totalLinks");
const totalClicks = document.getElementById("totalClicks");
const refreshBtn = document.getElementById("refreshBtn");

// Load data on page load
window.onload = () => {
    loadUrls();
};

// Refresh button
refreshBtn.addEventListener("click", () => {
    loadUrls();
});

// Shorten URL
shortenBtn.addEventListener("click", async () => {

    if (originalUrl.value.trim() === "") {
        message.style.color = "#ff4d4d";
        message.innerText = "Please enter a URL.";
        return;
    }

    try {

        const response = await fetch(`${API_URL}/shorten`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                originalUrl: originalUrl.value
            })

        });

        const data = await response.json();

        shortUrl.value = data.shortUrl;

        resultCard.style.display = "block";

        message.style.color = "#00ff99";
        message.innerText = data.message;

        originalUrl.value = "";

        loadUrls();

    } catch (error) {

        message.style.color = "red";
        message.innerText = "Server Error";

    }

});

// Copy Button
copyBtn.addEventListener("click", () => {

    shortUrl.select();

    navigator.clipboard.writeText(shortUrl.value);

    copyBtn.innerHTML = "Copied!";

    setTimeout(() => {

        copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy';

    }, 1500);

});

// Load All URLs
async function loadUrls() {

    const response = await fetch(`${API_URL}/links`);

    const data = await response.json();

    urlTableBody.innerHTML = "";

    let clicks = 0;

    totalLinks.innerText = data.length;

    data.forEach(link => {

        clicks += link.clicks;

        urlTableBody.innerHTML += `

        <tr>

            <td>${link.id}</td>

            <td 
             title="${link.original_url}"
             style="max-width:280px;word-break:break-word;">
                ${link.original_url.length > 45
                 ? link.original_url.substring(0,45) + "..."
                  : link.original_url}
            </td>

            <td>

                <a href="http://localhost:3000/api/${link.short_code}"
                   target="_blank">

                   ${link.short_code}

                </a>

            </td>

            <td>${link.clicks}</td>

            <td>

                <button
                class="delete-btn"
                onclick="deleteUrl(${link.id})">

                Delete

                </button>

            </td>

        </tr>

        `;

    });

    totalClicks.innerText = clicks;

}

// Delete URL
async function deleteUrl(id) {

    if (!confirm("Delete this URL?")) return;

    await fetch(`${API_URL}/delete/${id}`, {

        method: "DELETE"

    });

    loadUrls();

}