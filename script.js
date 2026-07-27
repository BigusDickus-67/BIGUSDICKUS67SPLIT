const workout = [
{
title:"Day 1 • Push",
exercises:[
["Barbell Bench Press","Barbell-Bench-Press.gif","4 × 5–8"],
["Incline Dumbbell Press","Incline-Dumbbell-Press.gif","3 × 8–12"],
["Barbell Military Press","Barbell-Standing-Military-Press.gif","4 × 6–10"],
["Pec Deck Fly","Pec-Deck-Fly.gif","3 × 12–15"],
["Dumbbell Lateral Raise","Dumbbell-Lateral-Raise.gif","3 × 15"],
["Rope Pushdown","Rope-Pushdown.gif","3 × 12"]
]
},

{
title:"Day 2 • Pull",
exercises:[
["Lat Pulldown","Lat-Pulldown.gif","4 × 8–12"],
["Barbell Bent Over Row","Barbell-Bent-Over-Row.gif","4 × 8"],
["Seated Cable Row","Seated-Cable-Row.gif","3 × 10"],
["Face Pull","Face-Pull.gif","3 × 15"],
["Barbell Curl","Barbell-Curl.gif","3 × 10"],
["Seated Incline Dumbbell Curl","Seated-Incline-Dumbbell-Curl.gif","3 × 12"],
["Back Extension","back-extension-frontloaded.gif","3 × 15"],
["Reverse Wrist Curl","Reverse-Wrist-Curl.gif","3 × 20"]
]
},

{
title:"Day 3 • Push",
exercises:[
["Barbell Bench Press","Barbell-Bench-Press.gif","3 × 10"],
["One Arm Cable Lateral Raise","one-arm-Cable-Lateral-Raise.gif","3 × 15"],
["One Arm Upright Row","One-Arm-Dumbbell-Upright-Row.gif","3 × 12"],
["Dumbbell Skull Crusher","Dumbbell-Skull-Crusher.gif","3 × 12"],
["Rope Pushdown","Rope-Pushdown.gif","3 × 12"]
]
},

{
title:"Day 4 • Pull",
exercises:[
["Close Grip Lat Pulldown","Close-Grip-Lat-Pulldown.gif","4 × 10"],
["45 Degree Incline Row","45-Degree-Incline-Row.gif","3 × 10"],
["Single Arm Twisting Cable Row","Single-Arm-Twisting-Seated-Cable-Row.gif","3 × 12"],
["Cable Straight Arm Pulldown","Cable-Straight-Arm-Pulldown.gif","3 × 15"],
["Hammer Curl","Hammer-Curl.gif","3 × 12"],
["Concentration Curl","Concentration-Curl.gif","3 × 12"],
["Farmer's Walk","Farmers-walk_Cardio.gif","3 Rounds"],
["Dumbbell Wrist Curl","Dumbbell-Wrist-Curl.gif","3 × 20"]
]
},

{
title:"Day 5 • Arms & Shoulders",
exercises:[
["Barbell Curl","Barbell-Curl.gif","3 × 10"],
["EZ Bar Preacher Curl","Z-Bar-Preacher-Curl.gif","3 × 10"],
["Reverse Grip EZ Curl","Reverse-Grip-EZ-Bar-Curl.gif","3 × 12"],
["High Pulley Overhead Tricep Extension","High-Pulley-Overhead-Tricep-Extension.gif","3 × 12"],
["Rear Delt Machine Fly","Rear-Delt-Machine-Flys.gif","3 × 15"],
["Dumbbell Lateral Raise","Dumbbell-Lateral-Raise.gif","3 × 15"],
["Hanging Leg Raises","Hanging-Leg-Raises.gif","3 × 20"]
]
},

{
title:"Day 6 • Legs",
exercises:[
["Smith Machine Squat","smith-machine-squat.gif","4 × 8"],
["Barbell Romanian Deadlift","Barbell-Romanian-Deadlift.gif","3 × 10"],
["Leg Press","Leg-Press.gif","3 × 12"],
["Bulgarian Split Squat","Dumbbell-Bulgarian-Split-Squat.gif","3 × 10"],
["Barbell Hip Thrust","Barbell-Hip-Thrust.gif","3 × 12"],
["Leg Curl","Leg-Curl.gif","3 × 12"],
["Leg Extension","LEG-EXTENSION.gif","3 × 12"],
["Standing Calf Raise","Dumbbell-Calf-Raise.gif","4 × 15"],
["Body Saw Plank","body-saw-plank.gif","3 Sets"]
]
}
];
const container = document.getElementById("workouts");

// ---------- BUILD UI ----------

workout.forEach((day, dayIndex) => {

    const dayCard = document.createElement("div");
    dayCard.className = "day closed";

    dayCard.innerHTML = `
        <div class="dayHeader">
            <h2>${day.title}</h2>
            <span class="arrow">▼</span>
        </div>

        <div class="dayContent"></div>
    `;

    const dayHeader = dayCard.querySelector(".dayHeader");
    const dayContent = dayCard.querySelector(".dayContent");

    dayHeader.onclick = () => {
        dayCard.classList.toggle("closed");
    };

    day.exercises.forEach((exercise, exerciseIndex) => {

        const key = `day${dayIndex}_exercise${exerciseIndex}`;

        const checked =
            localStorage.getItem(key) === "true";

        const card = document.createElement("div");
        card.className = "exercise";

        card.innerHTML = `

            <img loading="lazy"
                 src="gifs/${exercise[1]}"
                 alt="${exercise[0]}">

            <h3>${exercise[0]}</h3>

            <div class="sets">
                ${exercise[2]}
            </div>

            <div class="check">

                <label>Completed</label>

                <input
                    type="checkbox"
                    ${checked ? "checked" : ""}
                >

            </div>

        `;

        const checkbox =
            card.querySelector("input");

        checkbox.onchange = () => {

            localStorage.setItem(
                key,
                checkbox.checked
            );

        };

        dayContent.appendChild(card);

    });

    container.appendChild(dayCard);

});

// ---------- RESET BUTTON ----------

document
.getElementById("resetBtn")
.onclick = () => {

    if(!confirm("Reset all checkboxes?"))
        return;

    localStorage.clear();

    location.reload();

};