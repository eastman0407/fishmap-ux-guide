"use strict";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function animateExample(element, frames, options) {
  for (const animation of element.getAnimations()) animation.cancel();
  if (!reduceMotion.matches && frames) element.animate(frames, options);
}

const buttonEffects = {
  scale: [{ transform: "scale(1)" }, { transform: "scale(.88)" }, { transform: "scale(1)" }],
  ripple: [{ boxShadow: "0 0 0 0 #548ad389" }, { boxShadow: "0 0 0 14px #548ad300" }],
  fade: [{ opacity: 1 }, { opacity: .35 }, { opacity: 1 }],
  spring: [{ transform: "scale(.85)" }, { transform: "scale(1.13)" }, { transform: "scale(.98)" }, { transform: "scale(1)" }],
};

document.querySelectorAll("#button-motion [data-effect]").forEach((button) => {
  button.addEventListener("click", () => {
    animateExample(button, buttonEffects[button.dataset.effect], { duration: 420 });
    document.querySelector("#button-demo-status").textContent = button.textContent + " 효과 선택";
  });
});

const controls = document.querySelector("#input-practice");
const opacity = controls.querySelector("#map-opacity");
const notice = controls.querySelector("#map-notice");
controls.addEventListener("input", () => {
  const mode = controls.querySelector("[name=fishing-mode]:checked").value;
  controls.querySelector("output").textContent =
    "알림 " + (notice.checked ? "켜짐" : "꺼짐") + " · " + mode + " · 투명도 " + opacity.value + "%";
});

const transitions = {
  slide: [{ transform: "translateX(100%)" }, { transform: "translateX(0)" }],
  up: [{ transform: "translateY(100%)" }, { transform: "translateY(0)" }],
  fade: [{ opacity: 0 }, { opacity: 1 }],
  scale: [{ transform: "scale(.72)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }],
};

const transitionButton = document.querySelector("#page-motion-run");
const transitionView = document.querySelector("#page-motion-view");
transitionView.setAttribute("aria-live", "polite");
let detailVisible = false;
transitionButton.addEventListener("click", () => {
  detailVisible = !detailVisible;
  transitionView.textContent = detailVisible ? "포인트 상세" : "포인트 목록";
  transitionButton.textContent = detailVisible ? "목록으로 돌아가기" : "상세로 이동";
  const effect = document.querySelector("#page-motion-select").value;
  animateExample(transitionView, transitions[effect], { duration: 350, easing: "ease-out" });
});

const scrollMode = document.querySelector("#scroll-mode");
const scrollFrame = document.querySelector("#scroll-frame");
scrollMode.addEventListener("change", () => {
  scrollFrame.dataset.direction = scrollMode.value;
  scrollFrame.scrollTo(0, 0);
});

const motionStatus = document.querySelector("#motion-status");
const motionTracks = Array.from(document.querySelectorAll(".motion-lanes > div"));
document.querySelector("#motion-run").addEventListener("click", () => {
  const duration = Number(document.querySelector("#motion-duration").value);
  motionTracks.forEach((track, index) => {
    const marker = track.querySelector("span");
    const distance = track.clientWidth - marker.offsetWidth;
    marker.style.transform = "translateX(" + distance + "px)";
    animateExample(marker,
      [{ transform: "translateX(0)" }, { transform: "translateX(" + distance + "px)" }],
      { duration, easing: index === 0 ? "linear" : "ease-out" });
  });
  motionStatus.textContent = reduceMotion.matches ? "동작 줄이기 설정에 따라 끝 위치를 표시했습니다." : duration + "ms 비교";
});
