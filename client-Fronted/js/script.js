const API_URL = "http://localhost:5000/api/crops";

/* =========================
   SELECT ELEMENTS
========================= */

const cropForm = document.getElementById("cropForm");

const cropTableBody = document.getElementById("cropTableBody");

    const totalCrops =
    document.getElementById("totalCrops");

const totalFarmers =
    document.getElementById("totalFarmers");

const totalProduction =
    document.getElementById("totalProduction");

const totalProfit =
    document.getElementById("totalProfit");

const productionChartCanvas =
    document.getElementById("productionChart");
const searchInput =
    document.getElementById("searchInput");
    const loadingSpinner =
    document.getElementById("loadingSpinner");

const emptyState =
    document.getElementById("emptyState");
let editCropId = null;
let productionChart = null;
/* =========================
   LOAD CROPS
========================= */
/* =========================
   NOTIFICATION FUNCTION
========================= */

function showNotification(message, type = "success") {

    const notification =
        document.getElementById("notification");

    notification.textContent = message;

    notification.className = "";

    notification.classList.add("show");

    if (type === "error") {

        notification.classList.add("error");
    }

    setTimeout(() => {

        notification.classList.remove("show");

    }, 3000);
}/* =========================
   LOAD CROPS
========================= */

async function loadCrops() {

    try {
        loadingSpinner.style.display = "block";

emptyState.style.display = "none";

        const response = await fetch(
            `${API_URL}/getCrops`
        );

        const result = await response.json();

        cropTableBody.innerHTML = "";
if (totalCrops) {
    totalCrops.textContent = result.count;
}
        
        const uniqueFarmers = [

    ...new Set(

        result.data.map(
            crop => crop.farmerName
        )
    )
];

if (totalFarmers) {
    totalFarmers.textContent =
        uniqueFarmers.length;
}
   const cropProductionMap = {};

result.data.forEach((crop) => {

    if (!cropProductionMap[crop.cropName]) {

        cropProductionMap[crop.cropName] = 0;
    }

    cropProductionMap[crop.cropName] +=
        Number(crop.production);
});
let overallProfit = 0;

result.data.forEach((crop) => {

    const investment =
        Number(crop.investment || 0);

    const revenue =
        Number(crop.revenue || 0);

    overallProfit +=
        revenue - investment;
});

/* TOTAL PROFIT */

if (totalProfit) {

    totalProfit.textContent =
        `₹ ${overallProfit.toLocaleString("en-IN")}`;
}

/* TOTAL PRODUCTION */

if (totalProduction) {

    totalProduction.innerHTML = "";

    for (const cropName in cropProductionMap) {

        totalProduction.innerHTML += `

            <div class="production-item">

                <span>${cropName}</span>

                <strong>

                    ${cropProductionMap[cropName]}
                    Quintal

                </strong>

            </div>
        `;
    }
}
if (productionChartCanvas) {

    renderProductionChart(
        cropProductionMap
    );
}

        const searchValue =
            searchInput.value.toLowerCase();
loadingSpinner.style.display = "none";
        const filteredData =
            result.data.filter((crop) => {

            return (

                crop.cropName
                .toLowerCase()
                .includes(searchValue)

                ||

                crop.farmerName
                .toLowerCase()
                .includes(searchValue)

                ||

                crop.season
                .toLowerCase()
                .includes(searchValue)
            );
        });
if (filteredData.length === 0) {

    emptyState.style.display = "block";

} else {

    emptyState.style.display = "none";
}
        filteredData.forEach((crop) => {

            const row = `
                <tr>

                    <td>${crop.cropName}</td>

                    <td>${crop.farmerName}</td>

                    <td>${crop.season}</td>

                    <td>${crop.landArea}</td>

                   <td>${crop.production}</td>

<td>

    ₹ ${Number(
        crop.investment || 0
    ).toLocaleString("en-IN")}

</td>

<td>

    ₹ ${Number(
        crop.revenue || 0
    ).toLocaleString("en-IN")}

</td>

<td>${crop.fertilizerUsed}</td>

                    <td class="action-buttons">

                        <button class="edit-btn"
                            onclick="editCrop('${crop._id}')">

                            Edit

                        </button>

                        <button class="delete-btn"
                            onclick="deleteCrop('${crop._id}')">

                            Delete

                        </button>

                    </td>

                </tr>
            `;

            cropTableBody.innerHTML += row;
        });

    } catch (error) {

        console.log(
            "Error loading crops:",
            error
        );
    }
}
/* =========================
   ADD CROP
========================= */

cropForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const cropData = {

        cropName: document.getElementById("cropName").value,

        farmerName: document.getElementById("farmerName").value,

        season: document.getElementById("season").value,

        landArea: document.getElementById("landArea").value,

        production: document.getElementById("production").value,

        fertilizerUsed: document.getElementById("fertilizerUsed").value

        ,

investment:
document.getElementById("investment").value,

revenue:
document.getElementById("revenue").value
    };

    try {

     const url = editCropId
    ? `${API_URL}/updateCrop/${editCropId}`
    : `${API_URL}/addCrop`;

const method = editCropId
    ? "PUT"
    : "POST";

const response = await fetch(url, {

    method: method,

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(cropData)
});

        const result = await response.json();

        if (result.success) {

          showNotification(

    editCropId
        ? "Crop Updated Successfully"
        : "Crop Added Successfully",

    "success"
);
cropForm.reset();

editCropId = null;
let productionChart = null;


cropForm.querySelector("button")
.textContent = "Add Crop";

loadCrops();
          
        }

    } catch (error) {

        console.log("Error loading crops:", error);

showNotification(
    "Failed to load crops",
    "error"
);

    }
});
/* =========================
   EDIT CROP
========================= */

async function editCrop(id) {

    try {

        const response = await fetch(
            `${API_URL}/getCrops`
        );

        const result = await response.json();

        const crop = result.data.find(
            (item) => item._id === id
        );

        if (!crop) return;

        document.getElementById("cropName").value =
            crop.cropName;

        document.getElementById("farmerName").value =
            crop.farmerName;

        document.getElementById("season").value =
            crop.season;

        document.getElementById("landArea").value =
            crop.landArea;

        document.getElementById("production").value =
            crop.production;

        document.getElementById("fertilizerUsed").value =
            crop.fertilizerUsed;

        editCropId = id;

        const submitButton =
            cropForm.querySelector("button");

        submitButton.textContent = "Update Crop";

        showNotification(
            "Edit mode enabled",
            "success"
        );

    } catch (error) {

        console.log("Edit Error:", error);

        showNotification(
            "Failed to load crop data",
            "error"
        );
    }
}

/* =====================
====
   DELETE CROP
========================= */

async function deleteCrop(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this crop?"
    );

    if (!confirmDelete) return;

    try {

        const response = await fetch(
            `${API_URL}/deleteCrop/${id}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (result.success) {

            showNotification(
                "Crop deleted successfully",
                "success"
            );

            loadCrops();
        }

    } catch (error) {

        console.log("Delete Error:", error);

        showNotification(
            "Failed to delete crop",
            "error"
        );
    }
}
/* =========================
   INITIAL LOAD
========================= */

loadCrops();

searchInput.addEventListener(
    "input",
    loadCrops
);

/* =========================
   PRODUCTION CHART
========================= */

function renderProductionChart(cropMap) {

    const labels =
        Object.keys(cropMap);

    const values =
        Object.values(cropMap);

    const ctx =
        document
        .getElementById("productionChart")
        .getContext("2d");

    if (productionChart) {

        productionChart.destroy();
    }

    productionChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [{

                label:
                    "Production (Quintal)",

                data: values,

                borderWidth: 2,

                borderRadius: 10
            }]
        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: true
                }
            },

            scales: {

                y: {

                    beginAtZero: true
                }
            }
        }
    });
}