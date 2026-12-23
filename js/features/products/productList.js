import { renderProductCard } from "../../components/productCard";
import { fetchProduct } from "../../services/productApi";

let allProducts = [];
let currentPage = 1; 
const LIMIT = 9; 