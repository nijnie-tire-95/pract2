// Класс для управления магазином
class OtMensStore {
  constructor() {
    this.products = [
      { 
        id: 1, 
        name: "Футболка Valentino", 
        price: 3490, 
        image: "file:///C:/Users/tigra/Downloads/Telegram%20Desktop/photo_2026-02-12_12-23-28.jpg",
        description: "Классическая черная футболка из 100% хлопка"
      },
      { 
        id: 2, 
        name: "Футболка Amiri", 
        price: 3490, 
        image: "file:///C:/Users/tigra/Downloads/Telegram%20Desktop/photo_2026-02-12_12-23-25.jpg",
        description: "Премиум белая футболка премиум качества"
      },
      { 
        id: 3, 
        name: "Футболка Colorful", 
        price: 1590, 
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&h=500&q=80",
        description: "Яркая цветная футболка с уникальным дизайном"
      },
      { 
        id: 4, 
        name: "Футболка Graphic Print", 
        price: 1790, 
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=400&h=500&q=80",
        description: "Футболка с графическим принтом"
      },
      { 
        id: 5, 
        name: "Футболка Minimalist", 
        price: 1390, 
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=400&h=500&q=80",
        description: "Минималистичная футболка в сдержанном стиле"
      },
      { 
        id: 6, 
        name: "Футболка Street Style", 
        price: 1890, 
        image: "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=400&h=500&q=80",
        description: "Уличный стиль с ярким дизайном"
      },
      { 
        id: 7, 
        name: "Футболка Oversized", 
        price: 1690, 
        image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=400&h=500&q=80",
        description: "Оверсайз футболка для комфорта"
      },
      { 
        id: 8, 
        name: "Футболка Vintage", 
        price: 1990, 
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&h=500&q=80",
        description: "Винтажная футболка с ретро принтом"
      }
    ];
    
    this.cart = this.loadCart();
    this.init();
  }

  // Инициализация
  init() {
    this.cacheElements();
    this.bindEvents();
    this.renderProducts();
    this.updateCart();
  }

  // Кэширование DOM элементов
  cacheElements() {
    this.elements = {
      productsContainer: document.getElementById('products-container'),
      cartCount: document.getElementById('cart-count'),
      cartModal: document.getElementById('cart-modal'),
      cartItems: document.getElementById('cart-items'),
      totalPrice: document.getElementById('total-price'),
      checkoutBtn: document.getElementById('checkout-btn'),
      orderModal: document.getElementById('order-modal'),
      cartIcon: document.getElementById('cart-icon'),
      closeCart: document.getElementById('close-cart'),
      closeOrder: document.getElementById('close-order'),
      closeOrderBtn: document.getElementById('close-order-btn')
    };
  }

