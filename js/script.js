$(window).on("load", function() {
    setTimeout(function() {
        $("#greeting").css({"opacity": "1", "transition": "0.5s", "pointer-events": "fill"});
        $("#introName").css({"opacity": "1", "transition": "2.5s", "pointer-events": "fill"});
        $("#introTextParagragh").css({"opacity": "1", "transition": "3.5s", "pointer-events": "fill"});
    }, 500);
});

$(document).on("scroll", function() {
    setTimeout(function() {
    $(".skills").css({"opacity": "1", "transition": "1s", "pointer-events": "fill"});
    },500);
});


$('.navcontent, #menuToggle')
    .on('mouseenter', function () {
        $(this).css('background-color', '#1c2257');
        $(this).find('a').css('color', '#ffffff');
    })
    .on('mouseleave', function () {
        $(this).css('background-color', '');
        $(this).find('a').css('color', '#1c2257');
    });

/* Toggle mobile navbar dropdown menu */
$('#menuToggle').on('click', function (e) {
    e.stopPropagation();
    $('#Navbar2').toggleClass('show-dropdown');
    const isOpen = $('#Navbar2').hasClass('show-dropdown');
    $(this).attr('aria-expanded', isOpen);
});

/* Close dropdown after selecting a link or tapping outside the navbar */
$('#Navbar2 a').on('click', function () {
    $('#Navbar2').removeClass('show-dropdown');
    $('#menuToggle').attr('aria-expanded', 'false');
});

$(document).on('click', function (e) {
    if (!$(e.target).closest('#Navbar').length) {
        $('#Navbar2').removeClass('show-dropdown');
        $('#menuToggle').attr('aria-expanded', 'false');
    }
});
