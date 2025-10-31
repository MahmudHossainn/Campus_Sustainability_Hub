// Listings data
const listings = [
  {
    id: 1,
    title: "Calculus Textbook - 12th Edition",
    price: 45,
    type: "Sell",
    category: "Textbooks",
    condition: "Good",
    description: "Stewart's Calculus, barely used",
    icon: "📚"
  },
  {
    id: 2,
    title: "Mini Fridge - Excellent Condition",
    price: 60,
    type: "Sell",
    category: "Furniture",
    condition: "Like New",
    description: "Perfect for dorm rooms",
    icon: "❄️"
  },
  {
    id: 3,
    title: "Winter Jacket - Medium",
    price: 0,
    type: "Swap",
    category: "Clothing",
    condition: "Good",
    description: "North Face, warm and cozy",
    icon: "🧥"
  },
  {
    id: 4,
    title: "IKEA Desk & Chair Set",
    price: 80,
    type: "Sell",
    category: "Furniture",
    condition: "Good",
    description: "Great for studying",
    icon: "🪑"
  },
  {
    id: 5,
    title: "Chemistry Lab Manual",
    price: 20,
    type: "Rent",
    category: "Textbooks",
    condition: "Good",
    description: "$20 per semester",
    icon: "🧪"
  },
  {
    id: 6,
    title: "Vintage Jeans Collection",
    price: 0,
    type: "Swap",
    category: "Clothing",
    condition: "Good",
    description: "3 pairs, various sizes",
    icon: "👖"
  },
  {
    id: 7,
    title: "Microwave - Like New",
    price: 35,
    type: "Sell",
    category: "Furniture",
    condition: "Like New",
    description: "800W, barely used",
    icon: "📱"
  },
  {
    id: 8,
    title: "Programming Books Bundle",
    price: 60,
    type: "Sell",
    category: "Textbooks",
    condition: "Good",
    description: "Python, Java, C++ books",
    icon: "💻"
  },
  {
    id: 9,
    title: "Business Casual Shirts",
    price: 0,
    type: "Swap",
    category: "Clothing",
    condition: "Like New",
    description: "5 shirts, size M-L",
    icon: "👔"
  },
  {
    id: 10,
    title: "Coffee Maker",
    price: 15,
    type: "Sell",
    category: "Other",
    condition: "Good",
    description: "Keurig compatible",
    icon: "☕"
  }
];

// Category colors
const categoryColors = {
  'Textbooks': '#3b82f6',
  'Furniture': '#8b5cf6',
  'Clothing': '#ec4899',
  'Other': '#10b981'
};

// State management
let currentCategory = 'all';
let hasShownPopup = false;

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
  renderListings();
  
  // Show popup after 5 seconds if not shown yet
  setTimeout(() => {
    if (!hasShownPopup) {
      openEmailPopup();
    }
  }, 5000);
  
  // Make header sticky on scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
      header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.boxShadow = '';
    }
  });
});

// Smooth scroll to section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const headerHeight = document.getElementById('header').offsetHeight;
    const sectionTop = section.offsetTop - headerHeight;
    window.scrollTo({
      top: sectionTop,
      behavior: 'smooth'
    });
  }
}

// Email popup functions
function openEmailPopup() {
  const modal = document.getElementById('emailModal');
  modal.classList.add('active');
  hasShownPopup = true;
}

function closeEmailPopup() {
  const modal = document.getElementById('emailModal');
  modal.classList.remove('active');
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  const modal = document.getElementById('emailModal');
  if (e.target === modal) {
    closeEmailPopup();
  }
});

