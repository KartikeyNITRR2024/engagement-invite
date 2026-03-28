// Set the target date (Your Birthday/Engagement Date)
const targetDate = new Date("July 30, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff < 0) {
        document.getElementById("timer").innerHTML = "The Celebration Begins!";
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("timer").innerHTML = `
        <div class="flex flex-col items-center mx-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-rose-100">
            <span>${d}</span>
            <span class="text-[10px] uppercase font-light text-rose-300">Days</span>
        </div>
        <div class="flex flex-col items-center mx-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-rose-100">
            <span>${h}</span>
            <span class="text-[10px] uppercase font-light text-rose-300">Hrs</span>
        </div>
        <div class="flex flex-col items-center mx-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-rose-100">
            <span>${m}</span>
            <span class="text-[10px] uppercase font-light text-rose-300">Min</span>
        </div>
    `;
}

// Update every second
setInterval(updateCountdown, 1000);
updateCountdown();