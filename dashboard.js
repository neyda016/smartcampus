/* =========================================================
   SMART CAMPUS - PEOPLE ANALYTICS
   File: js/dashboard.js
   ========================================================= */


/* =========================================================
   1. DATA SIMULASI GEDUNG
   ========================================================= */

const dashboardData = {

    all: {
        total: "1.248",
        masuk: "824",
        keluar: "424",
        teramai: "Gedung C",

        activity: [
            45, 72, 110, 185,
            240, 210, 280, 315,
            260, 220, 180
        ],

        distribution: [
            186,
            214,
            326,
            278,
            244
        ]
    },

    "gedung-a": {
        total: "186",
        masuk: "120",
        keluar: "66",
        teramai: "Lantai 1",

        activity: [
            15, 25, 40, 65,
            82, 70, 90, 105,
            85, 65, 45
        ],

        distribution: [
            186, 0, 0, 0, 0
        ]
    },

    "gedung-b": {
        total: "214",
        masuk: "140",
        keluar: "74",
        teramai: "Lantai 2",

        activity: [
            20, 35, 55, 78,
            95, 85, 110, 125,
            105, 80, 60
        ],

        distribution: [
            0, 214, 0, 0, 0
        ]
    },

    "gedung-c": {
        total: "326",
        masuk: "220",
        keluar: "106",
        teramai: "Lab Komputer",

        activity: [
            30, 50, 75, 105,
            130, 120, 155, 175,
            150, 125, 90
        ],

        distribution: [
            0, 0, 326, 0, 0
        ]
    },

    "gedung-d": {
        total: "278",
        masuk: "180",
        keluar: "98",
        teramai: "Ruang Kuliah",

        activity: [
            25, 40, 60, 90,
            115, 100, 125, 140,
            120, 95, 70
        ],

        distribution: [
            0, 0, 0, 278, 0
        ]
    },

    "gedung-e": {
        total: "244",
        masuk: "164",
        keluar: "80",
        teramai: "Auditorium",

        activity: [
            18, 30, 45, 72,
            90, 80, 100, 115,
            95, 75, 55
        ],

        distribution: [
            0, 0, 0, 0, 244
        ]
    }

};


/* =========================================================
   2. DATA FILTER WAKTU
   ========================================================= */

const timeFilterData = {

    today: {

        labels: [
            "08:00",
            "09:00",
            "10:00",
            "11:00",
            "12:00",
            "13:00",
            "14:00",
            "15:00",
            "16:00"
        ],

        data: [
            45,
            72,
            110,
            185,
            240,
            210,
            280,
            315,
            260
        ]

    },

    week: {

        labels: [
            "Senin",
            "Selasa",
            "Rabu",
            "Kamis",
            "Jumat",
            "Sabtu",
            "Minggu"
        ],

        data: [
            920,
            1080,
            1140,
            1260,
            1180,
            760,
            620
        ]

    },

    month: {

        labels: [
            "Minggu 1",
            "Minggu 2",
            "Minggu 3",
            "Minggu 4"
        ],

        data: [
            4800,
            5200,
            6100,
            5900
        ]

    }

};


/* =========================================================
   3. REFERENSI ELEMENT HTML
   ========================================================= */

const buildingFilter =
    document.getElementById("buildingFilter");

const timeFilter =
    document.getElementById("timeFilter");

const totalToday =
    document.getElementById("totalToday");

const peopleIn =
    document.getElementById("peopleIn");

const peopleOut =
    document.getElementById("peopleOut");

const busiestArea =
    document.getElementById("busiestArea");

const liveCount =
    document.getElementById("liveCount");


/* =========================================================
   4. REFERENSI CHART
   ========================================================= */

let activityChart = null;

let areaChart = null;


/* =========================================================
   5. LABEL CHART
   ========================================================= */

const buildingLabels = [

    "Gedung A",

    "Gedung B",

    "Gedung C",

    "Gedung D",

    "Gedung E"

];


/* =========================================================
   6. MEMBUAT GRAFIK AKTIVITAS
   ========================================================= */

