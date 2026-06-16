import React from 'react'
import ProductCard from './ProductCard'

const products = [
  { id: 1, name: "Pearl Drop Earrings", price: 299, originalPrice: 450, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=500&fit=crop", badge: "Best Seller", rating: 4.9 },
  { id: 2, name: "Diamond Solitaire Ring", price: 899, originalPrice: 1299, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=500&fit=crop", badge: "Sale", rating: 5.0 },
  { id: 3, name: "Gold Chain Necklace", price: 399, originalPrice: 599, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&h=500&fit=crop", badge: "New", rating: 4.8 },
  { id: 4, name: "Emerald Tennis Bracelet", price: 699, originalPrice: 999, image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400&h=500&fit=crop", badge: "Limited", rating: 4.9 },
  { id: 5, name: "Sapphire Studs", price: 249, originalPrice: 399, image: "https://images.unsplash.com/photo-1627225924765-552d49b47b78?w=400&h=500&fit=crop", rating: 4.7 },
  { id: 6, name: "Ruby Pendant", price: 549, originalPrice: 799, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop", badge: "Sale", rating: 4.8 },
  { id: 7, name: "Stackable Rings Set", price: 199, image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=400&h=500&fit=crop", rating: 4.6 },
  { id: 8, name: "Crystal Choker", price: 349, originalPrice: 549, image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=400&h=500&fit=crop", badge: "New", rating: 4.9 }
]

const ProductGrid = ({ viewMode }) => {
  return (
    <div className={viewMode === 'grid' 
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" 
      : "space-y-4"
    }>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductGrid