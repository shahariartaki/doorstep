'use client';

import { motion } from 'framer-motion';
import { Check, Star, ArrowRight, Shirt, Crown, Sparkles, BusFront as Iron } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header';
import WhatsAppButton from '@/components/WhatsAppButton';
import Link from 'next/link';

const pricingData = [
  {
    category: 'Everyday Clothes',
    icon: Shirt,
    color: 'blue',
    items: [
      { name: 'T-shirt/Polo', price: '৳40', unit: 'piece' },
      { name: 'Shirt (Casual)', price: '৳50', unit: 'piece' },
      { name: 'Pants/Jeans', price: '৳60', unit: 'piece' },
      { name: 'Dress (Simple)', price: '৳80', unit: 'piece' },
      { name: 'Skirt', price: '৳50', unit: 'piece' },
      { name: 'Shorts', price: '৳40', unit: 'piece' },
      { name: 'Underwear', price: '৳20', unit: 'piece' },
      { name: 'Socks', price: '৳15', unit: 'pair' },
    ],
  },
  {
    category: 'Formal Wear',
    icon: Crown,
    color: 'emerald',
    items: [
      { name: 'Suit (2-piece)', price: '৳300', unit: 'set' },
      { name: 'Suit (3-piece)', price: '৳400', unit: 'set' },
      { name: 'Blazer/Jacket', price: '৳150', unit: 'piece' },
      { name: 'Formal Shirt', price: '৳60', unit: 'piece' },
      { name: 'Formal Pants', price: '৳80', unit: 'piece' },
      { name: 'Tie', price: '৳30', unit: 'piece' },
      { name: 'Waistcoat', price: '৳80', unit: 'piece' },
      { name: 'Evening Dress', price: '৳200', unit: 'piece' },
    ],
  },
  {
    category: 'Special Items',
    icon: Sparkles,
    color: 'purple',
    items: [
      { name: 'Bed Sheet (Single)', price: '৳100', unit: 'piece' },
      { name: 'Bed Sheet (Double)', price: '৳150', unit: 'piece' },
      { name: 'Comforter/Quilt', price: '৳250', unit: 'piece' },
      { name: 'Pillow Cover', price: '৳30', unit: 'piece' },
      { name: 'Curtains (per panel)', price: '৳120', unit: 'piece' },
      { name: 'Table Cloth', price: '৳80', unit: 'piece' },
      { name: 'Towel (Bath)', price: '৳60', unit: 'piece' },
      { name: 'Towel (Hand)', price: '৳40', unit: 'piece' },
    ],
  },
  {
    category: 'Premium Services',
    icon: Iron,
    color: 'orange',
    items: [
      { name: 'Dry Cleaning (Suit)', price: '৳200', unit: 'piece' },
      { name: 'Dry Cleaning (Dress)', price: '৳150', unit: 'piece' },
      { name: 'Steam Ironing', price: '৳25', unit: 'piece' },
      { name: 'Stain Removal', price: '৳50', unit: 'piece' },
      { name: 'Leather Cleaning', price: '৳300', unit: 'piece' },
      { name: 'Wedding Dress', price: '৳500', unit: 'piece' },
      { name: 'Saree (Silk)', price: '৳120', unit: 'piece' },
      { name: 'Saree (Cotton)', price: '৳80', unit: 'piece' },
    ],
  },
];

const packages = [
  {
    name: 'Basic',
    price: '৳500',
    originalPrice: '৳600',
    period: 'per month',
    description: 'Perfect for individuals',
    features: [
      '10kg monthly quota',
      'Regular wash & fold',
      'Free pickup & delivery',
      '48-hour turnaround',
      'Basic stain removal',
    ],
    popular: false,
    color: 'blue',
    savings: '৳100',
  },
  {
    name: 'Family',
    price: '৳1200',
    originalPrice: '৳1500',
    period: 'per month',
    description: 'Ideal for families',
    features: [
      '25kg monthly quota',
      'Wash, fold & iron',
      'Free pickup & delivery',
      '24-hour turnaround',
      'Advanced stain removal',
      'Fabric softener included',
    ],
    popular: true,
    color: 'emerald',
    savings: '৳300',
  },
  {
    name: 'Premium',
    price: '৳2000',
    originalPrice: '৳2500',
    period: 'per month',
    description: 'Complete laundry solution',
    features: [
      '50kg monthly quota',
      'All services included',
      'Priority pickup & delivery',
      'Same-day service',
      'Special garment care',
      'Eco-friendly options',
      'Dedicated customer support',
    ],
    popular: false,
    color: 'purple',
    savings: '৳500',
  },
];

