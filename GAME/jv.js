let comp_score = 0;
let User_score =0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")

const userscore = document.querySelector("#User-score");
const compscore = document.querySelector("#comp-score");


const gencompcho = () => {
    const opt = ["rock", "paper", "scissor" ];
    const rnd_cho = Math.floor(Math.random()*3);
    return opt[rnd_cho];
}

const draw_game = () => { 
    console.log("DRAW");
    msg.innerText = "DRAW";
    msg.style.backgroundColor = "navy"

    
}
const showwinner = (user_win, comp_choice, user_choice) => {
    if (user_win){
        User_score++
        userscore.innerText = User_score;

        console.log("YOU WIN");
        msg.innerText = `YOU WIN, YOUR ${user_choice} beats ${comp_choice}`;
        msg.style.backgroundColor = "green"
        
    } else {
        comp_score++
        compscore.innerText = comp_score;
        console.log("YOU LOSE");
        msg.innerText = `YOU LOSE ${comp_choice} beats ,YOUR ${user_choice}` ;
        msg.style.backgroundColor = "red"
        
    }
}

function playgame(user_choice) {
    console.log("user_choice=", user_choice);
    const comp_choice = gencompcho();
    console.log("Computre_choice=", comp_choice);
    if (user_choice == comp_choice) {
        draw_game();
    }
    else {
        let user_win = true;
        if (user_choice == "rock") {
            user_win = comp_choice === "paper" ? false : true;
        } else if (user_choice == "paper") {
            user_win = comp_choice === "scissor" ? false : true;
        } else {
            user_win = comp_choice === "rock" ? false : true;
        }
        showwinner(user_win, comp_choice, user_choice);
    }


}

choices.forEach((choice) =>{
    console.log(choice);
    const user_choice = choice.getAttribute("Id");
    
    choice.addEventListener("click", () => {
        //console.log("choice", user_choice);
        playgame(user_choice);
        
    });
});
