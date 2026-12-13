const emojiButton = document.querySelectorAll(".Emoji-btn"); // FIX: querySelectorAll
const resultMessage = document.getElementById("Result-emoji"); // FIX: removed .
const randomEmojiDisplay = document.getElementById("Random-emoji"); // FIX: correct id
const playAgainButton = document.getElementById("Play-again"); // FIX: correct id

const emojis = ["🫩","😃","😅","🙏","🤪","😎","🙁","🤩","🥳","😶‍🌫️","🥺","🫣","🫩"];

let randomEmoji;

function getRandomEmoji(){
    const randomIndex = Math.floor(Math.random() * emojis.length);
    return emojis[randomIndex];
}

function handleEmojiGuess(event){ // FIX: added event parameter
    const userGuess = event.target.textContent;

    if(userGuess === randomEmoji){
        resultMessage.textContent = "Congratulations! You guessed the correct emoji!";
        resultMessage.style.color = "green";
    }
    else{
        resultMessage.textContent = `Wrong guess! The correct emoji was ${randomEmoji} ... Try again!`;
        resultMessage.style.color = "red";
    }

    randomEmojiDisplay.textContent = randomEmoji;
    playAgainButton.style.display = "inline-block";

    emojiButton.forEach(button=>{
        button.style.display = "none"; // FIX
    });
}

function resetGame(){
    resultMessage.textContent = ""; // FIX: correct case
    randomEmojiDisplay.textContent = "?";
    playAgainButton.style.display = "none";

    randomEmoji = getRandomEmoji();

    emojiButton.forEach(button=>{
        button.style.display = "inline-block"; // FIX
    });
}

emojiButton.forEach(button=>{
    button.addEventListener("click", handleEmojiGuess);
});

playAgainButton.addEventListener("click", resetGame);

resetGame();