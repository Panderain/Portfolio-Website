const btn = document.getElementById("bounceBtn");

btn.addEventListener("click", () => {
    btn.classList.add("bounce");


    btn.addEventListener("animationend", () => {
        btn.classList.remove("bounce");
    }, {once: true});
})