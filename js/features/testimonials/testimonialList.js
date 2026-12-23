import { renderTestimonialCard } from "../../components/testimonialCard.js";
import { fetchTestimonials } from "../../services/testimonialApi.js";

export async function initTestimonialList() {
    //1. Lay DOM element
    const testimonialList = document.querySelector('.testimonials-list');
    
    //2. Phong thu: trang khong co section nay thi dung
    if(!testimonialList) return; 

    //3. Lay du lieu 
    const testimonials = await fetchTestimonials();
    if(testimonials.length === 0) return; 

    //4. Render bang .map().join('') - toi uu hon += trong vong lap 
    testimonialList.innerHTML = testimonials
        .map(testimonial => renderTestimonialCard(testimonial))
        .join('');
}