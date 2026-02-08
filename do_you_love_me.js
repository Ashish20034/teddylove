const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");
const video = document.querySelector(".gif-result");


// move NO button
noBtn.addEventListener("mouseover", () => {
  const x = Math.random()*300;
  const y = Math.random()*200;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});


// YES click
yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "block";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "block";

    video.currentTime = 0;
    video.play();

  }, 2500);
});
