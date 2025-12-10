//MENU
const menuBtn = document.getElementById("menuBtn");
const menuPanel = document.getElementById("menuPanel");
const resumeBtn = document.getElementById("resumeBtn");



menuBtn.addEventListener('click', () => {
    if (menuPanel.style.display === 'flex') {
        menuPanel.style.display = 'none'
    } else {
        menuPanel.style.display = 'flex'
    }
});

resumeBtn.addEventListener('click', () => {
    menuPanel.style.display = 'none'
});

//CREDITS
const creditsBtn = document.querySelector('.creditsBtn');
const creditsPanel = document.getElementById('creditsPanel');
const closeCredits = document.getElementById('closeCredits');

creditsBtn.addEventListener('click', () => {
    creditsPanel.style.display = 'flex'
});

closeCredits.addEventListener('click', () => {
    creditsPanel.style.display = 'none'
});

// CHAR SELECTION
const namePanel = document.getElementById('namePanel');
const exit = document.getElementById('exit');
const selectedGender = document.getElementById('selectedGender');
const startBtn = document.getElementById('startBtn');
const name = charName.value.trim();

document.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains('charBtn')) {
        e.target.parentElement.classList.add('hovered');
    }
});

document.addEventListener('mouseout', (e) => {
    if (e.target.classList.contains('charBtn')) {
        e.target.parentElement.classList.remove('hovered');
    }
});

//CLICK PARA SA NAME PANEL
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('charBtn')) {
        namePanel.style.display = 'flex';
        namePanel.dataset.gender = e.target.dataset.gender;
        selectedGender.textContent = e.target.dataset.gender.toUpperCase();
    }

    //EXIT SA NAME PANEL
    if (e.target === exit) {
        namePanel.style.display = 'none';
        delete namePanel.dataset.gender;
        selectedGender.textContent = "";
        charName.value = "";
    }
});

//NAME INPUT AT START BUTTON
let charData = {};

startBtn.addEventListener('click', () => {
    const gender = namePanel.dataset.gender;
    const name = charName.value.trim();

    if (name === "") {
        alert("Please enter a name!");
        return;
    }

    window.charData = { gender, name };
    console.log("Character selected: ", window.charData);

    namePanel.style.display = 'none';
    selectedGender.textContent = "";
    charName.value = "";
    document.querySelector(".charSelect").style.display = "none";
    gameContainer.style.display = "flex";
    vngIndex = 0;
    playDialogue();
});


//Pangalawang Code
const gameContainer = document.getElementById("gameContainer");
const vngBackground = document.getElementById("vngBackground");
const vngAvatar = document.getElementById("vngAvatar");
const vngDialogue = document.getElementById("vngDialogue");
const vngName = document.getElementById("vngName");
const vngText = document.getElementById("vngText");
const vngChoice = document.getElementById("vngChoice");

const vngNextbtn = document.getElementById("vngNextbtn");



let vngIndex = 0;

function playerAvatar() {
    const gender = window.charData?.gender || "male";
    return (gender === "male") ? "./assets/PlayerBoy-removebg-preview.png" : "./assets/PlayerGirl-removebg-preview.png";
}

