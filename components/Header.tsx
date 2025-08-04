// 'use client';

// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import Image from 'next/image';
// import Link from 'next/link';

// const navigation = [
//   { name: 'Home', href: '/' },
//   { name: 'Services', href: '#services' },
//   { name: 'How It Works', href: '#how-it-works' },
//   { name: 'Pricing', href: '/pricing' },
//   { name: 'Service Area', href: '#service-map' },
//   { name: 'Contact', href: '#contact' },
// ];

// export default function Header() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const scrollToSection = (href: string) => {
//     if (href.startsWith('#')) {
//       const element = document.querySelector(href);
//       if (element) {
//         element.scrollIntoView({ behavior: 'smooth' });
//       }
//     }
//     setIsMobileMenuOpen(false);
//   };

//   return (
//     <>
//       <motion.header
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.6, ease: 'easeOut' }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           isScrolled
//             ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/20'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6">
//           <div className="flex items-center justify-between h-20">
//             {/* Logo */}
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               className="flex items-center gap-3"
//             >
//               <div className="relative w-12 h-12">
//                 <Image
//                   src="/ef59255a - Copy.jpg"
//                   alt="Doorstep Laundry"
//                   fill
//                   className="object-contain"
//                 />
//               </div>
//               <div>
//                 <h1 className={`text-xl font-bold transition-colors duration-300 ${
//                   isScrolled ? 'text-gray-900' : 'text-white'
//                 }`}>
//                   Doorstep Laundry
//                 </h1>
//                 <p className={`text-sm transition-colors duration-300 ${
//                   isScrolled ? 'text-emerald-600' : 'text-emerald-400'
//                 }`}>
//                   Uttara, Dhaka
//                 </p>
//               </div>
//             </motion.div>

//             {/* Desktop Navigation */}
//             <nav className="hidden lg:flex items-center space-x-8">
//               {navigation.map((item, index) => (
//                 <motion.div
//                   key={item.name}
//                   initial={{ opacity: 0, y: -20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: index * 0.1 + 0.3 }}
//                 >
//                   {item.href.startsWith('/') ? (
//                     <Link
//                       href={item.href}
//                       className={`font-medium transition-colors duration-300 hover:text-emerald-500 ${
//                         isScrolled ? 'text-gray-700' : 'text-white'
//                       }`}
//                     >
//                       {item.name}
//                     </Link>
//                   ) : (
//                     <button
//                       onClick={() => scrollToSection(item.href)}
//                       className={`font-medium transition-colors duration-300 hover:text-emerald-500 ${
//                         isScrolled ? 'text-gray-700' : 'text-white'
//                       }`}
//                     >
//                       {item.name}
//                     </button>
//                   )}
//                 </motion.div>
//               ))}
//             </nav>

//             {/* Contact Info & CTA */}
//             <div className="hidden lg:flex items-center gap-4">
//               <div className={`text-sm transition-colors duration-300 ${
//                 isScrolled ? 'text-gray-600' : 'text-white/90'
//               }`}>
//                 <div className="flex items-center gap-1">
//                   <Phone className="w-4 h-4" />
//                   <span>+880 1700-123456</span>
//                 </div>
//               </div>
              
//               <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//                 <Button
//                   onClick={() => scrollToSection('#contact')}
//                   className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
//                 >
//                   Schedule Pickup
//                 </Button>
//               </motion.div>
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
//                 isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
//               }`}
//             >
//               {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         <AnimatePresence>
//           {isMobileMenuOpen && (
//             <motion.div
//               initial={{ opacity: 0, height: 0 }}
//               animate={{ opacity: 1, height: 'auto' }}
//               exit={{ opacity: 0, height: 0 }}
//               transition={{ duration: 0.3 }}
//               className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200/20"
//             >
//               <div className="px-6 py-4 space-y-4">
//                 {navigation.map((item, index) => (
//                   <motion.div
//                     key={item.name}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.1 }}
//                   >
//                     {item.href.startsWith('/') ? (
//                       <Link
//                         href={item.href}
//                         onClick={() => setIsMobileMenuOpen(false)}
//                         className="block py-2 text-gray-700 font-medium hover:text-emerald-600 transition-colors"
//                       >
//                         {item.name}
//                       </Link>
//                     ) : (
//                       <button
//                         onClick={() => scrollToSection(item.href)}
//                         className="block py-2 text-gray-700 font-medium hover:text-emerald-600 transition-colors w-full text-left"
//                       >
//                         {item.name}
//                       </button>
//                     )}
//                   </motion.div>
//                 ))}
                
