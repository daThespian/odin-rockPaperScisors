/*Nodes needed for interactions*/
const gameWindowHero = document.querySelector(".inputCont");
let nameInpBox = gameWindowHero.querySelector("#nameInput");
const roundDisplay = document.querySelector(".round-display");
const announcBar = document.querySelector(".annouc-bar")

/*User-related nodes*/
const scoreDisplayP1 = document.querySelector("#name-score");
const pickBtns = document.querySelectorAll("#player-side button");

/*PC-related nodes*/
const scoreDisplayP2 = document.querySelector("#scnd-player-side #name-score");
const choiceDisplayP2 = document.querySelector("#pc-choice");

/*Global variables*/
let nameP1 = "";
const nameP2 = "PC";
let scoreP2 = 0, scoreP1 = 0;
let round = 1;
let choiceP2 = "", choiceP1 = "";

/*signal controller to remove listeners*/
let controller = new AbortController();
let btnController = new AbortController();

/*Game sets up after the player inputs its name and presses Enter*/
nameInpBox.addEventListener("keydown", ev => {
    if (ev.key === "Enter") {
        controller = new AbortController();
        btnController = new AbortController();
        
        nameP1 = nameInpBox.value;
        nameInpBox.value = "";
        nameInpBox = gameWindowHero.removeChild(nameInpBox);
        console.log(nameP1)
        gameWindowHero.textContent = "Rock, Paper and Scisors.";
        gameWindowHero.setAttribute("style", "font-size: 2em")

        scoreDisplayP1.innerHTML = `${nameP1}: ${scoreP1}`;
        roundDisplay.textContent = `Round ${round}`
        announcBar.innerHTML += `The game has started!<br><br>`;

        let winner = null;

        pickBtns.forEach((btn) => {
            btn.addEventListener("click", ev => {
                
                choiceP2 = compuChoice();
                choiceP1 = ev.target.id;

                announcBar.innerHTML += `Round ${round}<br>${nameP1} has picked: ${choiceP1} | ${nameP2} has picked: ${choiceP2}<br>`

                winner = playRound(choiceP2, choiceP1)
                if (winner === true) {
                    announcBar.innerHTML += `${nameP1} wins<br><br>`;
                    scoreP1++
                    round++
                } else if (winner === false) {
                    announcBar.innerHTML += `${nameP2} wins<br><br>`;
                    scoreP2++
                    round++
                } else {
                    announcBar.innerHTML += `Round even. No one wins!<br><br>`;
                }

                scoreDisplayP1.innerHTML = `${nameP1}: ${scoreP1}`;
                scoreDisplayP2.innerHTML = `${nameP2}: ${scoreP2}`;
                roundDisplay.textContent = `Round ${round}`;

                console.log(scoreP1, scoreP2)
                if (scoreP1 === 4 || scoreP2 === 4) {
                    /*Create reset button and detach pickBtns listeners*/
                    btnController.abort();
                    const resetBtn = document.createElement("button");
                    resetBtn.textContent = "Play again";
                    announcBar.appendChild(resetBtn);

                    /*Clear variables and detach listeners*/
                    resetBtn.addEventListener("click", ev => {
                        console.log(ev.target)
                        announcBar.textContent = "";
                        scoreP2 = 0, scoreP1 = 0;
                        scoreDisplayP2.textContent = "PC: 0";
                        scoreDisplayP1.textContent = "Player: 0";
                        round = 0;
                        roundDisplay.textContent = "Round 1";
        
                        gameWindowHero.textContent = `Enter your name and press "Enter":`;
                        gameWindowHero.appendChild(nameInpBox);

                        controller.abort();
                    }, {signal: controller.signal})
                }

            }, {signal: btnController.signal})
        })
    }
}, {signal: controller.signal})


function compuChoice() {
    const options = {1: "rock", 2: "paper", 3: "scisors"};
    let compuChoice = options[Math.floor(Math.random() * 3) + 1];
    return compuChoice
};

function playRound(pcChoice, pChoice) {
    switch (pChoice) {
        case "rock":
            if (pcChoice === "paper") {
                return false
            } else if (pcChoice === "scisors") {
                return true
            } else {
                return undefined
            }
            break
        case "paper":
            if (pcChoice === "scisors") {
                return false
            } else if (pcChoice === "rock") {
                return true
            } else {
                return undefined
            }
            break
        case "scisors":
            if (pcChoice === "rock") {
                return false
            } else if (pcChoice === "paper") {
                return true
            } else {
                return undefined
            }
            break
    }
}