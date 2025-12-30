import axios from "axios"

export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

export const fetchProducts = async (): Promise<Array<Product>> => {
  const response = await axios.get("https://fakestoreapi.com/products")
  return response.data
}
