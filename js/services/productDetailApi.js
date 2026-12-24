const API_URL = "http://localhost:3000/productDetail"

export async function fetchProductDetail() {
  try {
    const response = await fetch(API_URL);
    if(!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
}