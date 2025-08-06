// Accordian JS Start

function toggleAccordion(header) {
    const clickedItem = header.closest(".accordion-item");
    const isActive = clickedItem.classList.contains("active");

    // CLOSE ALL ITEMS FIRST
    document.querySelectorAll(".custom-accordion-wrapper .accordion-item").forEach(item => {
        if (item !== clickedItem) {
            item.classList.remove("active");

            // Hide the content inside other items
            const body = item.querySelector(".accordion-body-content");
            if (body) body.style.display = "none";

            const icon = item.querySelector(".accordion-header .icon");
        }
    });

    // TOGGLE CURRENT ITEM
    const currentBody = clickedItem.querySelector(".accordion-body-content");
    const currentIcon = clickedItem.querySelector(".accordion-header .icon");

    if (isActive) {
        clickedItem.classList.remove("active");
        if (currentBody) currentBody.style.display = "none";
        // if (currentIcon) currentIcon.innerText = "+";
    } else {
        clickedItem.classList.add("active");
        if (currentBody) currentBody.style.display = "flex";
    }
}

// Accordian JS End

// Testimonials slider
$('.testimonials_slider').slick({
    infinite: true,
    arrows: false,
    dots: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
});
