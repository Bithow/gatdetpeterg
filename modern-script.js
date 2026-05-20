/**
 * GATDET PETER - MODERN MINISTRY WEBSITE
 * Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
  // ==================== 1. MOBILE NAVIGATION ====================
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger) {
    hamburger.addEventListener('click', function() {
      this.classList.toggle('active');
      navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
  }
  
  // ==================== 2. NAVIGATION SCROLL EFFECT ====================
  const navContainer = document.querySelector('.nav-container');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      navContainer.classList.add('scrolled');
    } else {
      navContainer.classList.remove('scrolled');
    }
  });
  
  // ==================== 3. ANIMATED STATS ====================
  function animateStats() {
    const stats = document.querySelectorAll('.stat-number[data-count]');
    
    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'));
      const increment = target / 60;
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = target.toLocaleString();
          clearInterval(timer);
        } else {
          stat.textContent = Math.floor(current).toLocaleString();
        }
      }, 30);
    });
  }
  
  // Trigger stats animation when in view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStats();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) observer.observe(heroStats);
  
  // ==================== 4. MUSIC FILTERS ====================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const songCards = document.querySelectorAll('.song-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      const filter = this.getAttribute('data-filter');
      
      // Filter song cards
      songCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
  
  // ==================== 5. PLAY BUTTON FUNCTIONALITY ====================
  const playBtns = document.querySelectorAll('.play-btn');
  
  playBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const icon = this.querySelector('i');
      
      if (icon.classList.contains('fa-play')) {
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
        this.style.background = 'var(--gradient-red)';
        
        // Pause other players
        playBtns.forEach(otherBtn => {
          if (otherBtn !== this) {
            otherBtn.querySelector('i').classList.remove('fa-pause');
            otherBtn.querySelector('i').classList.add('fa-play');
            otherBtn.style.background = 'var(--gradient-blue)';
          }
        });
      } else {
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
        this.style.background = 'var(--gradient-blue)';
      }
    });
  });
  
  // ==================== 6. SMOOTH SCROLL ====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
          link.classList.remove('active');
        });
        this.classList.add('active');
      }
    });
  });
  
  // ==================== 7. RESPONSIVE NAVIGATION ====================
  function handleResize() {
    if (window.innerWidth > 768) {
      if (navLinks) navLinks.style.display = 'flex';
      if (hamburger) hamburger.classList.remove('active');
    } else {
      if (navLinks) navLinks.style.display = 'none';
    }
  }
  
  window.addEventListener('resize', handleResize);
  handleResize(); // Initial call
  
  // ==================== 8. TOAST NOTIFICATIONS ====================
  window.showToast = function(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    // Style the toast
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: ${type === 'success' ? 'var(--primary-blue)' : 'var(--accent-red)'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: var(--radius-md);
      font-weight: 600;
      z-index: 10000;
      animation: slideIn 0.3s ease;
      box-shadow: var(--shadow-lg);
    `;
    
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
      toast.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };
  
  // Add toast animations to CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  
  // ==================== 9. INITIALIZE AOS ====================
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-in-out'
    });
  }
  
  console.log('🎵 Gatdet Peter Ministry Website Loaded Successfully!');
});


// ==================== 10. EVENTS FUNCTIONALITY ====================
function updateCountdown() {
  const events = [
    { id: 'countdown1', date: '2024-06-15T19:00:00' },
    // Add more events here if needed
  ];

  events.forEach(event => {
    const countdownElement = document.getElementById(event.id);
    if (!countdownElement) return;

    const targetDate = new Date(event.date).getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      countdownElement.innerHTML = '<div style="text-align: center; color: var(--accent-red); font-weight: 700;">Event Started!</div>';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days1').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours1').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes1').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds1').textContent = seconds.toString().padStart(2, '0');
  });
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call

window.addToCalendar = function(eventName, eventDate, eventLocation) {
  const calendarEvent = {
    title: eventName,
    start: eventDate,
    location: eventLocation,
    description: `Join Gatdet Peter for ${eventName} at ${eventLocation}`
  };

  // Create .ics file for download
  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${eventName}
DTSTART:${eventDate.replace(/[-:]/g, '')}
LOCATION:${eventLocation}
DESCRIPTION:Join Gatdet Peter for ${eventName} at ${eventLocation}
END:VEVENT
END:VCALENDAR`;

  const blob = new Blob([icsContent], { type: 'text/calendar' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${eventName.replace(/\s+/g, '-')}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);

  window.showToast(`✅ Added "${eventName}" to your calendar`, 'success');
};

window.setReminder = function(eventName, eventDate) {
  const reminderDate = new Date(eventDate);
  const formattedDate = reminderDate.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  
  const reminders = JSON.parse(localStorage.getItem('eventReminders') || '[]');
  reminders.push({ name: eventName, date: eventDate, timestamp: Date.now() });
  localStorage.setItem('eventReminders', JSON.stringify(reminders.slice(-10)));
  
  window.showToast(`✅ Reminder set for "${eventName}" on ${formattedDate}`, 'success');
};

window.signupForReminders = function() {
  const emailInput = document.getElementById('reminderEmail');
  const email = emailInput?.value || '';
  
  if (email && email.includes('@')) {
    const subscribers = JSON.parse(localStorage.getItem('eventSubscribers') || '[]');
    subscribers.push({ email: email, date: new Date().toISOString() });
    localStorage.setItem('eventSubscribers', JSON.stringify(subscribers.slice(-1000)));
    
    emailInput.value = '';
    window.showToast(`✅ You're subscribed to event reminders!`, 'success');
  } else {
    window.showToast('⚠️ Please enter a valid email address', 'error');
  }
};

// ==================== 11. MERCHANDISE SHOP FUNCTIONALITY ====================
let cart = JSON.parse(localStorage.getItem('ministryCart') || '[]');

function updateCart() {
  const cartItems = document.getElementById('cartItems');
  const cartCount = document.getElementById('cartCount');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTotal = document.getElementById('cartTotal');
  
  if (!cartItems) return;
  
  cartItems.innerHTML = '';
  
  if (cart.length === 0) {
    cartItems.innerHTML = '<p style="text-align: center; color: var(--gray-light); padding: 2rem;">Your cart is empty</p>';
    cartCount.textContent = '0';
    cartSubtotal.textContent = '$0.00';
    cartTotal.textContent = '$5.00';
    return;
  }
  
  let subtotal = 0;
  
  cart.forEach((item, index) => {
    subtotal += item.price * item.quantity;
    
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        <div class="cart-item-quantity">
          <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
          <span class="quantity">${item.quantity}</span>
          <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${index})">
        <i class="fas fa-trash"></i>
      </button>
    `;
    cartItems.appendChild(cartItem);
  });
  
  const shipping = 5.00;
  const total = subtotal + shipping;
  
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartTotal.textContent = `$${total.toFixed(2)}`;
  
  localStorage.setItem('ministryCart', JSON.stringify(cart));
}

window.addToCart = function(name, price, image) {
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      name: name,
      price: price,
      image: image,
      quantity: 1
    });
  }
  
  updateCart();
  window.showToast(`✅ Added "${name}" to cart`, 'success');
};

window.updateQuantity = function(index, change) {
  cart[index].quantity += change;
  
  if (cart[index].quantity < 1) {
    cart.splice(index, 1);
  }
  
  updateCart();
};

window.removeFromCart = function(index) {
  const itemName = cart[index].name;
  cart.splice(index, 1);
  updateCart();
  window.showToast(`✅ Removed "${itemName}" from cart`, 'success');
};

window.openCart = function() {
  updateCart();
  document.getElementById('cartSidebar').classList.add('active');
  document.getElementById('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeCart = function() {
  document.getElementById('cartSidebar').classList.remove('active');
  document.getElementById('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
};

window.checkout = function() {
  if (cart.length === 0) {
    window.showToast('⚠️ Your cart is empty', 'error');
    return;
  }
  
  const orderDetails = cart.map(item => 
    `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}`
  ).join('\n');
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 5.00;
  
  const whatsappMessage = `Hello! I would like to order:\n\n${orderDetails}\n\nShipping: $5.00\nTotal: $${total.toFixed(2)}\n\nPlease let me know how to proceed with payment and delivery.`;
  const encodedMessage = encodeURIComponent(whatsappMessage);
  const whatsappUrl = `https://wa.me/254700000000?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
  window.showToast('✅ Opening WhatsApp to complete your order', 'success');
};

window.orderViaWhatsApp = function(productName, price) {
  const whatsappMessage = `Hello! I would like to order: ${productName} - $${price.toFixed(2)}\n\nPlease let me know about availability and payment options.`;
  const encodedMessage = encodeURIComponent(whatsappMessage);
  const whatsappUrl = `https://wa.me/254700000000?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
  window.showToast('✅ Opening WhatsApp to order', 'success');
};

// Initialize cart
document.addEventListener('DOMContentLoaded', function() {
  updateCart();
  
  // Close cart handlers
  document.getElementById('closeCart')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay')?.addEventListener('click', closeCart);
});

// ==================== 12. BOOKING SYSTEM FUNCTIONALITY ====================
document.querySelectorAll('.booking-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    const tabId = this.getAttribute('data-tab');
    
    // Update active tab
    document.querySelectorAll('.booking-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    
    // Show/hide forms
    document.getElementById('quickInviteForm').style.display = tabId === 'quick-invite' ? 'block' : 'none';
    document.getElementById('detailedBookingForm').style.display = tabId === 'detailed-booking' ? 'block' : 'none';
  });
});

window.submitQuickInvite = function() {
  const name = document.getElementById('quickName').value;
  const organization = document.getElementById('quickOrganization').value;
  const country = document.getElementById('quickCountry').value;
  const eventType = document.getElementById('quickEventType').value;
  const date = document.getElementById('quickDate').value;
  const message = document.getElementById('quickMessage').value;
  
  if (!name || !organization || !country || !eventType || !date || !message) {
    window.showToast('⚠️ Please fill in all required fields', 'error');
    return;
  }
  
  // In a real implementation, this would send to a backend
  const invitations = JSON.parse(localStorage.getItem('bookingInvitations') || '[]');
  invitations.push({
    type: 'quick',
    name: name,
    organization: organization,
    country: country,
    eventType: eventType,
    date: date,
    message: message,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('bookingInvitations', JSON.stringify(invitations.slice(-50)));
  
  // Clear form
  document.getElementById('quickName').value = '';
  document.getElementById('quickOrganization').value = '';
  document.getElementById('quickCountry').value = '';
  document.getElementById('quickEventType').value = '';
  document.getElementById('quickDate').value = '';
  document.getElementById('quickMessage').value = '';
  
  window.showToast('✅ Your invitation has been sent! We\'ll respond within 24-48 hours.', 'success');
};

window.submitDetailedBooking = function() {
  // Similar implementation for detailed booking
  window.showToast('✅ Your booking request has been submitted! We\'ll contact you soon.', 'success');
};

// ==================== 13. TESTIMONIALS SLIDER ====================
document.addEventListener('DOMContentLoaded', function() {
  const testimonialSwiper = new Swiper('.testimonialSwiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 6000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 25,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
    grabCursor: true,
    keyboard: { enabled: true }
  });
});

// ==================== 14. CONTACT FORM ====================
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const subject = document.getElementById('contactSubject').value;
  const message = document.getElementById('contactMessage').value;
  
  if (!name || !email || !subject || !message) {
    window.showToast('⚠️ Please fill in all required fields', 'error');
    return;
  }
  
  // In a real implementation, this would send to a backend
  const contacts = JSON.parse(localStorage.getItem('contactMessages') || '[]');
  contacts.push({
    name: name,
    email: email,
    subject: subject,
    message: message,
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('contactMessages', JSON.stringify(contacts.slice(-50)));
  
  // Clear form
  document.getElementById('contactName').value = '';
  document.getElementById('contactEmail').value = '';
  document.getElementById('contactSubject').value = '';
  document.getElementById('contactMessage').value = '';
  
  window.showToast('✅ Your message has been sent! We\'ll respond soon.', 'success');
});

// ==================== 15. NEWSLETTER SUBSCRIPTION ====================
window.subscribeNewsletter = function() {
  const emailInput = document.querySelector('.newsletter-input');
  const email = emailInput?.value || '';
  
  if (email && email.includes('@')) {
    const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
    subscribers.push({ email: email, date: new Date().toISOString() });
    localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers.slice(-1000)));
    
    emailInput.value = '';
    window.showToast('✅ Thank you for subscribing to our newsletter!', 'success');
  } else {
    window.showToast('⚠️ Please enter a valid email address', 'error');
  }
};

// ==================== 16. INITIALIZE ALL FUNCTIONALITY ====================
document.addEventListener('DOMContentLoaded', function() {
  // Initialize countdown
  updateCountdown();
  
  // Initialize cart
  updateCart();
  
  // Initialize testimonial swiper
  if (typeof Swiper !== 'undefined') {
    const testimonialSwiper = new Swiper('.testimonialSwiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 6000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 25,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        },
      },
      grabCursor: true,
      keyboard: { enabled: true }
    });
  }
  
  console.log('🎵 Gatdet Peter Ministry Website - All Features Loaded!');
});