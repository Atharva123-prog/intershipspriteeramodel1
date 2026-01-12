const slider = document.getElementById("slider");

document.querySelector(".next").onclick = () => {
  slider.scrollLeft += 390;
};

document.querySelector(".prev").onclick = () => {
  slider.scrollLeft -= 390;
};
