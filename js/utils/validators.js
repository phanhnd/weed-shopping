/* 
* Kiểm tra định dạng email
* @param {string} email
* @returns {boolean}
 */

export function isValidEmail(email) {
    if(!email) return false; 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
}