import React, { useState } from 'react'
import { motion } from 'framer-motion'

type DrinkCategory = 'all' | 'smoothies' | 'icecreams' | 'teas'

const MenuPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<DrinkCategory>('all')

  const menuCategories: Record<DrinkCategory, any[]> = {
    all: [
      // Populate with all drinks from other categories
    ],
    smoothies: [
      // Add smoothie drinks
    ],
    icecreams: [
      // Add ice cream items
    ],
    teas: [
      // Add tea drinks
    ]
  }

  const handleCategoryChange = (category: DrinkCategory) => {
    setActiveCategory(category)
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-12">Our Menu</h1>

      <div className="category-buttons flex justify-center space-x-4 mb-12">
        {(['all', 'smoothies', 'icecreams', 'teas'] as DrinkCategory[]).map(category => (
          <motion.button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-6 py-2 rounded-full transition-colors ${
              activeCategory === category 
                ? 'bg-wedrink-teal text-white' 
                : 'bg-gray-200 text-gray-700'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </motion.button>
        ))}
      </div>

      <div className="menu-grid grid grid-cols-3 gap-8">
        {/* Render menu items based on active category */}
      </div>
    </div>
  )
}

export default MenuPage
