//页面刷新时回到顶部
$(function () {
  // $('html,body').animate({ scrollTop: 0 }, 500);
  setTimeout(function () {
    $('html,body').scrollTop(-1)
  }, 300)
  // $('.swiper').addClass("is-visible");  //给banner加动画
})

//返回顶部
$(".return_top").click(function () {
  $("html,body").animate({ "scrollTop": 0 }, 1000);
});
//
$(window).scroll(function () {
  var Sctop = $(window).scrollTop();
  Sctop > 500 ? $(".return_top").stop().animate({ "bottom": 3 + '%' }, 500).show() : $(".return_top").stop().animate({ "bottom": -3 + '%' }, 500).hide();
  checkScroll();
});


// preload 页面上下滚动    animation 动画
function checkScroll() {
  var am = $(".preload:not([class*='is-visible'])")
  var am1 = $('.is-visible')

  if ($(am).length > 0) {
    for (var i = 0; i < $(am).length; i++) {
      var h = $($(am)[0]).offset().top - $(window).scrollTop()
      if (
        $(window).scrollTop() >
        $($(am)[i]).offset().top - $(window).height() / 1.2
      ) {
        $($(am)[i]).addClass('is-visible')
      } else {
        $($(am)[i]).removeClass('is-visible')
      }
    }
    // if (h <= 400) {
    //     $($(am)[0]).addClass("is-visible");
    // }
  }
  if ($(am1).length > 0) {
    for (var i = 0; i < $(am1).length; i++) {
      if (
        $(window).scrollTop() <=
        $($(am1)[i]).offset().top - $(window).height() / 1.2 - 300
      ) {
        $($(am1)[i]).removeClass('is-visible')
      }
    }
  }
}

$(function () {

  // h5
  if (screen.width <= 1100) {
    $(".nav-link").hide();
    $('.menuicon').removeClass("menu--open");
  } else {
    $(".nav-link").show();
    $('.menuicon').addClass("menu--open");
  }

  // });




  //nav 样式
  // $(".nav").click(function () {
  //   $("html,body").animate({ "scrollTop": 0 }, 1000);
  // });
  $(window).scroll(function () {
    var Sctop = $(window).scrollTop();
    Sctop > 100 ? $(".nav").addClass('navFixed') : $(".nav").removeClass('navFixed');
  });

  //点击展开关闭效果函数
  $(".menuicon").on("click", function () {
    $(this).toggleClass("menu--open");
    $("#nav").slideToggle("slow", function () {
      //点击了导航选项之后，整个导航都消失
      $.close();    //调用方法
    });
  });


  // //点击展开关闭效果函数
  // $(".menuicon").on("click", function () {
  //   $(this).addClass("menu--open");
  //   $(this).find(".nav-link").slideToggle("slow", function () {
  //     //点击了导航选项之后，整个导航都消失
  //     $.close();    //调用方法
  //   });
  //   $(this).toggleClass("menu--open");
  // });


  // $('#nav').onePageNav();

  //点击导航滑动页面到达指定位置
  $('.nav-link').onePageNav({
    currentClass: 'current',
    changeHash: false,
    scrollSpeed: 750
  })


  //封装“点击导航就关闭导航栏”的方法
  $.extend({
    close: function () {
      $('.nav-link li').click(function () {
        $(this).closest('.nav-link').hide();
        $(this).closest('.navCote').find('.menuicon').removeClass('menu--open');
      });
    }
  });



  // 3s后页面蒙层块消失
  setTimeout(function () {
    $('.home').css('display', 'none')
  }, 1500)







});





$(function () {

  var percent = parseInt($('.mask :first-child').text());
  var baseColor = $('.circle-bar').css('background-color');

  if (percent <= 50) {
    $('.circle-bar-right').css('transform', 'rotate(' + (percent * 3.6) + 'deg)');
  } else {
    $('.circle-bar-right').css({
      'transform': 'rotate(0deg)',
      'background-color': baseColor
    });
    $('.circle-bar-left').css('transform', 'rotate(' + ((percent - 50) * 3.6) + 'deg)');
  }
});