  // Привязка событий
  bindEvents() {
    this.elements.cartIcon.addEventListener('click', () => this.openCart());
    this.elements.closeCart.addEventListener('click', () => this.closeCart());
    this.elements.closeOrder.addEventListener('click', () => this.closeOrder());
    this.elements.closeOrderBtn.addEventListener('click', () => this.closeOrder());
    this.elements.checkoutBtn.addEventListener('click', () => this.checkout());
    
    // Закрытие модалок при клике вне контента
    this.elements.cartModal.addEventListener('click', (e) => {
      if (e.target === this.elements.cartModal || e.target.classList.contains('modal-backdrop')) {
        this.closeCart();
      }
    });
    
    this.elements.orderModal.addEventListener('click', (e) => {
      if (e.target === this.elements.orderModal || e.target.classList.contains('modal-backdrop')) {
        this.closeOrder();
      }
    });

    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Закрытие модалок по Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeCart();
        this.closeOrder();
      }
    });
  }

  // Отображение товаров
  renderProducts() {
    this.elements.productsContainer.innerHTML = '';
    
    this.products.forEach((product, index) => {
      const card = this.createProductCard(product, index);
      this.elements.productsContainer.appendChild(card);
    });
  }

  // Создание карточки товара
  createProductCard(product, index) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
      <div class="product-image-wrapper">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-card-content">
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <p class="price">${product.price.toLocaleString('ru-RU')} ₽</p>
        <button class="add-to-cart" onclick="store.addToCart(${product.id})" aria-label="Добавить ${product.name} в корзину">
          В корзину
        </button>
      </div>
    `;
    return card;
  }

  // Добавление в корзину
  addToCart(productId) {
    const product = this.products.find(p => p.id === productId);
    if (!product) return;

    this.cart.push({ ...product, cartId: Date.now() });
    this.saveCart();
    this.updateCart();
    this.showNotification(`✅ ${product.name} добавлен в корзину!`, 'success');
    
    // Анимация кнопки
    const button = event?.target || document.querySelector(`[onclick*="addToCart(${productId})"]`);
    if (button) {
      button.classList.add('added');
      setTimeout(() => {
        button.classList.remove('added');
      }, 2000);
    }
  }

  // Удаление из корзины
  removeFromCart(cartId) {
    const item = this.cart.find(item => item.cartId === cartId);
    if (item) {
      this.cart = this.cart.filter(item => item.cartId !== cartId);
      this.saveCart();
      this.updateCart();
      this.showNotification(`🗑️ ${item.name} удалён из корзины`, 'info');
    }
  }

  // Обновление корзины
  updateCart() {
    this.elements.cartCount.textContent = this.cart.length;
    this.elements.cartCount.style.display = this.cart.length > 0 ? 'inline-block' : 'none';
    this.renderCart();
    this.updateTotal();
    
    // Обновление состояния кнопки оформления заказа
    const checkoutBtn = this.elements.checkoutBtn;
    if (checkoutBtn) {
      checkoutBtn.disabled = false; // Всегда разблокируем для возможности показать сообщение
    }
  }

  // Отображение корзины
  renderCart() {
    this.elements.cartItems.innerHTML = '';
    
    if (this.cart.length === 0) {
      this.elements.cartItems.innerHTML = `
        <div class="empty-cart">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <p>Корзина пуста</p>
        </div>
      `;
      return;
    }

    this.cart.forEach((item) => {
      const itemEl = this.createCartItem(item);
      this.elements.cartItems.appendChild(itemEl);
    });
  }

  // Создание элемента корзины
  createCartItem(item) {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price.toLocaleString('ru-RU')} ₽</div>
      </div>
      <div class="cart-item-actions">
        <button class="remove-btn" onclick="store.removeFromCart(${item.cartId})" aria-label="Удалить ${item.name}">
          ✕
        </button>
      </div>
    `;
    return itemEl;
  }

  // Подсчёт общей суммы
  updateTotal() {
    const total = this.cart.reduce((sum, item) => sum + item.price, 0);
    this.elements.totalPrice.textContent = total.toLocaleString('ru-RU');
  }

  // Открытие корзины
  openCart() {
    this.updateCart();
    this.elements.cartModal.classList.add('active');
    this.elements.cartModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  // Закрытие корзины
  closeCart() {
    this.elements.cartModal.classList.remove('active');
    this.elements.cartModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Закрытие модалки заказа
  closeOrder() {
    this.elements.orderModal.classList.remove('active');
    this.elements.orderModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Оформление заказа
  checkout() {
    // Проверка наличия товаров в корзине
    if (this.cart.length === 0) {
      this.showNotification('⚠️ Корзина пуста! Добавьте товары перед оформлением заказа.', 'warning');
      return;
    }

    // Блокировка кнопки во время обработки
    const checkoutBtn = this.elements.checkoutBtn;
    const originalText = checkoutBtn.innerHTML;
    checkoutBtn.disabled = true;
    checkoutBtn.style.opacity = '0.7';
    checkoutBtn.style.cursor = 'not-allowed';
    checkoutBtn.innerHTML = '<span>Обработка...</span>';

    // Вычисление общей суммы
    const total = this.cart.reduce((sum, item) => sum + item.price, 0);
    const itemsCount = this.cart.length;
    
    // Сохранение информации о заказе (можно отправить на сервер)
    const orderData = {
      items: this.cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price
      })),
      total: total,
      count: itemsCount,
      date: new Date().toISOString()
    };

    // Симуляция отправки заказа (в реальном приложении здесь был бы запрос к серверу)
    setTimeout(() => {
      // Восстановление кнопки
      checkoutBtn.disabled = false;
      checkoutBtn.style.opacity = '1';
      checkoutBtn.style.cursor = 'pointer';
      checkoutBtn.innerHTML = originalText;

      // Закрытие корзины
      this.closeCart();
      
      // Очистка корзины
      this.cart = [];
      this.saveCart();
      this.updateCart();
      
      // Показ модалки подтверждения
      setTimeout(() => {
        this.elements.orderModal.classList.add('active');
        this.elements.orderModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        
        // Показ информации о заказе в консоли (для отладки)
        console.log('Заказ оформлен:', orderData);
        
        // Можно отправить данные на сервер:
        // fetch('/api/orders', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(orderData)
        // });
      }, 300);
    }, 1000); // Симуляция задержки обработки
  }

  // Показ уведомления
  showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    const icons = {
      success: '✅',
      warning: '⚠️',
      info: 'ℹ️',
      error: '❌'
    };
    
    notification.innerHTML = `
      <span class="notification-icon">${icons[type] || icons.success}</span>
      <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Анимация появления
    requestAnimationFrame(() => {
      notification.classList.add('show');
    });
    
    // Удаление через 3 секунды
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  // Сохранение корзины в localStorage
  saveCart() {
    try {
      localStorage.setItem('otmens_cart', JSON.stringify(this.cart));
    } catch (e) {
      console.warn('Не удалось сохранить корзину:', e);
    }
  }

  // Загрузка корзины из localStorage
  loadCart() {
    try {
      const saved = localStorage.getItem('otmens_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.warn('Не удалось загрузить корзину:', e);
      return [];
    }
  }
}

// Инициализация при загрузке DOM
let store;
document.addEventListener('DOMContentLoaded', () => {
  store = new OtMensStore();
  
  // Анимация появления элементов при скролле
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Наблюдение за карточками товаров
  document.querySelectorAll('.product-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });

  // Индикатор прокрутки
  const scrollProgress = document.querySelector('.scroll-progress');
  const scrollIndicator = document.querySelector('.scroll-indicator');
  
  function updateScrollProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    if (scrollProgress) {
      scrollProgress.style.width = scrolled + '%';
    }
  }

  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress();

  // Кнопка "Наверх"
  const scrollToTopBtn = document.getElementById('scroll-to-top');
  
  function toggleScrollToTop() {
    if (window.scrollY > 300) {
      scrollToTopBtn?.classList.add('visible');
    } else {
      scrollToTopBtn?.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', toggleScrollToTop);
  toggleScrollToTop();

  scrollToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Эффект для header при скролле
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    
    if (currentScroll > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // Параллакс эффект для hero
  const heroContent = document.querySelector('.hero-content');
  
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
      heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
  });

  // Магнитный эффект для карточек товаров
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-16px) scale(1.03)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });


  // Плавная анимация для всех fade-in элементов
  const fadeElements = document.querySelectorAll('.fade-in-up');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => fadeObserver.observe(el));

  // Эффект ripple для кнопок
  const buttons = document.querySelectorAll('.btn, .add-to-cart, .cart-btn');
  
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Анимация счетчиков статистики
  const animateCounter = (element, target, suffix = '') => {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target + suffix;
      }
    };

    updateCounter();
  };

  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
        entry.target.classList.add('animated');
        const target = parseInt(entry.target.getAttribute('data-target'));
        const suffix = entry.target.textContent.includes('+') ? '+' : 
                     entry.target.textContent.includes('/') ? '/7' : '';
        animateCounter(entry.target, target, suffix);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => {
    statsObserver.observe(stat);
  });

  // Эффект частиц при клике
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    let animationId = null;

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 4 + 2;
        this.speedX = Math.random() * 6 - 3;
        this.speedY = Math.random() * 6 - 3;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.02;
        this.color = `hsl(${Math.random() * 60 + 200}, 70%, 60%)`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;
        this.size *= 0.98;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    function createParticles(x, y) {
      for (let i = 0; i < 15; i++) {
        particles.push(new Particle(x, y));
      }
      canvas.classList.add('active');
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        
        if (particles[i].life <= 0 || particles[i].size < 0.5) {
          particles.splice(i, 1);
        }
      }

      if (particles.length > 0) {
        animationId = requestAnimationFrame(animateParticles);
      } else {
        canvas.classList.remove('active');
      }
    }

    document.addEventListener('click', (e) => {
      createParticles(e.clientX, e.clientY);
      if (!animationId) {
        animateParticles();
      }
    });

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }

  // Загрузчик страницы
  const loader = document.getElementById('page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => {
          loader.style.display = 'none';
        }, 500);
      }, 1000);
    });
  }

  // Эффект печатания для hero заголовка (опционально)
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle && false) { // Отключено по умолчанию
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.opacity = '1';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    };
    setTimeout(typeWriter, 500);
  }
});
// Сохранение корзины в localStorage
function saveCartToStorage() {
    const cartData = {
        cart: cart,
        cartCount: cartCount,
        totalPrice: totalPrice
    };
    
    localStorage.setItem('otmensCart', JSON.stringify(cartData));
}

// Загрузка корзины из localStorage
function loadCartFromStorage() {
    const cartData = JSON.parse(localStorage.getItem('otmensCart'));
    
    if (cartData) {
        cart = cartData.cart || [];
        cartCount = cartData.cartCount || 0;
        totalPrice = cartData.totalPrice || 0;
    }
}