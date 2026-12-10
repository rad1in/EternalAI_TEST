// ساختار ساده برای پیاده‌سازی رفتارهای سایت

document.addEventListener('DOMContentLoaded', function() {
    // تغییر رنگ هدر هنگام اسکرول
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(44, 62, 80, 0.95)';
        } else {
            header.style.backgroundColor = 'rgba(44, 62, 80, 0.9)';
        }
    });

    // تغییر حالت دکمه تماس برای تقویت تجربه کاربری
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.name.value;
            const email = this.email.value;
            const message = this.message.value;
            
            // نمایش پیام موفقیت
            alert(`با سلام ${name}، پیام شما با موفقیت ارسال شد! ما به زودی با شما تماس خواهیم گرفت.`);
            
            // پاک کردن فرم
            this.reset();
        });
    }

    // افکت اسکرول به لینک‌ها
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // افکت اینترایکتیو برای کارت‌های خدمات و پورتفولیو
    const cards = document.querySelectorAll('.service-card, .portfolio-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// افزودن افکت لحظه‌ای برای پیام‌های تماس
window.addEventListener('load', function() {
    const messages = document.querySelectorAll('.alert');
    messages.forEach(msg => {
        setTimeout(() => {
            msg.style.opacity = '0';
            setTimeout(() => msg.remove(), 300);
        }, 3000);
    });
});