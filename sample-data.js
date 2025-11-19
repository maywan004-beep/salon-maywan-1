let services = [
    { id: 1, name: "Potong Rambut", description: "Potong dan styling rambut", price: 50000, duration: 30 },
    { id: 2, name: "Creambath", description: "Perawatan rambut dengan cream", price: 80000, duration: 45 },
    { id: 3, name: "Facial", description: "Perawatan wajah lengkap", price: 120000, duration: 60 },
    { id: 4, name: "Manicure", description: "Perawatan kuku tangan", price: 60000, duration: 40 },
    { id: 5, name: "Pedicure", description: "Perawatan kuku kaki", price: 70000, duration: 45 }
];

let bookings = [
    { 
        id: 1, 
        customerName: "Sari Dewi", 
        customerPhone: "081234567890", 
        date: "2023-05-15", 
        time: "10:00", 
        services: [1, 2], 
        notes: "Minta rambut layer", 
        status: "completed", 
        total: 130000 
    },
    { 
        id: 2, 
        customerName: "Budi Santoso", 
        customerPhone: "081298765432", 
        date: "2023-05-16", 
        time: "14:00", 
        services: [1], 
        notes: "", 
        status: "confirmed", 
        total: 50000 
    },
    { 
        id: 3, 
        customerName: "Maya Indah", 
        customerPhone: "081112223334", 
        date: "2023-05-17", 
        time: "11:00", 
        services: [3, 4], 
        notes: "Kulit sensitif", 
        status: "pending", 
        total: 180000 
    },
    { 
        id: 4, 
        customerName: "Rina Handayani", 
        customerPhone: "081556677889", 
        date: "2023-05-18", 
        time: "13:00", 
        services: [2, 5], 
        notes: "", 
        status: "pending", 
        total: 150000 
    }
];