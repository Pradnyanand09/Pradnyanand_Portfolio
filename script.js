// ===== PORTFOLIO WEBSITE JAVASCRIPT =====

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initLoadingScreen();
    initNavigation();
    initScrollAnimations();
    initProjectModals();
    initContactForm();
    initScrollToTop();
    initSkillInteractions();
    initParallaxEffects();
    initTypewriterEffect();
    initParticleEffects();
    initScrollProgress();
});

// ===== LOADING SCREEN =====
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const progressBar = document.querySelector('.progress-bar');
    
    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
        }
        progressBar.style.width = progress + '%';
    }, 100);
    
    // Simulate loading time
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        // Remove from DOM after animation
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 2500);
}

// ===== NAVIGATION =====
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Active navigation highlighting
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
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

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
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
    
    // Observe all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Observe skill items for staggered animation
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
    
    // Observe project cards for staggered animation
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
        observer.observe(card);
    });
}

// ===== PROJECT MODALS =====
function initProjectModals() {
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    const modalDemoLink = document.getElementById('modalDemoLink');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Project details data
    const projectDetails = {
        adhyayana: {
            title: "Adhyayana.ai - AI-Powered Learning Platform",
            demoLink: "https://adhyayana.ai",
            content: `
                <div class="project-modal-content">
                    <div class="project-overview">
                        <h4>Project Overview</h4>
                        <p>An intelligent educational platform that personalizes learning experiences using advanced AI algorithms and natural language processing. The system adapts to individual learning styles and provides targeted recommendations.</p>
                    </div>
                    
                    <div class="project-features">
                        <h4>Key Features</h4>
                        <ul>
                            <li>🎯 Personalized learning paths using ML algorithms</li>
                            <li>💬 AI-powered tutoring and Q&A system</li>
                            <li>📊 Real-time progress tracking and analytics</li>
                            <li>🔍 Intelligent content search and recommendations</li>
                            <li>📱 Responsive design for all devices</li>
                        </ul>
                    </div>
                    
                    <div class="project-tech-details">
                        <h4>Technical Implementation</h4>
                        <ul>
                            <li><strong>Frontend:</strong> React with TypeScript, Material-UI</li>
                            <li><strong>Backend:</strong> FastAPI with Python, MongoDB</li>
                            <li><strong>AI/ML:</strong> Custom NLP models, recommendation systems</li>
                            <li><strong>Deployment:</strong> Docker, AWS, CI/CD pipeline</li>
                        </ul>
                    </div>
                    
                    <div class="project-challenges">
                        <h4>Challenges & Solutions</h4>
                        <p>Implemented efficient recommendation algorithms to handle large-scale user data while maintaining real-time performance. Used advanced caching strategies and optimized database queries for better user experience.</p>
                    </div>
                </div>
            `
        },
        potato: {
            title: "Potato Disease Classification System",
            demoLink: "https://potato-disease-demo.com",
            content: `
                <div class="project-modal-content">
                    <div class="project-overview">
                        <h4>Project Overview</h4>
                        <p>A computer vision system that accurately classifies potato diseases using deep learning. Built for agricultural applications to help farmers identify and treat plant diseases early.</p>
                    </div>
                    
                    <div class="project-features">
                        <h4>Key Features</h4>
                        <ul>
                            <li>🔍 Real-time disease detection from images</li>
                            <li>📱 Mobile-friendly web application</li>
                            <li>📊 Detailed disease information and treatment tips</li>
                            <li>🎯 High accuracy classification (95%+)</li>
                            <li>📈 Batch processing for multiple images</li>
                        </ul>
                    </div>
                    
                    <div class="project-tech-details">
                        <h4>Technical Implementation</h4>
                        <ul>
                            <li><strong>AI Model:</strong> Custom CNN architecture with TensorFlow</li>
                            <li><strong>Frontend:</strong> Streamlit for rapid prototyping</li>
                            <li><strong>Data:</strong> 10,000+ labeled potato disease images</li>
                            <li><strong>Deployment:</strong> Streamlit Cloud with model optimization</li>
                        </ul>
                    </div>
                    
                    <div class="project-impact">
                        <h4>Impact & Results</h4>
                        <p>Achieved 95%+ accuracy in disease classification, helping farmers reduce crop losses. The system can identify 5 different potato diseases and provide treatment recommendations.</p>
                    </div>
                </div>
            `
        },
        alexa: {
            title: "Alexa Sentiment Analysis System",
            demoLink: "https://alexa-sentiment-demo.com",
            content: `
                <div class="project-modal-content">
                    <div class="project-overview">
                        <h4>Project Overview</h4>
                        <p>Advanced sentiment analysis system for Amazon Alexa product reviews using NLP and machine learning. Handles imbalanced datasets and provides detailed sentiment insights.</p>
                    </div>
                    
                    <div class="project-features">
                        <h4>Key Features</h4>
                        <ul>
                            <li>😊 Multi-class sentiment classification</li>
                            <li>⚖️ Balanced accuracy on imbalanced datasets</li>
                            <li>📊 Detailed sentiment analytics dashboard</li>
                            <li>🔍 Aspect-based sentiment analysis</li>
                            <li>📈 Real-time processing capabilities</li>
                        </ul>
                    </div>
                    
                    <div class="project-tech-details">
                        <h4>Technical Implementation</h4>
                        <ul>
                            <li><strong>ML Models:</strong> XGBoost, BERT, custom NLP pipelines</li>
                            <li><strong>Frontend:</strong> Streamlit with interactive visualizations</li>
                            <li><strong>Data Processing:</strong> Pandas, NLTK, spaCy</li>
                            <li><strong>Evaluation:</strong> Balanced accuracy, F1-score, confusion matrices</li>
                        </ul>
                    </div>
                    
                    <div class="project-results">
                        <h4>Results & Performance</h4>
                        <p>Achieved 87% balanced accuracy on highly imbalanced sentiment data. Successfully handled class imbalance using SMOTE and ensemble methods.</p>
                    </div>
                </div>
            `
        },
        'medical-chat-bot': {
            title: "Medical AI Chatbot with RAG",
            demoLink: "https://medical-chatbot-demo.com",
            content: `
                <div class="project-modal-content">
                    <div class="project-overview">
                        <h4>Project Overview</h4>
                        <p>RAG-based AI chatbot that provides accurate medical information using a curated knowledge base. Built with LangChain, Google Gemini, and Pinecone for reliable medical Q&A.</p>
                    </div>
                    
                    <div class="project-features">
                        <h4>Key Features</h4>
                        <ul>
                            <li>🏥 Medical knowledge base integration</li>
                            <li>🔍 RAG-powered accurate responses</li>
                            <li>💬 Natural conversation flow</li>
                            <li>📚 Source citation and references</li>
                            <li>🛡️ Safety disclaimers and warnings</li>
                        </ul>
                    </div>
                    
                    <div class="project-tech-details">
                        <h4>Technical Implementation</h4>
                        <ul>
                            <li><strong>AI Framework:</strong> LangChain with Google Gemini 2.5</li>
                            <li><strong>Vector Database:</strong> Pinecone for semantic search</li>
                            <li><strong>Backend:</strong> Flask with Python</li>
                            <li><strong>Knowledge Base:</strong> Curated medical textbooks and guidelines</li>
                        </ul>
                    </div>
                    
                    <div class="project-innovation">
                        <h4>Innovation & Impact</h4>
                        <p>Implemented advanced RAG techniques for medical information retrieval, ensuring accuracy while maintaining conversational quality. The system provides reliable medical information with proper disclaimers.</p>
                    </div>
                </div>
            `
        },
        'yt-comment': {
            title: "YouTube Comment Analyzer",
            demoLink: "https://yt-comment-analyzer.com",
            content: `
                <div class="project-modal-content">
                    <div class="project-overview">
                        <h4>Project Overview</h4>
                        <p>Intelligent Streamlit application that analyzes YouTube comments using Gemini 2.5 via LangChain. Provides sentiment analysis, discussion summaries, and visual insights.</p>
                    </div>
                    
                    <div class="project-features">
                        <h4>Key Features</h4>
                        <ul>
                            <li>📺 YouTube API integration</li>
                            <li>🧠 AI-powered comment analysis</li>
                            <li>📊 Sentiment breakdown and visualization</li>
                            <li>📝 Discussion summarization</li>
                            <li>🔍 JSON parsing and data cleaning</li>
                        </ul>
                    </div>
                    
                    <div class="project-tech-details">
                        <h4>Technical Implementation</h4>
                        <ul>
                            <li><strong>AI Model:</strong> Google Gemini 2.5 via LangChain</li>
                            <li><strong>Frontend:</strong> Streamlit with Plotly visualizations</li>
                            <li><strong>APIs:</strong> YouTube Data API v3</li>
                            <li><strong>Data Processing:</strong> Pandas, JSON parsing, sentiment analysis</li>
                        </ul>
                    </div>
                    
                    <div class="project-benefits">
                        <h4>Benefits & Use Cases</h4>
                        <p>Helps content creators understand audience engagement and sentiment. Provides valuable insights for community management and content strategy development.</p>
                    </div>
                </div>
            `
        }
    };

    // Open modal on project card click
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            const details = projectDetails[projectId];
            if (!details) return;

            modalTitle.textContent = details.title;
            modalContent.innerHTML = details.content;

            if (details.demoLink) {
                modalDemoLink.href = details.demoLink;
                modalDemoLink.setAttribute('target', '_blank');
                modalDemoLink.style.display = 'inline-flex';
            } else {
                modalDemoLink.removeAttribute('href');
                modalDemoLink.style.display = 'none';
            }

            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal functionality
    window.closeProjectModal = function() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    };

    // Close modal on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProjectModal();
        }
    });

    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeProjectModal();
        }
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm.querySelector('.submit-btn');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="btn-text">Sending...</span><span class="btn-icon">⏳</span>';
        
        setTimeout(() => {
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span class="btn-text">Send Message</span><span class="btn-icon">📤</span>';
        }, 2000);
    });
}