const vngScript = [
    //SCENE 1 ng story
    {
        // 0
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "./assets/drOrion-removebg-preview.png",
        name: "Dr. Orion",
        text: ` {Player}, thank you for joining Project Helios. 
                We detected a strange gamma burst from the Helios Star, 
                stronger than any natural stellar event.`,
        choices: null
    },

    {
        //1
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "Player",
        name: "Astra",
        text: `A gamma burst? That sounds dangerous.`,
        choices: null
    },

    {
        //2
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "./assets/drOrion-removebg-preview.png",
        name: "Dr. Orion",
        text: ` It is. Gamma rays are the highest energy form of light. 
                Too much exposure can damage living cells in seconds. 
                But what's strange is the star changed color right after the burst.`,
        choices: null
    },

    {
        //3
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "Player",
        name: "Astra",
        text: `Changed color? Why would that happen?`,
        choices: null
    },

    {
        //4
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "./assets/drOrion-removebg-preview.png",
        name: "Dr. Orion",
        text: ` A star's color tells us it's temperature. 
                Blue stars are hotter, red stars are cooler. 
                A sudden shift usually means something disrupted the star's energy.`,
        choices: [
            { text: `I'm ready for the mission.`, next: 8 },
            { text: `Can you explain more about gamma rays?`, next: 5 }
        ]
    },

    {
        //5
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "Player",
        name: "Astra",
        text: `Can you explain more about gamma rays?`,
        choices: null
    },

    {
        //6
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "./assets/drOrion-removebg-preview.png",
        name: "Dr. Orion",
        text: `Of course. Gamma rays are produced when atoms release energy at extreme levels usually during star explosion or black hole activity.
                The fact that the Helios Star produced one without collapsing ... is unsual.`,
        choices: null
    },

    {
        //7
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "Player",
        name: "Astra",
        text: `that is strange.`,
        choices: [
            { text: `I'm ready for the mission.`, next: 8 }
        ]
    },

    {
        //8
        bg: "./assets/SpaceAcademyDock.png",
        avatar: "./assets/drOrion-removebg-preview.png",
        name: "Dr. Orion",
        text: `Prepare the ship. You'll launch immediately `,
        choices: null
    },

    //SCENE 2 ng story
    {
        //9
        bg:"./assets/SpaceAcademyDock2.png",
        avatar:"",
        name:"",
        text:"",
        choices: null
    },

    {
        //10
        bg: "./assets/AstraSpaceship.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Approaching Helios Star.
                Warning: detecting rising space time curvatur.`,
        choices: null
    },

    {
        //11
        bg: "./assets/AstraSpaceship.png",
        avatar: "Player",
        name: "Astra",
        text: `Space time curvature... meaning gravity is increasing?`,
        choices: null
    },

    {
        //12
        bg: "./assets/AstraSpaceship.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Correct. Extreme gravity bends space and time.
                The stronger the gravity, the slower time moves.`,
        choices:[
            {text: `We should back away!`, next: 13},
            {text: `Adjust the engines. Enter carefully.`, next: 15}
        ] 
    },

    {
        //13
        bg: "./assets/AstraSpaceship.png",
        avatar: "Player",
        name: "Astra",
        text: `We should back away!`,
        choices: null
    },

    {
        //14
        bg: "./assets/AstraSpaceship.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Negative. The anomaly's gravity is increasing too quickly.`,
        choices: [
            {text: `Next`, next: 17}
        ]
    },

    {
        //15
        bg: "./assets/AstraSpaceship.png",
        avatar: "Player",
        name: "Astra",
        text: `Adjust the engines. Let's enter carefully.`,
        choices: null
    },

    {
        //16
        bg: "./assets/AstraSpaceship.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Engines calibrated.
                Brace for gravitational turbulence.`,
        choices: null
    },

    {
        //17
        bg: "./assets/InsideTheAnomaly(HeliosRift)2.png",
        avatar: "",
        name: "",
        text: `A BRIGHT DISTORTION SWALLOWS THE SHIP`,
        choices: null
    },

    //SCENE 3 ng story
    {
        //18
        bg: "./assets/InsideTheAnomaly(HeliosRift).png",
        avatar: "Player",
        name: "Astra",
        text: `What... happened? Everything looks frozen.`,
        choices: null
    },

    {
        //19
        bg: "./assets/InsideTheAnomaly(HeliosRift).png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Time flow is unstable. Local time has slowed significantly.`,
        choices: null
    },

    {
        //20
        bg: "./assets/InsideTheAnomaly(HeliosRift).png",
        avatar: "",
        name: "",
        text: `A GLOWING HOLOGRAM APPEARS.`,
        choices: null
    },

    {
        //21
        bg: "./assets/InsideTheAnomaly(HoloGuardian).png",
        avatar: "./assets/HoloGuardian-removebg-preview.png",
        name: "Holo-Guardian",
        text: `Traveler, you have entered the helios rift.
                To proceed, you must understand the laws of energy.`,
        choices: null
    },

    {
        //22
        bg: "./assets/InsideTheAnomaly(HoloGuardian).png",
        avatar: "Player",
        name: "Astra",
        text: `Who... or what are you?`,
        choices: null
    },

    {
        //23
        bg: "./assets/InsideTheAnomaly(HoloGuardian).png",
        avatar: "./assets/HoloGuardian-removebg-preview.png",
        name: "Holo-Guardian",
        text: `Im a remnant intelligence created to protect the star.`,
        choices: null
    },

    {
        //24
        bg: "./assets/InsideTheAnomaly(HoloGuardian).png",
        avatar: "./assets/HoloGuardian-removebg-preview.png",
        name: "Holo-Guardian",
        text: `Answer this: 
                If a star's energy output increases, but its temperature decreases... what could be happening?`,
        choices: [
            {text: `An external force is adding energy.`, next:25},
            {text: `The star is converting mass into energy faster than normal.`, next: 27},
            {text: `The star is permanently cooling down.`, next: 26}
        ]
    },

    {
        //25
        bg: "./assets/InsideTheAnomaly(HoloGuardian).png",
        avatar: "./assets/HoloGuardian-removebg-preview.png",
        name: "Holo-Guardian",
        text: `Incorrect.
                No external energy source is present.`,
        choices: [
            {text: `TRY AGAIN`, next: 24}
        ]
    },

    {
        //26
        bg: "./assets/InsideTheAnomaly(HoloGuardian).png",
        avatar: "./assets/HoloGuardian-removebg-preview.png",
        name: "Holo-Guardian",
        text: `Incorrect.
                A cooling star does not increase its energy output.`,
        choices: [
            {text: `TRY AGAIN`, next: 24}
        ]
    },

    {
        //27
        bg: "./assets/InsideTheAnomaly(HoloGuardian).png",
        avatar: "./assets/HoloGuardian-removebg-preview.png",
        name: "Holo-Guardian",
        text: `Correct.
                Only a massive gravitational event can force a star to accelerate its fusion processes.`,
        choices: null
    },

     {
        //28
        bg: "./assets/InsideTheAnomaly(HoloGuardian).png",
        avatar: "Player",
        name: "Astra",
        text: `Then something big is disturbing it.`,
        choices: null
    },

    //SCENE 4 ng story
     {
        //29
        bg: "./assets/TheCoreRift2.png",
        avatar: "",
        name: "",
        text: `{Player} reaches the inner region. Two stars appear merged together.`,
        choices: null
    },
    
    {
        //30
        bg: "./assets/TheCoreRift.png",
        avatar: "Player",
        name: "Astra",
        text: `That's...impossible. Two stars colliding?`,
        choices: null
    },

    {
        //31
        bg: "./assets/TheCoreRift.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Analysis confirms: a mini collapsed star is merging with Helios. 
                This process can form a black hole.`,
        choices: null
    },

    {
        //32
        bg: "./assets/TheCoreRift.png",
        avatar: "Player",
        name: "Astra",
        text: `So this is the cause of anomaly.`,
        choices: null
    },

    {
        //33
        bg: "./assets/TheCoreRift.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Gravity, energy output, and time distortion all match a star merger.`,
        choices: null
    },

    //SCENE 5 ng story
    {
        //34
        bg: "./assets/TheCoreRift.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `{Player}, we have three possible actions.`,
        choices: null
    },

    {
        //35
        bg: "./assets/OptionA.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `OPTION A is to stabilize the star.
                Risk level: high, but possible.`,
        choices: null
    },

    {
        //36
        bg: "./assets/OptionB.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `OPTION B is to escape the rift. But Trajectory calculation required.`,
        choices: null
    },

    {
        //37
        bg: "./assets/OptionC.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `OPTION C is to observe the collapse.
                Time dilation risk: you may return far into the future.`,
        choices: null
    },

     {
        //38
        bg: "./assets/TheCoreRift.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `{Player}, you need to make decision.`,
        choices: [
            {text:`OPTION A`, next: 39},
            {text:`OPTION B`, next: 44},
            {text:`OPTION C`, next: 50},
        ]
    },

    //OPTION A ENDING
    {
        //39
        bg: "./assets/TheCoreRift.png",
        avatar: "Player",
        name: "Astra",
        text: `I choose option A, let's stabilize the star.`,
        choices: null
    },


    {
        //40
        bg: "./assets/OptionA.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `{Player}, the star fusion core is entering an unstable phase.    
                To stabalize it, you must decide how to manipulate the enrgy flow.
                Warning: One miscalculation may trigger a chain reaction.`, 
        choices: [
            {text:`Calculate the fusion imbalance manually and adjust the core in real time.`, next: 41},
            {text:`Override the star magnetic containment to force rapid stabilization.`, next: 43},
            {text:`Telease excess energy into nearby asteroids to reduce core pressure.`, next: 43}
        ]
    },

    {
        //41
        bg: "./assets/OptionA3.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Stabilization success. Star is stabalized.`,
        choices: [
            {text:`THE END`, next: 42}
        ]
        
    },
    {
        //42
        bg: "./assets/OptionA3.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Stabilization success. Star is stabalized.`,
        choices: null,
        end: true
    },

    {
        //43
        bg: "./assets/badEndingA1.png",
        avatar: "",
        name: "",
        text: `SPACESHIP CAUGHT IN THE BLAST OF A COLLAPSING STAR.`,
        choices: [
            {text: `TRY AGAIN`, next: 40}
        ]
    },

    //OPTION B ENDING
    {
        //44
        bg: "./assets/TheCoreRift.png",
        avatar: "Player",
        name: "Astra",
        text: `I choose option B, let's escape the rift.`,
        choices: null
    },

    {
        //45
        bg: "./assets/OptionB.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Gravitational forces inside the rift are shifting unpredictably.
                To escape, I must calculate a viable trajectory but several unstable paths remain.
                {Player}, one wrong vector will tear the ship apart.`, 
        choices: [
            {text:`Use emergency thrusters to jump blindly toward the nearest stable signal.`, next: 46},
            {text:`Push the engines to maximum and power through the gravity waves.`, next: 47},
            {text:`Plot a narrow escape corridor and time the engine burst with the rift's fluctuations.`, next: 48}
        ]
    },

    {
        //46
        bg: "./assets/badEndingB1.png",
        avatar: "",
        name: "",
        text: `SPACESHIP DRIFTED TOWARD A PITCH BLACK VOID WITHPUT STARS, ENGINES FLICKERING OUT, AND SURROUNDED BY SILENT EMPTINESS.`,
        choices: [
            {text: `TRY AGAIN`, next: 45}
        ]
    },

    
    {
        //47
        bg: "./assets/badEndingB.png",
        avatar: "",
        name: "",
        text: `A SMALL SPACECRAFT BEING VIOLENTLY DISTORTED BY MASSIVE GRAVITY WAVES INSIDE A WARPED RIFT.`,
        choices: [
            {text: `TRY AGAIN`, next: 45}
        ]
    },

    
    {
        //48
        bg: "./assets/OptionB2.png",
        avatar: "",
        name: "",
        text: `SUCCESSFULLY ESCAPED THE RIFT.`,
        choices: [
            {text: `THE END`, next: 49}
        ]
    },

    {
        //49
        bg: "./assets/OptionB2.png",
        avatar: "",
        name: "",
        text: `SUCCESSFULLY ESCAPED THE RIFT.`,
        choices: null,
        end: true
    },

    //OPTION C ENDING
      {
        //50
        bg: "./assets/TheCoreRift.png",
        avatar: "Player",
        name: "Astra",
        text: `I choose option C, let's observe the collapse.`,
        choices: null
    },

     {
        //51
        bg: "./assets/OptionC.png",
        avatar: "./assets/ShipAI2-removebg-preview.png",
        name: "Ship AI",
        text: `Temporal stability around the collapsing stars is deterioting.
                If we remain here to observe, your physical safety is not the only concern.
                Time may move differently for us, minutes here could become years outside.
                {Player}... are you prepared to face a future you might not recognize?}`, 
        choices: [
            {text:`Begin observation sequence. Knowledge is worth the sacrifice.`, next: 52},
            {text:`Begin observation sequence. Maybe we should get closer to collect better data.`, next: 55},
        ]
    },

    {
        //52
        bg: "./assets/OptionC4.png",
        avatar: "",
        name: "",
        text: `SUCCESSFULLY OBSERVED AND GAINED KNOWLEDGE. {Player} RETURN HOME.`,
        choices: null
    },

     {
        //53
        bg: "./assets/OptionC3.png",
        avatar: "Player",
        name: "Astra",
        text: `The world has changed...
                But my discovery lives on.`,
        choices: null
    },

    {
        //54
        bg: "./assets/OptionC4.png",
        avatar: "",
        name: "",
        text: ``,
        choices: null,
        end: true
    },

    {
        //55
        bg: "./assets/badEndingC.png",
        avatar: "",
        name: "",
        text: `A SPACESHIP BEING DRAGGED SPIRALLY INTO A COLLAPSING PAIR OF MERGING STARS.`,
        choices: [
            {text: `TRY AGAIN`, next: 51}
        ]
    },

]


