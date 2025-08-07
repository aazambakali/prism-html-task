
// navigation menu Script
  function bindMenuToggleEvents() {
  
    jQuery(".hamburger").off("click").on("click", function () {
      jQuery("html").addClass("open-menu");
    });

    jQuery(".close-menu").off("click").on("click", function () {
      jQuery("html").removeClass("open-menu");
    });
  }

  function menutoggle() {
    if (jQuery(window).width() < 1200) {
      bindMenuToggleEvents();
    } else {
      jQuery("html").removeClass("open-menu");
      jQuery(".hamburger").off("click");
      jQuery(".close-menu").off("click");
    }
  }

  // Fixed Header Script
  function headerStuff() {
      if (jQuery(window).scrollTop() > 100) {
          jQuery('header').addClass('sticky-header');
      }
      else {
          jQuery('header').removeClass('sticky-header');
      }
  }

$(document).ready(function() {
  
  menutoggle();

  // Recheck on resize
  jQuery(window).resize(function () {
    menutoggle();
  });
   
  headerStuff();
  // Recheck on resize
  jQuery(window).scroll(function () {
      headerStuff();
  });

      

        if (jQuery('.review-slider').length > 0) {
          var swiper = new Swiper(".review-slider", {
              slidesPerView: 1,
              spaceBetween: 0,
              pagination: {
              el: ".swiper-pagination",
              clickable: true,
            },
            breakpoints: {
            
              992: {
                  slidesPerView: 2,
                  spaceBetween: 60,
                },
              1200: { 
                slidesPerView: 2,
                  spaceBetween: 80,
                },
              1700: {
                slidesPerView: 2,
                spaceBetween: 100,
              },
            },
            });
        };
      
      $('.footer-links strong').on('click', function () {
        if ($(window).width() <= 991) {
          var $item = $(this).closest('.footer-links');
      
          if ($item.hasClass('active')) {
            // Already active – collapse it
            $item.removeClass('active');
            $item.find('ul').stop(true, true).slideUp();
          } else {
            // Collapse all others
            $('.footer-links').removeClass('active').find('ul').slideUp();
      
            // Expand this one
            $item.addClass('active');
            $item.find('ul').stop(true, true).slideDown();
          }
        }
      });
      
      // Reset state on resize
      $(window).on('resize', function () {
        if ($(window).width() > 991) {
          $('.footer-links ul').show();
        } else {
          $('.footer-links').removeClass('active');
          $('.footer-links ul').hide();
        }
      }).trigger('resize');
      
});
