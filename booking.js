function createBooking() {
    const customerName = document.getElementById('customer-name').value;
    const customerPhone = document.getElementById('customer-phone').value;
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    const notes = document.getElementById('notes').value;
    
    const selectedServices = [];
    document.querySelectorAll('#services-checkboxes input:checked').forEach(checkbox => {
        selectedServices.push(parseInt(checkbox.value));
    });
    
    if (selectedServices.length === 0) {
        alert('Pilih setidaknya satu layanan!');
        return;
    }
 
    const total = selectedServices.reduce((sum, serviceId) => {
        const service = services.find(s => s.id === serviceId);
        return sum + (service ? service.price : 0);
    }, 0);
    
    const newId = bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1;
   
    const newBooking = {
        id: newId,
        customerName,
        customerPhone,
        date,
        time,
        services: selectedServices,
        notes,
        status: 'pending',
        total
    };
    
    bookings.push(newBooking);
    
    document.getElementById('booking-form').reset();
    document.getElementById('booking-date').value = new Date().toISOString().split('T')[0];
    document.querySelectorAll('#services-checkboxes input:checked').forEach(checkbox => {
        checkbox.checked = false;
    });
    updateBookingSummary();
    
    alert('Pemesanan berhasil dibuat!');
    
    if (currentPage === 'dashboard') {
        loadDashboard();
    }
}

function updateBookingSummary() {
    const summaryContainer = document.getElementById('booking-summary');
    const selectedServices = [];
    let totalPrice = 0;
    let totalDuration = 0;
    
    document.querySelectorAll('#services-checkboxes input:checked').forEach(checkbox => {
        const serviceId = parseInt(checkbox.value);
        const service = services.find(s => s.id === serviceId);
        
        if (service) {
            selectedServices.push(service);
            totalPrice += service.price;
            totalDuration += service.duration;
        }
    });
    
    if (selectedServices.length === 0) {
        summaryContainer.innerHTML = '<p class="text-muted">Pilih layanan untuk melihat ringkasan</p>';
        return;
    }
    
    let html = '<h6>Layanan yang dipilih:</h6>';
    selectedServices.forEach(service => {
        html += `<div class="d-flex justify-content-between border-bottom py-1">
                    <span>${service.name}</span>
                    <span>Rp ${service.price.toLocaleString('id-ID')}</span>
                </div>`;
    });
    
    html += `<div class="d-flex justify-content-between mt-2 fw-bold">
                <span>Total:</span>
                <span>Rp ${totalPrice.toLocaleString('id-ID')}</span>
            </div>`;
    html += `<div class="text-muted small mt-1">Perkiraan waktu: ${totalDuration} menit</div>`;
    
    summaryContainer.innerHTML = html;
}