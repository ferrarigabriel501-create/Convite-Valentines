const phone = document.getElementById("phone");
const choiceCard = document.getElementById("choiceCard");
const mainCard = document.getElementById("mainCard");
const dateCard = document.getElementById("dateCard");
const foodCard = document.getElementById("foodCard");
const vibeCard = document.getElementById("vibeCard");
const finalCard = document.getElementById("finalCard");

const dateTitle = document.getElementById("dateTitle");
const dateText = document.getElementById("dateText");

const foodOptions = document.getElementById("foodOptions");
const vibeOptions = document.getElementById("vibeOptions");

const finalEmoji = document.getElementById("finalEmoji");
const finalTitle = document.getElementById("finalTitle");
const finalText = document.getElementById("finalText");

let selectedPerson = "";
let selectedTheme = "";
let floatingInterval;

let selectedDate = "";
let selectedTime = "";
let selectedFood = "";
let selectedVibe = "";

const themes = {
    dudu: {
        themeClass: "freefire-theme",
        cardClass: "freefire-card",

        floatingIcons: ["🔥", "💥", "🎮", "⚔️", "🏆"],

        firstEmoji: "🔥",
        firstTitle: "Dudu, aceita esse duo comigo?",
        firstText: "Prometo que essa vai ser nossa partida mais lendária.",

        yesEmoji: "🏆",
        yesTitle: "Você disse sim?",
        yesText: "Eu estava esperando você dizer não kkkk. Mas já que aceitou, agora essa missão virou lendária.",

        dateTitle: "Escolha o dia da nossa missão",
        dateText: "Agora é só marcar o horário desse date nível mestre.",

        finalEmoji: "🔥",
        finalTitle: "Date lendário confirmado!",
        finalMessage: "Dudu aceitou entrar nesse duo especial."
    },

    dede: {
        themeClass: "country-theme",
        cardClass: "country-card",

        floatingIcons: ["🤠", "🐎", "🌵", "⭐", "💛"],

        firstEmoji: "🤠",
        firstTitle: "Dedé, aceita sair comigo?",
        firstText: "Prometo que esse date vai ser melhor que romance de novela country.",

        yesEmoji: "🐎",
        yesTitle: "Você disse sim?",
        yesText: "Eu estava esperando você dizer não kkkk. Mas já que aceitou, segura o chapéu, porque esse romance country começou.",

        dateTitle: "Escolha o dia do nosso date",
        dateText: "Agora só falta marcar quando esse romance começa.",

        finalEmoji: "💛",
        finalTitle: "Date country confirmado!",
        finalMessage: "Dedé aceitou viver esse romance country."
    }
};

const foods = [
    "🍔 Hambúrguer",
    "🍝 Massas",
    "🍣 Sushi",
    "🌮 Tacos",
    "🍕 Pizza"
];

const vibes = [
    "⛳ Golfe",
    "🚶 Caminhada",
    "🎬 Cinema",
    "💃 Dança",
    "🌳 Parque",
    "🏖️ Praia",
    "🔥 Free Fire"
];

function selectPerson(person) {
    selectedPerson = person;
    selectedTheme = themes[person];

    selectedDate = "";
    selectedTime = "";
    selectedFood = "";
    selectedVibe = "";

    phone.className = "phone " + selectedTheme.themeClass;

    choiceCard.classList.add("hidden");

    setCardTheme(mainCard);
    setCardTheme(dateCard);
    setCardTheme(foodCard);
    setCardTheme(vibeCard);
    setCardTheme(finalCard);

    mainCard.classList.remove("hidden");

    showMainQuestion();
    startFloatingIcons();
}

function setCardTheme(card) {
    card.className = "card hidden " + selectedTheme.cardClass;
}

function showMainQuestion() {
    mainCard.innerHTML = `
    <div class="emoji">${selectedTheme.firstEmoji}</div>

    <h1>${selectedTheme.firstTitle}</h1>

    <p>${selectedTheme.firstText}</p>

    <div class="buttons">
      <button onclick="showYesMessage()">SIM</button>
      <button id="noBtn">NÃO</button>
    </div>
  `;

    activateNoButton();
}

