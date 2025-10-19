// ==================== 
// Mobile Menu Toggle
// ==================== 
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
});

// ==================== 
// Search Functionality
// ==================== 
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const articlesGrid = document.getElementById('articlesGrid');

if (searchInput && articlesGrid) {
    // Search on button click
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }

    // Search on Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Real-time search as user types (with debounce)
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(performSearch, 300);
    });

    function performSearch() {
        if (!searchInput || !articlesGrid) return;
        
        const searchTerm = searchInput.value.toLowerCase().trim();
        const articles = articlesGrid.querySelectorAll('.article-card');
        let visibleCount = 0;

        articles.forEach(article => {
            const title = article.querySelector('.article-title');
            const excerpt = article.querySelector('.article-excerpt');
            const category = article.dataset.category;

            if (!title || !excerpt || !category) return;

            const titleText = title.textContent.toLowerCase();
            const excerptText = excerpt.textContent.toLowerCase();
            const categoryText = category.toLowerCase();

            if (searchTerm === '' || titleText.includes(searchTerm) || excerptText.includes(searchTerm) || categoryText.includes(searchTerm)) {
                article.style.display = 'block';
                article.style.animation = 'fadeInUp 0.6s ease';
                visibleCount++;
            } else {
                article.style.display = 'none';
            }
        });

        // Show message if no results
        showNoResultsMessage(visibleCount);
    }

    function showNoResultsMessage(count) {
        const existingMessage = document.querySelector('.no-results-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        if (count === 0 && articlesGrid) {
            const message = document.createElement('div');
            message.className = 'no-results-message';
            message.style.cssText = `
                grid-column: 1 / -1;
                text-align: center;
                padding: 3rem;
                color: #666;
                font-size: 1.25rem;
            `;
            message.innerHTML = `
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; display: block; opacity: 0.3;"></i>
                <p>No articles found matching your search.</p>
                <p style="font-size: 1rem; margin-top: 0.5rem;">Try different keywords or browse all categories.</p>
            `;
            articlesGrid.appendChild(message);
        }
    }
}

// ==================== 
// Category Filter
// ==================== 
const filterBtns = document.querySelectorAll('.filter-btn');
let currentCategory = 'all';

if (filterBtns.length > 0 && articlesGrid) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Get selected category
            currentCategory = this.dataset.category;

            // Filter articles
            filterArticles(currentCategory);

            // Clear search input
            if (searchInput) {
                searchInput.value = '';
            }
        });
    });

    function filterArticles(category) {
        if (!articlesGrid) return;
        
        const articles = articlesGrid.querySelectorAll('.article-card');
        let visibleCount = 0;

        articles.forEach((article, index) => {
            const articleCategory = article.dataset.category;

            if (category === 'all' || articleCategory === category) {
                article.style.display = 'block';
                // Stagger animation
                article.style.animation = 'none';
                setTimeout(() => {
                    article.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s backwards`;
                }, 10);
                visibleCount++;
            } else {
                article.style.display = 'none';
            }
        });

        // Show no results message (need to access the function from search block)
        const existingMessage = document.querySelector('.no-results-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        if (visibleCount === 0 && articlesGrid) {
            const message = document.createElement('div');
            message.className = 'no-results-message';
            message.style.cssText = `
                grid-column: 1 / -1;
                text-align: center;
                padding: 3rem;
                color: #666;
                font-size: 1.25rem;
            `;
            message.innerHTML = `
                <i class="fas fa-filter" style="font-size: 3rem; margin-bottom: 1rem; display: block; opacity: 0.3;"></i>
                <p>No articles found in this category.</p>
                <p style="font-size: 1rem; margin-top: 0.5rem;">Try selecting a different category or view all articles.</p>
            `;
            articlesGrid.appendChild(message);
        }
    }
}

// ==================== 
// Pagination (Simple Demo)
// ==================== 
const paginationBtns = document.querySelectorAll('.page-btn');

if (paginationBtns.length > 0) {
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const page = this.dataset.page;

            if (page === 'prev' || page === 'next') {
                // Handle prev/next navigation
                const currentActive = document.querySelector('.page-btn.active');
                if (currentActive) {
                    let currentPage = parseInt(currentActive.dataset.page);
                    if (page === 'next' && currentPage < 3) {
                        changePage(currentPage + 1);
                    } else if (page === 'prev' && currentPage > 1) {
                        changePage(currentPage - 1);
                    }
                }
            } else {
                // Direct page number click
                changePage(parseInt(page));
            }
        });
    });

    function changePage(pageNum) {
        // Update active button
        paginationBtns.forEach(btn => {
            if (btn.dataset.page == pageNum) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Scroll to top of articles section
        const articlesSection = document.querySelector('.articles-section');
        if (articlesSection) {
            articlesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // In a real application, you would fetch new articles here
        // For this demo, we'll just re-animate the existing articles
        if (articlesGrid) {
            const articles = articlesGrid.querySelectorAll('.article-card');
            articles.forEach((article, index) => {
                article.style.animation = 'none';
                setTimeout(() => {
                    article.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s backwards`;
                }, 10);
            });
        }
    }
}

// ==================== 
// Contact Form
// ==================== 
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Validate form
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            alert('Please fill in all fields.');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // Simulate form submission
        // In a real application, you would send this data to a server
        console.log('Form submitted:', formData);

        // Hide form and show success message
        contactForm.style.display = 'none';
        formSuccess.classList.add('show');

        // Reset form after delay
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'flex';
            formSuccess.classList.remove('show');
        }, 5000);
    });
}

