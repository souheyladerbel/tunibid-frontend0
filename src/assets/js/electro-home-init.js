(function (window) {
  'use strict';

  window.initElectroHomePage = function () {
    var $ = window.jQuery;
    if (!$ || typeof $.fn.slick !== 'function') {
      return;
    }

    $('.menu-toggle > a')
      .off('click.electroHome')
      .on('click.electroHome', function (e) {
        e.preventDefault();
        $('#responsive-nav').toggleClass('active');
      });

    $('.cart-dropdown')
      .off('click.electroHome')
      .on('click.electroHome', function (e) {
        e.stopPropagation();
      });

    $('.products-slick').each(function () {
      var $this = $(this);
      if ($this.hasClass('slick-initialized')) {
        return;
      }
      var $nav = $this.attr('data-nav');
      $this.slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        // Infinite mode clones DOM nodes; Angular routerLink does not run on clones, so clicks break.
        infinite: false,
        draggable: false,
        speed: 300,
        dots: false,
        arrows: true,
        appendArrows: $nav ? $nav : false,
        responsive: [
          {
            breakpoint: 991,
            settings: {
              slidesToShow: 2,
              slidesToScroll: 1,
            },
          },
          {
            breakpoint: 480,
            settings: {
              slidesToShow: 1,
              slidesToScroll: 1,
            },
          },
        ],
      });
    });

    $('.products-widget-slick').each(function () {
      var $this = $(this);
      if ($this.hasClass('slick-initialized')) {
        return;
      }
      var $nav = $this.attr('data-nav');
      $this.slick({
        infinite: false,
        draggable: false,
        autoplay: true,
        speed: 300,
        dots: false,
        arrows: true,
        appendArrows: $nav ? $nav : false,
      });
    });
  };
})(window);
