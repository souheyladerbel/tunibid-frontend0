(function (window) {
  'use strict';

  window.initElectroCheckoutPage = function (root) {
    var $ = window.jQuery;
    if (!$) {
      return;
    }

    var $ctx = root ? $(root) : $(document);

    $ctx.find('.menu-toggle > a')
      .off('click.electroCheckout')
      .on('click.electroCheckout', function (e) {
        e.preventDefault();
        $ctx.find('#responsive-nav').toggleClass('active');
      });

    $ctx.find('.cart-dropdown')
      .off('click.electroCheckout')
      .on('click.electroCheckout', function (e) {
        e.stopPropagation();
      });
  };

  window.destroyElectroCheckoutPage = function (root) {
    var $ = window.jQuery;
    if (!$) {
      return;
    }
    var $ctx = root ? $(root) : $(document);
    $ctx.find('.menu-toggle > a').off('click.electroCheckout');
    $ctx.find('.cart-dropdown').off('click.electroCheckout');
  };
})(window);