function activateNoButton() {
    const noBtn = document.getElementById("noBtn");

    noBtn.addEventListener("mouseover", moveNoButton);
    noBtn.addEventListener("click", moveNoButton);
    noBtn.addEventListener("touchstart", moveNoButton);
}

function moveNoButton() {
    const noBtn = document.getElementById("noBtn");

    const x = Math.random() * 180 - 90;
    const y = Math.random() * 140 - 70;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function showYesMessage() {
    mainCard.innerHTML = `
    <div class="emoji">${selectedTheme.yesEmoji}</div>

    <h1>${selectedTheme.yesTitle}</h1>

    <p>${selectedTheme.yesText}</p>

    <div class="buttons">
      <button onclick="showDateCard()">Continuar</button>
    </div>
  `;
}

function showDateCard() {
    mainCard.classList.add("hidden");

    dateTitle.innerText = selectedTheme.dateTitle;
    dateText.innerText = selectedTheme.dateText;

    dateCard.classList.remove("hidden");
}

function confirmDate() {
    const date = document.getElementById("dateInput").value;
    const time = document.getElementById("timeInput").value;

    if (!date || !time) {
        alert("Escolha uma data e um horário primeiro!");
        return;
    }

    selectedDate = formatDate(date);
    selectedTime = time;

    dateCard.classList.add("hidden");

    showFoodCard();
}

function showFoodCard() {
    foodOptions.innerHTML = "";

    foods.forEach((food) => {
        const button = document.createElement("button");
        button.classList.add("option-btn");
        button.innerText = food;

        button.onclick = () => {
            selectedFood = food;
            foodCard.classList.add("hidden");
            showVibeCard();
        };

        foodOptions.appendChild(button);
    });

    foodCard.classList.remove("hidden");
}

function showVibeCard() {
    vibeOptions.innerHTML = "";

    vibes.forEach((vibe) => {
        const button = document.createElement("button");
        button.classList.add("option-btn");
        button.innerText = vibe;

        button.onclick = () => {
            selectedVibe = vibe;
            vibeCard.classList.add("hidden");
            showFinalCard();
        };

        vibeOptions.appendChild(button);
    });

    vibeCard.classList.remove("hidden");
}

function showFinalCard() {
    finalEmoji.innerText = selectedTheme.finalEmoji;
    finalTitle.innerText = selectedTheme.finalTitle;

    finalText.innerHTML = `
    <strong>${selectedTheme.finalMessage}</strong><br><br>

    📅 <strong>Data:</strong> ${selectedDate}<br>
    🕒 <strong>Horário:</strong> ${selectedTime}<br>
    🍽️ <strong>Comida:</strong> ${selectedFood}<br>
    ✨ <strong>Vibe:</strong> ${selectedVibe}<br><br>

    Agora não tem mais volta kkkk.
  `;

    finalCard.classList.remove("hidden");
}

function formatDate(date) {
    const parts = date.split("-");
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function startFloatingIcons() {
    clearInterval(floatingInterval);

    floatingInterval = setInterval(() => {
        createFloatingIcon();
    }, 450);
}

function createFloatingIcon() {
    const icon = document.createElement("div");

    icon.classList.add("floating");

    const icons = selectedTheme.floatingIcons;

    icon.innerHTML = icons[Math.floor(Math.random() * icons.length)];

    icon.style.left = Math.random() * 100 + "%";
    icon.style.animationDuration = Math.random() * 3 + 4 + "s";
    icon.style.fontSize = Math.random() * 12 + 20 + "px";

    phone.appendChild(icon);

    setTimeout(() => {
        icon.remove();
    }, 7000);
}

function restartSite() {
    clearInterval(floatingInterval);

    const floatingIcons = document.querySelectorAll(".floating");

    floatingIcons.forEach((icon) => {
        icon.remove();
    });

    selectedPerson = "";
    selectedTheme = "";

    selectedDate = "";
    selectedTime = "";
    selectedFood = "";
    selectedVibe = "";

    phone.className = "phone start-theme";

    mainCard.className = "card hidden";
    dateCard.className = "card hidden";
    foodCard.className = "card hidden";
    vibeCard.className = "card hidden";
    finalCard.className = "card hidden";

    choiceCard.className = "card start-card";
    choiceCard.classList.remove("hidden");

    document.getElementById("dateInput").value = "";
    document.getElementById("timeInput").value = "";
}