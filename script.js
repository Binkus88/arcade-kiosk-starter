// Arcade Kiosk
// YOUR CODE goes below. Run it by opening index.html in Chrome, then open the Console (F12).
console.log("Connected!");

const player = {
    name: "Pixel Pat",
    tickets: 120,
    isPlaying: true
}

console.log(player);
console.log(player.name);

console.log(document.title);
console.log(document);

const tickets = document.getElementById("tickets");
console.log(tickets);
console.log(typeof tickets);
console.log(tickets.textContent);
console.log(tickets.tagName);

console.dir(tickets);
const topPrize = document.querySelector(".prize")

const statusBadge = document.querySelector(".status");
const pageTitle = document.querySelector("h1");
console.log(topPrize.textContent);

const typo = document.querySelector(".status");
console.log(typo);

// Kiosk Report
const playerName = document.querySelector("#player-name");

console.log("=== Kiosk Report ===");
console.log(`Page ${document.title}`);
console.log(`Player: ${playerName.textContent}`);
console.log(`Tickets: ${tickets.textContent}`);
console.log(`Status: ${status.textContent}`);
console.log(`Top prize: ${topPrize.textContent}`);
const coupon = document.querySelector("#coupon");
if (coupon === null) {
    console.error("Missing #coupon. Check the HTML");
} else {
    console.log(`Coupon: ${coupon.textContent}`);
}

// Day 2
console.log(pageTitle.textContent);
pageTitle.textContent = "My Arcade";

console.log(Number(tickets.textContent) + 10);
tickets.textContent = Number(tickets.textContent) + 30;


statusBadge.textContent = "<strong>VIP</strong>";
statusBadge.innerHTML = "<strong>VIP<strong>";

const Panda = document.querySelector("li")

statusBadge.innerHTML = "<strong>Prize unlocked!</strong>";
tickets.textContent = Number(tickets.textContent) + 50;
Panda.innerHTML = "<s>Giant Panda Plush</s> SOLD OUT";
console.log(tickets.textContent)

// day 3
// pageTitle.style.color = "#4F46E5";
// pageTitle.style.backgroundColor = "#000000";

// tickets.classList.add("highlight");
// console.log(tickets.classList.contains("highlight"));
// tickets.classList.remove("highlight");
// console.log(tickets.classList.contains("highlights"));

const theme = "light"
if (theme === "light"){
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
}

const header = document.querySelector(".kiosk-header");
const badge= document.createElement("p");
console.log(badge);
badge.textContent = `Theme: ${theme}`;
badge.classList.add("Theme-badge");
header.append(badge);

tickets.setAttribute("title", "tickets you can spend");
console.log(tickets.getAttribute("id"));

const banner = document.getElementById("bonus-banner");
console.log(banner.hasAttribute("hidden"));
banner.removeAttribute("hidden");
console.log(banner.hasAttribute("hidden"));

const newPrize = document.createElement("li");

newPrize.textContent = "Mystery Box";
newPrize.classList.add = "prize";
const prizeList = document.getElementById("prize-list")
prizeList.append(newPrize);

const newPrize2 = document.createElement("li");
newPrize2.textContent = "pirate token";
newPrize2.classList.add("prize", "hightlight");
prizeList.append(newPrize2);

const newPrize3 = document.createElement("li");
newPrize3.textContent = "pc";
newPrize3.classList.add("prize", "hightlight");
prizeList.append(newPrize3);

const themeButton = document.createElement("button");
themeButton.textContent = "Switch Theme";
themeButton.title = "clicking comes next week";
themeButton.classList.add("theme-button")
header.append(themeButton)

// day 4
function sayHi(){
    console.log("Clicked!")
}
pageTitle.addEventListener("click", sayHi)

themeButton.removeAttribute("disabled");
themeButton.setAttribute("title", "Switch light and dark");

function switchTheme() {
    document.body.classList.toggle("light");
    if (document.body.classList.contains("light")){ 
        badge.textContent = "Light Mode"
        console.log("light")
    } else {
        badge.textContent = "Dark Mode"
    }
}
themeButton.addEventListener("click", switchTheme)

function glowOn() {
    tickets.classList.add("highlight");
}
function glowOff() {
    tickets.classList.remove("highlight");
}
tickets.addEventListener("mouseover", glowOn);
tickets.addEventListener("mouseout", glowOff);

function double(){
    banner.setAttribute("hidden", "")
}
banner.addEventListener("dblclick", double)

function checkTickets() {
    if (tickets.textContent >= 250) {
        statusBadge.innerHTML = "<strong>Jackpot!</strong>"
    } else if(tickets.textContent >= 200) {
        statusBadge.innerHTML = "<strong>Prize Unlocked!</strong>";
    } else {
        statusBadge.innerHTML = "<strong>Keep Playing!</strong>";
    }
}

checkTickets();

const playerCardLeft = document.querySelector(`.player-card`);
const ticketAdd = document.createElement(`p`)
ticketAdd.textContent = `+10 Tickets`
ticketAdd.classList.add(`theme-button`)
playerCardLeft.append(ticketAdd)

function addTickets() {
    tickets.textContent = Number(tickets.textContent) + 10
    checkTickets()
}

ticketAdd.addEventListener("click", addTickets)

const ticketSubtract = document.createElement(`p`);
ticketSubtract.textContent = `-10 Tickets`;
ticketSubtract.classList.add(`theme-button`)
playerCardLeft.append(ticketSubtract)

function subtractTickets() {
    if (tickets.textContent > 1){
        tickets.textContent = Number(tickets.textContent) - 10
    } else {
        console.error(`Insufficient tickets to subtract`)
    }
    checkTickets()
}