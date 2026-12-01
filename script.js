
let images = document.querySelectorAll(".gallery img");

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    showImage();
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function showImage() {
    document.getElementById("lightboxImage").src =
        images[currentIndex].src;
}

function changeImage(direction) {
    currentIndex = currentIndex + direction;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();
}

// Category Filter
function filterImages(category) {
    images.forEach(function(img) {
        if (category === "all" ||
            img.dataset.category === category) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}
