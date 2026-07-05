document.addEventListener('DOMContentLoaded', () => {
    console.log('✨ Sparkling Auto Care — Welcome!');
    console.log('📱 Hubungi kami:');
    console.log('   WhatsApp: https://wa.me/6281234567890');
    console.log('   Instagram: @sparkling_autocare_official');
    
    // ============================================
    // SCROLL ANIMATION
    // ============================================
    const fadeElements = document.querySelectorAll(
        '.about-image, .about-content, .about-vm-item, ' +
        '.comparison-side, .comparison-divider, ' +
        '.service-item, .services-image-wrapper, ' +
        '.why-routine-card, .why-sparkling-item, .why-sparkling-image-wrapper, ' +
        '.contact-item, .contact-map-wrapper'
    );
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 80);
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });
    
    // ============================================
    // SERVICES — DATA GAMBAR PER SERVICE
    // ============================================
    const serviceData = {
        1: {
            image: 'gambar/premium-wash.jpg',      // Ganti dengan path gambar Premium Wash
            name: 'Premium Wash'
        },
        2: {
            image: 'gambar/interior-detailing.jpeg', // Ganti dengan path gambar Interior Cleaning
            name: 'Interior Cleaning'
        },
        3: {
            image: 'gambar/exterior-detailing.jpeg',  // Ganti dengan path gambar Paint Correction
            name: 'Paint Correction'
        },
        4: {
            image: 'gambar/paint-correction.jpg', // Ganti dengan path gambar Exterior Cleaning
            name: 'Exterior Cleaning'
        },
        5: {
            image: 'gambar/nano-ceramic.jpeg',      // Ganti dengan path gambar Nano Ceramic Coating
            name: 'Nano Ceramic Coating'
        },
        6: {
            image: 'gambar/salon-mesin.jpeg',       // Ganti dengan path gambar Salon Mesin
            name: 'Salon Mesin'
        }
    };
    
    const serviceItems = document.querySelectorAll('.service-item');
    const serviceImage = document.getElementById('service-image');
    const badgeText = document.getElementById('service-badge-text');
    
    // Pastikan service pertama aktif saat load
    const firstActive = document.querySelector('.service-item.active');
    if (firstActive) {
        const data = serviceData[firstActive.dataset.service];
        if (data && serviceImage) {
            serviceImage.src = data.image;
            serviceImage.alt = data.name;
            serviceImage.classList.add('active');
            if (badgeText) badgeText.textContent = data.name;
        }
    }
    
    serviceItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active dari semua
            serviceItems.forEach(el => el.classList.remove('active'));
            
            // Add active ke yang diklik
            this.classList.add('active');
            
            // Ambil data service
            const serviceId = this.dataset.service;
            const data = serviceData[serviceId];
            
            if (data && serviceImage) {
                // Animasi fade out
                serviceImage.classList.remove('active');
                
                // Ganti gambar setelah fade out
                setTimeout(() => {
                    serviceImage.src = data.image;
                    serviceImage.alt = data.name;
                    serviceImage.classList.add('active');
                    if (badgeText) badgeText.textContent = data.name;
                }, 350);
            }
        });
    });
});

// ============================================
// PARALLAX
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    const heroImg = document.querySelector('.hero-img');
    if (heroImg && window.innerWidth > 768) {
        heroImg.style.transform = `scale(1.02) translateY(${scrolled * 0.03}px)`;
    }
    
    const aboutImg = document.querySelector('.about-img');
    if (aboutImg && window.innerWidth > 768) {
        const aboutOffset = document.querySelector('#about')?.offsetTop || 0;
        const aboutScrolled = Math.max(0, scrolled - aboutOffset);
        aboutImg.style.transform = `scale(1.02) translateY(${aboutScrolled * 0.02}px)`;
    }
    
    const serviceImg = document.querySelector('.services-image');
    if (serviceImg && window.innerWidth > 768) {
        const serviceOffset = document.querySelector('#services')?.offsetTop || 0;
        const serviceScrolled = Math.max(0, scrolled - serviceOffset);
        serviceImg.style.transform = `scale(1.02) translateY(${serviceScrolled * 0.02}px)`;
    }
});