$(function () {
    var $flipbook = $("#flipbook");
    var currentBook = "book1";
    var preloadedBooks = {};
    var books = {
        book1: [
            "Project 1-1.png",
            "Project 1-12.png",
            "Project 1-13.png",
            "Project 1-14.png",
            "Project 1-15.png",
            "Project 1-16.png",
            "Project 1-17.png",
            "Project 1-18.png"
        ],
        book2: [
            "Project 1-21.png",
            "Project 1-22.png",
            "Project 1-23.png",
            "Project 1-24.png",
            "Project 1-25.png",
            "Project 1-26.png",
            "Project 1-27.png",
            "Project 1-28.png",
            "Project 1-29.png",
            "Project 1-210.png",
            "Project 1-211.png",
            "Project 1-212.png",
            "Project 1-213.png",
            "Project 1-214.png",
            "Project 1-215.png",
            "Project 1-216.png"
        ],
        book3: [
            "Project 1-31.png",
            "Project 1-32.png",
            "Project 1-33.png",
            "Project 1-34.png",
            "Project 1-35.png",
            "Project 1-36.png",
            "Project 1-37.png",
            "Project 1-38.png",
            "Project 1-39.png",
            "Project 1-310.png",
            "Project 1-311.png",
            "Project 1-312.png",
            "Project 1-313.png",
            "Project 1-314.png",
            "Project 1-315.png",
            "Project 1-316.png"
        ]
    };

    function preloadBook(bookId) {
        if (preloadedBooks[bookId]) {
            return preloadedBooks[bookId];
        }

        preloadedBooks[bookId] = $.when.apply($, books[bookId].map(function (fileName) {
            var deferred = $.Deferred();
            var image = new Image();

            image.onload = function () {
                deferred.resolve();
            };

            image.onerror = function () {
                deferred.resolve();
            };

            image.src = "assets/" + fileName;
            return deferred.promise();
        }));

        return preloadedBooks[bookId];
    }

    function resizeFlipbook() {
        var width = Math.min(900, window.innerWidth - 48);
        var height = width / 2;

        if ($flipbook.data("turn")) {
            $flipbook.turn("size", width, height);
        }
    }

    function makePage(fileName, index, totalPages) {
        var label = index === 0 ? "Front cover" : index === totalPages - 1 ? "Back cover" : "Page " + (index + 1);
        var $page = $("<div>");
        var $image = $("<img>", {
            src: "assets/" + fileName,
            alt: label
        });

        if (index === 0 || index === totalPages - 1) {
            $page.addClass("cover-page");
        }

        return $page.append($image);
    }

    function buildBook(bookId) {
        var pages = books[bookId];

        if ($flipbook.data("turn")) {
            $flipbook.turn("destroy");
        }

        $flipbook.empty();

        pages.forEach(function (fileName, index) {
            $flipbook.append(makePage(fileName, index, pages.length));
        });

        $flipbook.turn({
            width: 900,
            height: 450,
            display: "double",
            gradients: true,
            acceleration: true
        });

        currentBook = bookId;
        resizeFlipbook();
    }

    $.each(books, function (bookId) {
        preloadBook(bookId);
    });

    preloadBook(currentBook).then(function () {
        buildBook(currentBook);
    });

    $(window).on("resize", resizeFlipbook);

    $(".book-switcher button").on("click", function () {
        var bookId = $(this).data("book");

        if (bookId === currentBook) {
            return;
        }

        $(".book-switcher button").removeClass("is-active");
        $(this).addClass("is-active");

        preloadBook(bookId).then(function () {
            if (bookId === $(".book-switcher button.is-active").data("book")) {
                buildBook(bookId);
            }
        });
    });

    $("#previous-page").on("click", function () {
        $flipbook.turn("previous");
    });

    $("#next-page").on("click", function () {
        $flipbook.turn("next");
    });
});
