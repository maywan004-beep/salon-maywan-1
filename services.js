// Fungsi untuk merender checkbox layanan
function renderServicesCheckboxes() {
    const container = document.getElementById('services-checkboxes');
    container.innerHTML = '';
    
    services.forEach(service => {
        const div = document.createElement('div');
        div.className = 'form-check mb-2';
        div.innerHTML = `
            <input class="form-check-input service-checkbox" type="checkbox" value="${service.id}" id="service-${service.id}">
            <label class="form-check-label" for="service-${service.id}">
                ${service.name} - Rp ${service.price.toLocaleString('id-ID')} (${service.duration} menit)
            </label>
        `;
        container.appendChild(div);
    });
    
    // Tambah event listener untuk update ringkasan
    document.querySelectorAll('.service-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', updateBookingSummary);
    });
}

// Fungsi untuk merender daftar layanan
function renderServicesList() {
    const container = document.getElementById('services-list');
    container.innerHTML = '';
    
    services.forEach(service => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 mb-4';
        col.innerHTML = `
            <div class="card h-100">
                <div class="card-body">
                    <h5 class="card-title">${service.name}</h5>
                    <p class="card-text text-muted">${service.description}</p>
                    <div class="mb-2">
                        <span class="badge bg-primary">Rp ${service.price.toLocaleString('id-ID')}</span>
                        <span class="badge bg-secondary">${service.duration} menit</span>
                    </div>
                </div>
                <div class="card-footer bg-transparent">
                    <button class="btn btn-sm btn-outline-primary me-2" onclick="openServiceModal(${service.id})">
                        <i class="fas fa-edit me-1"></i>Edit
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteService(${service.id})">
                        <i class="fas fa-trash me-1"></i>Hapus
                    </button>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}