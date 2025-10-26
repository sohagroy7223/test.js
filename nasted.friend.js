let yourScore = 70;
let friendScore = 30;

if (yourScore >= 80) {
    console.log("Inside your friend's score.");

    if (friendScore >= 80) {
        console.log("Go for a lunch.");
    } else if (friendScore >= 60) {
        console.log("Good luck next time.");
    } else if (friendScore >= 40) {
        console.log("Keep your friend's message unseen.");
    } else {
        console.log("Block your friend.");
    }
} else {
    console.log("Go home, sleep, and act sad.");
}
