function compuChoice() {
    const options = {1: "rock", 2: "paper", 3: "scisor"};
    let compuChoice = options[Math.floor(Math.random() * 3) + 1];
    console.log(`PC has picked: ${compuChoice}`);
    return compuChoice
};

compuChoice()