function createActivityChart() {

    const canvas =
        document.getElementById("activityChart");

    if (!canvas) {
        return;
    }


    const ctx =
        canvas.getContext("2d");


    activityChart = new Chart(ctx, {

        type: "line",

        data: {

            labels:
                timeFilterData.today.labels,

            datasets: [

                {

                    label:
                        "Jumlah Orang",

                    data:
                        dashboardData.all.activity,

                    borderColor:
                        "#5546e8",

                    backgroundColor:
                        "rgba(85, 70, 232, 0.10)",

                    borderWidth: 3,

                    pointRadius: 4,

                    pointHoverRadius: 6,

                    tension: 0.4,

                    fill: true

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            interaction: {

                intersect: false,

                mode: "index"

            },

            plugins: {

                legend: {

                    display: false

                }

            },

            scales: {

                x: {

                    grid: {

                        display: false

                    }

                },

                y: {

                    beginAtZero: true,

                    ticks: {

                        precision: 0

                    }

                }

            }

        }

    });

}


/* =========================================================
   7. MEMBUAT GRAFIK DISTRIBUSI AREA
   ========================================================= */

function createAreaChart() {

    const canvas =
        document.getElementById("areaChart");

    if (!canvas) {
        return;
    }


    const ctx =
        canvas.getContext("2d");


    areaChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels:
                buildingLabels,

            datasets: [

                {

                    data:
                        dashboardData.all.distribution,

                    backgroundColor: [

                        "#5546e8",

                        "#2e78dc",

                        "#18a866",

                        "#ed9417",

                        "#20c997"

                    ],

                    borderWidth: 3,

                    borderColor: "#ffffff"

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            cutout: "62%",

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        boxWidth: 12,

                        padding: 15,

                        font: {

                            size: 11

                        }

                    }

                }

            }

        }

    });

}


/* =========================================================
   8. UPDATE DASHBOARD
   ========================================================= */

function updateDashboard(buildingId) {

    const data =
        dashboardData[buildingId];

    if (!data) {
        return;
    }


    /* -----------------------------------------
       UPDATE CARD
       ----------------------------------------- */

    if (totalToday) {

        totalToday.textContent =
            data.total;

    }


    if (peopleIn) {

        peopleIn.textContent =
            data.masuk;

    }


    if (peopleOut) {

        peopleOut.textContent =
            data.keluar;

    }


    if (busiestArea) {

        busiestArea.textContent =
            data.teramai;

    }


    /* -----------------------------------------
       UPDATE LIVE COUNTING
       ----------------------------------------- */

    if (liveCount) {

        const liveNumber =
            Math.floor(
                parseInt(data.total.replace(".", "")) * 0.035
            );

        liveCount.textContent =
            liveNumber;

    }


    /* -----------------------------------------
       UPDATE LINE CHART
       ----------------------------------------- */

    if (activityChart) {

        activityChart.data.datasets[0].data =
            data.activity;

        activityChart.update();

    }


    /* -----------------------------------------
       UPDATE DOUGHNUT CHART
       ----------------------------------------- */

    if (areaChart) {

        areaChart.data.datasets[0].data =
            data.distribution;

        areaChart.update();

    }

}


/* =========================================================
   9. FILTER GEDUNG
   ========================================================= */

function setupBuildingFilter() {

    if (!buildingFilter) {
        return;
    }


    buildingFilter.addEventListener(
        "change",
        function () {

            const selectedBuilding =
                this.value;

            updateDashboard(
                selectedBuilding
            );

        }
    );

}


/* =========================================================
   10. FILTER WAKTU
   ========================================================= */

function setupTimeFilter() {

    if (!timeFilter) {
        return;
    }


    timeFilter.addEventListener(
        "change",
        function () {

            const selectedTime =
                this.value;

            const selectedData =
                timeFilterData[selectedTime];


            if (!selectedData) {
                return;
            }


            if (activityChart) {

                activityChart.data.labels =
                    selectedData.labels;

                activityChart.data.datasets[0].data =
                    selectedData.data;

                activityChart.update();

            }

        }
    );

}


/* =========================================================
   11. SIMULASI LIVE COUNTING
   ========================================================= */

function startLiveCounting() {

    if (!liveCount) {
        return;
    }


    setInterval(function () {

        const currentValue =
            parseInt(
                liveCount.textContent
            ) || 0;


        const change =
            Math.floor(
                Math.random() * 5
            ) - 2;


        let newValue =
            currentValue + change;


        if (newValue < 1) {

            newValue = 1;

        }


        liveCount.textContent =
            newValue;

    }, 5000);

}


/* =========================================================
   12. INISIALISASI DASHBOARD
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        createActivityChart();

        createAreaChart();

        updateDashboard("all");

        setupBuildingFilter();

        setupTimeFilter();

        startLiveCounting();

    }
);
