'use client';

import { motion } from 'framer-motion';
import { Calendar, Bike, WashingMachine, Package } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const steps = [
  {
    icon: Calendar,
    title: 'Schedule',
    description: 'Book your pickup online or call us. Choose your preferred time slot.',
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
  },
  {
    icon: Bike,
    title: 'Pickup',
    description: 'Our team arrives at your doorstep to collect your laundry.',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-100',
  },
  {
    icon: WashingMachine,
    title: 'Clean',
    description: 'Professional cleaning with premium detergents and care.',
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
  },
  {
    icon: Package,
    title: 'Deliver',
    description: 'Fresh, clean clothes delivered back to your door.',
    color: 'text-orange-500',
    bgColor: 'bg-orange-100',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, convenient, and reliable. Get your laundry done in 4 easy steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="relative"
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                <CardContent className="p-8 text-center">
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-6 rounded-full ${step.bgColor} flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <step.icon className={`w-8 h-8 ${step.color}`} />
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>

              {/* Step Number */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 + 0.3 }}
                viewport={{ once: true }}
              >
                {index + 1}
              </motion.div>

              {/* Connection Line */}
              {index < steps.length - 1 && (
                <motion.div
                  className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-500 to-emerald-500"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                  viewport={{ once: true }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress Bar */}
        <motion.div
          className="mt-16 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              transition={{ duration: 2, delay: 0.8 }}
              viewport={{ once: true }}
            />
          </div>
          <div className="flex justify-between mt-4 text-sm text-gray-600">
            <span>Start</span>
            <span>Clean Clothes Delivered</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}