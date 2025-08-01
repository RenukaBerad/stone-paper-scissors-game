let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".Choice");
const msg = document.querySelector("#msg");
const Scorecard = document.querySelector("#Scorecard");
const User = document.querySelector("#User");
const Comp = document.querySelector("#Comp");
const genCompChoice = () => {
   let option = ["Rock","Paper","Scissor"];
   let index = Math.floor(Math.random()*3);
   return option[index];
}


const drawGame = () =>  {
   console.log("The game was draw");
   msg.innerText = "It's a Draw";
   Scorecard.style.backgroundColor = "Brown";

}

const showWinner = (userWin,userChoice,compChoice) => {
     if(userWin == true){
      console.log(`You Win ! ${userChoice} beats ${compChoice}`);
      msg.innerText = `You Win ! ${userChoice} beats ${compChoice}`;
      Scorecard.style.backgroundColor = "Green";
      userScore ++;
      User.innerText = userScore;
     }
     else{
      console.log(`You lose ${compChoice} beats ${compChoice}`);
      msg.innerText = `You lose , ${compChoice} beats ${userChoice}`;
      Scorecard.style.backgroundColor = "Red";
      compScore ++ ;
      Comp.innerText = compScore;
     }
}
const playGame = (userChoice) =>  {
      console.log(`User's Choice is ${userChoice}`);
      const compChoice = genCompChoice();//Local Variable
      console.log(`Computer's Choice is ${compChoice}`);

      if(userChoice == compChoice){
         drawGame();
      } else {
         let userWin = true;
         if(userChoice === "Rock"){
            //Scissor,Papaer
            userWin = (compChoice === "Paper") ? false : true ;
         }
         else if(userChoice === "Paper"){
            //Rock,Scissors
            userWin = (compChoice === "Scissor") ? false : true ;
         }
         else{
            //Rock,Paper
            userWin = (compChoice === "Rock") ? false : true ;
         }
          showWinner(userWin,userChoice,compChoice);
      }
     
}


choices.forEach((choice)  =>  {
    console.log(choice);
    choice.addEventListener("click", () => {
      const userChoice = choice.getAttribute("id");
      // console.log(`choice was clicked ${userChoice}`);
      playGame(userChoice);
    });
});