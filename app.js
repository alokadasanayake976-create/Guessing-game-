let number = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

function processGuess() {

    let guess = Number(document.getElementById("guess").value);

    attempts++;

    if (guess < number) {

        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Too low... Try a higher number."
        });

    } else if (guess > number) {

        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Too high... Try a lower number."
        });

    } else {

        document.getElementById("message").innerHTML =
            " Correct! You guessed it in " + attempts + " attempts.";

    }
}