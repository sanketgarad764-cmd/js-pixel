let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");

const userscorepara = document.querySelector("#userscore")
const compscorepara = document.querySelector("#compscore")


const gencompchoice = () => {
    const options = ["rock", "paper", "scissor"]
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx];
};

const drawgame = () => {
    console.log("game was drow.")
    msg.innerText = "Game was Draw , Play again.";
    msg.style.backgroundColor = "pink";
    msg.style.color = "black";
};


const showWinner = (userwin , userchoice , compchoice) => {
    if (userwin) {
        userscore++;
        userscorepara.innerText = userscore;
        msg.innerText = `You Win! your ${userchoice} beats ${compchoice}.`
        msg.style.backgroundColor = "green";
    } else {
        compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = `You Lose! ${compchoice} beats your ${userchoice}.`
        msg.style.backgroundColor = "red";
    }
}

const playgame = (userchoice) => {
    console.log("user choice =", userchoice);
    const compchoice = gencompchoice();
    console.log("comp choice =", compchoice);

    if (userchoice === compchoice) {
        drawgame();
    } else {
        let userwin = true;
        if (userchoice === rock) {
            userwin = compchoice === "paper" ? false : true;
        } else if (userchoice === paper) {
            userwin = compchoice === "scissor" ? false : true;
        } else {
            userwin = compchoice === "rock" ? false : true;
        }

        showWinner(userwin , userchoice , compchoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    })
});