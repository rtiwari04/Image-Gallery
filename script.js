
// Image Gallery Data
const images = [
    {
        title: "Mountain Paradise",
        category: "nature",
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
    },
    {
        title: "Beautiful Waterfall",
        category: "nature",
        url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900"
    },
    {
        title: "Green Forest",
        category: "nature",
        url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900"
    },
    {
        title: "Ocean Waves",
        category: "nature",
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900"
    },
    {
        title: "Modern Architecture",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=900"
    },
    {
        title: "City Building",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900"
    },
    {
        title: "Urban Design",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900"
    },
    {
        title: "City Lights",
        category: "architecture",
        url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900"
    },
    {
        title: "Wild Lion",
        category: "animals",
        url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=900"
    },
    {
        title: "Beautiful Elephant",
        category: "animals",
        url: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=900"
    },
    {
        title: "Cute Fox",
        category: "animals",
        url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=900"
    },
    {
        title: "Wild Bird",
        category: "animals",
        url: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=900"
    },
    {
        title: "Modern Workspace",
        category: "technology",
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900"
    },
    {
        title: "Laptop Setup",
        category: "technology",
        url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900"
    },
    {
        title: "Computer Technology",
        category: "technology",
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900"
    },
    {
        title: "Digital Innovation",
        category: "technology",
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900"
    }
];

// DOM Elements
const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const imageCount = document.getElementById("imageCount");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxCounter = document.getElementById("lightboxCounter");

const closeBtn = document.getElementById("closeLightbox");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// Current Gallery State
let filteredImages = [...images];
let currentIndex = 0;

// Display Gallery Images
function displayImages(imageList) {

    galleryGrid.innerHTML = "";

    imageCount.textContent = `${imageList.length} Images`;

    if (imageList.length === 0) {
        galleryGrid.innerHTML = "<p>No images found.</p>";
        return;
    }

    imageList.forEach((image, index) => {

        const card = document.createElement("div");

        card.className = "gallery-card";

        card.innerHTML = `
            <img
                src="${image.url}"
                alt="${image.title}"
                loading="lazy"
            >

            <div class="card-info">
                <span>${image.category}</span>
                <h3>${image.title}</h3>
            </div>
        `;

        // Open Lightbox on Image Click
        card.addEventListener("click", () => {
            openLightbox(index);
        });

        galleryGrid.appendChild(card);

    });

}

// Category Filter Functionality
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "all") {
            filteredImages = [...images];
        } else {
            filteredImages = images.filter(image => {
                return image.category === category;
            });
        }

        displayImages(filteredImages);

    });

});

// Open Lightbox
function openLightbox(index) {

    currentIndex = index;

    updateLightbox();

    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");

    document.body.classList.add("lightbox-open");

}

// Update Lightbox Content
function updateLightbox() {

    const image = filteredImages[currentIndex];

    if (!image) return;

    lightboxImage.src = image.url;
    lightboxImage.alt = image.title;

    lightboxTitle.textContent = image.title;

    lightboxCategory.textContent =
        image.category.toUpperCase();

    lightboxCounter.textContent =
        `${currentIndex + 1} / ${filteredImages.length}`;

}

// Close Lightbox
function closeLightbox() {

    lightbox.classList.remove("show");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.classList.remove("lightbox-open");

}

// Next Image
function nextImage() {

    currentIndex++;

    if (currentIndex >= filteredImages.length) {
        currentIndex = 0;
    }

    updateLightbox();

}

// Previous Image
function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = filteredImages.length - 1;
    }

    updateLightbox();

}

// Button Events
nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);

closeBtn.addEventListener("click", closeLightbox);

// Close When Clicking Outside Image
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// Keyboard Navigation
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

});

// Initial Gallery Display
displayImages(images);