function startSlideshow(className) {
    const slides = document.querySelectorAll(className);
    let index = 0;

    setInterval(() => {
        slides.forEach(s => s.classList.remove("active"));
        slides[index].classList.add("active");

        index++;
        if (index >= slides.length) {
            index = 0;
        }
    }, 3000);
}

startSlideshow(".tech");
startSlideshow(".prog");
startSlideshow(".prod");
startSlideshow(".yff"); 