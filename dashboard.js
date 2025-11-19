// Fungsi untuk memuat dashboard
function loadDashboard() {
    // Hitung statistik
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = bookings.filter(b => b.date === today).length;
    const monthBookings = bookings.filter(b => b.date.startsWith('2023-05')).length;
    const pendingBookings = bookings.filter(b => b.status === 'pending').length;
    
    const monthRevenue = bookings
        .filter(b => b.date.startsWith('2023-05') && (b.status === 'completed' || b.status === 'confirmed'))
        .reduce((sum, b) => sum + b.total, 0);
    
    // Update statistik
    document.getElementById('today-bookings').textContent = todayBookings;
    document.getElementById('month-bookings').textContent = monthBookings;
    document.getElementById('pending-bookings').textContent = pendingBookings;
    document.getElementById('month-revenue').textContent = `Rp ${monthRevenue.toLocaleString('id-ID')}`;
    
    // Tampilkan pemesanan terbaru
    renderRecentBookings();
}

// Fungsi untuk merender pemesanan terbaru
function renderRecentBookings() {
    const tableBody = document.getElementById('recent-bookings-table');
    tableBody.innerHTML = '';
    
    // Urutkan berdasarkan tanggal terbaru dan ambil 5 teratas
    const sortedBookings = [...bookings].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    
    sortedBookings.forEach(booking => {
        const serviceNames = booking.services.map(id => {
            const service = services.find(s => s.id === id);
            return service ? service.name : 'Layanan tidak ditemukan';
        }).join(', ');
        
        const statusBadge = getStatusBadge(booking.status);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${booking.id}</td>
            <td>${booking.customerName}</td>
            <td>${serviceNames}</td>
            <td>${formatDate(booking.date)}</td>
            <td>${booking.time}</td>
            <td>${statusBadge}</td>
            <td class="table-actions">
                <button class="btn btn-sm btn-outline-primary me-1" onclick="editBooking(${booking.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deleteBooking(${booking.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}