function playDialogue() {
    

    if (vngIndex >= vngScript.length) return;

    const scene = vngScript[vngIndex];

    vngBackground.src = scene.bg;
    vngAvatar.src = (scene.avatar === "Player") ? playerAvatar() : scene.avatar;
    vngName.textContent = (scene.name === "Astra") ? window.charData.name : scene.name;
    vngText.textContent = scene.text;

    let dialogueText = scene.text;
    if (window.charData && window.charData.name) {
        dialogueText = dialogueText.replace(/{Player}/g, window.charData.name);
    }
    vngText.textContent = dialogueText;

    vngChoice.innerHTML = "";

    if (scene.choices) {
        scene.choices.forEach(choice => {
            const btn = document.createElement("button");
            btn.textContent = choice.text;
            btn.addEventListener('click', () => {
                vngIndex = choice.next;
                playDialogue();
            });
            vngChoice.appendChild(btn);
        });
        vngNextbtn.style.display = "none";
    } else {
        vngNextbtn.style.display = "inline-block";
    }

    if(scene.end === true){
        document.getElementById("endPanel").style.display = "flex";
        return;
    }
}


vngNextbtn.addEventListener('click', () => {
    vngIndex++;
    playDialogue();
});

document.getElementById("playAgainbtn").onclick = () => {
    vngIndex = 0; 
    document.getElementById("endPanel").style.display = "none";
    playDialogue();
}

