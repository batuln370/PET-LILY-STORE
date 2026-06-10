const swiper = new Swiper('.swiper', {
    direction: 'horizontal', // ✅ تصحيح الإملاء
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    breakpoints: {
        576: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
        1200: { slidesPerView: 4 }
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    scrollbar: {
        el: '.swiper-scrollbar',
    },
});




// horizontal