const colorClasses = {
  blue: {
    icon: 'text-blue-500',
    bg: 'bg-blue-100',
    gradient: 'from-blue-500 to-blue-600',
    border: 'border-blue-200',
    text: 'text-blue-600',
  },
  emerald: {
    icon: 'text-emerald-500',
    bg: 'bg-emerald-100',
    gradient: 'from-emerald-500 to-emerald-600',
    border: 'border-emerald-200',
    text: 'text-emerald-600',
  },
  purple: {
    icon: 'text-purple-500',
    bg: 'bg-purple-100',
    gradient: 'from-purple-500 to-purple-600',
    border: 'border-purple-200',
    text: 'text-purple-600',
  },
  orange: {
    icon: 'text-orange-500',
    bg: 'bg-orange-100',
    gradient: 'from-orange-500 to-orange-600',
    border: 'border-orange-200',
    text: 'text-orange-600',
  },
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <WhatsAppButton />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-900 via-blue-800 to-emerald-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent transform rotate-12 scale-150" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Transparent Pricing
            </h1>
            <p className="text-xl text-blue-200 max-w-2xl mx-auto mb-8">
              No hidden fees. Quality service at affordable rates for everyone in Uttara.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-emerald-400">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Free Pickup & Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Same Day Service</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5" />
                <span>Quality Guarantee</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Individual Item Pricing */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Individual Item Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Pay only for what you need with our flexible per-item pricing
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricingData.map((category, categoryIndex) => {
              const colors = colorClasses[category.color as keyof typeof colorClasses];
              
              return (
                <motion.div
                  key={categoryIndex}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <Card className={`h-full shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${colors.border}`}>
                    <CardHeader className="text-center pb-4">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${colors.bg} flex items-center justify-center`}>
                        <category.icon className={`w-8 h-8 ${colors.icon}`} />
                      </div>
                      <CardTitle className="text-2xl font-bold text-gray-900">
                        {category.category}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-3">
                        {category.items.map((item, itemIndex) => (
                          <motion.div
                            key={itemIndex}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: categoryIndex * 0.1 + itemIndex * 0.05 + 0.3 }}
                            whileHover={{ x: 5, backgroundColor: '#f8fafc' }}
                            className="flex justify-between items-center p-3 rounded-lg hover:bg-gray-50 transition-all duration-200"
                          >
                            <span className="text-gray-700 font-medium text-sm">{item.name}</span>
                            <div className="text-right">
                              <span className={`text-lg font-bold ${colors.text}`}>{item.price}</span>
                              <span className="text-xs text-gray-500 ml-1">/{item.unit}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Monthly Packages */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Monthly Packages
            </h2>
            <p className="text-xl text-gray-600 mb-4">
              Save more with our convenient monthly plans
            </p>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              Save up to ৳500 per month
            </div>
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
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-lg text-gray-500 line-through">{pkg.originalPrice}</span>
                        <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm font-bold">
                          Save {pkg.savings}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-4xl font-bold text-gray-900">{pkg.price}</span>
                        <span className="text-gray-600">/{pkg.period}</span>
                      </div>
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
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Additional Information
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Delivery Policy</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Free delivery for orders above ৳500</li>
                    <li>• ৳50 delivery charge for orders below ৳500</li>
                    <li>• Same-day delivery available</li>
                    <li>• Express service: +৳100</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Quality Guarantee</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• 100% satisfaction guarantee</li>
                    <li>• Free re-wash if not satisfied</li>
                    <li>• Damage protection coverage</li>
                    <li>• Professional care standards</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Payment Options</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Cash on delivery</li>
                    <li>• bKash, Nagad, Rocket</li>
                    <li>• Bank transfer</li>
                    <li>• Monthly billing available</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-emerald-500 to-blue-500">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Schedule your first pickup today and experience premium laundry service in Uttara.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/#contact">
                  <Button className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
                    Schedule Pickup
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/">
                  <Button variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-600 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300">
                    Learn More
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}