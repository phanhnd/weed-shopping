import { formatMoney } from "../../utils/formatters.js";

export function initPriceFilter() {
    //1. Lấy DOM elements
    const minRange = document.getElementById('min-range');
    const maxRange = document.getElementById('max-range');
    const minPriceDisplay = document.getElementById('min-price');
    const maxPriceDisplay = document.getElementById('max-price');
    const applyBtn = document.getElementById('.apply-btn');

    //2. Phòng thủ: trang không có filter thì dừng 
    if(!minRange || !maxRange || !minPriceDisplay || !maxPriceDisplay || !applyBtn) {
        return; 
    }

    //3. Hàm cập nhật giao diện khi kéo slider
    function updateSlider() {
        let minVal = parseInt(minRange.value, 10);
        let maxVal = parseInt(maxRange.value, 10);

        //Logic: không ccho phép Min vượt quá Max
        if(minVal > maxVal) {
            minRange.value = maxVal; 
            minVal = maxVal; 
        }

        //Tuong tu cho Max 
        if(maxVal < minVal) {
            maxRange.value = minVal; 
            maxVal = minVal; 
        }

        //Cập nhật text hiển thị 
        minPriceDisplay.textContent = formatMoney(minVal);
        maxPriceDisplay.textContent = formatMoney(maxVal);
    }

    //4. Gắn sự kiện cho slider
    minRange.addEventListener('input', updateSlider);
    maxRange.addEventListener('input', updateSlider);

    //5. Khởi tạo giá trị ban đầu 
    updateSlider();

    //6. Xử lý nút Apply
    applyBtn.addEventListener('click', () => {
        const min = minRange.value; 
        const max = maxRange.value; 

        const event = new CustomEvent('priceFilter:apply', {
            detail: { min: Number(min), max: Number(max) }
        });

        document.dispatchEvent(event);

        //Tạm thời alert (sẽ bỏ khi đã kết nối với productList)
        alert(`Đang lọc sản phẩm từ $${formatMoney(min)} đến $${formatMoney(max)}`);
    });
}