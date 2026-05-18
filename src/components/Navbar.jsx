import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
function Navbar() {
return (
<motion.nav
initial={{ y: -100 }}
animate={{ y: 0 }}
transition={{ duration: 0.8 }}
className='fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-xl
border-b border-white/10'
>
<div className='max-w-7xl mx-auto flex items-center justify-between px-6
py-5'>
<Link to='/'>
<h1 className='text-3xl font-bold tracking-widest text-teal-400'>
AADVEE
</h1>
</Link>
<div className='flex gap-8 text-sm uppercase tracking-wider text-white'>
<Link className='hover:text-teal-400 transition' to='/'>
Home
</Link>
<Link className='hover:text-teal-400 transition' to='/products'>
Products
</Link>
<Link className='hover:text-teal-400 transition' to='/about'>
About
</Link>
<Link className='hover:text-teal-400 transition' to='/contact'>
Contact
</Link>
</div>
</div>
</motion.nav>
)
}
export default Navbar