/* const testtimonials = [
    {
        id: 1, 
        image: "images/ava6.png",
        name: "Thanos",
        star: "images/Star3.png",
        comment: "The hardest choices require the strongest wills.",
        date: "January 20, 2025"
    },
      {
        id: 2, 
        image: "images/ava3.png",
        name: "Iron Man",
        star: "images/Star3.png",
        comment: "Is it better to feared or respected? I say, is it too much to ask for both? Sometimes you gotta run before you can walk",
        date: "January 25, 2025"
    },
      {
        id: 3, 
        image: "images/ava4.png",
        name: "Captain American",
        star: "images/Star3.png",
        comment: "I Can do this all day. The price of freedom is high. It always has been.",
        date: "January 15, 2025"
    },
      {
        id: 4, 
        image: "images/ava5.png",
        name: "Spider-Man",
        star: "images/Star3.png",
        comment: "With great power comes great responsibility. If you're nothing without the suit, then you shouldn't have it.",
        date: "January 15, 2025"
    },
      {
        id: 5, 
        image: "images/ava7.png",
        name: "Doctor Strange",
        star: "images/Star3.png",
        comment: "We never lose our demons, Mordo. We only learn to live above them.",
        date: "January 15, 2025"
    },
      {
        id: 6, 
        image: "images/ava8.png",
        name: "Natasha Romanoff",
        star: "images/Star3.png",
        comment: "I've got red in my ledger. I'd like to wipe it out.",
        date: "January 15, 2025"
    },
    
];

const testimonialList = document.querySelector('.testimonials-list');

function renderTestimonials(data){
    testimonialList.innerHTML = '';

    data.forEach(testimonial => {
        const testimonialHTML = `
          <div class="testimonials-item">
                                <div class="person-comment">
                                    <div class="person">
                                        <div class="person-img"><img src="${testimonial.image}" alt="${testimonial.name}"></div>
                                        <p>${testimonial.name}</p>
                                    </div>

                                    <div class="space"></div>
                                    <div class="star">
                                        <img src="${testimonial.star}" alt="">
                                    </div>
                                    <div class="comment">
                                        <p>${testimonial.comment}</p>
                                    </div>
                                </div>

                                <div class="date-testimonial">
                                    <p>${testimonial.date}</p>
                                </div>
                            </div>
        `;
        testimonialList.innerHTML += testimonialHTML;
    });
}

renderTestimonials(testtimonials); */