(function ($) {
    "use strict";

    // Initiate the wowjs
    new WOW().init();


    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        items: 1,
        dots: true,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 24,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            992:{
                items:2
            }
        }
    });


    // Smooth scroll to section with hash in URL
    $(window).on('load', function() {
        if (window.location.hash) {
            setTimeout(function() {
                var target = $(window.location.hash);
                if (target.length) {
                    var offset = 100; // Offset untuk navbar sticky
                    $('html, body').animate({
                        scrollTop: target.offset().top - offset
                    }, 1000, 'easeInOutExpo');
                }
            }, 500);
        }
    });


    // Smooth scroll untuk link dengan hash
    $('a[href*="#"]').on('click', function(e) {
        var hash = this.hash;
        
        // Cek apakah hash ada dan bukan untuk collapse/dropdown
        if (hash && !$(this).attr('data-bs-toggle')) {
            var target = $(hash);
            
            if (target.length) {
                e.preventDefault();
                var offset = 100; // Offset untuk navbar sticky
                
                $('html, body').animate({
                    scrollTop: target.offset().top - offset
                }, 1000, 'easeInOutExpo');
                
                // Update URL tanpa jump
                if (history.pushState) {
                    history.pushState(null, null, hash);
                }
            }
        }
    });

    //path video dan thumbnail
    // ---------------------------------------------------------------
    var VIDEO_FOLDER  = 'assetkps/VideoHome/';  // path folder video, contoh: 'assetkps/Home/' (akhiri dengan /)
    var VIDEO_FULL    = 'VideoHomeKPS.mp4';  // nama file video, contoh: 'video.mp4' (dipakai untuk hover DAN saat diklik)
    var VIDEO_POSTER  = 'ThumbnailHomeKPS.png';  // nama file gambar thumbnail (boleh dikosongkan), contoh: 'poster.jpg'
    var HOVER_LOOP    = false; // false = video jalan sekali lalu berhenti, true = diulang terus selama kursor di atasnya
    // ---------------------------------------------------------------

    // About video: preview saat hover, klik untuk buka video penuh
    (function () {
        var card = document.getElementById('aboutVideo');
        var modal = document.getElementById('kpsVideoModal');
        if (!card || !modal) return;

        var preview = card.querySelector('.about-video-preview');
        var full = document.getElementById('kpsVideoFull');
        var closeBtn = modal.querySelector('.kps-video-close');
        var canHover = window.matchMedia('(hover: hover)').matches;

        // Video tampil hanya kalau path sudah diisi
        if (!VIDEO_FOLDER || !VIDEO_FULL) {
            card.style.display = 'none';
            return;
        }

        var thumb = card.querySelector('.about-video-thumb');

        // Video yang sama dipakai untuk hover (tanpa suara) dan modal (dengan suara)
        var videoSrc = VIDEO_FOLDER + VIDEO_FULL;
        preview.src = videoSrc;
        preview.muted = true;
        preview.loop = HOVER_LOOP;
        var fullLoaded = false;

        // Cadangan: kalau thumbnail kosong/gagal dimuat, tampilkan frame pertama video
        function showFirstFrame() {
            thumb.style.display = 'none';
            preview.preload = 'metadata';
            preview.src = videoSrc + '#t=0.5';
        }

        if (VIDEO_POSTER) {
            full.poster = VIDEO_FOLDER + VIDEO_POSTER;
            thumb.addEventListener('error', showFirstFrame);
            thumb.src = VIDEO_FOLDER + VIDEO_POSTER;
        } else {
            showFirstFrame();
        }

        // Kalau tidak diulang, tombol play muncul lagi setelah video selesai
        preview.addEventListener('ended', function () {
            card.classList.remove('is-playing');
        });

        function startPreview() {
            var p = preview.play();
            if (p && p.catch) p.catch(function () {});
            card.classList.add('is-playing');
        }

        function stopPreview() {
            preview.pause();
            preview.currentTime = 0;
            card.classList.remove('is-playing');
        }

        function openModal() {
            stopPreview();
            if (!fullLoaded) {
                full.src = videoSrc;
                fullLoaded = true;
            }
            modal.classList.add('is-open');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            var p = full.play();
            if (p && p.catch) p.catch(function () {});
        }

        function closeModal() {
            full.pause();
            full.currentTime = 0;
            modal.classList.remove('is-open');
            modal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            card.focus();
        }

        // Desktop: hover untuk preview
        if (canHover) {
            card.addEventListener('mouseenter', startPreview);
            card.addEventListener('mouseleave', stopPreview);
            card.addEventListener('focus', startPreview);
            card.addEventListener('blur', stopPreview);
        }
        // HP/tablet: tidak ada hover dan tidak autoplay (hemat kuota),
        // yang tampil hanya poster, ketuk untuk membuka video.

        card.addEventListener('click', openModal);
        card.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal();
            }
        });

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', function (e) {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
        });
    })();
    
})(jQuery);