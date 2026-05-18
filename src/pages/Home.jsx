import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import Loader from '../components/Loader'
function Home() {
const [loading, setLoading] = useState(true)
useEffect(() => {
setTimeout(() => {
setLoading(false)
}, 3000)
}, [])
if (loading) {
return <Loader />
}
return (
<div className='bg-black text-white min-h-screen'>
<Navbar />
<Hero />
<section className='py-24 px-6 text-center'>
<h2 className='text-5xl font-bold mb-6 text-teal-500'>
Precision Crafted
</h2>
<p className='max-w-3xl mx-auto text-gray-300 text-lg leading-8'>
Aadvee Watches creates luxury custom watches inspired by elegance,
engineering, and timeless design.
</p>
</section>
<Footer />
</div>
)
}
export default Home