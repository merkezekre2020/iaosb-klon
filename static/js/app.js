var sayfa_url = window.location.href;

jQuery(function () {

    $(".loader-content").show();
    $(".loader").delay(350).fadeOut("slow");

    $('.sitemenu').stellarNav();
    $(".solmenu").treeview({
        persist: "location",
        collapsed: true,
        unique: true
    });

    var logo = $('.logo img').attr('data-menu-logo');
    //$('.desktop ul ul li:last-child').attr('style', 'padding-bottom: 30px;background: #313131 url(' + logo + ') no-repeat 90% 30px; ');
    $('.desktop > ul > li:nth-of-type(1n+6)').attr('class', 'drop-left');


    // arama
    $("#txt_arama").keypress(function (e) {
        if ((e.which && e.which == 13) || (e.keyCode && e.keyCode == 13)) {
            Arama();
            return false;
        } else {
            return true;
        }
    });

    $('#btn_arama').on('click', function () {
        Arama();
    });

    scrollToTop();

    // alert close
    $('.close').click(function () {
        $('.alert').hide();
    });

    //$('img').error(function () {
    //    $(this).attr('src', '/user_files/noimages.png');
    //});

    // ebülten
    $('#btn_ebulten').on('click', function () {
        var eposta = $(".txt_ebulten").val();
        if (checkEmail(eposta)) {
            ebulten_ekle(eposta);
        }
    });

    sss();

    $('.btn.validate').on('click', function () {
        return $('#form1').validationEngine('validate');
    });
});



$(window).on('load', function () {
    var prev_button = "<i class='fas fa-arrow-left none'></i>";
    var next_button = "<i class='fas fa-arrow-right none'></i>";

    var owl_banner = $('#banner');
    owl_banner.owlCarousel({
        items: 1,
        margin: 10,
        autoHeight: true,
        nav: true,
        dots: false,
        loop: true,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        navText: [
            "<i class='fa fa-angle-left'></i>",
            "<i class='fa fa-angle-right'></i>"
        ]
    });

    owl_banner.on('changed.owl.carousel', function (event) {
        var item = event.item.index;     // Position of the current item
        $('.caption').removeClass('animated bounceInDown');
        $('.owl-item').not('.item').eq(item).find('.caption').addClass('animated bounceInDown');
    });

    $('#icerik_gorselleri').owlCarousel({
        items: 1,
        margin: 10,
        autoHeight: true,
        nav: true,
        navText: [
            "<i class='fa fa-angle-left'></i>",
            "<i class='fa fa-angle-right'></i>"
        ]
    });

    $('.loop').owlCarousel({
        items: 4,
        margin: 10,
        loop: true,
        autoHeight: true,
        nav: true,
        navText: [
            "<i class='fa fa-angle-left'></i>",
            "<i class='fa fa-angle-right'></i>"
        ],
        responsiveClass: true,
        responsive: {
            0: {
                items: 1
            },
            480: {
                items: 2
            },
            640: {
                items: 3
            },
            667: {
                items: 3
            },
            736: {
                items: 3
            },
            768: {
                items: 3
            },
            1200: {
                items: 4
            }
        }
    });


    var owl_menu = $('#solmenu');
    if ($('#solmenu').children().length > 5) {
        owl_menu.owlCarousel({
            items: 5,
            margin: 10,
            autoHeight: true,
            nav: true,
            dots: false,
            loop: true,
            autoplay: false,
            autoplayTimeout: 3000,
            autoplayHoverPause: true,
            navText: [
                "<img src='/static/img/menu_left.png' alt='' />",
                "<img src='/static/img/menu_right.png' alt='' />"
            ]
        });
    }
    else {
        owl_menu.owlCarousel({
            items: 4,
            margin: 10,
            autoHeight: true,
            nav: false,
            dots: false,
            loop: false,
            autoplay: false,
            autoplayTimeout: 0,
            autoplayHoverPause: false,
            navText: [
                "<img src='/static/img/menu_left.png' alt='' />",
                "<img src='/static/img/menu_right.png' alt='' />"
            ]
        });
    }


    function newsSliderGroup() {
        var owl = $('.news-slider'),
            dataGroupItem = owl.data('group-item'),
            owlItem = owl.find(".item-child").length;

        var groupNumber = owlItem / dataGroupItem;
        for (var i = 0; i < groupNumber; i++) {
            owl.append('<div class="item-' + (i + 1) + '"></div>');

            var item = owl.children('.item-child');
            var flag = 0;
            item.each(function () {
                $(this).appendTo('.news-slider .item-' + (i + 1));
                if (flag == (dataGroupItem - 1)) {
                    return false;
                }
                flag++;
            });
        }
    }

    newsSliderGroup();
    $('.news-slider').owlCarousel({
        items: 1,
        margin: 20,
        loop: true,
        lazyLoad: true,
        autoHeight: true,
        autoplay: true,
        autoplayTimeout: 3000,
        nav: false,
        dots: false,
        navText: [prev_button, next_button],
    });
});

