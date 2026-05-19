document.getElementById('bookNowBtn').addEventListener('click', function() {
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const service = document.getElementById('serviceSelect').value;
    const time = document.getElementById('appointmentTime').value;

    if (name === '' || phone === '' || service === '' || time === '') {
        alert('Please fill out all booking details before confirming.');
        return;
    }

    const appointmentDate = new Date(time).toLocaleString();
    const confirmationBox = document.getElementById('bookingConfirmation');
    
    confirmationBox.innerHTML = `
        <div class="success-card">
            🎉 <strong>Appointment Confirmed!</strong><br>
            Thank you, ${name}. Your <strong>${service}</strong> session is scheduled for <strong>${appointmentDate}</strong>.
        </div>
    `;

    document.getElementById('customerName').value = '';
    document.getElementById('customerPhone').value = '';
    document.getElementById('serviceSelect').value = '';
    document.getElementById('appointmentTime').value = '';
});