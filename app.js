let currentPage = 'dashboard';
let itemToDelete = null;
let deleteType = null;

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            document.querySelectorAll('.sidebar .nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });
    
    document.getElementById('booking-form').addEventListener('submit', function(e) {
        e.preventDefault();
        createBooking();
    });
    
    document.getElementById('search-btn').addEventListener('click', searchHistory);
    document.getElementById('search-history').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchHistory();
        }
    });
    
    document.getElementById('add-service-btn').addEventListener('click', function() {
        openServiceModal();
    });
    
    document.getElementById('save-service').addEventListener('click', saveService);
    
    document.getElementById('save-edit-booking').addEventListener('click', saveEditBooking);
    
    document.getElementById('confirm-delete').addEventListener('click', confirmDelete);
    
    renderServicesCheckboxes();
    renderServicesList();
    updateBookingSummary();
    
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('booking-date').value = today;
    document.getElementById('edit-booking-date').value = today;
});

function editBooking(id) {
    const booking = bookings.find(b => b.id === id);
    if (!booking) return;
    
    document.getElementById('edit-booking-id').value = booking.id;
    document.getElementById('edit-customer-name').value = booking.customerName;
    document.getElementById('edit-customer-phone').value = booking.customerPhone;
    document.getElementById('edit-booking-date').value = booking.date;
    document.getElementById('edit-booking-time').value = booking.time;
    document.getElementById('edit-notes').value = booking.notes || '';
    document.getElementById('edit-status').value = booking.status;
    
    const editServicesContainer = document.getElementById('edit-services-checkboxes');
    editServicesContainer.innerHTML = '';
    
    services.forEach(service => {
        const isChecked = booking.services.includes(service.id);
        const div = document.createElement('div');
        div.className = 'form-check';
        div.innerHTML = `
            <input class="form-check-input" type="checkbox" value="${service.id}" id="edit-service-${service.id}" ${isChecked ? 'checked' : ''}>
            <label class="form-check-label" for="edit-service-${service.id}">
                ${service.name} - Rp ${service.price.toLocaleString('id-ID')} (${service.duration} menit)
            </label>
        `;
        editServicesContainer.appendChild(div);
    });
    
    const editModal = new bootstrap.Modal(document.getElementById('editBookingModal'));
    editModal.show();
}

function saveEditBooking() {
    const id = parseInt(document.getElementById('edit-booking-id').value);
    const customerName = document.getElementById('edit-customer-name').value;
    const customerPhone = document.getElementById('edit-customer-phone').value;
    const date = document.getElementById('edit-booking-date').value;
    const time = document.getElementById('edit-booking-time').value;
    const notes = document.getElementById('edit-notes').value;
    const status = document.getElementById('edit-status').value;
    
    const selectedServices = [];
    document.querySelectorAll('#edit-services-checkboxes input:checked').forEach(checkbox => {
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
    
    const bookingIndex = bookings.findIndex(b => b.id === id);
    if (bookingIndex !== -1) {
        bookings[bookingIndex] = {
            ...bookings[bookingIndex],
            customerName,
            customerPhone,
            date,
            time,
            services: selectedServices,
            notes,
            status,
            total
        };
        
        const editModal = bootstrap.Modal.getInstance(document.getElementById('editBookingModal'));
        editModal.hide();
        
        alert('Perubahan berhasil disimpan!');
        
        if (currentPage === 'dashboard') {
            loadDashboard();
        } else if (currentPage === 'history') {
            loadHistory();
        }
    }
}

function deleteBooking(id) {
    itemToDelete = id;
    deleteType = 'booking';
    
    const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    deleteModal.show();
}

function deleteService(id) {
    itemToDelete = id;
    deleteType = 'service';
    
    const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));
    deleteModal.show();
}

function confirmDelete() {
    if (deleteType === 'booking') {
   
        bookings = bookings.filter(b => b.id !== itemToDelete);
        alert('Pemesanan berhasil dihapus!');
        
  
        if (currentPage === 'dashboard') {
            loadDashboard();
        } else if (currentPage === 'history') {
            loadHistory();
        }
    } else if (deleteType === 'service') {
      
        services = services.filter(s => s.id !== itemToDelete);
        alert('Layanan berhasil dihapus!');
      
        renderServicesList();
        renderServicesCheckboxes();
    }
 
    const deleteModal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
    deleteModal.hide();
 
    itemToDelete = null;
    deleteType = null;
}

function openServiceModal(serviceId = null) {
    const modalTitle = document.getElementById('service-modal-title');
    const form = document.getElementById('service-form');
    
    if (serviceId) {
        modalTitle.textContent = 'Edit Layanan';
        const service = services.find(s => s.id === serviceId);
        
        if (service) {
            document.getElementById('service-id').value = service.id;
            document.getElementById('service-name').value = service.name;
            document.getElementById('service-description').value = service.description;
            document.getElementById('service-price').value = service.price;
            document.getElementById('service-duration').value = service.duration;
        }
    } else {
        modalTitle.textContent = 'Tambah Layanan';
        form.reset();
        document.getElementById('service-id').value = '';
    }
    
    const serviceModal = new bootstrap.Modal(document.getElementById('serviceModal'));
    serviceModal.show();
}

function saveService() {
    const id = document.getElementById('service-id').value;
    const name = document.getElementById('service-name').value;
    const description = document.getElementById('service-description').value;
    const price = parseInt(document.getElementById('service-price').value);
    const duration = parseInt(document.getElementById('service-duration').value);
    
    if (!name || !price || !duration) {
        alert('Harap isi semua field yang wajib!');
        return;
    }
    
    if (id) {
        const serviceIndex = services.findIndex(s => s.id === parseInt(id));
        if (serviceIndex !== -1) {
            services[serviceIndex] = {
                id: parseInt(id),
                name,
                description,
                price,
                duration
            };
        }
    } else {
        const newId = services.length > 0 ? Math.max(...services.map(s => s.id)) + 1 : 1;
        services.push({
            id: newId,
            name,
            description,
            price,
            duration
        });
    }
    
    // Tutup modal
    const serviceModal = bootstrap.Modal.getInstance(document.getElementById('serviceModal'));
    serviceModal.hide();
    
    alert('Layanan berhasil disimpan!');
    renderServicesList();
    renderServicesCheckboxes();
}