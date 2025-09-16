document.addEventListener('DOMContentLoaded', function() {
    // Hero Section Slider

     const user = JSON.parse(localStorage.getItem("user"));
  document.getElementById("profileLink").href = user ? "profile.html" : "login.html";
  
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 5000; // 5 seconds per slide

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                if (i === index) {
                    slide.classList.add('active');
                }
            });
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }

        // Initialize first slide
        showSlide(currentSlide);

        // Auto-play the slider
        setInterval(nextSlide, slideInterval);
    }
});