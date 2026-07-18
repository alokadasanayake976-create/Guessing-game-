let number = Math.floor(Math.random()*100)+1;
let attemts = 0;

function processGuess(){
    let  guess = Number (document.getElementById("guess").value);
    attemts++;

    if(guess < number){
        document.getElementById("message").innerHTML = " Too High! Try Again.";

    }else{

            document.getElementById("message").innerHTML = " Correct! You guessed it in " + attempts + " attempts.";

               
            }

}