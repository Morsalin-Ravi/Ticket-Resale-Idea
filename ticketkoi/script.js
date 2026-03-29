// TicketKoi - Main JavaScript File

// Initialize sample tickets if none exist
function initializeSampleTickets() {
    const existingTickets = localStorage.getItem('ticketkoi_tickets');
    
    if (!existingTickets) {
        const sampleTickets = [
            {
                id: 1,
                from: 'Dhaka',
                to: 'Chittagong',
                date: '2025-02-15',
                time: '08:00',
                busName: 'Green Line Express',
                seat: 'A-12',
                price: 850,
                sellerId: 1001,
                sellerName: 'Rahim Ahmed',
                sellerPhone: '01712345678',
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                from: 'Dhaka',
                to: 'Sylhet',
                date: '2025-02-16',
                time: '09:30',
                busName: 'Shyamoli Paribahan',
                seat: 'B-05',
                price: 950,
                sellerId: 1002,
                sellerName: 'Karim Hassan',
                sellerPhone: '01812345678',
                createdAt: new Date().toISOString()
            },
            {
                id: 3,
                from: 'Chittagong',
                to: 'Cox\'s Bazar',
                date: '2025-02-17',
                time: '07:00',
                busName: 'Eagle Paribahan',
                seat: 'C-18',
                price: 650,
                sellerId: 1003,
                sellerName: 'Nasir Uddin',
                sellerPhone: '01912345678',
                createdAt: new Date().toISOString()
            },
            {
                id: 4,
                from: 'Dhaka',
                to: 'Khulna',
                date: '2025-02-18',
                time: '22:00',
                busName: 'Hanif Enterprise',
                seat: 'A-01',
                price: 750,
                sellerId: 1004,
                sellerName: 'Salma Begum',
                sellerPhone: '01612345678',
                createdAt: new Date().toISOString()
            },
            {
                id: 5,
                from: 'Rajshahi',
                to: 'Dhaka',
                date: '2025-02-15',
                time: '06:30',
                busName: 'Shohag Paribahan',
                seat: 'D-22',
                price: 700,
                sellerId: 1005,
                sellerName: 'Tariq Rahman',
                sellerPhone: '01512345678',
                createdAt: new Date().toISOString()
            },
            {
                id: 6,
                from: 'Dhaka',
                to: 'Bogra',
                date: '2025-02-16',
                time: '10:00',
                busName: 'North Bengal Paribahan',
                seat: 'E-15',
                price: 600,
                sellerId: 1006,
                sellerName: 'Farida Yasmin',
                sellerPhone: '01412345678',
                createdAt: new Date().toISOString()
            }
        ];
        
        localStorage.setItem('ticketkoi_tickets', JSON.stringify(sampleTickets));
    }
}

// Get all tickets
function getTickets() {
    const tickets = localStorage.getItem('ticketkoi_tickets');
    return tickets ? JSON.parse(tickets) : [];
}

// Save a ticket
function saveTicket(ticket) {
    const tickets = getTickets();
    tickets.push(ticket);
    localStorage.setItem('ticketkoi_tickets', JSON.stringify(tickets));
    return ticket;
}

// Get ticket by ID
function getTicketById(id) {
    const tickets = getTickets();
    return tickets.find(t => t.id == id);
}

// Filter tickets based on search criteria
function filterTickets(from, to, date) {
    let tickets = getTickets();
    
    if (from && from.trim()) {
        tickets = tickets.filter(t => 
            t.from.toLowerCase().includes(from.toLowerCase().trim())
        );
    }
    
    if (to && to.trim()) {
        tickets = tickets.filter(t => 
            t.to.toLowerCase().includes(to.toLowerCase().trim())
        );
    }
    
    if (date && date.trim()) {
        tickets = tickets.filter(t => t.date === date);
    }
    
    return tickets;
}

// Format date for display
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Format time for display
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Create ticket card HTML
function createTicketCard(ticket) {
    return `
        <div class="ticket-card bg-white rounded-2xl shadow-lg p-6 fade-in">
            <div class="flex items-center justify-between mb-4">
                <span class="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    ${ticket.busName}
                </span>
                <span class="text-gray-500 text-sm">${formatDate(ticket.date)}</span>
            </div>
            
            <div class="flex items-center justify-between mb-4">
                <div class="text-center">
                    <p class="text-gray-500 text-xs mb-1">From</p>
                    <p class="text-lg font-bold text-gray-800">${ticket.from}</p>
                </div>
                <div class="flex-1 px-4">
                    <svg class="w-6 h-6 text-primary mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                </div>
                <div class="text-center">
                    <p class="text-gray-500 text-xs mb-1">To</p>
                    <p class="text-lg font-bold text-gray-800">${ticket.to}</p>
                </div>
            </div>
            
            <div class="grid grid-cols-2 gap-4 mb-4">
                <div class="bg-gray-50 rounded-lg p-3">
                    <p class="text-gray-500 text-xs mb-1">⏰ Time</p>
                    <p class="text-gray-800 font-medium">${formatTime(ticket.time)}</p>
                </div>
                <div class="bg-gray-50 rounded-lg p-3">
                    <p class="text-gray-500 text-xs mb-1">💺 Seat</p>
                    <p class="text-gray-800 font-medium">${ticket.seat}</p>
                </div>
            </div>
            
            <div class="flex items-center justify-between pt-4 border-t">
                <div>
                    <p class="text-gray-500 text-xs mb-1">Price</p>
                    <p class="text-2xl font-bold text-primary">৳${ticket.price}</p>
                </div>
                <a href="ticket.html?id=${ticket.id}" 
                    class="bg-primary hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition transform hover:scale-105">
                    View Details
                </a>
            </div>
        </div>
    `;
}

