function forgiveMe(){

    alert(
        "❤️ Thank you Kanishka ❤️\n\nAyush can breathe again."
    );

}

const noBtn =
document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

    noBtn.style.position="absolute";

    noBtn.style.left=
        Math.random()*80 + "%";

    noBtn.style.top=
        Math.random()*80 + "%";

});
const reasons = [

"Your are the prettiest girl bbg❤️",
"I love your eyes, they are so expressive ❤️",
"Damn those eyebrows❤️",
"Your lips kya kehne ❤️",
"You're beautiful ❤️",
"You're funny without trying ❤️",
"You make Ayush happy ❤️",
"You're my favorite notification ❤️",
"You deserve the world ❤️",
"Because you're Kanishka ❤️",
"I love your pimples too bbg ❤️"


];

let currentReason = 0;

function showReason(){

    document.getElementById("reasonText").innerHTML =
    reasons[currentReason];

    currentReason++;

    if(currentReason >= reasons.length){
        currentReason = 0;
    }
}