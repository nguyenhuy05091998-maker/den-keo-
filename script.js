const ring = document.getElementById("ring");

// Dừng khi hover
ring.addEventListener("mouseenter", () => {
    ring.style.animationPlayState = "paused";
});

// Quay tiếp khi rời chuột
ring.addEventListener("mouseleave", () => {
    ring.style.animationPlayState = "running";
});
