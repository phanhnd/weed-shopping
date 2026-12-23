const API_URL = 'http://localhost:3000/reviews';

//Hàm dùng chung để xử lý response và lỗi
async function handleResponse(response) {
    if(!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    //DELETE thường trả về body rỗng nên cần kiểm tra trước khi parse
    const text = await response.text();
    return text ? JSON.parse(text) : null; 
}

//GET
async function getReviews() {
    try {
        const response = await fetch(API_URL);
        return await handleResponse();
    } catch (error) {
        console.error('Failed to fetch reviews: ', error);
        throw error; 
    }
}

//POST
async function createReviews(review){
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(review),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Failed to create review: ', error);
        throw error; 
    }
}

//PUT
async function updateReview(id, review) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(review),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Failed to update review:', error);
        throw error; 
    }
}

//DELETE
async function deleteReview(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Failed to delete review:', error);
        throw error;
    }
}