import { isValidEmail } from "../../utils/validators.js";

export function initEmailReveal() {
    const emailInput = document.querySelector(".email-reveal input[type='email']");
    const revealBtn = document.querySelector(".email-reveal .reveal");

    if(!emailInput || !revealBtn) return; 

    const couponCode = "WELCOME20";
    let isRevealed = false; 

    revealBtn.addEventListener("click", function() {
        console.log('email review is running.')
        if(isRevealed) {
            navigator.clipboard.writeText(couponCode);
            const originalText = revealBtn.innerHTML; 
            revealBtn.innerHTML = "Copied!";
            setTimeout(() => {
                revealBtn.innerHTML = originalText; 
            }, 2000);
            return; 
        }

        const emailValue = emailInput.value; 

        if(!isValidEmail(emailValue)) {
            alert("Please enter a valid email!");
            return; 
        }

        //Neu hop le -> hien thi ma
        emailInput.value = couponCode; 
        emailInput.readOnly = true; 
        emailInput.style.fontWeight = "bold";
        emailInput.style.letterSpacing = "2px";
        emailInput.style.color = "#17a323";

        revealBtn.innerHTML = "Copy code";
        isRevealed = true; 
    })
}