/* *
*  Format số giây thành chuối HH : MM : SS
* @param {number} totalSeconds
* @returns {string}
 */

function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (n) => String(n).padStart(2, '0');
    
    return `${pad(hours)} : ${pad(minutes)} : ${pad(seconds)}`;
}

/* *
* Khởi tạo countdown cho thanh Limited Offer
* @param {number} initalSeconds - Số giây ban đầu (mặc định 23:15:00)
 */
export function initLimitedOfferCountdown(initalSeconds = 23 * 3600 + 15 * 60) {
    const timeEl = document.querySelector('.limit-offer .time');

    if(!timeEl) return;

    let remaining = initalSeconds;
    timeEl.textContent = formatTime(remaining);

    const intervalId = setInterval(() => {
        remaining -= 1;

        if(remaining <= 0) {
            remaining = 0;
            timeEl.textContent = formatTime(0);
            clearInterval(intervalId);
            return;
        }

        timeEl.textContent = formatTime(remaining);
    }, 1000);

    window.addEventListener('beforeunload', () => {
        clearInterval(intervalId);
    });
}