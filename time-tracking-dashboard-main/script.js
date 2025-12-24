const activities = document.querySelectorAll("h4");
const hours = document.querySelectorAll("h2");
const lastHours = document.querySelectorAll("span");
const btns = document.querySelectorAll("button");

const updateUI = (timeframe) => {
    data.forEach((element, index) => {
        activities[index].textContent = element.title;
        hours[
            index
        ].textContent = `${element.timeframes[timeframe].current}hrs`;
        lastHours[
            index
        ].textContent = `${element.timeframes[timeframe].previous}hrs`;
    });
};

const getData = async () => {
    const response = await fetch("./data.json");
    data = await response.json();
    updateUI("daily");
};

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        if (btn.classList.contains("daily-btn")) {
            updateUI("daily");
        } else if (btn.classList.contains("weekly-btn")) {
            updateUI("weekly");
        } else if (btn.classList.contains("monthly-btn")) {
            updateUI("monthly");
        }
    });
});
window.addEventListener("DOMContentLoaded", getData);
