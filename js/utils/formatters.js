/**
 *  Format số tiền theo định dạng 1,234.56
 * @param {number|string} value - số tiền cần format
 * @return {string} - Chuỗi đã format
*/  

export function formatMoney(value) {
    return Number(value).toLocaleString('en-US', {
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2
    });
}