const gameWindow = document.querySelector("#game-window")

gameWindow.addEventListener("keydown", (ev) => {
    let playerName = "";
    let playerScore = 0, pcScore = 0;
    let pcChoice, playerChoice = undefined;
    let round = 1;
    const inpCont = gameWindow.querySelector(".inputCont")
    if (ev.key === "Enter") {
        playerName = ev.target.value
        gameWindow.removeChild(inpCont)

        const roundDisplay = gameWindow.querySelector(".round-display")
        const annoucBar = gameWindow.querySelector(".annouc-bar");
        const playerNameTag = gameWindow.querySelector("#player-side #name-score")
        const scndPlayerNameTag = gameWindow.querySelector("#scnd-player-side #name-score")

        playerNameTag.textContent = `${playerName}: ${playerScore}`;
        scndPlayerNameTag.textContent = `PC: ${pcScore}`;

        roundDisplay.textContent = `${round} / 3`
        roundDisplay.setAttribute("style", "text-align: center;")
        annoucBar.innerHTML = "The game has started!<br>Choose Rock, Paper or Scisors"
        annoucBar.setAttribute("style", "text-align: center; align-self: stretch")
    }
})


function compuChoice() {
    const options = {1: "rock", 2: "paper", 3: "scisor"};
    let compuChoice = options[Math.floor(Math.random() * 3) + 1];
    console.log(`PC has picked: ${compuChoice}`);
    return compuChoice
};

