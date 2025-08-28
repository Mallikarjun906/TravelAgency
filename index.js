// Sidebar open/close functionality
function openNav() {
  document.getElementById("mySidebar").style.width = "250px";
}
function closeNav() {
  document.getElementById("mySidebar").style.width = "0";
}

document.addEventListener("DOMContentLoaded", function () {
  // Attach sidebar functions if elements exist
  const openBtn = document.querySelector('.openbtn');
  const closeBtn = document.querySelector('.closebtn');
  if (openBtn) openBtn.addEventListener('click', openNav);
  if (closeBtn) closeBtn.addEventListener('click', closeNav);

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  

  // Book Now button click handler (open new page)
  document.querySelectorAll('.book-button').forEach(btn => {
    btn.addEventListener('click', function () {
      // Change 'book2.html' to your booking page
      window.location.href = "book2.html";
    });
  });

  // Customize Your Plan button click handler (open new page)
  const customizeBtn = document.querySelector('.customize-button');
  if (customizeBtn) {
    customizeBtn.addEventListener('click', function () {
      // Change 'newcust.html' to your customize page
      window.location.href = "newcust.html";
    });
  }
});

function openBookingPage() {
  window.location.href = "book2.html";
}
function openCustomizePage() {
  window.location.href = "newcust.html";
}