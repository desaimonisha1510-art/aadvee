import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { motion } from 'framer-motion'
function About() {
return (
<div className='bg-black text-white min-h-screen'>
<Navbar />
<section className='pt-40 pb-24 px-6 max-w-6xl mx-auto'>
<motion.h1
initial={{ opacity: 0, y: 40 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 1 }}
className='text-6xl font-bold text-teal-400 mb-10'
>
About Aadvee
</motion.h1>
<motion.p
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ delay: 0.4, duration: 1 }}
className='text-gray-300 text-xl leading-10 max-w-4xl'
>
Aadvee Watches was founded with the vision of creating custom luxury
watches that combine timeless elegance with modern craftsmanship.
Every detail is designed to reflect individuality, precision, and
sophistication.
</motion.p>
<div className='grid md:grid-cols-2 gap-16 mt-24'>
<div className='bg-gray-900 border border-white/10 rounded-3xl p-10'>
<h2 className='text-3xl font-semibold text-teal-400 mb-6'>
Our Philosophy
</h2>
<p className='text-gray-400 leading-8'>
We believe a watch should be more than an accessory. It should
represent identity, ambition, and timeless style.
</p>
</div>
<div className='bg-gray-900 border border-white/10 rounded-3xl p-10'>
<h2 className='text-3xl font-semibold text-teal-400 mb-6'>
Craftsmanship
</h2>
<p className='text-gray-400 leading-8'>
Every Aadvee watch is designed with premium aesthetics, refined
detailing, and luxury-inspired engineering.
</p>
</div>
</div>
</section>
<Footer />
</div>
)
}
export default About