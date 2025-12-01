
document.addEventListener("DOMContentLoaded", function() {
    // Image slider animation
    const slides = document.querySelector('.slides');
    const images = document.querySelectorAll('.slides img');
    const numImages = images.length;
    let currentIndex = 0;

    function showNextImage() {
        currentIndex = (currentIndex + 1) % numImages;
        slides.style.transform = `translateX(-${currentIndex * (100 / numImages)}%)`;
    }

    setInterval(showNextImage, 3000); // Change image every 3 seconds
});
