/**
 * Smart Campus - People Analytics Script
 * Version 3.1.0 (Final - with Dropdown Status Filter)
 */

/* =========================================================
   1. DATABASE SIMULASI (MOCK DATA)
   ========================================================= */
const dashboardData = {
    "all": { total: "4.286", masuk: "2.371", keluar: "1.915", teramai: "Gedung B", activity: [120, 150, 180, 286, 210, 190, 245, 310, 150], distribution: [842, 1200, 950, 644, 650, 1120, 1850, 430] },
    "gedung-a": { total: "842", masuk: "500", keluar: "342", teramai: "Lantai 1", activity: [30, 45, 70, 120, 90, 85, 110, 135, 60], distribution: [842, 0, 0, 0, 0, 0, 0, 0] },
    "gedung-b": { total: "1.200", masuk: "700", keluar: "500", teramai: "Lantai 2", activity: [50, 65, 95, 150, 115, 100, 130, 160, 80], distribution: [0, 1200, 0, 0, 0, 0, 0, 0] },
    "gedung-c": { total: "950", masuk: "520", keluar: "430", teramai: "Lab Komputer", activity: [25, 40, 60, 95, 80, 75, 90, 110, 50], distribution: [0, 0, 950, 0, 0, 0, 0, 0] },
    "gedung-d": { total: "644", masuk: "351", keluar: "293", teramai: "Perpustakaan F.", activity: [15, 25, 40, 65, 55, 50, 60, 75, 35], distribution: [0, 0, 0, 644, 0, 0, 0, 0] },
    "gedung-e": { total: "650", masuk: "300", keluar: "350", teramai: "Auditorium", activity: [20, 30, 50, 70, 60, 55, 70, 85, 40], distribution: [0, 0, 0, 0, 650, 0, 0, 0] },
    "perpustakaan": { total: "1.120", masuk: "600", keluar: "520", teramai: "Lt. 2 (Belajar)", activity: [40, 55, 85, 110, 95, 120, 140, 105, 70], distribution: [0, 0, 0, 0, 0, 1120, 0, 0] },
    "kantin": { total: "1.850", masuk: "950", keluar: "900", teramai: "Kios Utama", activity: [10, 20, 45, 180, 310, 150, 90, 60, 20], distribution: [0, 0, 0, 0, 0, 0, 1850, 0] },
    "student-center": { total: "430", masuk: "250", keluar: "180", teramai: "Aula Utama", activity: [5, 15, 30, 45, 50, 65, 80, 95, 45], distribution: [0, 0, 0, 0, 0, 0, 0, 430] }
};

const timeFilterData = {
    "today": { labels: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'], data: [120, 150, 180, 286, 210, 190, 245, 310, 150] },
    "week": { labels: ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'], data: [1250, 1420, 1100, 1530, 1340, 850, 620] },
    "month": { labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'], data: [6200, 5800, 7100, 6900] }
};

/* =========================================================
   2. REFERENSI ELEMEN DOM
   ========================================================= */
const buildingFilter = document.getElementById('buildingFilter');
const timeFilter = document.getElementById('timeFilter');
const searchBox = document.getElementById('searchBox');
const statusFilter = document.getElementById('statusFilter'); // Tambahan untuk dropdown status
const statCards = document.querySelectorAll('.stat-card .stat-value');

const totalHariIni = statCards[0];
const orangMasuk = statCards[1];
const orangKeluar = statCards[2];
const areaTeramai = statCards[3];

const labelJam = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
const labelLokasi = ['Gedung A', 'Gedung B', 'Gedung C', 'Gedung D', 'Gedung E', 'Perpustakaan', 'Kantin', 'Student Center'];

/* =========================================================
   3. INISIALISASI CHART.JS
   ========================================================= */
let activityChart = null;
let areaChart = null;

function initCharts() {
    const canvasActivity = document.getElementById('activityChart');
    const canvasArea = document.getElementById('areaChart');

    if (canvasActivity) {
        const ctxActivity = canvasActivity.getContext('2d');
        activityChart = new Chart(ctxActivity, {
            type: 'line',
            data: {
                labels: labelJam,
                datasets: [{
                    label: 'Jumlah Orang',
                    data: dashboardData["all"].activity,
                    borderColor: '#5546e8',
                    backgroundColor: 'rgba(85, 70, 232, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
        });
    }

    if (canvasArea) {
        const ctxArea = canvasArea.getContext('2d');
        areaChart = new Chart(ctxArea, {
            type: 'doughnut',
            data: {
                labels: labelLokasi,
                datasets: [{
                    data: dashboardData["all"].distribution,
                    backgroundColor: ['#5546e8', '#2e78dc', '#18a866', '#ed9417', '#20c997', '#ffc107', '#df4b4b', '#17a2b8']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
        });
    }
}

/* =========================================================
   4. FUNGSI UPDATE DASHBOARD (FILTER GEDUNG)
   ========================================================= */
function updateDashboard(gedungId) {
    const data = dashboardData[gedungId];
    if (data) {
        if (totalHariIni) totalHariIni.textContent = data.total;
        if (orangMasuk) orangMasuk.textContent = data.masuk;
        if (orangKeluar) orangKeluar.textContent = data.keluar;
        if (areaTeramai) areaTeramai.textContent = data.teramai;

        if (activityChart) {
            activityChart.data.datasets[0].data = data.activity;
            activityChart.update();
        }
        if (areaChart) {
            areaChart.data.datasets[0].data = data.distribution;
            areaChart.update();
        }
    }
}

/* =========================================================
   5. EVENT LISTENERS
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
    initCharts();
    updateDashboard('all');
});

// Listener Filter Gedung
if (buildingFilter) {
    buildingFilter.addEventListener('change', (event) => {
        updateDashboard(event.target.value);
    });
}

// Listener Filter Waktu
if (timeFilter) {
    timeFilter.addEventListener('change', (event) => {
        const newChartData = timeFilterData[event.target.value];
        if (newChartData && activityChart) {
            activityChart.data.labels = newChartData.labels;
            activityChart.data.datasets[0].data = newChartData.data;
            activityChart.update();
        }
    });
}

// Listener Pencarian Data (Ketik)
if (searchBox) {
    searchBox.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const tableRows = document.querySelectorAll('.searchable');

        tableRows.forEach(row => {
            const rowText = row.textContent.toLowerCase();
            row.style.display = rowText.includes(searchTerm) ? '' : 'none';
        });
        
        // Reset dropdown status ke "Semua Gedung" jika user mengetik
        if(statusFilter) statusFilter.value = 'all'; 
    });
}

// Listener Filter Dropdown Status (Halaman Gedung)
if (statusFilter) {
    statusFilter.addEventListener('change', function() {
        const selectedStatus = this.value; // 'all', 'aktif', atau 'padat'
        const tableRows = document.querySelectorAll('.searchable');

        tableRows.forEach(row => {
            const rowText = row.textContent.toLowerCase();
            
            if (selectedStatus === 'all') {
                row.style.display = '';
            } else if (selectedStatus === 'aktif' && rowText.includes('normal')) {
                row.style.display = '';
            } else if (selectedStatus === 'padat' && rowText.includes('padat')) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
        
        // Bersihkan kotak pencarian jika user memilih dropdown
        if(searchBox) searchBox.value = ''; 
    });
}