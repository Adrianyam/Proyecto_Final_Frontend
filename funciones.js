// ocultar menu
        $("#iconomenu").click(function(event) {
            event.preventDefault();
            $("#menu").slideToggle();
        })


// modal
    var modal = document.getElementById("modal");
    var btn = document.getElementById("btn");
    var cerrar = document.getElementById("cerrar");

    btn.onclick = function (event) {
      event.preventDefault();
      modal.style.display = "block"
    };
    cerrar.onclick = function (event) {
      event.preventDefault();
      modal.style.display = "none"
    }
    
window.onclick = function(event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

// // acordeon 
// $("section article").hide(); /*mantiene sin a   brir el section*/

$(".contdiv").click(function () {
  var t = $(this);
  var tp = t.next();
  tp.slideToggle();
});

// fancy
Fancybox.bind('[data-fancybox="gallery"]', {});

// script libreriras para animaciones WOW.js
new WOW().init();

//slide
$(function () {
      $("#slider4").responsiveSlides({
        auto: false,
        pager: false,
        nav: true,
        prevText: "<i class='fa-solid fa-angle-left'></i>",
        nextText: "<i class='fa-solid fa-chevron-right'></i>",
        speed: 500,
        namespace: "callbacks"
      });
    });