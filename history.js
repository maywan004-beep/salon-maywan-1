function loadHistory() {
    renderHistoryTable();
}

function renderHistoryTable(filteredBookings = null) {
    const tableBody = document.getElementById('history-table');
    tableBody.innerHTML = '';
    
    const bookingsToShow = filteredBookings || bookings;
    
    bookingsToShow.forEach(booking => {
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
            <td>Rp ${booking.total.toLocaleString('id-ID')}</td>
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

function searchHistory() {
    const searchTerm = document.getElementById('search-history').value.toLowerCase();
    
    if (searchTerm.trim() === '') {
        renderHistoryTable();
        return;
    }
    
    const filteredBookings = bookings.filter(booking => 
        booking.customerName.toLowerCase().includes(searchTerm) ||
        booking.id.toString().includes(searchTerm)
    );
    
    renderHistoryTable(filteredBookings);
}