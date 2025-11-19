function getStatusBadge(status) {
    const statusMap = {
        'pending': { class: 'bg-warning', text: 'Pending' },
        'confirmed': { class: 'bg-info', text: 'Dikonfirmasi' },
        'completed': { class: 'bg-success', text: 'Selesai' },
        'cancelled': { class: 'bg-danger', text: 'Dibatalkan' }
    };
    
    const statusInfo = statusMap[status] || { class: 'bg-secondary', text: 'Tidak Diketahui' };
    return `<span class="badge ${statusInfo.class} badge-status">${statusInfo.text}</span>`;
}
function formatDate(dateString) {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}
function showPage(page) {
    document.querySelectorAll('.page-content').forEach(p => p.classList.add('hidden'));

    document.getElementById(`${page}-page`).classList.remove('hidden');
    currentPage = page;
    
    if (page === 'dashboard') {
        loadDashboard();
    } else if (page === 'history') {
        loadHistory();
    } else if (page === 'services') {
        renderServicesList();
    }
}