// ===== SCROLL TO TOP =====
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== SKILL INTERACTIONS =====
function initSkillInteractions() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('click', function() {
            const skillName = this.getAttribute('data-skill');
            showSkillTooltip(this, skillName);
        });
        
        // Add hover effects
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Skill tooltip functionality
function showSkillTooltip(element, skillName) {
    // Remove existing tooltips
    const existingTooltips = document.querySelectorAll('.skill-tooltip');
    existingTooltips.forEach(tooltip => tooltip.remove());
    
    // Create tooltip
    const tooltip = document.createElement('div');
    tooltip.className = 'skill-tooltip';
    tooltip.innerHTML = `
        <h4>${skillName}</h4>
        <p>Click to see more details about this skill</p>
        <div class="tooltip-close">×</div>
    `;
    
    // Position tooltip
    const rect = element.getBoundingClientRect();
    tooltip.style.position = 'fixed';
    tooltip.style.top = rect.bottom + 10 + 'px';
    tooltip.style.left = rect.left + (rect.width / 2) - 100 + 'px';
    tooltip.style.zIndex = '1000';
    
    // Add close functionality
    tooltip.querySelector('.tooltip-close').addEventListener('click', () => {
        tooltip.remove();
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (tooltip.parentNode) {
            tooltip.remove();
        }
    }, 5000);
    
    document.body.appendChild(tooltip);
}

