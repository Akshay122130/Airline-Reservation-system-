// Base URL for the backend server
const baseUrl = "http://127.0.0.1:4567";

// Login
document.getElementById('login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    const response = await fetch(`${baseUrl}/login?email=${email}&password=${password}`);
    const message = await response.text();

    document.getElementById('login-message').textContent = message;

    if (message.includes("successful")) {
        window.location.href = "dashboard.html";
    }
});

// Sign Up
document.getElementById('signup-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    const response = await fetch(`${baseUrl}/signup?email=${email}&password=${password}`);
    document.getElementById('signup-message').textContent = await response.text();
});

// Logout
document.getElementById('logout')?.addEventListener('click', () => {
    document.cookie = "userEmail=; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    window.location.href = "index.html";
});

// List Flights
document.getElementById('list-flights')?.addEventListener('click', async () => {
    const response = await fetch(`${baseUrl}/listFlights`);
    const flights = await response.text();
    document.getElementById('flights-list').innerText = flights;
});

// Book Ticket
document.getElementById('booking-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const flightNumber = document.getElementById('flight-number').value;
    const customerName = document.getElementById('customer-name').value;
    const bookingDate = document.getElementById('booking-date').value;
    const ticketCount = document.getElementById('ticket-count').value;
    const baggageWeight = document.getElementById('baggage-weight').value;
    const response = await fetch(`${baseUrl}/bookTicket?flightNumber=${flightNumber}&customerName=${customerName}&bookingDate=${bookingDate}&ticketCount=${ticketCount}&baggageWeight=${baggageWeight}`);
    document.getElementById('booking-message').textContent = await response.text();
});

// List Bookings
document.getElementById('list-bookings')?.addEventListener('click', async () => {
    const response = await fetch(`${baseUrl}/listBookings`);
    const bookings = await response.text();
    document.getElementById('bookings-list').innerText = bookings;
});

// Cancel Ticket
document.getElementById('cancel-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ticketId = document.getElementById('ticket-id').value;

    const response = await fetch(`${baseUrl}/cancelTicket?ticketId=${ticketId}`);
    document.getElementById('cancel-message').textContent = await response.text();
});
