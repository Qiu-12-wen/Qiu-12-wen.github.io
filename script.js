document.addEventListener('DOMContentLoaded', function() {
    initIntro();
    initSakura();
    initStars();
    initNavigation();
    initScrollAnimation();
    initContactButtons();
});

function initIntro() {
    const intro = document.getElementById('intro');
    const mainContent = document.getElementById('mainContent');
    
    setTimeout(() => {
        intro.classList.add('hidden');
        mainContent.classList.add('visible');
    }, 3000);
}

function initSakura() {
    const sakuraBg = document.getElementById('sakuraBg');
    const sakuraCount = 30;
    
    for (let i = 0; i < sakuraCount; i++) {
        createSakura(sakuraBg);
    }
}

function createSakura(container) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.innerHTML = getRandomSakura();
    
    const size = Math.random() * 1.5 + 0.8;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 10;
    const delay = Math.random() * 10;
    const rotation = Math.random() * 360;
    
    petal.style.cssText = `
        left: ${left}%;
        font-size: ${size}rem;
        animation: sakuraFall ${duration}s linear ${delay}s infinite;
        transform: rotate(${rotation}deg);
    `;
    
    container.appendChild(petal);
}

function getRandomSakura() {
    const sakuras = ['🌸', '❀', '✿', '💮', '🏵️'];
    return sakuras[Math.floor(Math.random() * sakuras.length)];
}

function initStars() {
    const starsBg = document.getElementById('starsBg');
    const starCount = 20;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const size = Math.random() * 3 + 2;
        const duration = Math.random() * 2 + 1;
        const delay = Math.random() * 3;
        
        star.style.cssText = `
            left: ${left}%;
            top: ${top}%;
            width: ${size}px;
            height: ${size}px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;
        
        starsBg.appendChild(star);
    }
}

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const navHeight = document.querySelector('.navbar').offsetHeight;
            
            if (window.scrollY >= sectionTop - navHeight - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

function initScrollAnimation() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.timeline-item, .skill-card, .work-card');
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        observer.observe(card);
    });
    
    skillCards.forEach(card => {
        card.addEventListener('transitionend', function() {
            if (this.classList.contains('visible')) {
                const progress = this.querySelector('.skill-progress');
                if (progress) {
                    const width = progress.style.width;
                    progress.style.width = '0';
                    setTimeout(() => {
                        progress.style.width = width;
                    }, 100);
                }
            }
        });
    });
}

function initContactButtons() {
    const contactButtons = document.querySelectorAll('.contact-btn');
    
    contactButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const info = this.getAttribute('data-info');
            const btnText = this.querySelector('span:last-child').textContent;
            
            if (btnText === '邮箱') {
                showToast(`📧 邮箱地址已复制: ${info}`, 'success');
                copyToClipboard(info);
            } else if (btnText === '微信') {
                showToast(`💬 微信号已复制: ${info}`, 'success');
                copyToClipboard(info);
            } else if (btnText === 'GitHub') {
                showToast(`🐙 正在跳转到GitHub...`, 'info');
                window.open(info, '_blank');
            } else if (btnText === 'Gitee') {
                showToast(`🐱 正在跳转到Gitee...`, 'info');
                window.open(info, '_blank');
            }
        });
    });
}

function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
    } catch (err) {
        console.log('复制失败:', err);
    }
    
    document.body.removeChild(textarea);
}

function showToast(message, type) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = message;
    
    const colors = {
        success: 'linear-gradient(135deg, #98FB98, #00CED1)',
        info: 'linear-gradient(135deg, #87CEEB, #4682B4)',
        warning: 'linear-gradient(135deg, #FFD700, #FFA500)'
    };
    
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: ${colors[type] || colors.success};
        color: white;
        padding: 20px 40px;
        border-radius: 20px;
        font-size: 1.1rem;
        z-index: 10000;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        animation: toastShow 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastHide 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes toastShow {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    @keyframes toastHide {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
        }
    }
`;
document.head.appendChild(style);