// Load and display tickets on homepage
function loadTickets() {
    initializeSampleTickets();
    
    const ticketsGrid = document.getElementById('ticketsGrid');
    const noResults = document.getElementById('noResults');
    
    if (!ticketsGrid) return;
    
    const tickets = getTickets();
    
    if (tickets.length === 0) {
        ticketsGrid.innerHTML = '';
        noResults.classList.remove('hidden');
        return;
    }
    
    ticketsGrid.innerHTML = tickets.map(ticket => createTicketCard(ticket)).join('');
    noResults.classList.add('hidden');
}

// Search functionality
function setupSearch() {
    const searchForm = document.getElementById('searchForm');
    
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const from = document.getElementById('fromInput').value;
        const to = document.getElementById('toInput').value;
        const date = document.getElementById('dateInput').value;
        
        const filteredTickets = filterTickets(from, to, date);
        
        const ticketsGrid = document.getElementById('ticketsGrid');
        const noResults = document.getElementById('noResults');
        
        if (filteredTickets.length === 0) {
            ticketsGrid.innerHTML = '';
            noResults.classList.remove('hidden');
        } else {
            ticketsGrid.innerHTML = filteredTickets.map(ticket => createTicketCard(ticket)).join('');
            noResults.classList.add('hidden');
        }
        
        // Scroll to results
        ticketsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
}

// Load ticket detail page
function loadTicketDetail(ticketId) {
    const ticket = getTicketById(ticketId);
    
    const loadingState = document.getElementById('loadingState');
    const notFoundState = document.getElementById('notFoundState');
    const ticketContent = document.getElementById('ticketContent');
    
    if (!ticket) {
        loadingState.classList.add('hidden');
        notFoundState.classList.remove('hidden');
        return;
    }
    
    // Populate ticket details
    document.getElementById('ticketId').textContent = ticket.id;
    document.getElementById('ticketFrom').textContent = ticket.from;
    document.getElementById('ticketTo').textContent = ticket.to;
    document.getElementById('ticketBusName').textContent = ticket.busName;
    document.getElementById('ticketDate').textContent = formatDate(ticket.date);
    document.getElementById('ticketTime').textContent = formatTime(ticket.time);
    document.getElementById('ticketSeat').textContent = ticket.seat;
    document.getElementById('ticketPrice').textContent = `৳${ticket.price}`;
    document.getElementById('sellerName').textContent = ticket.sellerName;
    document.getElementById('sellerPhone').textContent = ticket.sellerPhone;
    
    // Setup call button
    const callBtn = document.getElementById('callSellerBtn');
    callBtn.href = `tel:${ticket.sellerPhone}`;
    
    // Show content
    loadingState.classList.add('hidden');
    ticketContent.classList.remove('hidden');
    ticketContent.classList.add('fade-in');
}

// Load my tickets in dashboard
function loadMyTickets(user) {
    const myTicketsGrid = document.getElementById('myTicketsGrid');
    
    if (!myTicketsGrid) return;
    
    const tickets = getTickets();
    const myTickets = tickets.filter(t => t.sellerId === user.id);
    
    if (myTickets.length === 0) {
        myTicketsGrid.innerHTML = `
            <div class="text-center py-8">
                <svg class="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
                <p class="text-gray-500">You haven't published any tickets yet.</p>
                <p class="text-gray-400 text-sm mt-2">Fill the form above to sell your first ticket!</p>
            </div>
        `;
        return;
    }
    
    myTicketsGrid.innerHTML = myTickets.map(ticket => `
        <div class="bg-gray-50 rounded-xl p-4 flex items-center justify-between">
            <div>
                <p class="font-semibold text-gray-800">${ticket.from} → ${ticket.to}</p>
                <p class="text-sm text-gray-500">${formatDate(ticket.date)} at ${formatTime(ticket.time)}</p>
                <p class="text-sm text-gray-500">Seat: ${ticket.seat} | ${ticket.busName}</p>
            </div>
            <div class="text-right">
                <p class="text-lg font-bold text-primary">৳${ticket.price}</p>
                <a href="ticket.html?id=${ticket.id}" class="text-primary text-sm hover:underline">View</a>
            </div>
        </div>
    `).join('');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeSampleTickets();
    setupSearch();
});
