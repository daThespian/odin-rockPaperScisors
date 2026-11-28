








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
                return "even"
            }
            break
        case "paper":
            if (pcChoice === "scisors") {
                return false
            } else if (pcChoice === "rock") {
                return true
            } else {
                return "even"
            }
            break
        case "scisors":
            if (pcChoice === "rock") {
                return false
            } else if (pcChoice === "paper") {
                return true
            } else {
                return "even"
            }
            break
    }
}

