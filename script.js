document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Navigation Toggle ---
    const burger = document.querySelector('.mobile-nav-toggle');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav Drawer
        nav.classList.toggle('nav-active');

        // Burger Animation (turning it into an 'X')
        burger.classList.toggle('toggle');

        // Optional: Animate link fade-in
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
    });


    // --- 2. Dynamic Hero Slider ---
    // These slide configurations will automatically cycle to show different school features
    const slides = [
        {
            image: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200')",
            title: "Nurturing Excellence and Integrity",
            desc: "Welcome to Mbweniteta Secondary & High School, Dar es Salaam. We prepare students for academic and professional success through quality teaching."
        },
        {
            image: "url('https://images.unsplash.com/photo-1564981797816-1043664bf78d?q=80&w=1200')",
            title: "Empowering Future Scientists",
            desc: "With modern science laboratories and dedicated hands-on guidance, our students excel in core sciences and our flagship CBG combination."
        },
        {
            image: "url('https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200')",
            title: "Discipline & Moral Leadership",
            desc: "We focus on spiritual development, extracurricular life, and the values required to build trustworthy leaders of tomorrow."
        }
    ];

    let currentSlide = 0;
    const heroSection = document.querySelector('.hero');
    const heroTitle = document.querySelector('.hero h2');
    const heroDesc = document.querySelector('.hero p');

    function changeSlide() {
        // Simple fade-out visual transition
        heroSection.style.opacity = '0.9';
        
        setTimeout(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            heroSection.style.backgroundImage = `linear-gradient(rgba(15, 43, 92, 0.85), rgba(15, 43, 92, 0.85)), ${slides[currentSlide].image}`;
            heroTitle.textContent = slides[currentSlide].title;
            heroDesc.textContent = slides[currentSlide].desc;
            heroSection.style.opacity = '1';
        }, 300); // Small delay to blend the background transitions smoothly
    }

    // Change slide every 6 seconds
    setInterval(changeSlide, 6000);
});

// --- 3. Contact Form Submission Mock ---
    const contactForm = document.getElementById('schoolContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Create a simple success response banner
            const container = contactForm.parentElement;
            container.innerHTML = `
                <div class="form-success-msg">
                    ✅ Thank you for contacting Mbweniteta High School. Your inquiry has been logged, and our administrative office will reach back to you shortly via email.
                </div>
            `;
        });
    }

    // --- 4. MbweniSmart Portal Simulation ---
    const portalForm = document.getElementById('portalLoginForm');
    const portalLoginArea = document.getElementById('portalLoginArea');
    const portalDashboardArea = document.getElementById('portalDashboardArea');

    if (portalForm) {
        portalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const regNo = document.getElementById('regNo').value.trim();
            const password = document.getElementById('portalPassword').value;

            // Simple demo check (simulate student lookup)
            if (regNo && password) {
                // Hide login form, display dashboard area
                portalLoginArea.classList.add('hidden');
                portalDashboardArea.classList.remove('hidden');
                
                // Update student detail block
                document.getElementById('displayRegNo').textContent = regNo.toUpperCase();
            } else {
                alert('Please enter correct credentials.');
            }
        });

        // Logout listener
        const logoutBtn = document.getElementById('portalLogoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                portalDashboardArea.classList.add('hidden');
                portalLoginArea.classList.remove('hidden');
                portalForm.reset();
            });
        }
    }

    // --- 3. Contact Form Submission Mock ---
    const contactForm = document.getElementById('schoolContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clean user input using the security sanitizer
            const rawName = document.getElementById('fullName').value;
            const cleanName = window.cleanInput(rawName);

            const container = contactForm.parentElement;
            container.innerHTML = `
                <div class="form-success-msg">
                    ✅ Thank you, ${cleanName}. Your inquiry has been logged, and our administrative office will reach back to you shortly.
                </div>
            `;
        });
    }

    // --- 4. MbweniSmart Portal Simulation ---
    const portalForm = document.getElementById('portalLoginForm');
    const portalLoginArea = document.getElementById('portalLoginArea');
    const portalDashboardArea = document.getElementById('portalDashboardArea');

    if (portalForm) {
        portalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const rawRegNo = document.getElementById('regNo').value.trim();
            // Clean the input to prevent basic UI manipulation or XSS injection
            const cleanRegNo = window.cleanInput(rawRegNo);
            const password = document.getElementById('portalPassword').value;

            if (cleanRegNo && password) {
                portalLoginArea.classList.add('hidden');
                portalDashboardArea.classList.remove('hidden');
                document.getElementById('displayRegNo').textContent = cleanRegNo.toUpperCase();
            } else {
                alert('Please enter correct credentials.');
            }
        });
    }

    // --- 5. Lightbox Modal logic for School Gallery ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('galleryModal');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.querySelector('.modal-close');

    if (galleryItems.length > 0 && modal && modalImg) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                // Read higher resolution image stored in data attribute
                const fullImgUrl = item.getAttribute('data-image');
                const captionText = item.querySelector('.gallery-overlay span').textContent;

                modalImg.src = fullImgUrl;
                modalCaption.textContent = captionText;
                
                // Show modal window by removing CSS hidden class
                modal.classList.remove('hidden');
                // Lock background scrolling
                document.body.style.overflow = 'hidden';
            });
        });

        // Close modal when hitting the "X" button
        closeBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        });

        // Close modal if user clicks outside the modal image
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    }