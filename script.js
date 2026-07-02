/* ============================================
   Brew Haven Cafe - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 800);
  });
  // Fallback: hide preloader after 3s even if load event already fired
  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 3000);

  /* ---------- Sticky Navigation ---------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  function handleScroll() {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // initial check

  /* ---------- Mobile Menu Toggle ---------- */
  navToggle.addEventListener('click', () => {
    const isActive = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isActive);
    document.body.style.overflow = isActive ? 'hidden' : '';
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---------- Active Navigation Link ---------- */
  const sections = document.querySelectorAll('section[id], header[id]');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 150;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink);

  /* ---------- Dark/Light Mode Toggle ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');

  // Check for saved theme preference or system preference
  function getPreferredTheme() {
    const saved = localStorage.getItem('brewhaven-theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      themeIcon.className = 'fas fa-sun';
    } else {
      themeIcon.className = 'fas fa-moon';
    }
    localStorage.setItem('brewhaven-theme', theme);
  }

  applyTheme(getPreferredTheme());

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ---------- Scroll to Top Button ---------- */
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  function toggleScrollTopBtn() {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', toggleScrollTopBtn);

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Scroll Reveal Animations ---------- */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ---------- Menu Category Filter ---------- */
  const menuFilters = document.querySelectorAll('.menu-filter');
  const menuItems = document.querySelectorAll('.menu-item');

  menuFilters.forEach(filter => {
    filter.addEventListener('click', () => {
      // Update active filter
      menuFilters.forEach(f => {
        f.classList.remove('active');
        f.setAttribute('aria-selected', 'false');
      });
      filter.classList.add('active');
      filter.setAttribute('aria-selected', 'true');

      const category = filter.dataset.category;

      menuItems.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
          item.classList.remove('hidden');
          // Re-trigger reveal animation
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              item.style.transition = 'all 0.4s ease';
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            });
          });
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ---------- Shopping Cart / Order System ---------- */
  const cart = [];
  const cartItemsContainer = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartTax = document.getElementById('cartTax');
  const cartGrandTotal = document.getElementById('cartGrandTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutModal = document.getElementById('checkoutModal');
  const modalClose = document.getElementById('modalClose');
  const modalCloseBtn = checkoutModal.querySelector('.modal-close');

  // Add to cart buttons
  document.querySelectorAll('.btn-order').forEach(btn => {
    btn.addEventListener('click', () => {
      const itemName = btn.dataset.item;
      const itemPrice = parseFloat(btn.dataset.price);
      addToCart(itemName, itemPrice);
    });
  });

  function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    renderCart();
    showToast(name + ' added to order!');
  }

  function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
  }

  function updateQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    renderCart();
  }

  function renderCart() {
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="cart-empty">Your cart is empty. Browse our menu to add items!</p>';
      cartTotal.style.display = 'none';
      checkoutBtn.style.display = 'none';
      return;
    }

    let html = '';
    let subtotal = 0;

    cart.forEach((item, index) => {
      const itemTotal = item.price * item.qty;
      subtotal += itemTotal;
      html += `
        <div class="cart-item">
          <div class="cart-item-info">
            <div class="cart-item-qty">
              <button onclick="window.updateCartQty(${index}, -1)" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button onclick="window.updateCartQty(${index}, 1)" aria-label="Increase quantity">+</button>
            </div>
            <span class="cart-item-name">${item.name}</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <span class="cart-item-price">$${itemTotal.toFixed(2)}</span>
            <button class="cart-item-remove" onclick="window.removeCartItem(${index})" aria-label="Remove ${item.name}">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </div>
      `;
    });

    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    cartItemsContainer.innerHTML = html;
    cartSubtotal.textContent = '$' + subtotal.toFixed(2);
    cartTax.textContent = '$' + tax.toFixed(2);
    cartGrandTotal.textContent = '$' + total.toFixed(2);
    cartTotal.style.display = 'block';
    checkoutBtn.style.display = 'flex';
  }

  // Expose to global scope for inline onclick handlers
  window.updateCartQty = updateQty;
  window.removeCartItem = removeFromCart;

  // Checkout
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) return;
    const total = cartGrandTotal.textContent;
    document.getElementById('modalMessage').textContent =
      'Your order of ' + total + ' has been confirmed. We\'ll have it ready for pickup shortly!';
    checkoutModal.classList.add('active');
    checkoutModal.setAttribute('aria-hidden', 'false');
  });

  function closeModal() {
    checkoutModal.classList.remove('active');
    checkoutModal.setAttribute('aria-hidden', 'true');
    cart.length = 0;
    renderCart();
  }

  modalClose.addEventListener('click', closeModal);
  modalCloseBtn.addEventListener('click', closeModal);
  checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeModal();
  });

  /* ---------- Toast Notification ---------- */
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimeout;

  function showToast(message) {
    clearTimeout(toastTimeout);
    toastMessage.textContent = message;
    toast.classList.add('show');
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  /* ---------- Gallery Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const lightboxPrev = lightbox.querySelector('.lightbox-prev');
  const lightboxNext = lightbox.querySelector('.lightbox-next');
  const galleryItems = document.querySelectorAll('.gallery-item');
  let currentGalleryIndex = 0;

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      currentGalleryIndex = index;
      openLightbox(item);
    });
  });

  function openLightbox(item) {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-overlay span');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : '';
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryItems.length) % galleryItems.length;
    openLightbox(galleryItems[currentGalleryIndex]);
  });

  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryItems.length;
    openLightbox(galleryItems[currentGalleryIndex]);
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev.click();
    if (e.key === 'ArrowRight') lightboxNext.click();
  });

  /* ---------- Contact Form ---------- */
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.querySelector('#contactName').value;
    showToast('Thank you, ' + name + '! Your message has been sent.');
    contactForm.reset();
  });

  /* ---------- Reservation Form ---------- */
  const reservationForm = document.getElementById('reservationForm');
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = reservationForm.querySelector('#resName').value;
    const date = reservationForm.querySelector('#resDate').value;
    const time = reservationForm.querySelector('#resTime').value;
    const guests = reservationForm.querySelector('#resGuests').value;

    document.getElementById('modalTitle').textContent = 'Reservation Confirmed!';
    document.getElementById('modalMessage').textContent =
      'Thank you, ' + name + '! Your table for ' + guests + ' has been reserved on ' + date + ' at ' + time + '. See you soon!';
    checkoutModal.classList.add('active');
    checkoutModal.setAttribute('aria-hidden', 'false');
    reservationForm.reset();
  });

  /* ---------- Newsletter Form ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thanks for subscribing! Check your email for a welcome offer.');
    newsletterForm.reset();
  });

  /* ---------- Set Min Date for Reservation ---------- */
  const resDate = document.getElementById('resDate');
  const today = new Date().toISOString().split('T')[0];
  resDate.setAttribute('min', today);

  /* ---------- Smooth Scroll for Safari ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
