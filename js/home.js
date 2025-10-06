 const heroSlider = new Swiper(".hero-slider-swiper", {
    loop: true,
    effect: 'fade',
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
  });
  
  const swiper = new Swiper(".client-slider", {
			slidesPerView: 5,
			spaceBetween: 30,
			loop: true,
			autoplay: {
				delay: 3000,
				disableOnInteraction: false,
			},
			speed: 1000,

			// 👇 Responsive breakpoints
			breakpoints: {
				0: {
					slidesPerView: 2, // sm screens (mobile)
				},
				640: {
					slidesPerView: 2, // small tablets
				},
				768: {
					slidesPerView: 3,
				},
				1024: {
					slidesPerView: 4,
				},
				1200: {
					slidesPerView: 5,
				},
			},
		});