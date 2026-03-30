const form = document.getElementById("predictForm");
const loader = document.getElementById("loader");
const card = document.getElementById("result-card");
const score = document.getElementById("score");
const themeSwitch = document.getElementById("themeSwitch");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    card.classList.add("hidden");
    loader.classList.remove("hidden");

    let input = {
        Age: Number(age.value || 0),
        Gender: gender.value,
        Screen: Number(screen.value || 0),
        Sleep: Number(sleep.value || 0),
        Stress: Number(stress.value || 0),
        Days: Number(days.value || 0),
        Exercise: Number(exercise.value || 0),
        Platform: platform.value
    };

    let res = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input)
    });

    let data = await res.json();
    loader.classList.add("hidden");

    animateScore(data.happiness_index);
    card.classList.remove("hidden");
});

/* Score Animation + Color */
function animateScore(target) {
    let current = 0;
    let step = target / 60;

    let interval = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }

        score.textContent = current.toFixed(2);

        // Color logic
        if (current < 4) score.style.color = "red";
        else if (current < 7) score.style.color = "orange";
        else score.style.color = "green";

        score.style.transform = "scale(1.1)";
        setTimeout(() => (score.style.transform = "scale(1)"), 100);
    }, 20);
}

/* Dark Mode Toggle */
themeSwitch.addEventListener("change", () => {
    document.body.classList.toggle("dark");
});
