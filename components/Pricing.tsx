'use client';

import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const pricingData = [
  {
    category: 'Everyday Clothes',
    items: [
      { name: 'Shirt/T-shirt', price: '৳40', unit: 'piece' },
      { name: 'Pants/Jeans', price: '৳60', unit: 'piece' },
      { name: 'Dress', price: '৳80', unit: 'piece' },
      { name: 'Underwear', price: '৳20', unit: 'piece' },
    ],
  },
  {
    category: 'Formal Wear',
    items: [
      { name: 'Suit (2-piece)', price: '৳300', unit: 'set' },
      { name: 'Blazer', price: '৳150', unit: 'piece' },
      { name: 'Formal Shirt', price: '৳60', unit: 'piece' },
      { name: 'Tie', price: '৳30', unit: 'piece' },
    ],
  },
  {
    category: 'Special Items',
    items: [
      { name: 'Bed Sheet (Single)', price: '৳100', unit: 'piece' },
      { name: 'Bed Sheet (Double)', price: '৳150', unit: 'piece' },
      { name: 'Comforter', price: '৳250', unit: 'piece' },
      { name: 'Curtains', price: '৳200', unit: 'pair' },
    ],
  },
];

const packages = [
  {
    name: 'Basic',
    price: '৳500',
    period: 'per month',
    description: 'Perfect for individuals',
    features: [
      '10kg monthly quota',
      'Regular wash & fold',
      'Free pickup & delivery',
      '48-hour turnaround',
    ],
    popular: false,
    color: 'blue',
  },
  {
    name: 'Family',
    price: '৳1200',
    period: 'per month',
    description: 'Ideal for families',
    features: [
      '25kg monthly quota',
      'Wash, fold & iron',
      'Free pickup & delivery',
      '24-hour turnaround',
      'Stain removal included',
    ],
    popular: true,
    color: 'emerald',
  },
  {
    name: 'Premium',
    price: '৳2000',
    period: 'per month',
    description: 'Complete laundry solution',
    features: [
      '50kg monthly quota',
      'All services included',
      'Priority pickup & delivery',
      'Same-day service',
      'Special garment care',
      'Eco-friendly options',
    ],
    popular: false,
    color: 'purple',
  },
];

export default function Pricing() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            No hidden fees. Quality service at affordable rates for everyone in Uttara.
          </p>
        </motion.div>

        {/* Individual Item Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {pricingData.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl font-bold text-center text-gray-900">
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.items.map((item, itemIndex) => (
                      <motion.div
                        key={itemIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: categoryIndex * 0.1 + itemIndex * 0.05 + 0.3 }}
                        whileHover={{ x: 5, backgroundColor: '#f8fafc' }}
                        className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 transition-all duration-200"
                      >
                        <span className="text-gray-700 font-medium">{item.name}</span>
                        <div className="text-right">
                          <span className="text-lg font-bold text-emerald-600">{item.price}</span>
                          <span className="text-sm text-gray-500 ml-1">/{item.unit}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Monthly Packages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Monthly Packages
          </h3>
          <p className="text-lg text-gray-600">
            Save more with our convenient monthly plans
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative"
            >
              {pkg.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </div>
                </motion.div>
              )}
              
              <Card className={`h-full shadow-xl hover:shadow-2xl transition-all duration-300 ${
                pkg.popular 
                  ? 'border-2 border-emerald-500 bg-gradient-to-br from-white to-emerald-50' 
                  : 'border border-gray-200 bg-white'
              }`}>
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    {pkg.name}
                  </CardTitle>
                  <p className="text-gray-600 mb-4">{pkg.description}</p>
                  <div className="space-y-1">
                    <span className="text-4xl font-bold text-gray-900">{pkg.price}</span>
                    <span className="text-gray-600">/{pkg.period}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + featureIndex * 0.05 + 0.5 }}
                        className="flex items-center"
                      >
                        <Check className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      className={`w-full py-3 text-lg font-semibold transition-all duration-300 ${
                        pkg.popular
                          ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl'
                          : 'bg-gray-900 hover:bg-gray-800 text-white'
                      }`}
                    >
                      Choose {pkg.name}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}