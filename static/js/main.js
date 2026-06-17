/* ========================================
   SOLÉA — Premium Shoe Boutique
   Client-Side Logic & Interactions
   ======================================== */

// Global Product Database
const PRODUCTS = [
  {
    id: "aurelia-derby",
    name: "The Aurelia Derby",
    category: "men",
    price: 490.00,
    tag: "Bestseller",
    rating: 5,
    reviewCount: 42,
    image: "images/collection-shoes.png",
    desc: "A masterclass in modern tailoring. The Aurelia Derby features a polished, hand-burnished tan leather upper with classic brogue detailing, stitched using gold-waxed thread for an elegant contrast. Finished with an ultra-comfortable leather-lined cork footbed that shapes to your foot.",
    hue: 0
  },
  {
    id: "calypso-sneaker",
    name: "The Calypso Sneaker",
    category: "men",
    price: 380.00,
    tag: "New Release",
    rating: 4,
    reviewCount: 28,
    image: "images/hero-shoe.png",
    desc: "Redefining casual luxury. Crafted from premium full-grain white calfskin leather with sleek metallic gold heel branding. Featuring direct-injection rubber soles and a memory-foam insole, the Calypso merges street fashion with couture levels of comfort.",
    hue: 0
  },
  {
    id: "selene-stiletto",
    name: "The Selene Stiletto",
    category: "women",
    price: 580.00,
    tag: "Exclusive",
    rating: 5,
    reviewCount: 19,
    image: "images/collection-shoes.png",
    desc: "A showstopping design for the night. The Selene Stiletto features a luxurious Italian velvet night-black upper, adorned with a signature hand-painted gold-leaf heel. Sleek, secure ankle straps keep you confident and glowing all evening.",
    hue: 90
  },
  {
    id: "helios-loafer",
    name: "The Helios Loafer",
    category: "men",
    price: 420.00,
    tag: "Exclusive",
    rating: 5,
    reviewCount: 31,
    image: "images/collection-shoes.png",
    desc: "Timeless sophistication. The Helios Loafer is hand-crafted from deep mahogany Italian suede. Featuring a classic brass horsebit ornament, hand-sewn apron seams, and a flexible leather outsole with rubber grip inserts for comfort in every stride.",
    hue: 190
  },
  {
    id: "solis-sandal",
    name: "The Solis Sandal",
    category: "women",
    price: 340.00,
    tag: "Bestseller",
    rating: 4,
    reviewCount: 15,
    image: "images/hero-shoe.png",
    desc: "Sunlit elegance. Hand-wrapped straps of metallic gold-leaf leather cross gracefully over the foot in this minimal silhouette. Made with a padded double-density leather sole, it is the perfect luxury companion for warm coastal afternoons.",
    hue: 45
  },
  {
    id: "zephyr-chelsea",
    name: "The Zephyr Chelsea",
    category: "men",
    price: 520.00,
    tag: "Bestseller",
    rating: 5,
    reviewCount: 24,
    image: "images/collection-shoes.png",
    desc: "Rugged yet refined. The Zephyr Chelsea boot features a sleek charcoal grey nubuck leather finish, tailored elastic side panels, and a Goodyear-welted double leather sole. Built to withstand elements without sacrificing classic Florence style.",
    hue: 280
  },
  {
    id: "bianca-mule",
    name: "The Bianca Mule",
    category: "women",
    price: 460.00,
    tag: "New Release",
    rating: 4,
    reviewCount: 12,
    image: "images/collection-shoes.png",
    desc: "Effortless glamor. The Bianca slip-on mule features a pointed toe in alabaster calfskin, punctuated by a delicate gold metal signature ring. Designed with an ultra-soft lambskin lining and a stable architectural heel.",
    hue: 330
  }
];

// Document Ready
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // 1. Navigation scroll behavior & mobile menu toggle
  initNavigation();

  // 2. Generate floating background particles
  initParticles();

  // 3. Scroll entrance animations (Intersection Observer)
  initScrollAnimations();

  // 4. Page-specific logic routing
  const pathname = window.location.pathname.replace(/\/+$/, "");
  if (pathname.endsWith("/collection") || pathname.includes("collection.html")) {
    initCollectionPage();
  } else if (pathname.endsWith("/product") || pathname.includes("product.html")) {
    initProductDetailPage();
  } else if (pathname.endsWith("/location") || pathname.includes("location.html")) {
    initBoutiquePage();
  } else if (pathname.endsWith("/contact") || pathname.includes("contact.html")) {
    initContactPage();
  }

  // 5. Global form handlers (Newsletter, etc.)
  initGlobalForms();

  // 6. Update cart badge counter on load
  updateCartBadge();
});

/* ── Global Nav & Menu ── */
function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navLinksContainer = document.getElementById("nav-links");

  // Toggle scrolled class on navbar
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile navigation trigger
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      navLinksContainer.classList.toggle("open");
    });

    // Close mobile menu when nav-links are clicked
    const links = navLinksContainer.querySelectorAll(".nav-link");
    links.forEach(link => {
      link.addEventListener("click", () => {
        navToggle.classList.remove("active");
        navLinksContainer.classList.remove("open");
      });
    });
  }

  // Django templates already mark the active page on the server.
}

