$(document).ready(function() {
    // 1. Initialize AOS
    AOS.init({
        once: true,
        offset: 80,
        duration: 600,
        easing: 'ease-out'
    });

    // 2. Scroll Progress Bar
    $(window).on('scroll', function() {
        var winScroll = $(window).scrollTop();
        var height = $(document).height() - $(window).height();
        var scrolled = (winScroll / height) * 100;
        $('#scroll-progress').css('width', scrolled + '%');
    });

    // 3. Navbar IntersectionObserver for Active State & Smooth Scroll
    var sections = $('section');
    var navLinks = $('.nav-link');

    // Smooth Scroll Setup
    $('a[href^="#"]').on('click', function(e) {
        var target = $(this.hash);
        if (target.length) {
            e.preventDefault();
            // Close mobile menu if open
            if ($('#mobile-menu-drawer').hasClass('open')) {
                closeMobileMenu();
            }
            $('html, body').animate({
                scrollTop: target.offset().top - 70 
            }, 500);
        }
    });

    // Active State Logic via Intersection Observer
    var observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // Trigger exactly as section crosses halfway
        threshold: 0
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var targetId = entry.target.id;
                navLinks.removeClass('active');
                $('.nav-link[href="#' + targetId + '"]').addClass('active');
            }
        });
    }, observerOptions);

    sections.each(function() {
        observer.observe(this);
    });

    // Fallback/Safety Check for Active Link on traditional scroll if observer misses
    $(window).on('scroll', function() {
        var position = $(this).scrollTop();
        var cutoff = $(window).height() / 3;

        sections.each(function() {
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
        if(isMenuOpen) closeMobileMenu();
        $('#resume-overlay').addClass('open').fadeIn(200);
        $('body').css('overflow', 'hidden');
    }

    function closeResumeOverlay() {
        $('#resume-overlay').fadeOut(200, function() {
            $(this).removeClass('open');
            // Reset defaults on close
            $('#resumeForm').show().trigger('reset');
            $('#resume-success-container').hide();
        });
        $('body').css('overflow', '');
    }

    $('.resume-trigger').on('click', openResumeOverlay);
    $('#resume-close').on('click', closeResumeOverlay);
    
    // Close on overlay outside click container
    $('#resume-overlay').on('click', function(e) {
        if (e.target === this) {
            closeResumeOverlay();
        }
    });

    // 6. Contact Form AJAX Submission + Toast
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        var form = $(this);
        var btn = form.find('button[type="submit"]');
        var originalText = btn.text();
        
        btn.text('Sending...').prop('disabled', true);
        
        $.ajax({
            url: form.attr('action'),
            method: form.attr('method'),
            data: form.serialize(),
            dataType: 'json',
            success: function() {
                form.trigger('reset');
                btn.text(originalText).prop('disabled', false);
                $('#form-toast').slideDown().delay(3500).slideUp();
            },
            error: function() {
                alert("Oops! There was a problem submitting your form.");
                btn.text(originalText).prop('disabled', false);
            }
        });
    });

    // 7. Resume Form AJAX Submission
    $('#resumeForm').on('submit', function(e) {
        e.preventDefault();
        var form = $(this);
        var btn = form.find('button[type="submit"]');
        var originalText = btn.text();
        
        btn.text('Sending...').prop('disabled', true);
        
        $.ajax({
            url: form.attr('action'),
            method: form.attr('method'),
            data: form.serialize(),
            dataType: 'json',
            success: function() {
                btn.text(originalText).prop('disabled', false);
                $('#resume-form-container').hide();
                $('#resume-success-container').fadeIn();
            },
            error: function() {
                alert("Oops! There was a problem sending your request.");
                btn.text(originalText).prop('disabled', false);
            }
        });
    });

});
