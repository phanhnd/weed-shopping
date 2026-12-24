/*
1. Thử gọi API 
2. Thành công thì cache lại 
3. Lỗi thì lấy từ cache 
4. Cache cũng không có thì dùng dữ liệu cứng 
 */

import { savaReviewsToCache, getReviewsFromCache } from "./storage.js";

const API_URL = 'http://localhost:3000/reviews';

//Dữ liệu dự phòng khi cả API và cache đều lỗi 
const FALLBACK_REVIEWS = [
    {
        id: 1,
        user: "Robert Downey Jr.",
        ava: "images/usRobert.png",
        date: "January 15, 2023",
        rating: "images/3s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News..."
    },
    {
        id: 2,
        user: "Kaje Gyllenhaal",
        ava: "images/usJake.png",
        date: "January 17, 2024",
        rating: "images/2s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News..."
    },
    {
        id: 3,
        user: "Tobey Maguire",
        ava: "images/us1.png",
        date: "January 18, 2023",
        rating: "images/5s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News..."
    },
    {
        id: 4,
        user: "Tom Hardy",
        ava: "images/usTom.png",
        date: "January 19, 2024",
        rating: "images/1s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News..."
    },
    {
        id: 5,
        user: "Emma Stone",
        ava: "images/usEmma.png",
        date: "January 20, 2024",
        rating: "images/4s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News..."
    }
];

/**
 * Lấy danh sách reviews theo thứ tự ưu tiên: 
 * 1. Gọi API -> thành công thì cache lại và trả về
 * 2. API lỗi -> lấy từ cache localStorage
 * 3. Cache cũng lỗi -> dùng dữ liệu cứng (FALLBACK_REVIEWS)
 * @returns {Promise<Array>}
 */

export async function fetchReviews() {
    try {
        const response = await fetch(API_URL);
        if(!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        savaReviewsToCache(data);
        return data; 
    } catch (error) {
        console.warn('Khong the goi API reviews, thu lay tu cache:', error);

        //Thu lay tu cache
        const cached = getReviewsFromCache();
        if(cached && cached.length > 0) {
            return cached; 
        }

        console.warn('Cache trong, dung du lieu du phong.');
        return FALLBACK_REVIEWS;
    }
}