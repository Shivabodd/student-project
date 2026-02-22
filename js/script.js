document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("colorBtn");

    button.addEventListener("click", function () {

        const colors = ["lightgreen", "lightpink", "lightyellow", "orange", "lightgray"];

        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        document.body.style.backgroundColor = randomColor;

        console.log("Color changed");

    });

});