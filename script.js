const swiper = new Swiper('.swiper', {
    spaceBetween: 24,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    keyboard: {
        enabled: true,
        onlyInViewport: true,
        pageUpDown: true,
    },
    grabCursor: true,
    loop: true, autoplay: {
        delay: 3000,

        disableOnInteraction: false,
    },
})