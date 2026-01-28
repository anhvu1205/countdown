let timer;

function startCountdown(targetDate) {
    if (timer) {
        clearInterval(timer);
    }


    const message = document.getElementById('message');
    if (message) message.textContent = "";

    timer = setInterval(function () {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance >= 0) {
            const d = Math.floor(distance / (1000 * 60 * 60 * 24));
            const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((distance % (1000 * 60)) / 1000);

            document.querySelector('.days').textContent = String(d).padStart(2, '0');
            document.querySelector('.hours').textContent = String(h).padStart(2, '0');
            document.querySelector('.minutes').textContent = String(m).padStart(2, '0');
            document.querySelector('.seconds').textContent = String(s).padStart(2, '0');
        } else {
            clearInterval(timer);
            document.querySelector('.days').textContent = "00";
            document.querySelector('.hours').textContent = "00";
            document.querySelector('.minutes').textContent = "00";
            document.querySelector('.seconds').textContent = "00";

            if (message) {
                message.textContent = "SỰ KIỆN BẮT ĐẦU!";
            }
        }
    }, 1000);
}

function updateTarget() {
    const inputVal = document.getElementById('user-date').value;
    const errorEl = document.getElementById('error-message');

    if (!inputVal) {
        errorEl.textContent = "Chưa chọn ngày giờ!";
        return;
    }

    const targetDate = new Date(inputVal).getTime();
    const now = new Date().getTime();

    if (targetDate <= now) {
        errorEl.textContent = "Ngày giờ phải ở tương lai!";
        return;
    }
    errorEl.textContent = "";
    startCountdown(targetDate);
}

const countdownBox = document.querySelector('.countdown');
const initialDate = new Date(countdownBox.getAttribute('data-target-date')).getTime();
if (initialDate) {
    startCountdown(initialDate);
}