
const output = document.getElementById("output");
const status = document.getElementById("status");
const button = document.getElementById("fetchBtn");


// Function to display data in table
function displayData(data, title) {

    const section = document.createElement("div");

    const heading = document.createElement("h2");
    heading.textContent = title;

    const container = document.createElement("div");
    container.className = "table-container";

    const table = document.createElement("table");

    // Get column names
    const columns = Object.keys(data[0]);

    // Create table header
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    columns.forEach(column => {
        const th = document.createElement("th");
        th.textContent = column;
        headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Create table body
    const tbody = document.createElement("tbody");

    data.forEach(item => {

        const row = document.createElement("tr");

        columns.forEach(column => {

            const td = document.createElement("td");

            const value = item[column];

            td.textContent =
                typeof value === "object" && value !== null
                ? JSON.stringify(value)
                : String(value ?? "");

            row.appendChild(td);

        });

        tbody.appendChild(row);

    });

    table.appendChild(tbody);

    container.appendChild(table);
    section.appendChild(heading);
    section.appendChild(container);

    output.appendChild(section);
}


// Promise API 1 - Posts (1 second)
function PromiseAPI1() {

    return new Promise((resolve, reject) => {

        setTimeout(async () => {

            try {

                status.textContent = "Fetching Posts...";

                const response = await fetch(
                    "https://dummyjson.com/posts"
                );

                if (!response.ok) {
                    throw new Error("Posts API failed");
                }

                const result = await response.json();

                displayData(result.posts, "Posts Data");

                resolve(true);

            } catch (error) {

                reject(error);

            }

        }, 1000);

    });

}


// Promise API 2 - Products (2 seconds)
function PromiseAPI2() {

    return new Promise((resolve, reject) => {

        setTimeout(async () => {

            try {

                status.textContent = "Fetching Products...";

                const response = await fetch(
                    "https://dummyjson.com/products"
                );

                if (!response.ok) {
                    throw new Error("Products API failed");
                }

                const result = await response.json();

                displayData(result.products, "Products Data");

                resolve(true);

            } catch (error) {

                reject(error);

            }

        }, 2000);

    });

}


// Promise API 3 - Todos (3 seconds)
function PromiseAPI3() {

    return new Promise((resolve, reject) => {

        setTimeout(async () => {

            try {

                status.textContent = "Fetching Todos...";

                const response = await fetch(
                    "https://dummyjson.com/todos"
                );

                if (!response.ok) {
                    throw new Error("Todos API failed");
                }

                const result = await response.json();

                displayData(result.todos, "Todos Data");

                resolve(true);

            } catch (error) {

                reject(error);

            }

        }, 3000);

    });

}


// Promise chaining starts on button click
function startFetching() {

    button.disabled = true;

    output.innerHTML = "";

    status.textContent = "Starting API calls...";

    PromiseAPI1()

        .then((result1) => {

            if (result1 === true) {
                return PromiseAPI2();
            }

        })

        .then((result2) => {

            if (result2 === true) {
                return PromiseAPI3();
            }

        })

        .then((result3) => {

            if (result3 === true) {

                status.textContent =
                    "All APIs fetched successfully!";

            }

        })

        .catch((error) => {

            status.textContent =
                "Error: " + error.message;

        })

        .finally(() => {

            button.disabled = false;

        });

}
