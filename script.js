// hero-background-setup
document.addEventListener('DOMContentLoaded', () => {
  const parallax = document.getElementById('parallax');
  const caption = document.querySelector('.caption');

  const slides = [
    { img: 'url("/All-Images/parallex-bg.jpg")', text: 'Where Quality Meets Every Corner' },
    { img: 'url("/All-Images/parallex-bg-3.jpg")', text: 'Your Trusted Real Estate Partner' },
    { img: 'url("/All-Images/interioir5.jpg")', text: 'Transforming Spaces with Style' },
    { img: 'url("/All-Images/parallex-bg-4.jpg")', text: 'Professional Cleaning You Can Rely On' }
  ];

  // Define the background color and text to show on mobile
  const mobileSlide = { 
    color: '#4190e2', // Changed to solid color for mobile
    text: 'Experience Elegance Anywhere' // Replace with your desired mobile caption
  };

  let currentIndex = 0;
  let intervalId = null;
  const mobileBreakpoint = window.matchMedia('(max-width: 900px)');

  function updateParallax() {
    if (!mobileBreakpoint.matches) {
      // Desktop behavior: slide through images
      caption.classList.remove('show');
      setTimeout(() => {
        parallax.style.backgroundImage = slides[currentIndex].img;
        caption.textContent = slides[currentIndex].text;
        caption.classList.add('show');
        currentIndex = (currentIndex + 1) % slides.length;
      }, 1000);
    } else {
      // Mobile behavior: show the specified background color
      caption.classList.remove('show');
      setTimeout(() => {
        parallax.style.backgroundImage = 'none'; // Remove background image
        parallax.style.backgroundColor = mobileSlide.color; // Set the mobile background color
        caption.textContent = mobileSlide.text; // Use the mobile-specific caption
        caption.classList.add('show');
        parallax.style.maxWidth = '900px';
        parallax.style.margin = '0 auto'; // Center the content
        if (intervalId) clearInterval(intervalId); // Stop sliding on mobile
      }, 1000);
    }
  }

  // Initial update
  updateParallax();

  // Handle media query changes
  mobileBreakpoint.addEventListener('change', (e) => {
    updateParallax();
    if (!e.matches && !intervalId) {
      // Resume sliding on desktop
      intervalId = setInterval(updateParallax, 2000); // Adjusted interval to account for fade delay
    } else if (e.matches && intervalId) {
      clearInterval(intervalId); // Stop on mobile
    }
  });

  // Start interval on desktop
  if (!mobileBreakpoint.matches) {
    intervalId = setInterval(updateParallax, 2000); // Total cycle ~3s (1s fade + 2s interval)
  }
});



// about-us-learn-more-button


document.getElementById('learn-more-btn').addEventListener('click', () => {
  window.location.href = '/About.html';
});

const button = document.getElementById('learn-more-btn');
if (button) {
  button.addEventListener('click', () => {
    window.location.href = '/About.html';
  });
} else {
  console.log('Button with ID "learn-more-btn" not found!');
}

function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}


