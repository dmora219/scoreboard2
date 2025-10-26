let homeScore = 0;
let guestScore = 0;

const homeDisplay = document.getElementById('home-score');
const guestDisplay = document.getElementById('guest-score');


function incrementHomeScore(score){
    homeScore += score;
    homeDisplay.innerText = homeScore
}
function incrementAwayScore(score){
    guestScore += score;
    guestDisplay.innerText = guestScore
}

function startNewGame() {
    homeDisplay.innerHTML = 0;
    guestDisplay.innerHTML = 0;
}