// Submit email form
function submitEmail(event) {
  event.preventDefault();
  
  const form = document.getElementById('emailForm');
  const emailInput = document.getElementById('emailInput');
  const studentIdInput = document.getElementById('studentIdInput');
  const email = emailInput.value;
  const studentId = studentIdInput.value;
  
  // Simple email validation
  if (!email || !email.includes('@')) {
    alert('Please enter a valid email address');
    return;
  }
  
  // Show loading state
  const modalBody = document.getElementById('modalBody');
  const originalContent = modalBody.innerHTML;
  modalBody.innerHTML = `
    <div class="success-message">
      <div class="success-icon">⏳</div>
      <h3 class="success-title">Submitting...</h3>
      <p class="success-text">Please wait while we add you to the waitlist</p>
    </div>
  `;
  
  // Submit to Formspree
  const formData = new FormData(form);
  
  fetch(form.action, {
    method: 'POST',
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  })
  .then(response => {
    if (response.ok) {
      // Success!
      hasSubmittedEmail = true;
      modalBody.innerHTML = `
        <div class="success-message">
          <div class="success-icon">✅</div>
          <h3 class="success-title">Thanks for joining! We'll be in touch soon 🌱</h3>
          <p class="success-text">Check your email for updates about our launch!</p>
          <button class="btn btn-primary" onclick="closeEmailPopup()">Close</button>
        </div>
      `;
    } else {
      throw new Error('Form submission failed');
    }
  })
  .catch(error => {
    // Error handling
    console.error('Error:', error);
    modalBody.innerHTML = `
      <div class="success-message">
        <div class="success-icon">⚠️</div>
        <h3 class="success-title">Oops! Something went wrong</h3>
        <p class="success-text">Please try again or contact us directly.</p>
        <button class="btn btn-primary" onclick="location.reload()">Try Again</button>
      </div>
    `;
  });
}

// Category filter
function filterByCategory(category) {
  currentCategory = category;
  
  // Update active tab
  const tabs = document.querySelectorAll('.category-tab');
  tabs.forEach(tab => {
    if (tab.getAttribute('data-category') === category) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });
  
  renderListings();
}

// Apply all filters
function applyFilters() {
  renderListings();
}

// Get selected filter values
function getSelectedFilters() {
  const listingTypes = Array.from(document.querySelectorAll('.filter-group input[value="Sell"], .filter-group input[value="Rent"], .filter-group input[value="Swap"]'))
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  
  const conditions = Array.from(document.querySelectorAll('.filter-group input[value="Like New"], .filter-group input[value="Good"], .filter-group input[value="Fair"]'))
    .filter(cb => cb.checked)
    .map(cb => cb.value);
  
  const priceFilter = document.getElementById('priceFilter')?.value || 'all';
  
  return { listingTypes, conditions, priceFilter };
}

// Filter listings based on criteria
function filterListings(listings) {
  const { listingTypes, conditions, priceFilter } = getSelectedFilters();
  
  return listings.filter(listing => {
    // Category filter
    if (currentCategory !== 'all' && listing.category !== currentCategory) {
      return false;
    }
    
    // Listing type filter
    if (listingTypes.length > 0 && !listingTypes.includes(listing.type)) {
      return false;
    }
    
    // Condition filter
    if (conditions.length > 0 && !conditions.includes(listing.condition)) {
      return false;
    }
    
    // Price filter
    if (priceFilter !== 'all') {
      if (priceFilter === 'free' && listing.price !== 0) {
        return false;
      } else if (priceFilter === '0-25' && (listing.price < 0 || listing.price > 25)) {
        return false;
      } else if (priceFilter === '25-50' && (listing.price < 25 || listing.price > 50)) {
        return false;
      } else if (priceFilter === '50-100' && (listing.price < 50 || listing.price > 100)) {
        return false;
      }
    }
    
    return true;
  });
}

// Render listings
function renderListings() {
  const grid = document.getElementById('listingsGrid');
  const filteredListings = filterListings(listings);
  
  if (filteredListings.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--color-text-secondary); padding: 40px;">No listings found. Try adjusting your filters.</p>';
    return;
  }
  
  grid.innerHTML = filteredListings.map(listing => {
    const priceDisplay = listing.price === 0 ? 'Free' : `$${listing.price}`;
    const categoryClass = listing.category.toLowerCase();
    const bgColor = categoryColors[listing.category];
    
    return `
      <div class="listing-card">
        <div class="listing-image" style="background: linear-gradient(135deg, ${bgColor}20, ${bgColor}40);">
          ${listing.icon}
        </div>
        <div class="listing-body">
          <div class="listing-header">
            <h3 class="listing-title">${listing.title}</h3>
            <span class="category-badge ${categoryClass}">${listing.category}</span>
          </div>
          <div class="listing-details">
            <div class="listing-price">${priceDisplay}</div>
            <div class="listing-type">${listing.type}</div>
          </div>
          <p class="listing-description">${listing.description}</p>
          <button class="contact-btn">Contact Seller</button>
        </div>
      </div>
    `;
  }).join('');
}

// Close modal with Escape key
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeEmailPopup();
  }
});