/* ── Particle Background Creator ── */
function initParticles() {
  const bg = document.getElementById("particle-bg");
  if (!bg) return;

  const count = 30; // Number of floating gold particles
  for (let i = 0; i < count; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    
    // Random styling values
    const size = Math.random() * 2.5 + 1; // 1px to 3.5px
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Spread evenly across horizontal width
    particle.style.left = `${Math.random() * 100}vw`;
    
    // Random animation speed (5s to 12s) and delay
    const duration = Math.random() * 7 + 5;
    const delay = Math.random() * -10; // Start offscreen/midway immediately
    particle.style.animation = `particleFloat ${duration}s linear infinite`;
    particle.style.animationDelay = `${delay}s`;
    
    // Random gold opacity
    particle.style.opacity = Math.random() * 0.4 + 0.1;
    
    bg.appendChild(particle);
  }
}

/* ── Entrance Animations ── */
function initScrollAnimations() {
  const elements = document.querySelectorAll(".fade-in, .fade-in-left, .fade-in-right, .scale-in");
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, observerOptions);

  elements.forEach(el => observer.observe(el));
}

/* ── Collection / Store Filter & Sort ── */
function initCollectionPage() {
  const grid = document.getElementById("collection-grid");
  const countLabel = document.getElementById("product-count");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const sortSelect = document.getElementById("sort-select");

  if (!grid) return;

  // Read initial filter from URL params if present (e.g. ?filter=men)
  const urlParams = new URLSearchParams(window.location.search);
  const initialFilter = urlParams.get("filter") || "all";

  let activeFilter = initialFilter;
  let activeSort = "featured";

  // Pre-activate correct filter button on load
  filterBtns.forEach(btn => {
    if (btn.getAttribute("data-filter") === activeFilter) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  // Filter Button Listeners
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      renderProducts();
    });
  });

  // Sort Selector Listener
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      activeSort = e.target.value;
      renderProducts();
    });
  }

  // Initial render
  renderProducts();

  function renderProducts() {
    // 1. Filter
    let filtered = PRODUCTS.filter(p => {
      if (activeFilter === "all") return true;
      if (activeFilter === "exclusive") return p.tag === "Exclusive";
      return p.category === activeFilter;
    });

    // 2. Sort
    if (activeSort === "price-low") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === "price-high") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (activeSort === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    // "featured" retains default array ordering

    // Update count display
    countLabel.textContent = `Showing ${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;

    // 3. Populate HTML
    grid.innerHTML = "";
    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--color-text-muted); padding: 4rem 0;">No luxury footwear models found matching your filter selection.</div>`;
      return;
    }

    filtered.forEach((p, idx) => {
      // Build dynamic item card
      const card = document.createElement("div");
      // Add staggered animation delay
      card.className = "card fade-in visible";
      card.style.transitionDelay = `${idx * 0.05}s`;

      // Custom hue rotation filter applied inline if styling exists
      const filterStyle = p.hue !== 0 ? `filter: hue-rotate(${p.hue}deg);` : "";

      card.innerHTML = `
        <div class="card-image">
          <img src="${getStaticUrl(p.image)}" alt="${p.name}" style="${filterStyle}">
          <div class="card-overlay">
            <a href="${getPageUrl("product")}?id=${p.id}" class="btn btn-outline" style="border-color: var(--color-white); color: var(--color-white);">Quick View</a>
          </div>
        </div>
        <div class="card-body">
          <div class="card-tag">${p.tag}</div>
          <h3 class="card-title">${p.name}</h3>
          <div class="card-price">$${p.price.toFixed(2)}</div>
        </div>
      `;
      grid.appendChild(card);
    });

    // Trigger lucide icon creation if needed
    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }
}

