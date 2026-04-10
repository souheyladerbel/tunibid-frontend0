(function (window) {
  'use strict';

  window.initElectroStorePage = function (root) {
    var $ = window.jQuery;
    var noUiSlider = window.noUiSlider;
    if (!$) {
      return;
    }

    var $ctx = root ? $(root) : $(document);

    $ctx.find('.menu-toggle > a')
      .off('click.electroStore')
      .on('click.electroStore', function (e) {
        e.preventDefault();
        $ctx.find('#responsive-nav').toggleClass('active');
      });

    $ctx.find('.cart-dropdown')
      .off('click.electroStore')
      .on('click.electroStore', function (e) {
        e.stopPropagation();
      });

    var priceSliderEl = $ctx.find('#price-slider')[0];
    var priceInputMax = $ctx.find('#price-max')[0];
    var priceInputMin = $ctx.find('#price-min')[0];

    function updatePriceSlider(elem, value) {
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

      down.off('click.electroStore').on('click.electroStore', function () {
        var value = parseInt($input.val(), 10) - 1;
        value = isNaN(value) || value < 1 ? 1 : value;
        $input.val(value);
        $input.trigger('change');
        updatePriceSlider($this[0], value);
      });

      up.off('click.electroStore').on('click.electroStore', function () {
        var value = (parseInt($input.val(), 10) || 0) + 1;
        $input.val(value);
        $input.trigger('change');
        updatePriceSlider($this[0], value);
      });
    });

    if (priceInputMax) {
      $(priceInputMax)
        .off('change.electroStore')
        .on('change.electroStore', function () {
          updatePriceSlider($(this).parent()[0], this.value);
        });
    }
    if (priceInputMin) {
      $(priceInputMin)
        .off('change.electroStore')
        .on('change.electroStore', function () {
          updatePriceSlider($(this).parent()[0], this.value);
        });
    }

    if (priceSliderEl && typeof noUiSlider !== 'undefined') {
      if (priceSliderEl.noUiSlider) {
        priceSliderEl.noUiSlider.destroy();
      }
      noUiSlider.create(priceSliderEl, {
        start: [1, 999],
        connect: true,
        step: 1,
        range: {
          min: 1,
          max: 999,
        },
      });

      priceSliderEl.noUiSlider.on('update', function (values, handle) {
        var value = values[handle];
        if (handle) {
          if (priceInputMax) {
            priceInputMax.value = Math.round(Number(value));
          }
        } else if (priceInputMin) {
          priceInputMin.value = Math.round(Number(value));
        }
      });
    }
  };

  window.destroyElectroStorePage = function (root) {
    var $ = window.jQuery;
    if (!$) {
      return;
    }
    var $ctx = root ? $(root) : $(document);
    var priceSliderEl = $ctx.find('#price-slider')[0];
    if (priceSliderEl && priceSliderEl.noUiSlider) {
      priceSliderEl.noUiSlider.destroy();
    }
    $ctx.find('.menu-toggle > a').off('click.electroStore');
    $ctx.find('.cart-dropdown').off('click.electroStore');
    $ctx.find('.input-number .qty-up, .input-number .qty-down').off('click.electroStore');
    $ctx.find('#price-min, #price-max').off('change.electroStore');
  };
})(window);
