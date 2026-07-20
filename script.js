const messages = [
    "No 💔",
    "Are you sure? 🥺",
    "Really sure? 😢",
    "Please? ❤️",
    "One more chance? 🌹",
    "Okay... Yes ❤️"
];

let count = 0;

function noClicked(){

    const btn = document.getElementById("noButton");

    count++;

    if(count < messages.length){

        btn.innerHTML = messages[count];

    }else{

        showSurprise();

    }

}

function showSurprise(){

    document.querySelector(".letter-card").style.display = "none";

    document.getElementById("surpriseScreen").style.display = "flex";

    // After 4 seconds show the final surprise
    setTimeout(showFinalMessage, 4000);

}

function showFinalMessage(){

    document.getElementById("surpriseScreen").innerHTML = `

        <div class="heart">💖</div>

        <h1>Yey!! 🥹❤️</h1>

        <p class="final-text">
            Thank you, Xenxen. ❤️<br><br>

            Let's hang out before you go to Mindoro and I'll make it up to you.<br><br>

            <strong>Mwa! Love lots! 💕</strong>
        </p>

    `;

}