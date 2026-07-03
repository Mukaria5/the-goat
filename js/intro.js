window.addEventListener("load", () => {

    const intro = document.querySelector(".intro-screen");

    document.body.style.opacity = "0";

    setTimeout(() => {

        intro.classList.add("hide");

        document.body.style.opacity = "1";

        document.body.classList.add("page-loaded");

    }, 2400);

});