/* ── Product Detail Page ── */
function initProductDetailPage() {
  const detailContainer = document.getElementById("product-detail-container");
  if (!detailContainer) return;

  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id") || "aurelia-derby";

  // Find product by id
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  // Update Page Title
  document.title = `${product.name} — SOLÉA | Luxury Footwear`;

  // Update Breadcrumb
  const breadcrumbName = document.getElementById("breadcrumb-product-name");
  if (breadcrumbName) {
    breadcrumbName.textContent = product.name;
  }

  // Bind values
  const detailImg = document.getElementById("detail-image");
  const detailTag = document.getElementById("detail-tag");
  const detailTitle = document.getElementById("detail-title");
  const detailPrice = document.getElementById("detail-price");
  const detailDesc = document.getElementById("detail-desc");
  const detailRating = document.getElementById("detail-rating");

  if (detailImg) {
    detailImg.src = getStaticUrl(product.image);
    detailImg.alt = product.name;
    if (product.hue !== 0) {
      detailImg.style.filter = `hue-rotate(${product.hue}deg)`;
    }
  }
  if (detailTag) detailTag.textContent = product.tag;
  if (detailTitle) detailTitle.textContent = product.name;
  if (detailPrice) detailPrice.textContent = `$${product.price.toFixed(2)}`;
  if (detailDesc) detailDesc.textContent = product.desc;

  if (detailRating) {
    const starString = "★".repeat(product.rating) + "☆".repeat(5 - product.rating);
    detailRating.innerHTML = `${starString} <span style="font-size: 0.8rem; color: var(--color-text-muted); font-weight: 300;">(${product.reviewCount} client reviews)</span>`;
  }

  // Size Button Toggle Handler
  const sizeGrid = document.getElementById("size-grid");
  if (sizeGrid) {
    sizeGrid.innerHTML = "";
    // Men vs Women sizes
    const sizes = product.category === "women" ? [36, 37, 38, 39, 40, 41] : [39, 40, 41, 42, 43, 44, 45];
    
    sizes.forEach((size, idx) => {
      const btn = document.createElement("button");
      btn.className = `size-btn ${idx === 2 ? 'active' : ''}`; // Set 3rd as default selected
      btn.textContent = size;
      btn.addEventListener("click", () => {
        sizeGrid.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });
      sizeGrid.appendChild(btn);
    });
  }

  // Add to Cart Action
  const addToCartBtn = document.getElementById("add-to-cart-btn");
  if (addToCartBtn) {
    addToCartBtn.addEventListener("click", () => {
      const activeSizeBtn = sizeGrid ? sizeGrid.querySelector(".size-btn.active") : null;
      const sizeSelected = activeSizeBtn ? activeSizeBtn.textContent : "Standard";

      // Read current cart
      let cart = JSON.parse(localStorage.getItem("solea-cart") || "[]");
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        size: sizeSelected
      });
      localStorage.setItem("solea-cart", JSON.stringify(cart));

      updateCartBadge();
      showToast(`${product.name} (EU ${sizeSelected}) added to your shopping bag.`);
    });
  }
}

/* ── Interactive Boutiques / Locations Page ── */
function initBoutiquePage() {
  const storeCards = document.querySelectorAll(".store-card");
  const storeMap = document.getElementById("store-map");
  const mapWrap = document.getElementById("map-wrap");

  if (storeCards.length === 0 || !storeMap) return;

  // Add visual active state highlight to the first store card on load
  storeCards[0].style.borderColor = "var(--color-gold)";
  storeCards[0].style.boxShadow = "var(--shadow-gold)";

  storeCards.forEach(card => {
    card.addEventListener("click", () => {
      // Remove active decoration from all cards
      storeCards.forEach(c => {
        c.style.borderColor = "var(--color-border-subtle)";
        c.style.boxShadow = "none";
      });

      // Highlight selected card
      card.style.borderColor = "var(--color-gold)";
      card.style.boxShadow = "var(--shadow-gold)";

      // Update Map Iframe source
      const mapSrc = card.getAttribute("data-map-src");
      if (mapSrc) {
        storeMap.classList.add("fade-out"); // Smooth transit
        setTimeout(() => {
          storeMap.src = mapSrc;
          storeMap.classList.remove("fade-out");
        }, 300);
      }

      // Scroll slightly on mobile
      if (window.innerWidth <= 1024) {
        mapWrap.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

/* ── Contact Page Logic ── */
function initContactPage() {
  const contactForm = document.getElementById("contact-form");
  if (!contactForm) return;

  // Prefill subject from URL if present (?subject=Private Fitting)
  const urlParams = new URLSearchParams(window.location.search);
  const initialSubject = urlParams.get("subject");

  if (initialSubject) {
    const select = document.getElementById("contact-subject");
    if (select) {
      // Find matching option
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].text.includes(initialSubject) || select.options[i].value === initialSubject) {
          select.selectedIndex = i;
          break;
        }
      }
    }
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value;
    
    // Simulate submission
    showToast(`Thank you, ${name}! Your consultation inquiry has been sent to our concierge.`);
    contactForm.reset();
  });
}

/* ── Global Form Submissions ── */
function initGlobalForms() {
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("newsletter-email").value;
      
      showToast(`Welcome! ${email} has been subscribed to the SOLÉA Inner Circle.`);
      newsletterForm.reset();
    });
  }
}

/* ── Cart Operations ── */
function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;

  const cart = JSON.parse(localStorage.getItem("solea-cart") || "[]");
  const count = cart.length;

  if (count > 0) {
    badge.textContent = count;
    badge.style.display = "flex";
    
    // Micro-animation bounce effect on changes
    badge.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.3)' },
      { transform: 'scale(1)' }
    ], {
      duration: 300,
      easing: 'ease-out'
    });
  } else {
    badge.style.display = "none";
  }
}

/* ── Toast Notification Helper ── */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  const toastText = toast.querySelector(".toast-text");
  if (toastText) {
    toastText.textContent = message;
  }

  // Display toast sliding up
  toast.classList.add("show");

  // Dismiss after 4 seconds
  setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

function getStaticUrl(path) {
  const base = window.SOLEA_STATIC_URL || "/static/";
  return `${base}${path}`.replace(/([^:]\/)\/+/g, "$1");
}

function getPageUrl(name) {
  return (window.SOLEA_URLS && window.SOLEA_URLS[name]) || `/${name}/`;
}
