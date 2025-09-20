let navbar = document.querySelector('.navbar');
let searchForm = document.querySelector('.search-form');
let cartItem = document.querySelector('.cart-item-container');

// Navbar toggle
document.querySelector('#menu-btn').onclick = () => {
  navbar.classList.toggle('active');
  searchForm.classList.remove('active');
  cartItem.classList.remove('active');
}

// Search toggle
document.querySelector('#search-btn').onclick = () => {
  searchForm.classList.toggle('active');
  navbar.classList.remove('active');
  cartItem.classList.remove('active');
}

// Cart toggle
document.querySelector('#cart-btn').onclick = () => {
  cartItem.classList.toggle('active');
  navbar.classList.remove('active');
  searchForm.classList.remove('active');
}

// Close on scroll
window.onscroll = () => {
  navbar.classList.remove('active');
  searchForm.classList.remove('active');
  cartItem.classList.remove('active');
}

// Active nav highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
  let scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
});

// Menu slider

// ================= MENU SLIDER (Like Products Section) =================

// Select elements
const menuTrack = document.querySelector(".menu-track");
const menuBoxes = Array.from(document.querySelectorAll(".menu .box"));
const prevMenuBtn = document.querySelector(".menu-btn.prev");
const nextMenuBtn = document.querySelector(".menu-btn.next");

let itemsPerView = getItemsPerView();
let menuIndex = 0;
let menuBoxWidth;

// Clone boxes for seamless circular effect
function setupMenuSlider() {
  // Clear existing content
  menuTrack.innerHTML = "";

  // Update items per view
  itemsPerView = getItemsPerView();

  // Clone last N boxes and prepend
  for (let i = menuBoxes.length - itemsPerView; i < menuBoxes.length; i++) {
    const clone = menuBoxes[i].cloneNode(true);
    clone.classList.add("clone");
    menuTrack.appendChild(clone);
  }

  // Append original boxes
  menuBoxes.forEach(box => menuTrack.appendChild(box.cloneNode(true)));

  // Clone first N boxes and append
  for (let i = 0; i < itemsPerView; i++) {
    const clone = menuBoxes[i].cloneNode(true);
    clone.classList.add("clone");
    menuTrack.appendChild(clone);
  }

  // Update all boxes and width
  const allBoxes = Array.from(menuTrack.children);
  menuBoxWidth = allBoxes[0].offsetWidth + 20; // width + gap
  menuIndex = itemsPerView;

  // Initial position
  menuTrack.style.transition = "none";
  menuTrack.style.transform = `translateX(-${menuBoxWidth * menuIndex}px)`;
}

// Function to slide one item
function moveMenuSlider() {
  menuTrack.style.transition = "transform 0.5s ease";
  menuTrack.style.transform = `translateX(-${menuBoxWidth * menuIndex}px)`;
}

// Next button
nextMenuBtn.addEventListener("click", () => {
  menuIndex++;
  moveMenuSlider();
});

// Prev button
prevMenuBtn.addEventListener("click", () => {
  menuIndex--;
  moveMenuSlider();
});

// Infinite circular logic
menuTrack.addEventListener("transitionend", () => {
  const allBoxes = Array.from(menuTrack.children);
  if (menuIndex >= allBoxes.length - itemsPerView) {
    menuTrack.style.transition = "none";
    menuIndex = itemsPerView;
    menuTrack.style.transform = `translateX(-${menuBoxWidth * menuIndex}px)`;
  }
  if (menuIndex < itemsPerView) {
    menuTrack.style.transition = "none";
    menuIndex = allBoxes.length - (2 * itemsPerView);
    menuTrack.style.transform = `translateX(-${menuBoxWidth * menuIndex}px)`;
  }
});

