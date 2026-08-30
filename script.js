let currentPage = 1;


// GO TO NEXT PAGE

function nextPage() {

    document
        .getElementById("page" + currentPage)
        .classList.remove("active");

    currentPage++;

    document
        .getElementById("page" + currentPage)
        .classList.add("active");

    window.scrollTo(0, 0);
}



// QUESTION 1

function answerYes() {

    document.getElementById("answerMessage").innerHTML =
        "I KNEW IT! 😌💕 You chose the correct answer.";

    setTimeout(function () {

        nextPage();

    }, 1800);

}


function answerNo() {

    document.getElementById("answerMessage").innerHTML =
        "Hmmmm... wrong answer 😭 Try again.";

}



// TASK 1

function completeTask() {

    document.getElementById("taskMessage").innerHTML =
        "Good boy! 😌💗 I knew you could do it.";

    setTimeout(function () {

        nextPage();

    }, 1800);

}



// QUESTION 2

function importantYes() {

    document.getElementById("importantMessage").innerHTML =
        "Awww 🥹💕 Then you already know how much I appreciate you.";

    setTimeout(function () {

        nextPage();

    }, 2200);

}


function importantNo() {

    document.getElementById("importantMessage").innerHTML =
        "Well... now you know. You're VERY important to me. 🥹💗";

    setTimeout(function () {

        nextPage();

    }, 2200);

}



// FINAL CHALLENGE

function finishChallenge() {

    document.getElementById("finalMessage").innerHTML =
        "Perfect! 😂 Now you're ready for your real birthday surprise...";

    setTimeout(function () {

        nextPage();

    }, 2500);

}