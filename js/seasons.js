function chooseSeason() {
    const month = new Date().getMonth();
    if (
        month === 10 ||
        month === 11 ||
        month === 0  ||
        month === 1
    ) {
        snow();
    }
}

function snow() {
    const container = document.getElementById("snow-container");

    function createSnowflake() {
        const snowflake = document.createElement("span");

        snowflake.classList.add("snowflake");
        snowflake.innerHTML = "❄";

        snowflake.style.left = Math.random() * 100 + "vw";

        snowflake.style.fontSize =
            (Math.random() * 6 + 10) + "px";

        const duration = Math.random() * 10 + 40;

        snowflake.style.animationDuration = duration + "s";

        container.appendChild(snowflake);

        snowflake.addEventListener("animationend", () => {
            snowflake.remove();
        });
    }

    setInterval(createSnowflake, 1200);
}