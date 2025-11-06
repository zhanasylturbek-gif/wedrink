import React from 'react'
import { motion } from 'framer-motion'
import DrinkImage from '../assets/main-drink.png'
import JellySunday from '../assets/jelly-sunday.png'
import GrapesDrink from '../assets/grapes-drink.png'
import RaspberryDrink from '../assets/raspberry-drink.png'
import MangoIceCream from '../assets/mango-ice-cream.png'

const HomePage: React.FC = () => {
  const featuredDrinks = [
    { id: 1, name: 'Jelly Sunday', image: JellySunday, weight: 600 },
    { id: 2, name: 'Grapes, lemon tea', image: GrapesDrink, weight: 700 },
    { id: 3, name: 'Fresh raspberries, orange', image: RaspberryDrink, weight: 200 },
    { id: 4, name: 'Mango ice cream', image: MangoIceCream, weight: 600 }
  ]

  return (
    <div className="container mx-auto px-4">
      <section className="hero flex items-center justify-between py-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-text w-1/2"
        >
          <h1 className="text-6xl font-bold text-gray-800 mb-4">WE DRINK</h1>
          <p className="text-2xl text-gray-600 mb-6">A Sea of Pleasure in Every Jar</p>
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-wedrink-teal text-white py-2 px-4 rounded">Our Gelaterias</button>
            <button className="bg-wedrink-pink text-white py-2 px-4 rounded">Delivery</button>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-image w1/2"
        >
          <img src={DrinkImage} alt="Main Drink" className="w-full h-auto" />
        </motion.div>
      </section>

      <section className="featured-drinks py-16">
        <h2 className="text-4xl font-bold text-center mb-12">Featured Drinks</h2>
        <div className="grid grid-cols-4 gap-8">
          {featuredDrinks.map(drink => (
            <motion.div 
              key={drink.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="drink-card bg-white shadow-lg rounded-lg p-6 text-center"
            >
              <img src={drink.image} alt={drink.name} className="w-full h-48 object-contain mb-4" />
              <h3 className="text-xl font-semibold mb-2">{drink.name}</h3>
              <p className="text-gray-600">{drink.weight}g</p>
              <button className="mt-4 bg-wedrink-pink text-white py-2 px-4 rounded">Add to Cart</button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default HomePage
