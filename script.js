let countId = document.getElementById("count_it");
let increase = document.getElementById("increase");
let decrease = document.getElementById("decrease");

let count = 0;

increase.addEventListener("click", function () {
  if (count < 30) {
    count++;
  }
  countId.textContent = count;
});

decrease.addEventListener("click", function () {
  if (count > 0) {
    count--;
  }
  countId.textContent = count;
});

let maritalStatus = document.getElementById("marred_or_unmarred");

const eligibleMusic = document.getElementById("eligibleMusic");
const notEligibleMusic = document.getElementById("notEligibleMusic");

function statusUpdate() {
  eligibleMusic.pause();
  eligibleMusic.currentTime = 0;

  notEligibleMusic.pause();
  notEligibleMusic.currentTime = 0;

  if (count >= 21) {
    maritalStatus.innerText = "You are eligible for marriage";
    eligibleMusic.play();
  } else {
    maritalStatus.innerText = "You are not eligible for marriage";
    notEligibleMusic.play();
  }
}
