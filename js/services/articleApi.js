/* 
* Lấy danh sách bài viết
* @returns {Promise<Array>} - Mảng các bài viết
 */

const API_URL = "http://localhost:3000/articles"


export async function fetchArticles() {
    try {
        const response = await fetch(API_URL);

        if(!response.ok) {
            throw new Error("Failed to fetch articles")
        }

        return await response.json();
    } catch (error) {
        console.error(error);
        throw error; 
    }
}