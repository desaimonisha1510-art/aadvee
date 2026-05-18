import { motion } from 'framer-motion'
function Loader() {
return (
<div className='fixed inset-0 bg-black flex items-center justify-center z-
[9999]'>
<div className='relative flex items-center justify-center'>
<motion.div
animate={{ rotate: 360 }}
transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
className='w-48 h-48 border-2 border-teal-500 rounded-full'
></motion.div>
<motion.div
animate={{ rotate: 360 }}
transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
className='absolute w-1 h-20 bg-white origin-bottom rounded-full
bottom-24'
></motion.div>
<motion.div
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 2 }}
className='absolute text-teal-400 text-3xl font-bold tracking-[8px]'
>
AADVEE
</motion.div>
</div>
</div>
)
}
export default Loader
