const nameInp = document.querySelector("#nameInp");
const sButton = document.querySelector("#sButton");
const list = document.querySelector("#list");
const statusField = document.querySelector("#status");
const form = document.querySelector("#searchForm");

let allLaureates = [];

async function loadLaureates() {
    statusField.textContent = "Статус: загрузка...";
    sButton.disabled = true;
    try {
        const response = await fetch("https://api.nobelprize.org/2.1/laureates?limit=1000");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        allLaureates = data.laureates ?? [];
        showLaureates(allLaureates);
    } catch (error) {
        statusField.textContent = "Не удалось загрузить данные. Попробуйте ещё раз.";
        console.error(error);
    } finally {
        sButton.disabled = false;
    }
}

function showLaureates(items) {
    list.replaceChildren();

    if (items.length === 0) {
        statusField.textContent = "Ничего не найдено";
        return;
    }

    for (const l of items) {
        const li = document.createElement("li");
        li.textContent = l.knownName.en;
        list.append(li);
    }

    statusField.textContent = `Найдено: ${items.length}`;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (allLaureates.length === 0) {
        loadLaureates();
        return;
    }

    const query = nameInp.value.trim().toLowerCase();
    const filtered = allLaureates.filter(l =>
        l.knownName.en.toLowerCase().includes(query)
    );
    showLaureates(filtered);
});