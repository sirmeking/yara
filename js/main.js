/**
 * selectImages
 * preloader
 * Scroll process
 * Button Quantity
 * Delete file
 * Go Top
 * color swatch product
 * change value
 * footer accordion
 * close announcement bar
 * sidebar mobile
 * tabs
 * flatAccordion
 * button wishlist
 * button loading
 * variant picker
 * switch layout
 * item checkbox
 * infinite scroll
 * stagger wrap
 * filter
 * modal second
 * header sticky
 * header change background
 * img group
 * contact form
 * subscribe mailchimp
 * auto popup
 * RTL

 */


(function ($) {
  "use strict";

  var isMobile = {
    Android: function () {
      return navigator.userAgent.match(/Android/i);
    },
    BlackBerry: function () {
      return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS: function () {
      return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera: function () {
      return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows: function () {
      return navigator.userAgent.match(/IEMobile/i);
    },
    any: function () {
      return (
        isMobile.Android() ||
        isMobile.BlackBerry() ||
        isMobile.iOS() ||
        isMobile.Opera() ||
        isMobile.Windows()
      );
    },
  };

  var formatNairaPrice = function (amount) {
    var numericAmount = Number(amount);
    if (isNaN(numericAmount)) {
      numericAmount = 0;
    }
    return "₦" + Math.round(numericAmount).toLocaleString("en-US");
  };

  var parseNairaPrice = function (value) {
    var cleaned = String(value || "").replace(/[^\d.]/g, "");
    var parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  };

  /* selectImages
  -------------------------------------------------------------------------------------*/
  var selectImages = function () {
    if ($(".image-select").length > 0) {
      const selectIMG = $(".image-select");
      selectIMG.find("option").each((idx, elem) => {
        const selectOption = $(elem);
        const imgURL = selectOption.attr("data-thumbnail");
        if (imgURL) {
          selectOption.attr(
            "data-content",
            "<img src='%i'/> %s"
              .replace(/%i/, imgURL)
              .replace(/%s/, selectOption.text())
          );
        }
      });
      selectIMG.selectpicker();
    }
  };

  /* preloader
  -------------------------------------------------------------------------------------*/
  const preloader = function () {
    if ($("body").hasClass("preload-wrapper")) {
      setTimeout(function () {
        $(".preload").fadeOut("slow", function () {
          $(this).remove();
        });
      }, 100);
    }
    
  };

  /* Scroll process
  -------------------------------------------------------------------------------------*/
  var scrollProgress = function () {
    $(".scroll-snap").on("scroll", function () {
      var val = $(this).scrollLeft();
      $(".value-process").css("width", `max(30%,${val}%)`);
    });
  };

  /* Button Quantity
  -------------------------------------------------------------------------------------*/
  var btnQuantity = function () {
    $(".minus-btn").on("click", function (e) {
      e.preventDefault();
      var $this = $(this);
      var $input = $this.closest("div").find("input");
      var value = parseInt($input.val());

      if (value > 1) {
        value = value - 1;
      }
      $input.val(value);
    });

    $(".plus-btn").on("click", function (e) {
      e.preventDefault();
      var $this = $(this);
      var $input = $this.closest("div").find("input");
      var value = parseInt($input.val());

      if (value > -1) {
        value = value + 1;
      }
      $input.val(value);
    });
  };

  /* Delete file 
  -------------------------------------------------------------------------------------*/
  var deleteFile = function (e) {
    $(".remove").on("click", function (e) {
      e.preventDefault();
      var $this = $(this);
      $this.closest(".file-delete").remove();
    });

    $('.tf-compapre-button-clear-all').on("click", function (e) {
      $(".tf-compare-item").remove();
    });
    $(".tf-compare-item .icon").on("click", function (e) {
      var $this = $(this);
      $this.closest(".tf-compare-item").remove();
    });
    $(".tf-mini-cart-remove").on("click", function (e) {
      console.log('hhh')
      $(this).closest(".tf-mini-cart-item").remove();
    });

  };

  /* Go Top
  -------------------------------------------------------------------------------------*/
  var goTop = function () {
    var $goTop = $("#goTop");
    var $borderProgress = $(".border-progress");

    $(window).on("scroll", function () {
      var scrollTop = $(window).scrollTop();
      var docHeight = $(document).height() - $(window).height();
      var scrollPercent = (scrollTop / docHeight) * 100;
      var progressAngle = (scrollPercent / 100) * 360;

      $borderProgress.css("--progress-angle", progressAngle + "deg");

      if (scrollTop > 100) {
        $goTop.addClass("show");
      } else {
        $goTop.removeClass("show");
      }
    });

    $goTop.on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 0);
    });
  };

  /* color swatch product
  -------------------------------------------------------------------------*/
  var swatchColor = function () {
    if ($(".card-product").length > 0) {
      $(".color-swatch").on("click, mouseover", function () {
        var swatchColor = $(this).find("img").attr("src");
        var imgProduct = $(this).closest(".card-product").find(".img-product");
        imgProduct.attr("src", swatchColor);
        $(this)
          .closest(".card-product")
          .find(".color-swatch.active")
          .removeClass("active");

        $(this).addClass("active");
      });
    }
  };

  /* Yara collection: black-only swatches
  -------------------------------------------------------------------------*/
  var enforceBlackOnlyCollectionColors = function () {
    if (!$(".yara-collection-section").length) return;

    $(".yara-collection-section .list-color-product").each(function () {
      var $swatches = $(this).find(".list-color-item");
      var $blackSwatch = $swatches
        .filter(function () {
          return (
            $.trim($(this).find(".tooltip").first().text()).toLowerCase() ===
            "black"
          );
        })
        .first();

      $swatches.removeClass("non-black-swatch");

      if ($blackSwatch.length) {
        $swatches.not($blackSwatch).addClass("non-black-swatch").removeClass("active");
        $blackSwatch.addClass("active");

        var blackImageSrc =
          $blackSwatch.find("img").attr("data-src") ||
          $blackSwatch.find("img").attr("src");
        if (blackImageSrc) {
          var $cardProductImage = $(this)
            .closest(".card-product")
            .find(".img-product")
            .first();
          $cardProductImage.attr("src", blackImageSrc);
          $cardProductImage.attr("data-src", blackImageSrc);
        }
      } else {
        $swatches.addClass("non-black-swatch");
      }
    });

    $(".popup-quickview .variant-picker-item").each(function () {
      var $labels = $(this).find("label[data-value]");
      var $blackLabel = $labels
        .filter(function () {
          return String($(this).data("value")).toLowerCase() === "black";
        })
        .first();

      if (!$blackLabel.length) return;

      $labels.not($blackLabel).each(function () {
        var $label = $(this);
        var inputId = $label.attr("for");

        $label.addClass("non-black-option");
        if (inputId) {
          $("#" + inputId).prop("checked", false).prop("disabled", true).addClass("non-black-option");
        }
      });

      var blackInputId = $blackLabel.attr("for");
      if (blackInputId) {
        $("#" + blackInputId).prop("checked", true).prop("disabled", false);
      }
    });
  };

  /* Hide size options globally
  -------------------------------------------------------------------------*/
  var hideSizeOptionsGlobal = function () {
    $(".size-list, .find-size, .btn-choose-size, .popup-findsize, .tf-attr-pa-size").addClass(
      "size-option-hidden"
    );

    $(".tf-product-info-variant-picker .variant-picker-item").each(function () {
      var $variantItem = $(this);
      var hasSizeInputs = $variantItem.find('.variant-picker-values input[name*="size"]').length > 0;
      var labelText = $.trim($variantItem.find(".variant-picker-label").first().text()).toLowerCase();

      if (hasSizeInputs || labelText.indexOf("size") !== -1) {
        $variantItem.addClass("size-option-hidden");
      }
    });

    $(".widget-facet").each(function () {
      var $facet = $(this);
      var isSizeFacet =
        $facet.find('.facet-title[aria-controls="size"]').length > 0 ||
        $facet.find("#size, .tf-check-size").length > 0;

      if (isSizeFacet) {
        $facet.addClass("size-option-hidden");
      }
    });
  };

  /* change value
  ------------------------------------------------------------------------------------- */
  var changeValue = function () {
    if ($(".tf-dropdown-sort").length > 0) {
      $(".select-item").click(function (event) {
        $(this)
          .closest(".tf-dropdown-sort")
          .find(".text-sort-value")
          .text($(this).find(".text-value-item").text());

        $(this)
          .closest(".dropdown-menu")
          .find(".select-item.active")
          .removeClass("active");

        $(this).addClass("active");
      });
    }
  };

  /* footer accordion
  -------------------------------------------------------------------------*/
  var footer = function () {
    var args = { duration: 250 };
    $(".footer-heading-moblie").on("click", function () {
      $(this).parent(".footer-col-block").toggleClass("open");
      if (!$(this).parent(".footer-col-block").is(".open")) {
        $(this).next().slideUp(args);
      } else {
        $(this).next().slideDown(args);
      }
    });
  };

  /* close announcement bar
  -------------------------------------------------------------------------*/
  var closeAnnouncement = function () {
    $(".close-announcement-bar").on("click", function (e) {
      e.preventDefault();
      var $this = $(this);
      var $height = $(".announcement-bar").height() + "px";
      $this.closest(".announcement-bar").css("margin-top", `-${$height}`);

      $(".announcement-bar").fadeOut("slow", function () {
        $this.closest(".announcement-bar").remove();
      });
    });
  };

  /* sidebar mobile
  -------------------------------------------------------------------------*/
  var sidebarMobile = function () {
    if ($(".wrap-sidebar-mobile,.wrap-sidebar-account").length > 0) {
      var sidebar = $(".wrap-sidebar-mobile,.wrap-sidebar-account").html();
      $(".sidebar-mobile-append").append(sidebar);
      // $(".wrap-sidebar-mobile").remove();
    }
  };

  /* tabs
  -------------------------------------------------------------------------*/
  var tabs = function () {
    $(".widget-tabs").each(function () {
      $(this)
        .find(".widget-menu-tab")
        .children(".item-title")
        .on("click", function () {
          var liActive = $(this).index();
          var contentActive = $(this)
            .siblings()
            .removeClass("active")
            .parents(".widget-tabs")
            .find(".widget-content-tab")
            .children()
            .eq(liActive);
          contentActive.addClass("active").fadeIn("slow");
          contentActive.siblings().removeClass("active");
          $(this)
            .addClass("active")
            .parents(".widget-tabs")
            .find(".widget-content-tab")
            .children()
            .eq(liActive);
        });
    });
  };

  /* flatAccordion
  -------------------------------------------------------------------------*/
  var flatAccordion = function (class1, class2) {
    var args = { duration: 200 };

    $(class2 + " .toggle-title.active")
      .siblings(".toggle-content")
      .show();
    $(class1 + " .toggle-title").on("click", function () {
      $(class1 + " " + class2).removeClass("active");
      $(this).closest(class2).toggleClass("active");

      if (!$(this).is(".active")) {
        $(this).toggleClass("active");
        $(this).next().slideToggle(args);
      } else {
        $(class1 + " " + class2).removeClass("active");
        $(this).toggleClass("active");
        $(this).next().slideToggle(args);
      }
    });
  };

  /* button wishlist
  -------------------------------------------------------------------------*/
  var btnWishlist = function () {
    if ($(".btn-icon-action").length) {
      $(".btn-icon-action").on("click", function (e) {
        $(this).toggleClass("active");
      });
    }
  };

  /* button loading
  -------------------------------------------------------------------------*/
  var btnLoading = function () {
    if ($(".tf-btn-loading").length) {
      $(".tf-btn-loading").on("click", function (e) {
        $(this).addClass("loading");
        var $this = $(this);
        setTimeout(function () {
          $this.removeClass("loading");
        }, 600);
      });
    }
  };

  /* variant picker
  -------------------------------------------------------------------------*/
  var variantPicker = function () {
    if ($(".variant-picker-item").length) {
      $(".variant-picker-item label").on("click", function (e) {
        $(this)
          .closest(".variant-picker-item")
          .find(".variant-picker-label-value")
          .text($(this).data("value"));
      });
    }
    if ($(".variant-picker-item").length) {
      $(".select-size").on("click", function (e) {
        $(this)
          .closest(".variant-picker-item")
          .find(".variant-picker-label-value")
          .text($(this).data("value"));
      });
    }
  };



  /* item checkbox
  -------------------------------------------------------------------------*/
  var itemCheckbox = function () {
    if ($(".item-has-checkox").length) {
      $(".item-has-checkox input:checkbox").on("click", function (e) {
        $(this).closest(".item-has-checkox").toggleClass("check");
      });
    }
  };

  /* Check Active 
  -------------------------------------------------------------------------*/
  var checkClick = function () {
    $(".flat-check-list").on("click", ".check-item", function () {
        $(this)
            .closest(".flat-check-list")
            .find(".check-item")
            .removeClass("active");
        $(this).addClass("active");
    });
};

  /* infinite scroll
  -------------------------------------------------------------------------*/
  var infiniteScroll = function () {

    var display = $(".loadmore-item").data("display") || 8; 
    var count = $(".loadmore-item").data("count") || 4; 
    
    $(".fl-item").slice(0, display).show();
    $(".fl-item2").slice(0, display).show();
    $(".fl-item3").slice(0, display).show();

    if ($(".scroll-loadmore").length > 0) {
      $(window).scroll(function () {
        if (
          $(window).scrollTop() >=
          $(document).height() - $(window).height()
        ) {
          setTimeout(() => {
            $(".fl-item:hidden").slice(0, count).show();
            if ($(".fl-item:hidden").length == 0) {
              $(".view-more-button").hide();
            }
          }, 0);
        }
      });
    }
    if ($(".loadmore-item").length > 0) {
      $(".btn-loadmore").on("click", function () {
        setTimeout(() => {
          $(".fl-item:hidden").slice(0, count).show();
          if ($(".fl-item:hidden").length == 0) {
            $(".view-more-button").hide();
          }
        }, 600);
      });
    }
    if ($(".loadmore-item2").length > 0) {
      $(".btn-loadmore2").on("click", function () {
        setTimeout(() => {
          $(".fl-item2:hidden").slice(0, count).show();
          if ($(".fl-item2:hidden").length == 0) {
            $(".view-more-button2").hide();
          }
        }, 600);
      });
    }
    if ($(".loadmore-item3").length > 0) {
      $(".btn-loadmore3").on("click", function () {
        setTimeout(() => {
          $(".fl-item3:hidden").slice(0, count).show();
          if ($(".fl-item3:hidden").length == 0) {
            $(".view-more-button3").hide();
          }
        }, 600);
      });
    }



  };
  /* stagger wrap
  -------------------------------------------------------------------------*/
  var staggerWrap = function () {
    if ($(".stagger-wrap").length) {
      var count = $(".stagger-item").length;
      // $(".stagger-item").addClass("stagger-finished");
      for (var i = 1, time = 0.2; i <= count; i++) {
        $(".stagger-item:nth-child(" + i + ")")
          .css("transition-delay", time * i + "s")
          .addClass("stagger-finished");
      }
    }
  };

  /* filter
  -------------------------------------------------------------------------*/
  var filterTab = function () {
    var $btnFilter = $('.tf-btns-filter').click(function() {
      if (this.id == 'all') {
        $('#parent > div').show();
      } else {
        var $el = $('.' + this.id).show();
        $('#parent > div').not($el).hide();
      }
      $btnFilter.removeClass('is--active');
      $(this).addClass('is--active');
    })
  };

  /* modal second
  -------------------------------------------------------------------------*/
  var clickModalSecond = function () {
    var yaraCatalog = [
      {
        id: "kinky-straight",
        name: "Kinky Straight",
        price: 25000,
        badge: "Best seller",
        description:
          "A luxury kinky-straight wig with a soft, natural finish, lightweight feel, and effortless all-day confidence.",
        detailDescription:
          "A luxury kinky-straight wig with a soft, natural finish, lightweight feel, and effortless all-day confidence.",
        features: [
          "Realistic kinky-straight texture",
          "Natural hairline finish",
          "Lightweight and breathable construction",
          "Full-bodied volume with a soft touch",
          "Color: Classic Black",
        ],
        materialsAndCare: [
          "Content: 100% Premium Quality Hair",
          "Care:",
          "Gently wash with sulfate-free shampoo",
          "Use lightweight conditioner",
          "Air dry for best results",
          "Avoid excessive heat styling",
          "Store properly to maintain texture",
        ],
        careHighlights: [
          "Gently wash with sulfate-free shampoo",
          "Use lightweight conditioner",
          "Air dry for best results",
          "Avoid excessive heat styling",
          "Store properly to maintain texture",
        ],
        careIcons: [
          "icon-machine",
          "icon-materials",
          "icon-tumble-dry",
          "icon-iron",
          "icon-lock",
        ],
        image: "images/products/sw-black1.jpg",
        hoverImage: "images/products/sw-black2.jpg",
        colorName: "Black",
      },
      {
        id: "deep-wave",
        name: "Deep Wave",
        price: 30000,
        badge: "Best seller",
        description:
          "A bold deep-wave wig with defined texture, rich volume, and statement-making confidence.",
        detailDescription:
          "A bold deep-wave wig with defined texture, rich volume, and statement-making confidence.",
        features: [
          "Deep, defined wave pattern",
          "Luxurious fullness",
          "Natural-looking hairline",
          "Lightweight and comfortable",
          "Color: Classic Black",
        ],
        materialsAndCare: [
          "Content: 100% Premium Quality Hair",
          "Care:",
          "Detangle carefully from ends upward",
          "Wash with moisturizing shampoo",
          "Apply leave-in conditioner for definition",
          "Air dry to maintain wave pattern",
          "Avoid over-brushing",
        ],
        careHighlights: [
          "Detangle carefully from ends upward",
          "Wash with moisturizing shampoo",
          "Apply leave-in conditioner for definition",
          "Air dry to maintain wave pattern",
          "Avoid over-brushing",
        ],
        careIcons: [
          "icon-design",
          "icon-machine",
          "icon-materials",
          "icon-tumble-dry",
          "icon-tick",
        ],
        image: "images/products/sw-black3.jpg",
        hoverImage: "images/products/sw-black4.jpg",
        colorName: "Black",
      },
      {
        id: "natural-straight",
        name: "Natural Straight",
        price: 26000,
        badge: "New",
        description:
          "A sleek natural-straight wig crafted for polished simplicity and effortless sophistication.",
        detailDescription:
          "A sleek natural-straight wig crafted for polished simplicity and effortless sophistication.",
        features: [
          "Smooth, straight texture",
          "Silky movement with natural flow",
          "Lightweight, breathable cap",
          "Designed for everyday elegance",
          "Color: Classic Black",
        ],
        materialsAndCare: [
          "Content: 100% Premium Quality Hair",
          "Care:",
          "Wash with gentle shampoo",
          "Condition lightly to maintain softness",
          "Blow dry on low heat if needed",
          "Use heat protectant before styling",
          "Store flat or on a wig stand",
        ],
        careHighlights: [
          "Wash with gentle shampoo",
          "Condition lightly to maintain softness",
          "Blow dry on low heat if needed",
          "Use heat protectant before styling",
          "Store flat or on a wig stand",
        ],
        careIcons: [
          "icon-machine",
          "icon-materials",
          "icon-tumble-dry",
          "icon-iron",
          "icon-lock",
        ],
        image: "images/products/sw-pink1.jpg",
        hoverImage: "images/products/sw-pink2.jpg",
        colorName: "Black",
      },
      {
        id: "loose-curls",
        name: "Loose Curls",
        price: 26500,
        badge: "Best seller",
        description:
          "A refined loose-curl wig designed for soft movement, natural bounce, and timeless elegance.",
        detailDescription:
          "A refined loose-curl wig designed for soft movement, natural bounce, and timeless elegance.",
        features: [
          "Soft, flowing curl pattern",
          "Natural shine and realistic finish",
          "Comfortable, secure fit",
          "Lightweight for everyday wear",
          "Color: Classic Black",
        ],
        materialsAndCare: [
          "Content: 100% Premium Quality Hair",
          "Care:",
          "Detangle gently with a wide-tooth comb",
          "Wash with mild shampoo",
          "Apply curl-friendly conditioner",
          "Air dry to preserve curl definition",
          "Use heat minimally",
        ],
        careHighlights: [
          "Detangle gently with a wide-tooth comb",
          "Wash with mild shampoo",
          "Apply curl-friendly conditioner",
          "Air dry to preserve curl definition",
          "Use heat minimally",
        ],
        careIcons: [
          "icon-design",
          "icon-machine",
          "icon-materials",
          "icon-tumble-dry",
          "icon-iron",
        ],
        image: "images/products/sw-black5.jpg",
        hoverImage: "images/products/sw-black6.jpg",
        colorName: "Black",
      },
    ];

    var formatPrice = function (price) {
      return formatNairaPrice(price);
    };

    var instagramContactUrl = "https://www.instagram.com/yarahair.ng/";

    var setInstagramBuyNowCta = function ($button) {
      if (!$button || !$button.length) return;

      $button
        .attr("href", instagramContactUrl)
        .attr("target", "_blank")
        .attr("rel", "noopener noreferrer")
        .attr("data-instagram-cta", "true")
        .removeAttr("data-product-url");
    };

    var applyInstagramBuyNowCtas = function ($scope) {
      var $root = $scope && $scope.length ? $scope : $(document);

      $root.find(".btn-add-to-cart").each(function () {
        var $button = $(this);
        var buttonText = $.trim($button.text()).replace(/\s+/g, " ").toLowerCase();
        if (buttonText.indexOf("buy now") !== -1) {
          setInstagramBuyNowCta($button);
        }
      });
    };

    var productDetailPages = {
      "deep-wave": "product-deep-wave.html",
      "natural-straight": "product-natural-straight.html",
      "loose-curls": "product-loose-curls.html",
      "kinky-straight": "product-kinky-straight.html",
    };

    var buildProductUrl = function (productId) {
      return productDetailPages[productId] || "product-detail.html";
    };

    var getCatalogProduct = function (indexOrId) {
      if (typeof indexOrId === "string") {
        var byId = yaraCatalog.find(function (item) {
          return item.id === indexOrId;
        });
        return byId || null;
      }
      return yaraCatalog[indexOrId % yaraCatalog.length] || null;
    };

    var syncSingleColorSwatch = function ($scope, imageSrc, colorName) {
      var $swatches = $scope.find(".list-color-product .list-color-item");
      if (!$swatches.length) return;

      $swatches.each(function (idx) {
        var $swatch = $(this);
        var $img = $swatch.find("img").first();
        if (idx === 0) {
          $swatch.show().addClass("active");
          $swatch.find(".tooltip").first().text(colorName);
          $swatch
            .find(".swatch-value")
            .first()
            .attr("class", "swatch-value bg_dark");
          if ($img.length) {
            $img.attr("src", imageSrc).attr("data-src", imageSrc);
          }
        } else {
          $swatch.hide().removeClass("active");
        }
      });
    };

    var hydrateCollectionCard = function ($card, product) {
      if (!$card.length || !product) return;

      var productUrl = buildProductUrl(product.id);
      var $titleLink = $card.find(".card-product-info .title").first();
      var $price = $card.find(".card-product-info .price").first();
      var $imgLink = $card.find(".product-img").first();
      var $imgDefault = $card.find(".img-product").first();
      var $imgHover = $card.find(".img-hover").first();
      var $quickViewTrigger = $card.find(".quickview").first();

      $card.attr("data-product-id", product.id);
      $titleLink.text(product.name).attr("href", productUrl);
      $price.text(formatPrice(product.price));
      $imgLink.attr("href", productUrl);

      $imgDefault
        .attr("src", product.image)
        .attr("data-src", product.image)
        .attr("alt", product.name);
      $imgHover
        .attr("src", product.hoverImage || product.image)
        .attr("data-src", product.hoverImage || product.image)
        .attr("alt", product.name + " alternate view");

      if ($quickViewTrigger.length) {
        $quickViewTrigger.attr("data-product-id", product.id);
      }

      // Keep Yara card pricing single-source and free of legacy sale artifacts.
      $card.find(".on-sale-wrap, .badges-on-sale, .compare-at-price, .old-price").remove();

      syncSingleColorSwatch($card, product.image, product.colorName);
    };

    var hydrateCardSet = function ($cards) {
      $cards.each(function (index) {
        hydrateCollectionCard($(this), getCatalogProduct(index));
      });
    };

    var hydrateYaraCollectionSections = function () {
      $(".yara-collection-section").each(function () {
        hydrateCardSet($(this).find(".card-product"));
      });

      var $shopYaraCards = $('.card-product[data-brand="Yara Hair"]').not(
        ".yara-collection-section .card-product"
      );
      if ($shopYaraCards.length) {
        hydrateCardSet($shopYaraCards);
      }
    };

    var syncVariantColorToBlack = function ($scope, colorName) {
      var $colorPicker = $scope
        .find(".tf-product-info-variant-picker .variant-picker-item")
        .first();
      if (!$colorPicker.length) return;

      $colorPicker
        .find(".variant-picker-label .variant-picker-label-value")
        .first()
        .text(colorName);

      $colorPicker.find("label[for]").each(function (idx) {
        var $label = $(this);
        var inputId = $label.attr("for");
        var $input = inputId ? $scope.find("#" + inputId) : $();

        if (idx === 0) {
          $label.show().attr("data-value", colorName).attr("data-color", "black");
          $label.find(".tooltip").first().text(colorName);
          $label
            .find(".btn-checkbox")
            .first()
            .attr("class", "btn-checkbox bg-color-black");
          if ($input.length) {
            $input.prop("checked", true).prop("disabled", false).show();
          }
        } else {
          $label.hide();
          if ($input.length) {
            $input.prop("checked", false).prop("disabled", true).hide();
          }
        }
      });
    };

    var populateQuickViewModal = function ($modal, product) {
      if (!$modal.length || !product) return;

      var productUrl = buildProductUrl(product.id);
      var quickViewImages = [product.image, product.hoverImage || product.image];

      $modal.find(".tf-single-slide .swiper-slide img").each(function (idx) {
        var src = quickViewImages[idx % quickViewImages.length];
        $(this).attr("src", src).attr("data-src", src).attr("alt", product.name);
      });

      $modal
        .find(".tf-product-info-title .link")
        .first()
        .text(product.name)
        .attr("href", productUrl);
      $modal.find(".tf-product-info-price .price").first().text(formatPrice(product.price));
      $modal.find(".tf-product-info-buy-button .tf-qty-price").first().text(formatPrice(product.price));
      $modal.find(".tf-product-description p").first().text(product.description);
      $modal.find(".tf-product-info-badges .badges").first().text(product.badge);
      $modal.find("a.tf-btn.btn-line").first().attr("href", productUrl);
      setInstagramBuyNowCta(
        $modal.find(".tf-product-info-buy-button .btn-add-to-cart").first()
      );

      syncVariantColorToBlack($modal, product.colorName);
      $modal.attr("data-current-product-id", product.id);

      var quickViewSlider = $modal.find(".tf-single-slide")[0];
      if (quickViewSlider && quickViewSlider.swiper) {
        quickViewSlider.swiper.update();
        quickViewSlider.swiper.slideTo(0, 0, false);
      }
    };

    var populateQuickAddModal = function ($modal, product) {
      if (!$modal.length || !product) return;

      var productUrl = buildProductUrl(product.id);
      var $titleLink = $modal.find(".tf-product-info-title .link").first();
      if (!$titleLink.length) {
        $titleLink = $modal.find(".tf-product-info-item .content a").first();
      }
      $titleLink.text(product.name).attr("href", productUrl);
      $modal
        .find(".tf-product-info-item .image img")
        .first()
        .attr("src", product.image)
        .attr("data-src", product.image)
        .attr("alt", product.name);
      $modal.find(".tf-product-info-price .price").first().text(formatPrice(product.price));
      $modal.find(".tf-product-info-buy-button .tf-qty-price").first().text(formatPrice(product.price));
      $modal
        .find(".tf-product-info-buy-button .btn-add-to-cart")
        .first()
        .attr("href", productUrl)
        .attr("data-product-url", productUrl);
      applyInstagramBuyNowCtas($modal);
      syncVariantColorToBlack($modal, product.colorName);
      $modal.attr("data-current-product-id", product.id);
    };

    var syncProductDetailNameTargets = function (product) {
      if (!product) return;

      document.title = "Yara Hair | " + product.name;
      $(".js-product-name-main").first().text(product.name);
      $(".js-product-name-breadcrumb").first().text(product.name);
      $(".js-product-name-sticky").first().text(product.name);
      $(".js-product-name-search")
        .first()
        .text(product.name)
        .attr("href", buildProductUrl(product.id));
    };

    var syncProductDetailDescriptionTab = function (product) {
      if (!product) return;

      var $descriptionTab = $(".widget-content-tab .widget-content-inner").first();
      if (!$descriptionTab.length) return;

      var detailDescription = product.detailDescription || product.description;
      var features = product.features || [];
      var materialsAndCare = product.materialsAndCare || [];
      var careHighlights = product.careHighlights || [];
      var careIcons = product.careIcons || [];

      $descriptionTab.find("p.mb_30").first().text(detailDescription);

      var $featureList = $descriptionTab.find(".tf-product-des-demo .right ul").first();
      $featureList.empty();
      features.forEach(function (item) {
        $("<li></li>").text(item).appendTo($featureList);
      });

      var $materialsList = $descriptionTab.find(".tf-product-des-demo .right ul").eq(1);
      $materialsList.empty();
      materialsAndCare.forEach(function (item) {
        $("<li></li>").text(item).appendTo($materialsList);
      });

      $descriptionTab
        .find(".tf-product-des-demo .left .d-flex span")
        .each(function (idx) {
          if (careHighlights[idx]) {
            $(this).text(careHighlights[idx]);
          }
        });

      $descriptionTab
        .find(".tf-product-des-demo .left .d-flex .icon i")
        .each(function (idx) {
          $(this).attr("class", careIcons[idx] || "icon-tick");
        });
    };

    var syncProductDetailFromPath = function () {
      if (!$(".other-image-zoom").length) return;

      var detailPageProductIds = {
        "product-deep-wave.html": "deep-wave",
        "product-natural-straight.html": "natural-straight",
        "product-loose-curls.html": "loose-curls",
        "product-kinky-straight.html": "kinky-straight",
        "product-detail.html": "deep-wave",
      };

      var pathFile = window.location.pathname.split("/").pop();
      var productId = detailPageProductIds[pathFile];
      if (!productId) return;

      var product = getCatalogProduct(productId);
      if (!product) return;

      var productUrl = buildProductUrl(product.id);
      var $mainInfo = $(".other-image-zoom").first();
      var galleryImages = [product.image, product.hoverImage || product.image];

      syncProductDetailNameTargets(product);
      syncProductDetailDescriptionTab(product);

      $mainInfo.find(".tf-product-info-badges .badges").first().text(product.badge);
      $mainInfo
        .find(".js-product-price")
        .first()
        .attr("data-base-price", product.price)
        .text(formatPrice(product.price));
      $mainInfo.find(".total-price").first().text(formatPrice(product.price));
      $mainInfo.find(".tf-product-info-buy-button .tf-qty-price").first().text(formatPrice(product.price));
      $mainInfo.find(".tf-product-description p").first().text(product.description);
      $mainInfo.find(".color-btn, .size-btn").attr("data-price", product.price);

      $(".tf-attr-pa-color .tf-attr-value p").first().text(product.colorName);
      syncVariantColorToBlack($mainInfo, product.colorName);

      $(".tf-product-media-main")
        .first()
        .find(".swiper-slide")
        .each(function (idx) {
          var src = galleryImages[idx % galleryImages.length];
          var $slide = $(this);
          var $anchor = $slide.find("a.item").first();
          var $img = $slide.find("img").first();

          $slide.attr("data-color", "black");
          if ($anchor.length) {
            $anchor.attr("href", src);
          }
          $img
            .attr("src", src)
            .attr("data-src", src)
            .attr("data-zoom", src)
            .attr("alt", product.name);
        });

      $(".tf-product-media-thumbs")
        .first()
        .find(".swiper-slide")
        .each(function (idx) {
          var src = galleryImages[idx % galleryImages.length];
          var $slide = $(this);
          var $img = $slide.find("img").first();

          $slide.attr("data-color", "black");
          $img.attr("src", src).attr("data-src", src).attr("alt", product.name);
        });

      $(".tf-sticky-atc-img img")
        .first()
        .attr("src", product.image)
        .attr("data-src", product.image)
        .attr("alt", product.name);
      $(".tf-sticky-atc-title").first().text(product.name);
      $(".tf-sticky-atc-variant-price select")
        .first()
        .html(
          '<option selected="selected">' +
            product.colorName +
            " / S - " +
            formatPrice(product.price) +
            "</option>"
        );

      $(".tf-product-media-main").each(function () {
        if (this.swiper) this.swiper.update();
      });
      $(".tf-product-media-thumbs").each(function () {
        if (this.swiper) this.swiper.update();
      });

      if ($("#quick_view").length) {
        populateQuickViewModal($("#quick_view"), product);
      }

      if ($("#quick_add").length) {
        populateQuickAddModal($("#quick_add"), product);
      }

      if ($(".tf-search-hidden-inner .tf-loop-item").length) {
        var $searchFeaturedItem = $(".tf-search-hidden-inner .tf-loop-item").first();
        $searchFeaturedItem
          .find("a")
          .first()
          .attr("href", productUrl);
        $searchFeaturedItem.find(".js-product-search-price").first().text(formatPrice(product.price));
      }
    };

    hydrateYaraCollectionSections();
    syncProductDetailFromPath();
    applyInstagramBuyNowCtas($(document));

    $(".btn-choose-size").click(function () {
      $("#find_size").modal("show");
    });
    $(".btn-show-quickview").click(function () {
      $("#quick_view").modal("show");
    });

    $(document)
      .off("click.quickViewImages")
      .on(
        "click.quickViewImages",
        ".card-product[data-product-id] .quickview",
        function (e) {
          var $card = $(this).closest(".card-product");
          e.preventDefault();
          if (!$card.length || !$("#quick_view").length) return;

          var productId = $card.attr("data-product-id");
          var product = getCatalogProduct(productId);
          if (!product) return;

          populateQuickViewModal($("#quick_view"), product);
          $("#quick_view").modal("show");
        }
      );

    $(document)
      .off("click.quickAddProduct")
      .on(
        "click.quickAddProduct",
        ".card-product[data-product-id] .quick-add",
        function (e) {
          var $card = $(this).closest(".card-product");
          e.preventDefault();
          if (!$card.length || !$("#quick_add").length) return;

          var productId = $card.attr("data-product-id");
          var product = getCatalogProduct(productId);
          if (!product) return;

          populateQuickAddModal($("#quick_add"), product);
          $("#quick_add").modal("show");
        }
      );

    $(".btn-add-to-cart").click(function (e) {
      if ($(this).attr("data-instagram-cta") === "true") {
        e.preventDefault();
        window.open(instagramContactUrl, "_blank", "noopener,noreferrer");
        return;
      }

      var productUrl = $(this).attr("data-product-url");
      if (productUrl) {
        e.preventDefault();
        window.location.href = productUrl;
        return;
      }
      $("#shoppingCart").modal("show");
    });

    $(".btn-add-note").click(function () {
      $(".add-note").addClass("open");
    });
    $(".btn-add-gift").click(function () {
      $(".add-gift").addClass("open");
    });
    $(".btn-estimate-shipping").click(function () {
      $(".estimate-shipping").addClass("open");
    });
    $(".tf-mini-cart-tool-close ,.tf-mini-cart-tool-close .overplay").click(
      function () {
        $(".tf-mini-cart-tool-openable").removeClass("open");
      }
    );
  };



  /* header sticky
  -------------------------------------------------------------------------*/
  var headerSticky = function () {
    let lastScrollTop = 0;
    let delta = 5;
    let navbarHeight = $("header").outerHeight();
    let didScroll = false;

    $(window).scroll(function () {
      didScroll = true;
    });

    setInterval(function () {
      if (didScroll) {
        let st = $(window).scrollTop();
        navbarHeight = $("header").outerHeight();

        if (st > navbarHeight) {
          if (st > lastScrollTop + delta) {
            $("header").css("top", `-${navbarHeight}px`);
          } else if (st < lastScrollTop - delta) {
            $("header").css("top", "0");
            $("header").addClass("header-bg");
          }
        } else {
          $("header").css("top", "unset");
          $("header").removeClass("header-bg");
        }
        lastScrollTop = st;
        didScroll = false;
      }
    }, 250);
  };

  /* bottom sticky
  -------------------------------------------------------------------------*/
  var scrollBottomSticky = function(){
    $(window).on('scroll', function () {
      var scrollPosition = $(this).scrollTop(); 
      var myElement = $('.tf-sticky-btn-atc');

      if (scrollPosition >= 500) {
          myElement.addClass('show');
      } else {
          myElement.removeClass('show');
      }
  });
  }

   /* total cart
  -------------------------------------------------------------------------*/
  var totalPriceVariant = function () {

    var $basePriceElement = $(".js-product-price").first();
    if (!$basePriceElement.length) return;

    var basePrice =
      parseFloat($basePriceElement.data("base-price")) ||
      parseNairaPrice($basePriceElement.text());
    var quantityInput = $(".quantity-product");
    // quantityInput.on("keydown keypress input", function(event) {
    //   event.preventDefault();
    // });
    $(".color-btn, .size-btn").on("click", function () {
      var newPrice = parseFloat($(this).data("price")) || basePrice;
      quantityInput.val(1);
      $basePriceElement.text(formatNairaPrice(newPrice));
      var totalPrice = newPrice;
      $(".total-price").text(formatNairaPrice(totalPrice));
    });

    $(".btn-increase").on("click", function () {
      var currentQuantity = parseInt(quantityInput.val());
      quantityInput.val(currentQuantity + 1);
      updateTotalPrice();
    });

    $(".btn-decrease").on("click", function () {
      var currentQuantity = parseInt(quantityInput.val());
      if (currentQuantity > 1) {
        quantityInput.val(currentQuantity - 1);
        updateTotalPrice();
      }
    });

    function updateTotalPrice() {
      var currentPrice = parseNairaPrice($basePriceElement.text());
      var quantity = parseInt(quantityInput.val());
      var totalPrice = currentPrice * quantity;
      $(".total-price").text(formatNairaPrice(totalPrice));
    }

  };

  /* scroll grid product
  ------------------------------------------------------------------------------------- */
  var scrollGridProduct = function(){

    var headerHeight = $("#header").outerHeight(); 
    var activeColorBtn = null; 
    $(".btn-grid-color").on("click", function () {
        var color = $(this).data("color");
        var target = $(".item-img-color[data-color='" + color + "']"); 
        $('html, body').animate({
            scrollTop: target.offset().top - headerHeight 
        }, 100);

        $(".btn-grid-color").removeClass("active");
        $(this).addClass("active");
        activeColorBtn = $(this); 
    });

    $(window).on("scroll", function () {
        var isActiveSet = false; 
        $(".item-img-color").each(function () {
            var targetTop = $(this).offset().top - headerHeight;
            if ($(window).scrollTop() >= targetTop && $(window).scrollTop() < (targetTop + $(this).outerHeight())) {
                var color = $(this).data("color");
                if (!isActiveSet && (activeColorBtn === null || activeColorBtn.data("color") !== color)) {
                    $(".btn-grid-color").removeClass("active");
                    $(".btn-grid-color[data-color='" + color + "']").addClass("active");
                    // $('.value-currentColor').text(color);
                }
                isActiveSet = true; 
            }
        });
        if (!isActiveSet && activeColorBtn !== null) {
            $(".btn-grid-color").removeClass("active");
            activeColorBtn.addClass("active");
        }
    });
  }

  /* contact form
  ------------------------------------------------------------------------------------- */
  var ajaxContactForm = function () {
    $("#contactform").each(function () {
      $(this).validate({
        submitHandler: function (form) {
          var $form = $(form),
            str = $form.serialize(),
            loading = $("<div />", { class: "loading" });

          $.ajax({
            type: "POST",
            url: $form.attr("action"),
            data: str,
            beforeSend: function () {
              $form.find(".send-wrap").append(loading);
            },
            success: function (msg) {
              var result, cls;
              if (msg == "Success") {
                result =
                  "Email Sent Successfully. Thank you, Your application is accepted - we will contact you shortly";
                cls = "msg-success";
              } else {
                result = "Error sending email.";
                cls = "msg-error";
              }
              $form.prepend(
                $("<div />", {
                  class: "flat-alert " + cls,
                  text: result,
                }).append(
                  $(
                    '<a class="close" href="#"><i class="icon icon-close2"></i></a>'
                  )
                )
              );

              $form.find(":input").not(".submit").val("");
            },
            complete: function (xhr, status, error_thrown) {
              $form.find(".loading").remove();
            },
          });
        },
      });
    }); // each contactform
  };
  
  /* subscribe mailchimp
  ------------------------------------------------------------------------------------- */
  var ajaxSubscribe = {
    obj: {
      subscribeEmail: $("#subscribe-email"),
      subscribeButton: $("#subscribe-button"),
      subscribeMsg: $("#subscribe-msg"),
      subscribeContent: $("#subscribe-content"),
      dataMailchimp: $("#subscribe-form").attr("data-mailchimp"),
      success_message:
        '<div class="notification_ok">Thank you for joining our mailing list!</div>',
      failure_message:
        '<div class="notification_error">Error! <strong>There was a problem processing your submission.</strong></div>',
      noticeError: '<div class="notification_error">{msg}</div>',
      noticeInfo: '<div class="notification_error">{msg}</div>',
      basicAction: "mail/subscribe.php",
      mailChimpAction: "mail/subscribe-mailchimp.php",
    },

    eventLoad: function () {
      var objUse = ajaxSubscribe.obj;

      $(objUse.subscribeButton).on("click", function () {
        if (window.ajaxCalling) return;
        var isMailchimp = objUse.dataMailchimp === "true";

        // if (isMailchimp) {
        //   ajaxSubscribe.ajaxCall(objUse.mailChimpAction);
        // } else {
        //   ajaxSubscribe.ajaxCall(objUse.basicAction);
        // }
        ajaxSubscribe.ajaxCall(objUse.basicAction);
      });
    },

    ajaxCall: function (action) {
      window.ajaxCalling = true;
      var objUse = ajaxSubscribe.obj;
      var messageDiv = objUse.subscribeMsg.html("").hide();
      $.ajax({
        url: action,
        type: "POST",
        dataType: "json",
        data: {
          subscribeEmail: objUse.subscribeEmail.val(),
        },
        success: function (responseData, textStatus, jqXHR) {
          if (responseData.status) {
            objUse.subscribeContent.fadeOut(500, function () {
              messageDiv.html(objUse.success_message).fadeIn(500);
            });
          } else {
            switch (responseData.msg) {
              case "email-required":
                messageDiv.html(
                  objUse.noticeError.replace(
                    "{msg}",
                    "Error! <strong>Email is required.</strong>"
                  )
                );
                break;
              case "email-err":
                messageDiv.html(
                  objUse.noticeError.replace(
                    "{msg}",
                    "Error! <strong>Email invalid.</strong>"
                  )
                );
                break;
              case "duplicate":
                messageDiv.html(
                  objUse.noticeError.replace(
                    "{msg}",
                    "Error! <strong>Email is duplicate.</strong>"
                  )
                );
                break;
              case "filewrite":
                messageDiv.html(
                  objUse.noticeInfo.replace(
                    "{msg}",
                    "Error! <strong>Mail list file is open.</strong>"
                  )
                );
                break;
              case "undefined":
                messageDiv.html(
                  objUse.noticeInfo.replace(
                    "{msg}",
                    "Error! <strong>undefined error.</strong>"
                  )
                );
                break;
              case "api-error":
                objUse.subscribeContent.fadeOut(500, function () {
                  messageDiv.html(objUse.failure_message);
                });
            }
            messageDiv.fadeIn(500);
          }
        },
        error: function (jqXHR, textStatus, errorThrown) {
          alert("Connection error");
        },
        complete: function (data) {
          window.ajaxCalling = false;
        },
      });
    },
  };

  /* auto popup
  ------------------------------------------------------------------------------------- */
  var autoPopup = function () {
    if($("body").hasClass("popup-loader")){
      if ($(".auto-popup").length > 0) {
        let showPopup = sessionStorage.getItem("showPopup");
        if (!JSON.parse(showPopup)) {
          setTimeout(function () {
            $(".auto-popup").modal('show');
          }, 3000);
        }
      }
      $(".btn-hide-popup").on("click", function () {
        sessionStorage.setItem("showPopup", true);
      });
    };

  };
  /* toggle control
  ------------------------------------------------------------------------------------- */
  var clickControl = function () {
    // var args = { duration: 500 };

    $(".btn-address").click(function () {
      $(".show-form-address").toggle();
    });
    $(".btn-hide-address").click(function () {
      $(".show-form-address").hide();
    });

    $(".btn-edit-address").click(function () {
      $(this).closest(".account-address-item").find(".edit-form-address").toggle();
    });
    $(".btn-hide-edit-address").click(function () {
      $(this).closest(".account-address-item").find(".edit-form-address").hide();
    });
  };
  /* RTL
  ------------------------------------------------------------------------------------- */
  var RTL = function () {
    var isRTL = $("body").hasClass("rtl") || localStorage.getItem("dir") === "rtl";
  
    if (isRTL) {
      $("html").attr("dir", "rtl");
      $("body").addClass("rtl");
      $('#toggle-rtl').text('ltr');
      $(".tf-slideshow .tf-btn,.view-all-demo .tf-btn, .pagination-link, .pagination-item")
        .find(".icon")
        .removeClass("icon-arrow-right")
        .addClass("icon-arrow-left");
  
      localStorage.setItem("dir", "rtl");
    } else {
      $("html").attr("dir", "ltr");
      $("body").removeClass("rtl");
      $('#toggle-rtl').text('rtl');
      localStorage.setItem("dir", "ltr");
    }
  
    $("#toggle-rtl").off("click").on("click", function () {
      var currentDir = $("html").attr("dir");
      if (currentDir === "rtl") {
        localStorage.setItem("dir", "ltr");
      } else {
        localStorage.setItem("dir", "rtl");
      }
      location.reload();
    });
  };
  


  /* hoverPin
  -------------------------------------------------------------------------*/
  var hoverPin = function () {
    if ($(".wrap-lookbook-hover").length) {
      $(".bundle-pin-item").on("mouseover", function () {
        $(".bundle-hover-wrap").addClass("has-hover");
        var $el = $('.' + this.id).show();
        $('.bundle-hover-wrap .bundle-hover-item').not($el).addClass("no-hover");
      });
      $(".bundle-pin-item").on("mouseleave", function () {
        $(".bundle-hover-wrap").removeClass("has-hover");
        $(".bundle-hover-item").removeClass("no-hover");
      });
    }
  };

    /* write-review
  ------------------------------------------------------------------------------------- */
  var writeReview = function () {

    if ($(".write-cancel-review-wrap").length > 0) {
      $(".btn-comment-review").click(function () {
        $(this).closest(".write-cancel-review-wrap").toggleClass("write-review");
      });
    }
   
  };

  // video
  var video = function () {
    if ($("div").hasClass("widget-video")) {
        $(".popup-youtube").magnificPopup({
            type: "iframe",
        });
    }
  };

var totalVariant = function () {
  $(".tf-variant-item,.tf-cart-item").each(function () {
    var productItem = $(this);
    var basePrice =
      parseFloat(productItem.find(".tf-variant-item-price .price").data("base-price")) ||
      parseNairaPrice(productItem.find(".tf-variant-item-price .price").text());
    var quantityInput = productItem.find("input");

    productItem.find(".color-btn, .size-btn").on("click", function () {
      var newPrice = parseFloat($(this).data("price")) || basePrice;
      quantityInput.val(1);
      productItem.find(".tf-variant-item-price .price").text(formatNairaPrice(newPrice));
      updateTotalPrice(newPrice, productItem);
    });

    productItem.find(".btnincrease").on("click", function () {
      var currentQuantity = parseInt(quantityInput.val());
      quantityInput.val(currentQuantity + 1);
      updateTotalPrice(null, productItem);
    });

    productItem.find(".btndecrease").on("click", function () {
      var currentQuantity = parseInt(quantityInput.val());
      if (currentQuantity > 1) {
        quantityInput.val(currentQuantity - 1);
        updateTotalPrice(null, productItem);
      }
    });

    function updateTotalPrice(price, scope) {
      var currentPrice = price || parseNairaPrice(scope.find(".tf-variant-item-price .price").text());
      var quantity = parseInt(scope.find("input").val());
      var totalPrice = currentPrice * quantity;
      scope.find(".tf-variant-item-total .price").text(formatNairaPrice(totalPrice));
    }
  });
};


  // Dom Ready
  $(function () {
    selectImages();
    btnQuantity();
    deleteFile();
    goTop();
    closeAnnouncement();
    preloader();
    sidebarMobile();
    tabs();
    flatAccordion(".flat-accordion", ".flat-toggle");
    flatAccordion(".flat-accordion1", ".flat-toggle1");
    swatchColor();
    hideSizeOptionsGlobal();
    enforceBlackOnlyCollectionColors();
    changeValue();
    footer();
    btnWishlist();
    btnLoading();
    variantPicker();
    itemCheckbox();
    infiniteScroll();
    staggerWrap();
    clickModalSecond();
    scrollProgress();
    headerSticky();
    scrollBottomSticky();
    totalPriceVariant();
    scrollGridProduct();
    checkClick();
    filterTab();
    writeReview();
    ajaxContactForm();
    ajaxSubscribe.eventLoad();
    autoPopup();
    clickControl();
    RTL();
    hoverPin();
    video();
    totalVariant();
    new WOW().init();
  });
})(jQuery);
