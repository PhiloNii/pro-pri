// ==========================================
// 1. DYNAMIC WHATSAPP ORDER GENERATOR
// ==========================================
// Pre-fills a friendly WhatsApp message to make ordering seamless
const WHATSAPP_NUMBER = "233593109733"; // Your restaurant number

function setupWhatsAppOrdering() {
  const whatsappButtons = document.querySelectorAll('a[href*="whatsapp"]');
  
  whatsappButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Default template message
      const defaultMessage = "Hello Amoko's Kitchen! 🍝 I'd like to place an order. Can I see what's fresh today?";
      const encodedMessage = encodeURIComponent(defaultMessage);
      
      // Open WhatsApp web or app
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
    });
  });
}

// ==========================================
// 2. LIVE OPEN / CLOSED STATUS TRACKER
// ==========================================
// Checks the user's current day/time against your business hours
const BUSINESS_HOURS = {
  1: { open: 8, close: 20 }, // Tuesday (8 AM - 8 PM)
  2: { open: 8, close: 20 }, // Wednesday
  3: { open: 8, close: 20 }, // Thursday
  4: { open: 8, close: 20 }, // Friday
  5: { open: 8, close: 20 }, // Saturday
  6: { open: 8, close: 21 }, // Sunday (8 AM - 9 PM)
  0: null                    // Monday (Closed)
};

function updateBusinessStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const hour = now.getHours();
  
  const todayHours = BUSINESS_HOURS[day];
  let statusText = "";
  let statusClass = "";

  // Select the container where you want to display the badge (e.g., in your header or Hours section)
  // You can add <div id="status-badge"></div> to your HTML
  const badge = document.getElementById('status-badge');
  if (!badge) return; 

  if (!todayHours) {
    statusText = "Closed (Monday)";
    statusClass = "closed";
  } else if (hour >= todayHours.open && hour < todayHours.close) {
    statusText = "Open Now • Closes at " + (todayHours.close > 12 ? (todayHours.close - 12) + "pm" : todayHours.close + "am");
    statusClass = "open";
  } else {
    statusText = "Closed • Opens tomorrow at 8:00am";
    statusClass = "closed";
  }

  badge.innerHTML = `<span class="status-indicator ${statusClass}">${statusText}</span>`;
}

// ==========================================
// 3. SMOOTH NAVIGATION SCROLLING
// ==========================================
// Allows visitors to click navigation anchors and glide smoothly down the page
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
}

// Initialize all features when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  setupWhatsAppOrdering();
  updateBusinessStatus();
  setupSmoothScrolling();
});