// ===== PARALLAX EFFECTS =====
function initParallaxEffects() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        floatingElements.forEach(element => {
            const speed = element.getAttribute('data-speed') || 1;
            const yPos = -(scrolled * speed * 0.1);
            element.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.02}deg)`;
        });
    });
}

// ===== TYPEWRITER EFFECT =====
function initTypewriterEffect() {
    const terminalLines = document.querySelectorAll('.terminal-line');
    
    terminalLines.forEach((line, index) => {
        const text = line.textContent;
        line.textContent = '';
        line.style.opacity = '1';
        
        setTimeout(() => {
            typeWriter(line, text, 0, 50);
        }, index * 1000);
    });
}

function typeWriter(element, text, i, speed) {
    if (i < text.length) {
        element.textContent += text.charAt(i);
        setTimeout(() => typeWriter(element, text, i + 1, speed), speed);
    }
}

// ===== PARTICLE EFFECTS =====
function initParticleEffects() {
    // Create floating particles
    const heroSection = document.querySelector('.hero');
    
    for (let i = 0; i < 20; i++) {
        createParticle(heroSection);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.cssText = `
        position: absolute;
        width: 4px;
        height: 4px;
        background: var(--primary-text);
        border-radius: 50%;
        opacity: 0.3;
        pointer-events: none;
        animation: float-particle 8s infinite linear;
    `;
    
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    
    container.appendChild(particle);
}

// ===== SCROLL PROGRESS =====
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-text), var(--secondary-text));
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrolled = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">×</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 255, 127, 0.9)' : 'rgba(255, 107, 107, 0.9)'};
        color: var(--primary-bg);
        padding: 15px 20px;
        border-radius: var(--border-radius);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// ===== UTILITY FUNCTIONS =====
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

// Add CSS for new elements
const additionalCSS = `
    .skill-tooltip {
        background: var(--primary-bg);
        border: 1px solid var(--primary-text);
        border-radius: var(--border-radius);
        padding: 20px;
        max-width: 250px;
        box-shadow: var(--card-shadow);
        backdrop-filter: blur(10px);
    }
    
    .skill-tooltip h4 {
        color: var(--primary-text);
        margin-bottom: 10px;
        font-size: 1.1rem;
    }
    
    .skill-tooltip p {
        color: var(--secondary-text);
        font-size: 0.9rem;
        margin-bottom: 0;
    }
    
    .tooltip-close {
        position: absolute;
        top: 10px;
        right: 15px;
        cursor: pointer;
        font-size: 1.2rem;
        color: var(--accent-color);
        transition: var(--transition);
    }
    
    .tooltip-close:hover {
        color: var(--primary-text);
        transform: scale(1.1);
    }
    
    .project-modal-content h4 {
        color: var(--primary-text);
        margin: 25px 0 15px 0;
        font-size: 1.3rem;
        border-bottom: 1px solid var(--border-color);
        padding-bottom: 8px;
    }
    
    .project-modal-content ul {
        margin: 15px 0;
        padding-left: 20px;
    }
    
    .project-modal-content li {
        margin-bottom: 8px;
        line-height: 1.6;
    }
    
    .project-overview, .project-features, .project-tech-details, .project-challenges, .project-impact, .project-results, .project-innovation, .project-benefits {
        margin-bottom: 25px;
    }
    
    @keyframes float-particle {
        0% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
        50% { opacity: 0.6; }
        100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
    }
`;

// Inject additional CSS
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);
