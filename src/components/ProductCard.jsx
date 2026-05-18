import { motion } from 'framer-motion'
function ProductCard({ name, image }) {
return (
<motion.div
whileHover={{ scale: 1.05 }}
transition={{ duration: 0.4 }}
className='group bg-gradient-to-b from-gray-900 to-black rounded-3xl
overflow-hidden border border-white/10 hover:border-teal-400'
>
<div className='overflow-hidden'>
<img
src={image}
alt={name}
className='w-full h-[450px] object-cover group-hover:scale-110
transition duration-700'
/>
</div>
<div className='p-6'>
<h2 className='text-2xl font-semibold text-white'>
{name}
</h2>
<p className='text-gray-400 mt-3 leading-7'>
Premium custom luxury timepiece engineered for timeless elegance.
</p>
<button className='mt-6 border border-teal-400 text-teal-400 hover:bgteal-400 hover:text-black transition px-5 py-3 rounded-full'>
View Details
</button>
</div>
</motion.div>
)
}
export default ProductCard