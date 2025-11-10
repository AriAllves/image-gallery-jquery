$(document).ready(function () {
    let current = 0;
    const images = $(".gallery img");
    const total = images.length;

    images.eq(current).fadeIn().addClass("active");

    function showImage(index) {
        images.eq(current).fadeOut(500).removeClass("active");
        current = (index + total) % total; // garante que o índice fique dentro do limite
        images.eq(current).fadeIn(500).addClass("active");
    }

    $("#next").click(function () {
        showImage(current + 1);
    });

    $("#prev").click(function () {
        showImage(current - 1);
    });

    setInterval(function () {
        showImage(current + 1);
    }, 4000);
});