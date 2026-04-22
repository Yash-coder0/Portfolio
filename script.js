// ============================================================
// EMAILJS CONFIGURATION — REPLACE THESE 4 VALUES
// ============================================================
const EMAILJS_PUBLIC_KEY       = "SPCLsB5Izv6iPUC7w";        // EmailJS → Account → Public Key
const EMAILJS_SERVICE_ID       = "service_coyku37";        // EmailJS → Email Services → your service ID
const EMAILJS_CONTACT_TEMPLATE = "template_q8kb6lp"; // EmailJS → Email Templates → Contact Us
const EMAILJS_RESUME_TEMPLATE  = "template_kj8w4tk";  // EmailJS → Email Templates → Resume Request
// ============================================================

// Initialize EmailJS with your Public Key
// emailjs.init(EMAILJS_PUBLIC_KEY);

$(document).ready(function () {
    emailjs.init(EMAILJS_PUBLIC_KEY); 

    // 1. Initialize AOS
    AOS.init({
        once: true,
        offset: 80,
        duration: 600,
        easing: 'ease-out'
    });

    // 2. Scroll Progress Bar
    $(window).on('scroll', function () {
        var winScroll = $(window).scrollTop();
        var height = $(document).height() - $(window).height();
        var scrolled = (winScroll / height) * 100;
        $('#scroll-progress').css('width', scrolled + '%');
    });

    // 3. Navbar Active State & Smooth Scroll
    var sections = $('section');
    var navLinks = $('.nav-link');

    $('a[href^="#"]').on('click', function (e) {
        var target = $(this.hash);
        if (target.length) {
            e.preventDefault();
            if ($('#mobile-menu-drawer').hasClass('open')) {
                closeMobileMenu();
            }
            $('html, body').animate({
                scrollTop: target.offset().top - 70
            }, 500);
        }
    });

    var observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
    };

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var targetId = entry.target.id;
                navLinks.removeClass('active');
                $('.nav-link[href="#' + targetId + '"]').addClass('active');
            }
        });
    }, observerOptions);

    sections.each(function () {
        observer.observe(this);
    });

    $(window).on('scroll', function () {
        var position = $(this).scrollTop();
        var cutoff = $(window).height() / 3;
        sections.each(function () {
            var target = $(this).offset().top;
            var id = $(this).attr('id');
            if (position >= target - cutoff) {
                navLinks.removeClass('active');
                $('.nav-link[href="#' + id + '"]').addClass('active');
            }
        });
    });

    // 4. Mobile Menu Controls
    var isMenuOpen = false;

    function openMobileMenu() {
        $('#mobile-menu-drawer').addClass('open');
        $('#mobile-overlay').addClass('open');
        $('body').css('overflow', 'hidden');
        isMenuOpen = true;
    }

    function closeMobileMenu() {
        $('#mobile-menu-drawer').removeClass('open');
        $('#mobile-overlay').removeClass('open');
        $('body').css('overflow', '');
        isMenuOpen = false;
    }

    $('#menu-toggle').on('click', openMobileMenu);
    $('#menu-close, #mobile-overlay').on('click', closeMobileMenu);

    // 5. Resume Overlay Controls
    function openResumeOverlay() {
        if (isMenuOpen) closeMobileMenu();
        $('#resume-overlay').addClass('open').fadeIn(200);
        $('body').css('overflow', 'hidden');
    }

    function closeResumeOverlay() {
        $('#resume-overlay').fadeOut(200, function () {
            $(this).removeClass('open');
            $('#resumeForm').show().trigger('reset');
            $('#resume-success-container').hide();
        });
        $('body').css('overflow', '');
    }

    $('.resume-trigger').on('click', openResumeOverlay);
    $('#resume-close').on('click', closeResumeOverlay);

    $('#resume-overlay').on('click', function (e) {
        if (e.target === this) closeResumeOverlay();
    });

    // 6. Contact Form — EmailJS Submission
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();

        var btn = $(this).find('button[type="submit"]');
        var originalText = btn.text();
        btn.text('Sending...').prop('disabled', true);

        var templateParams = {
            name:    $('#contactForm [name="name"]').val(),
            email:   $('#contactForm [name="email"]').val(),
            subject: $('#contactForm [name="subject"]').val(),
            message: $('#contactForm [name="message"]').val()
        };

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_CONTACT_TEMPLATE, templateParams)
            .then(function () {
                $('#contactForm').trigger('reset');
                btn.text(originalText).prop('disabled', false);
                // Show success toast
                $('#form-toast').slideDown().delay(3500).slideUp();
            }, function (error) {
                console.error('EmailJS Contact Error:', error);
                btn.text('Failed — Try Again').prop('disabled', false);
                btn.css('background', '#ef4444');
                setTimeout(function () {
                    btn.text(originalText).css('background', '');
                }, 3000);
            });
    });

    // 7. Resume Request Form — EmailJS Submission
    $('#resumeForm').on('submit', function (e) {
        e.preventDefault();

        var btn = $(this).find('button[type="submit"]');
        var originalText = btn.text();
        btn.text('Sending...').prop('disabled', true);

        var templateParams = {
            name:    $('#resumeForm [name="name"]').val(),
            email:   $('#resumeForm [name="email"]').val(),
            purpose: $('#resumeForm [name="purpose"]').val()
        };

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_RESUME_TEMPLATE, templateParams)
            .then(function () {
                btn.text(originalText).prop('disabled', false);
                $('#resume-form-container').hide();
                $('#resume-success-container').fadeIn();
            }, function (error) {
                console.error('EmailJS Resume Error:', error);
                btn.text('Failed — Try Again').prop('disabled', false);
                btn.css('background', '#ef4444');
                setTimeout(function () {
                    btn.text(originalText).css('background', '');
                }, 3000);
            });
    });

});