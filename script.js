// ===== Utility =====
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
const fmt = n => `$${n.toLocaleString()}`;

// ===== Year in footer =====
$('#year').textContent = new Date().getFullYear();

// ===== Mobile nav toggle =====
const navContainer = $('.nav-container');
$('#mobileToggle').addEventListener('click', () => navContainer.classList.toggle('open'));

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { 
    if (e.isIntersecting) { 
      e.target.classList.add('in'); 
      io.unobserve(e.target); 
    } 
  });
},{ threshold:.16 });

$$('.reveal').forEach(el => io.observe(el));

// ===== Cats Data =====
const cats = [
    // {
    //     id: 1,
    //     name: "Thor",
    //     age: "3 months",
    //     breed: "Maine Coon",
    //     category: "kitten",
    //     price: "$1,200",
    //     gender: "Male",
    //     color: "Brown Tabby",
    //     description: "Majestic male with impressive ear tufts and gentle personality",
    //     status: "available",
    //     image: "🦁"
    // },
    // {
    //     id: 2,
    //     name: "Luna",
    //     age: "4 months",
    //     breed: "Maine Coon",
    //     category: "kitten",
    //     price: "$1,500",
    //     gender: "Female",
    //     color: "Silver Tabby",
    //     description: "Beautiful silver female with stunning green eyes and fluffy coat",
    //     status: "available",
    //     image: "🐱"
    // },
    {
        id: 1,
        name: "Bhalu",
        age: "2 years",
        breed: "Maine Coon",
        category: "adult",
        price: "$2,000",
        gender: "Male",
        color: "Red Tabby",
        description: "Champion bloodline adult male, excellent show quality",
        status: "available",
        image: "🦁"
    },
    {
        id: 2,
        name: "Lagenda",
        age: "1 year",
        breed: "Maine Coon",
        category: "adult",
        price: "$1,800",
        gender: "Female",
        color: "Tortoiseshell",
        description: "Sweet-natured female with unique tortoiseshell pattern",
        status: "reserved",
        image: "🐱"
    },
    {
        id: 3,
        name: "Octavia",
        age: "5 months",
        breed: "Maine Coon",
        category: "kitten",
        price: "$1,300",
        gender: "Male",
        color: "Black Smoke",
        description: "Playful black smoke male with excellent temperament",
        status: "available",
        image: "🦁"
    },
    {
        id: 4,
        name: "Lulu",
        age: "8 months",
        breed: "Maine Coon",
        category: "kitten",
        price: "$1,600",
        gender: "Female",
        color: "Blue Tabby",
        description: "Rare blue tabby female with magnificent ruff",
        status: "available",
        image: "🐱"
    },
    {
        id: 5,
        name: "Isabella",
        age: "3 months",
        breed: "Maine Coon",
        category: "kitten",
        price: "$1,200",
        gender: "Male",
        color: "Brown Tabby",
        description: "Majestic male with impressive ear tufts and gentle personality",
        status: "available",
        image: "🦁"
    }

];

// ===== DOM Content Loaded =====
document.addEventListener('DOMContentLoaded', function() {
    displayCats('all');
    setupEventListeners();
    updateSocialLinks();
});

// ===== Display cats based on filter =====
function displayCats(filter) {
    const catsGrid = document.getElementById('grid');
    let filteredCats = cats;
    
    if (filter === 'kitten') {
        filteredCats = cats.filter(cat => cat.category === 'kitten');
    } else if (filter === 'adult') {
        filteredCats = cats.filter(cat => cat.category === 'adult');
    } else if (filter === 'available') {
        filteredCats = cats.filter(cat => cat.status === 'available');
    }
    
    catsGrid.innerHTML = filteredCats.map(cat => `
        <div class="card reveal" data-category="${cat.category}" data-status="${cat.status}">
            <div class="img-wrap">
                ${cat.image} ${cat.name}
            </div>
            <div class="card-body">
                <h3>${cat.name}</h3>
                <p class="muted">${cat.age} • ${cat.gender} • ${cat.color}</p>
                <p>${cat.description}</p>
                <div class="price-row">
                    <span class="price">${cat.price}</span>
                    <button class="btn add" onclick="inquireAboutCat(${cat.id})" 
                        ${cat.status !== 'available' ? 'disabled' : ''}>
                        ${cat.status === 'available' ? 'Inquire' : 'Reserved'}
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Re-observe newly added elements
    $$('.reveal').forEach(el => io.observe(el));
}

// ===== Setup event listeners =====
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            displayCats(filter);
        });
    });

    // Contact form
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Thank you for your message! We will contact you within 24 hours.', 'success');
        this.reset();
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== Inquire about cat function =====
function inquireAboutCat(catId) {
    const cat = cats.find(c => c.id === catId);
    if (cat) {
        if (cat.status === 'available') {
            const message = `I'm interested in ${cat.name}, the ${cat.color} ${cat.gender.toLowerCase()} ${cat.breed}. Please contact me with more information.`;
            showNotification(`Inquiry sent for ${cat.name}! We'll contact you soon.`, 'success');
            
            // Simulate sending inquiry
            console.log(`Inquiry for ${cat.name}: ${message}`);
        } else {
            showNotification(`${cat.name} is currently reserved. Would you like us to notify you if they become available?`, 'info');
        }
    }
}

// ===== Scroll to section function =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// ===== Update social media links with your actual URLs =====
function updateSocialLinks() {
    // Replace these with your actual social media URLs
    const socialLinks = document.querySelectorAll('a[href*="facebook.com"], a[href*="instagram.com"], a[href*="tiktok.com"]');
    socialLinks.forEach(link => {
        if (link.href.includes('facebook.com')) {
            link.href = 'https://facebook.com/YourAlinaMCCatteryPage';
        } else if (link.href.includes('instagram.com')) {
            link.href = 'https://instagram.com/alinamccattery';
        } else if (link.href.includes('tiktok.com')) {
            link.href = 'https://tiktok.com/@alinamccattery';
        }
    });
}

// ===== Show notification =====
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// ===== Navbar background on scroll =====
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 12, 22, 0.95)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 12, 22, 0.7)';
        navbar.style.boxShadow = 'none';
    }
});