// Determine items per view based on screen width
function getItemsPerView() {
  if (window.innerWidth >= 1200) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

// Handle window resize
window.addEventListener("resize", () => {
  setupMenuSlider();
});

// Initialize slider
setupMenuSlider();


//products

const productsTrack = document.querySelector(".products-track");
const productBoxes = document.querySelectorAll(".products .box");
const prevProductBtn = document.querySelector(".products-btn.prev");
const nextProductBtn = document.querySelector(".products-btn.next");

const totalProducts = productBoxes.length;

// Clone first and last boxes for seamless infinite effect
const firstClone = productBoxes[0].cloneNode(true);
const lastClone = productBoxes[totalProducts - 1].cloneNode(true);

productsTrack.appendChild(firstClone);
productsTrack.prepend(lastClone);

let productIndex = 1; // start at first actual item (because of clone)
const boxWidth = productBoxes[0].offsetWidth;

productsTrack.style.transform = `translateX(-${boxWidth * productIndex}px)`;

// Helper function to move slider
function moveSlider() {
  productsTrack.style.transition = 'transform 0.5s ease';
  productsTrack.style.transform = `translateX(-${boxWidth * productIndex}px)`;
}

// Next button
nextProductBtn.addEventListener("click", () => {
  if (productIndex >= totalProducts + 1) return; // safety check
  productIndex++;
  moveSlider();
});

// Prev button
prevProductBtn.addEventListener("click", () => {
  if (productIndex <= 0) return; // safety check
  productIndex--;
  moveSlider();
});

// Looping logic after transition ends
productsTrack.addEventListener('transitionend', () => {
  if (productIndex === 0) {
    productsTrack.style.transition = 'none';
    productIndex = totalProducts;
    productsTrack.style.transform = `translateX(-${boxWidth * productIndex}px)`;
  }
  if (productIndex === totalProducts + 1) {
    productsTrack.style.transition = 'none';
    productIndex = 1;
    productsTrack.style.transform = `translateX(-${boxWidth * productIndex}px)`;
  }
});

// Optional: update boxWidth on window resize
window.addEventListener('resize', () => {
  const newBoxWidth = productBoxes[0].offsetWidth;
  productsTrack.style.transition = 'none';
  productsTrack.style.transform = `translateX(-${newBoxWidth * productIndex}px)`;
});


//review slider
const reviewTrack = document.querySelector(".review-track");
const reviewBoxes = document.querySelectorAll(".review-track .box");

let currentIndex = 0;

function updateReviews() {
  reviewBoxes.forEach((box, i) => {
    box.classList.remove("active");
  });

  // Highlight current (center)
  reviewBoxes[currentIndex].classList.add("active");

  // Center active box
  const boxWidth = reviewBoxes[0].offsetWidth;
  const offset = (reviewTrack.offsetWidth / 2) - (boxWidth / 2);
  reviewTrack.style.transform = `translateX(${-currentIndex * boxWidth + offset}px)`;
}

function autoScroll() {
  currentIndex++;
  if (currentIndex >= reviewBoxes.length) {
    currentIndex = 0;
  }
  updateReviews();
}

// Start autoplay
updateReviews();
setInterval(autoScroll, 3000);


// const reviewSlider = document.querySelector('.review-slider');
// const reviewBoxes = Array.from(reviewSlider.children);

// // Duplicate all boxes for infinite scroll
// reviewBoxes.forEach(box => reviewSlider.appendChild(box.cloneNode(true)));

// let scrollPos = 0;
// let isPaused = false;
// let totalScrollWidth = reviewSlider.scrollWidth / 2; // only original set

// // Auto-scroll function
// function autoScroll() {
//   if (!isPaused) {
//     scrollPos += 1; // pixels per frame, adjust speed
//     if (scrollPos >= totalScrollWidth) {
//       scrollPos = 0; // loop back
//     }
//     reviewSlider.scrollLeft = scrollPos;
//   }
// }

// // Start scrolling
// let scrollInterval = setInterval(autoScroll, 20);

// // Pause on hover or touch
// reviewSlider.addEventListener('mouseenter', () => isPaused = true);
// reviewSlider.addEventListener('mouseleave', () => isPaused = false);
// reviewSlider.addEventListener('touchstart', () => isPaused = true);
// reviewSlider.addEventListener('touchend', () => isPaused = false);

// // Update width on resize
// window.addEventListener('resize', () => {
//   totalScrollWidth = reviewSlider.scrollWidth / 2;
// });

//blogs 
// Blog card scroll animation
const blogBoxes = document.querySelectorAll(".blogs .box");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

blogBoxes.forEach(box => observer.observe(box));

//About 

document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("toggleAbout");
  const aboutText = document.getElementById("aboutText");

  toggleBtn.addEventListener("click", function () {
    aboutText.classList.toggle("collapsed");
    toggleBtn.textContent = aboutText.classList.contains("collapsed")
      ? "Learn More"
      : "Show Less";
  });
});