$(window).scroll(function () {
    var top = $(window).scrollTop();
    if (top > 100) {
        $('header').addClass("header_fixed");
        $('.to-top').fadeIn(200);
    }
    else {
        $('header').removeClass("header_fixed");
        $('.to-top').fadeOut(200);
    }
});

function popupAc() {
   /* $.fancybox.open({
        src: '.popup',
        type: 'inline'
    }); */
        var $elem = $(".popup");
        var content = $elem.html();
        $elem.remove();
        $.fancybox.open(content);

}

var Arama = function (DilID) {
    var DilID = $('#btn_arama').attr("data-id");
    if (DilID != '' && DilID != null) {
        if (parseInt(DilID) != 0) {
            var txtara = $('#txt_arama').val();
            if (txtara.length > 0) {
                window.location = "/search/" + DilID + "/" + txtara;
            }
        }
    }
}

var scrollToTop = function () {
    var link = $('#to-top');
    var windowW = window.innerWidth
        || document.documentElement.clientWidth
        || document.body.clientWidth;

    $(window).scroll(function () {
        if (($(this).scrollTop() > 150) && (windowW > 991)) {
            link.fadeIn(100);
        } else {
            link.fadeOut(100);
        }
    });

    link.click(function () {
        $('html, body').animate({ scrollTop: 0 }, 500);
        return false;
    });
};

var ebulten_ekle = function (a) {
    $.post("/Handlers/Ebulten.ashx", { Eposta: a }, function (data) {
        var response = jQuery.parseJSON(data);
        if (!response.Durum) uyariMdl(response.Uyari, 'error', sayfa_url);
        else uyariMdl(response.Uyari, 'success', sayfa_url);
        return;
    });
}

var checkEmail = function (email) {
    var filter = /^[_a-z0-9-]+(\.[_a-z0-9-]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,4})$/;

    if (!filter.test(email)) {
        return false;
    }
    else {
        return true;
    }
}

var uyariMdl = function (_mesaj, _type, _redirecturl) {
    toastr.options = {
        'closeButton': true,
        'debug': false,
        'positionClass': 'toast-top-right',
        'onclick': null,
        'showDuration': '300',
        'hideDuration': '1000',
        'timeOut': '5000',
        'extendedTimeOut': '1000',
        'showEasing': 'swing',
        'hideEasing': 'linear',
        'showMethod': 'fadeIn',
        'hideMethod': 'fadeOut',
        'progressBar': true
    };

    if (_redirecturl != '' && _redirecturl != null)
        toastr.options.onHidden = function () { window.location.href = _redirecturl };

    if (_type == '' || _type == null) toastr.error(_mesaj);
    else toastr[_type](_mesaj);
}

function sss() {
    $(".accordionheader:first-child").next("div").slideToggle(500).siblings("div.accordioncontent").slideUp(500);
    $(".accordionheader:first-child").toggleClass("accordionheaderhover").siblings("div.accordionheaderhover").removeClass("accordionheaderhover").addClass("accordionheader");
    $(".accordionheader").click(function () {
        $(this).next("div").slideToggle(500).siblings("div.accordioncontent").slideUp(500);
        $(this).toggleClass("accordionheaderhover").siblings("div.accordionheaderhover").removeClass("accordionheaderhover").addClass("accordionheader");
    })
}

