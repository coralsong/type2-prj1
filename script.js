$(function () {
    $("#flipbook").turn({
        width: 800,
        height: 500,
        display: "double",
        gradients: true,
        acceleration: true
    });

    $("#previous-page").on("click", function () {
        $("#flipbook").turn("previous");
    });

    $("#next-page").on("click", function () {
        $("#flipbook").turn("next");
    });
});
