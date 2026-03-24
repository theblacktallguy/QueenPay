function openNav() { 
  document.getElementById("mySidenav").style.width = "250px"; 
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
}






document.addEventListener("DOMContentLoaded", function () {
  const images = [
      "All-Images/african-american-lady-safety-helmet-eyeglasses-near-building-construction.jpg",
      "All-Images/photo-1542744173-8e7e53415bb0.jpg",
      "All-Images/interior3.jpg",
      "All-Images/smiling-holding-points-bucket-cleaning-tools-young-africanamerican-cleaner-male-uniform-with-gloves-isolated-green-background_141793-135154.jpg",
      "All-Images/startup-4040169_640.jpg",
      "All-Images/team.jpg"
  ];

  let currentIndex = 0;
  const slideImage = document.getElementById("slide-image");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  function showImage(index) {
      slideImage.src = images[index];
  }

  function nextImage() {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
  }

  function prevImage() {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
  }

  // Event listeners
  nextBtn.addEventListener("click", nextImage);
  prevBtn.addEventListener("click", prevImage);

  // Auto-slide every 4 seconds
  setInterval(nextImage, 4000);

  // Initial image
  showImage(currentIndex);
});


document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.reviews-track');
  const slides = document.querySelectorAll('.slide');
  const total = slides.length;        // 3 slides
  let current = 0;

  function goTo(i) {
    current = (i % total + total) % total; // wrap
    track.style.transform = `translateX(${-current * 100}%)`;
  }

  setInterval(() => goTo(current + 1), 3000); // auto every 4s
  goTo(0);
});