// ==================== 
// Smooth Scroll for Anchor Links
// ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==================== 
// Scroll to Top on Page Load
// ==================== 
window.addEventListener('load', function() {
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
});

// ==================== 
// Add Animation on Scroll (Intersection Observer)
// ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements with animation class
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.mission-card, .category-item, .value-item, .info-item, .product-card, .platform-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ==================== 
// Sticky Header on Scroll
// ==================== 
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    }

    lastScroll = currentScroll;
});

// ==================== 
// Image Lazy Loading Enhancement
// ==================== 
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
    });
}

// ==================== 
// Share Buttons Functionality
// ==================== 
const shareButtons = document.querySelectorAll('.share-btn');

shareButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        const pageUrl = encodeURIComponent(window.location.href);
        const pageTitle = encodeURIComponent(document.title);
        
        // Get the social network from the icon class
        const icon = this.querySelector('i');
        let shareUrl = '#';

        if (icon.classList.contains('fa-facebook-f')) {
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
        } else if (icon.classList.contains('fa-twitter')) {
            shareUrl = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`;
        } else if (icon.classList.contains('fa-pinterest-p')) {
            shareUrl = `https://pinterest.com/pin/create/button/?url=${pageUrl}&description=${pageTitle}`;
        } else if (icon.classList.contains('fa-linkedin-in')) {
            shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${pageUrl}&title=${pageTitle}`;
        }

        if (shareUrl !== '#') {
            window.open(shareUrl, 'share-dialog', 'width=800,height=600');
        }
    });
});

// ==================== 
// Dynamic Year in Footer
// ==================== 
const currentYear = new Date().getFullYear();
const footerYearElements = document.querySelectorAll('.footer-bottom p');
footerYearElements.forEach(el => {
    if (el.textContent.includes('2025')) {
        el.textContent = el.textContent.replace('2025', currentYear);
    }
});

// ==================== 
// Add Reading Progress Bar (for article pages)
// ==================== 
if (document.querySelector('.article-page')) {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(135deg, #ff6b6b 0%, #d4a574 100%);
        width: 0%;
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        progressBar.style.width = progress + '%';
    });
}

// ==================== 
// Performance: Debounce Function
// ==================== 
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== 
// Newsletter Form
// ==================== 
const newsletterForm = document.getElementById('newsletterForm');
const newsletterSuccess = document.getElementById('newsletterSuccess');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('newsletterEmail').value;
        
        if (!email) {
            alert('Please enter your email address.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Simulate newsletter subscription
        console.log('Newsletter subscription:', email);
        
        // Hide form and show success message
        newsletterForm.style.display = 'none';
        newsletterSuccess.classList.add('show');
        
        // Reset after delay
        setTimeout(() => {
            newsletterForm.reset();
            newsletterForm.style.display = 'block';
            newsletterSuccess.classList.remove('show');
        }, 5000);
    });
}

// ==================== 
// Category Cards Click Handler (Home page only)
// ==================== 
const categoryCards = document.querySelectorAll('.category-card');

// Only activate this on home page (where we have filter buttons)
if (categoryCards.length > 0 && filterBtns.length > 0) {
    categoryCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Don't prevent default if it's a link to another page
            const link = this.querySelector('.category-link');
            if (link && link.href.includes('categories.html')) {
                return; // Let the link work normally
            }
            
            if (e.target.classList.contains('category-link')) {
                e.preventDefault();
            }
            
            const category = this.dataset.category;
            if (!category) return;
            
            // Scroll to articles section
            const articlesSection = document.getElementById('featured');
            if (articlesSection) {
                articlesSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Filter by category
            setTimeout(() => {
                const filterBtn = document.querySelector(`.filter-btn[data-category="${category}"]`);
                if (filterBtn) {
                    filterBtn.click();
                }
            }, 800);
        });
    });
}

// ==================== 
// Hero Scroll Indicator
// ==================== 
const scrollIndicator = document.querySelector('.hero-scroll-indicator');

if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            statsSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ==================== 
// Animate Stats on Scroll
// ==================== 
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            const finalNumber = statNumber.textContent;
            const isPlus = finalNumber.includes('+');
            const numericValue = parseInt(finalNumber.replace(/\D/g, ''));
            
            let currentNumber = 0;
            const increment = Math.ceil(numericValue / 50);
            const duration = 2000;
            const stepTime = duration / (numericValue / increment);
            
            const counter = setInterval(() => {
                currentNumber += increment;
                if (currentNumber >= numericValue) {
                    currentNumber = numericValue;
                    clearInterval(counter);
                }
                statNumber.textContent = currentNumber + (isPlus ? '+' : '');
            }, stepTime);
            
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statItems = document.querySelectorAll('.stat-item');
statItems.forEach(item => statsObserver.observe(item));

// ==================== 
// Console Welcome Message
// ==================== 
console.log('%c Welcome to CasaNova! ', 'background: linear-gradient(135deg, #1a4d5e 0%, #2c7a8c 100%); color: white; font-size: 20px; padding: 10px 20px; border-radius: 5px;');
console.log('%c Discover Your Lifestyle ', 'color: #d4a574; font-size: 14px; font-style: italic;');

