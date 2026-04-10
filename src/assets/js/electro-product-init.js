(function (window) {
  'use strict';

  /**
   * Product gallery: same behaviour as js/main.js, but tuned for Angular.
   * Use document-wide $('#product-id') like main.js — asNavFor resolves globally.
   * Thumbs slider must exist before main when linking; then setPosition after layout.
   */
  window.initElectroProductPage = function (root) {
    var $ = window.jQuery;
    if (!$ || typeof $.fn.slick !== 'function') {
      return;
    }

    var $ctx = root ? $(root) : $(document);

    $ctx.find('.menu-toggle > a')
      .off('click.electroProduct')
      .on('click.electroProduct', function (e) {
        e.preventDefault();
        $ctx.find('#responsive-nav').toggleClass('active');
      });

    $ctx.find('.cart-dropdown')
      .off('click.electroProduct')
      .on('click.electroProduct', function (e) {
        e.stopPropagation();
      });

    var $main = $('#product-main-img');
    var $thumbs = $('#product-imgs');

    if ($main.length && $thumbs.length) {
      if ($thumbs.hasClass('slick-initialized')) {
        $thumbs.slick('unslick');
      }
      if ($main.hasClass('slick-initialized')) {
        $main.slick('unslick');
      }

      $thumbs.slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: true,
        centerMode: true,
        focusOnSelect: true,
        centerPadding: 0,
        vertical: true,
        asNavFor: '#product-main-img',
        responsive: [
          {
            breakpoint: 991,
            settings: {
              vertical: false,
              arrows: false,
              dots: true,
            },
          },
        ],
      });

      $main.slick({
        infinite: true,
        speed: 300,
        dots: false,
        arrows: true,
        fade: true,
        asNavFor: '#product-imgs',
      });

      window.setTimeout(function () {
        if (!document.getElementById('product-main-img')) {
          return;
        }
        if ($main.hasClass('slick-initialized')) {
          $main.slick('setPosition');
        }
        if ($thumbs.hasClass('slick-initialized')) {
          $thumbs.slick('setPosition');
        }
        if (document.getElementById('product-main-img')) {
          $('#product-main-img .product-preview').zoom();
        }
      }, 200);
    }

    function updatePriceSlider(elem, value) {
      var priceSliderEl = $ctx.find('#price-slider')[0];
      if (!priceSliderEl || !priceSliderEl.noUiSlider) {
        return;
      }
      var $elem = $(elem);
      if ($elem.hasClass('price-min')) {
        priceSliderEl.noUiSlider.set([Number(value), null]);
      } else if ($elem.hasClass('price-max')) {
        priceSliderEl.noUiSlider.set([null, Number(value)]);
      }
    }

    $ctx.find('.input-number').each(function () {
      var $this = $(this);
      var $input = $this.find('input[type="number"]');
      var up = $this.find('.qty-up');
      var down = $this.find('.qty-down');

      down.off('click.electroProduct').on('click.electroProduct', function () {
        var value = parseInt($input.val(), 10) - 1;
        value = isNaN(value) || value < 1 ? 1 : value;
        $input.val(value);
        $input.trigger('change');
        updatePriceSlider($this[0], value);
      });

      up.off('click.electroProduct').on('click.electroProduct', function () {
        var value = (parseInt($input.val(), 10) || 0) + 1;
        $input.val(value);
        $input.trigger('change');
        updatePriceSlider($this[0], value);
      });
    });
  };

  window.destroyElectroProductPage = function (root) {
    var $ = window.jQuery;
    if (!$) {
      return;
    }

    var $main = $('#product-main-img');
    var $thumbs = $('#product-imgs');

    $('#product-main-img .product-preview').trigger('zoom.destroy');

    if ($thumbs.hasClass('slick-initialized')) {
      $thumbs.slick('unslick');
    }
    if ($main.hasClass('slick-initialized')) {
      $main.slick('unslick');
    }

    var $ctx = root ? $(root) : $(document);
    $ctx.find('.menu-toggle > a').off('click.electroProduct');
    $ctx.find('.cart-dropdown').off('click.electroProduct');
    $ctx
      .find('.input-number .qty-up, .input-number .qty-down')
      .off('click.electroProduct');
  };
})(window);
