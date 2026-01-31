// Main JavaScript file
console.log('Fresh Cart Fast Food Clone Initialized');

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Modal Toggle Function
window.toggleModal = function (modalID) {
    const modal = document.getElementById(modalID);
    if (modal) {
        modal.classList.toggle('hidden');
        if (!modal.classList.contains('hidden')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

// Offcanvas Toggle Function
window.toggleOffcanvas = function (offcanvasID) {
    const offcanvas = document.getElementById(offcanvasID);
    const overlay = document.getElementById('offcanvasOverlay');

    if (offcanvas) {
        if (offcanvas.classList.contains('translate-x-full')) {
            offcanvas.classList.remove('translate-x-full');
            if (overlay) overlay.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        } else {
            offcanvas.classList.add('translate-x-full');
            if (overlay) overlay.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }
}


// Countdown Timer
function startCountdown() {
    // Set the date we're counting down to (e.g., 2 days from now)
    var countDownDate = new Date();
    countDownDate.setDate(countDownDate.getDate() + 2);
    countDownDate.setHours(12, 0, 0, 0); // Set to 12:00 PM

    // Update the count down every 1 second
    var x = setInterval(function () {

        // Get today's date and time
        var now = new Date().getTime();

        // Find the distance between now and the count down date
        var distance = countDownDate.getTime() - now;

        // Time calculations for days, hours, minutes and seconds
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Format time
        var daysStr = days < 10 ? "0" + days : days;
        var hoursStr = hours < 10 ? "0" + hours : hours;
        var minutesStr = minutes < 10 ? "0" + minutes : minutes;
        var secondsStr = seconds < 10 ? "0" + seconds : seconds;

        // If the count down is finished, write some text
        if (distance < 0) {
            clearInterval(x);
            daysStr = "00";
            hoursStr = "00";
            minutesStr = "00";
            secondsStr = "00";
        }

        // Update all countdown elements by class
        document.querySelectorAll('.timer-days').forEach(function (el) { el.innerHTML = daysStr; });
        document.querySelectorAll('.timer-hours').forEach(function (el) { el.innerHTML = hoursStr; });
        document.querySelectorAll('.timer-minutes').forEach(function (el) { el.innerHTML = minutesStr; });
        document.querySelectorAll('.timer-seconds').forEach(function (el) { el.innerHTML = secondsStr; });

    }, 1000);
}

// Initialize Countdown
document.addEventListener('DOMContentLoaded', () => {
    startCountdown();

    // Ensure broken product images always show a visible fallback.
    const fallbackSvg = "data:image/svg+xml;utf8," +
        "<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400'>" +
        "<rect width='600' height='400' fill='%23f1f5f9'/>" +
        "<rect x='40' y='40' width='520' height='260' rx='20' fill='%23e2e8f0'/>" +
        "<circle cx='160' cy='170' r='60' fill='%23cbd5f5'/>" +
        "<rect x='260' y='130' width='240' height='24' rx='12' fill='%23cbd5f5'/>" +
        "<rect x='260' y='170' width='200' height='20' rx='10' fill='%23cbd5f5'/>" +
        "<rect x='260' y='205' width='180' height='20' rx='10' fill='%23cbd5f5'/>" +
        "<text x='300' y='350' text-anchor='middle' font-family='Arial' font-size='18' fill='%2394a3b8'>Product image</text>" +
        "</svg>";

    document.querySelectorAll('img').forEach((img) => {
        img.addEventListener('error', () => {
            if (img.dataset.fallbackApplied) return;
            img.dataset.fallbackApplied = 'true';
            img.src = fallbackSvg;
        });
    });
});