//                 <div className="pt-4 border-t border-gray-200">
//                   <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
//                     <Phone className="w-4 h-4" />
//                     <span>+880 1700-123456</span>
//                   </div>
//                   <Button
//                     onClick={() => scrollToSection('#contact')}
//                     className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-full font-semibold"
//                   >
//                     Schedule Pickup
//                   </Button>
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.header>

//       {/* Spacer to prevent content from hiding behind fixed header */}
//       <div className="h-20" />
//     </>
//   );
// }

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '#services' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Service Area', href: '#service-map' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
          backdrop-blur-md border-b ${
            isScrolled
              ? 'bg-white/70 shadow-sm border-gray-200/30'
              : 'bg-white/20 border-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <div className="relative w-12 h-12">
                <Image
                  src="/ef59255a - Copy.jpg"
                  alt="Doorstep Laundry"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h1 className={`text-xl font-bold transition-colors duration-300 ${
                  isScrolled ? 'text-gray-900' : 'text-gray-500 drop-shadow-md'
                }`}>
                  Doorstep Laundry
                </h1>
                <p className={`text-sm transition-colors duration-300 ${
                  isScrolled ? 'text-emerald-600' : 'text-emerald-300 drop-shadow-md'
                }`}>
                  Uttara, Dhaka
                </p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  {item.href.startsWith('/') ? (
                    <Link
                      href={item.href}
                      className={`font-medium transition-colors duration-300 hover:text-emerald-500 ${
                        isScrolled ? 'text-gray-700' : 'text-gray-500 drop-shadow-md'
                      }`}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <button
                      onClick={() => scrollToSection(item.href)}
                      className={`font-medium transition-colors duration-300 hover:text-emerald-500 ${
                        isScrolled ? 'text-gray-700' : 'text-gray-500 drop-shadow-md'
                      }`}
                    >
                      {item.name}
                    </button>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* Contact Info & CTA */}
            <div className="hidden lg:flex items-center gap-6">
              <div className={`flex items-center gap-1 text-sm transition-colors duration-300 ${
                isScrolled ? 'text-gray-600' : 'text-gray-500 drop-shadow-md'
              }`}>
                <Phone className="w-4 h-4" />
                <span>+880 1825-079311</span>
              </div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <div className={`absolute inset-0 rounded-full ${
                  isScrolled 
                    ? 'bg-emerald-500' 
                    : 'bg-gradient-to-r from-emerald-400 to-emerald-600'
                } blur-sm opacity-80`}></div>
                <Button
                  onClick={() => scrollToSection('#contact')}
                  className={`relative px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 ${
                    isScrolled 
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-gray-700' 
                      : 'bg-white/10 backdrop-blur-sm text-gray-700 border border-white/20 hover:bg-white/20'
                  }`}
                >
                  Schedule Pickup
                </Button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors duration-300 ${
                isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-gray-700 hover:bg-white/20'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white/90 backdrop-blur-xl border-t border-gray-200/30"
            >
              <div className="px-6 py-4 space-y-4">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item.href.startsWith('/') ? (
                      <Link
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-2 text-gray-700 font-medium hover:text-emerald-600 transition-colors"
                      >
                        {item.name}
                      </Link>
                    ) : (
                      <button
                        onClick={() => scrollToSection(item.href)}
                        className="block py-2 text-gray-700 font-medium hover:text-emerald-600 transition-colors w-full text-left"
                      >
                        {item.name}
                      </button>
                    )}
                  </motion.div>
                ))}
                
                <div className="pt-4 border-t border-gray-200/30">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <Phone className="w-4 h-4" />
                    <span>+880 1700-123456</span>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-emerald-500 rounded-full blur-sm opacity-80"></div>
                    <Button
                      onClick={() => scrollToSection('#contact')}
                      className="relative w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-full font-semibold"
                    >
                      Schedule Pickup
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Spacer to prevent content from hiding behind fixed header */}
      <div className="h-20" />
    </>
  );
}