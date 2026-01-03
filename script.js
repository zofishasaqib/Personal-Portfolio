// Carousel Functionality
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.carousel-track');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    const cards = document.querySelectorAll('.info-card');
    const whatIdoBackground = document.querySelector('.what-i-do-background');
    
    let currentSlide = 0;
    const totalSlides = cards.length;
    
    function updateCarousel() {
        // Move track
        const translateX = -currentSlide * (100 / totalSlides);
        track.style.transform = `translateX(${translateX}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
        
        // Update cards active state
        cards.forEach((card, index) => {
            card.classList.toggle('active', index === currentSlide);
        });
        
        // Update button states
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;
        
        // Trigger neon lines animation
        triggerNeonAnimation();
    }
    
    function triggerNeonAnimation() {
        // Add active class to trigger faster animation
        whatIdoBackground.classList.add('carousel-active');
        
        // Remove active class after animation completes
        setTimeout(() => {
            whatIdoBackground.classList.remove('carousel-active');
        }, 3000); // 3 seconds of enhanced animation
    }
    
    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateCarousel();
        }
    }
    
    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        }
    }
    
    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateCarousel();
    }
    
    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });
    
    // Auto-play carousel (optional)
    setInterval(() => {
        if (currentSlide === totalSlides - 1) {
            currentSlide = 0;
        } else {
            currentSlide++;
        }
        updateCarousel();
    }, 5000); // Change slide every 5 seconds
    
    // Initialize carousel
    updateCarousel();
});




//  Mobile Menu Toggle 
const menuBtn = document.querySelector('#menu-btn');
const navbar = document.querySelector('.navbar');

menuBtn.onclick = () => {
    menuBtn.classList.toggle('fa-times'); 
    navbar.classList.toggle('active');
}

//  Counter Animation 
const counters = document.querySelectorAll('.counter');

const runCounter = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            
            // Speed control (500/target) jitna bara target utna chota increment
            const increment = target / 500; 

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1); // Har 1ms baad update
            } else {
                counter.innerText = target;
            }
        };
        
        // Agar counter screen par nazar aa raha ho tabhi shuru ho 
        updateCount();
    });
}

// Jab page load ho tab run krny ky liye
runCounter();

// Download CV Button 
document.getElementById('download-cv-btn').addEventListener('click', function() {

    const fileUrl = 'link_to_your_cv.pdf'; 
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = 'Zofishan_Gilbert_CV.pdf'; 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert("Your CV is Downloaded, Location Download Folder...");
});

//  FAQ Accordion 
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
        item.classList.toggle('active');
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
    });
});