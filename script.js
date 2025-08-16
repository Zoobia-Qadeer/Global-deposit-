// Owl Carousel initialization for .main-car
$(function () {
    var owl = $(".main-car .owl-carousel");
    owl.owlCarousel({
        items: 1,
        margin: 30,
        loop: true,
        nav: false,
        dots: false
    });
});

// Owl Carousel initialization for .main-new with responsive settings
$(document).ready(function () {
    $(".main-new .owl-carousel").owlCarousel({
        items: 5,
        margin: 10,
        loop: true,
        nav: true,
        navText: ['<', '>'],
        navContainer: '.custom-nav-container',
        responsive: {
            0: {
                items: 2,
                stagePadding: 0,
                center: true
            },
            550: {
                items: 2,
                stagePadding: 10,
                center: true
            },
            768: {
                items: 3,
                stagePadding: 0,
                center: true
            },
            992: {
                items: 4,
                stagePadding: 0,
                center: true
            },
            1200: {
                items: 5,
                stagePadding: 0,
                center: true
            }
        }
    });
});

// Toggle navbar class on button click
$(document).ready(function() {
    console.log("done");
    $('.navbar-toggler').click(function() {
        $('.container-fluid').toggleClass('toggled');
        $('.navbar-toggler-icon').toggleClass('close-icon');
    });
});
