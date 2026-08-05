let countDisplay = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count = 0
let saveCount = 0


function clearMessage() {
    const message = document.getElementById("clear-message");

    message.textContent = "Counter Cleared!";
    message.style.display = "block";
    setTimeout(function() {
        message.style.display = "none";
    }, 2000);
}

function increment(action) {
    if (action == "increment"){
        count += 1
        countDisplay.textContent = count
    } else {
        count = 0
        saveCount = 0
        countDisplay.textContent = count
        saveEl.textContent = "Last Five: "
        clearMessage()
    }
}

function save() {

    if (saveCount <= 4) {
        saveEl.textContent += count + " | "
        saveCount += 1
    }
    else {
        saveEl.textContent = "Last Five: "
        saveCount = 0
        clearMessage()
    }

    count = 0
    countDisplay.textContent = count
}
