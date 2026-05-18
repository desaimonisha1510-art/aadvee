import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
function Products() {
const watches = [
{
name: 'Aadvee Royal Black',
image: '/watches/watch-1.jpg',
},
{
name: 'Aadvee Ocean Teal',
image: '/watches/watch-2.jpg',
},
{
name: 'Aadvee Silver Elite',
image: '/watches/watch-3.jpg',
},
]
return (
<div className='bg-black text-white min-h-screen'>
<Navbar />
<div className='pt-32 pb-20 px-6'>
<h1 className='text-5xl font-bold text-center text-teal-500 mb-16'>
Our Collection
</h1>
<div className='grid md:grid-cols-3 gap-10'>
{watches.map((watch, index) => (
<ProductCard
key={index}
name={watch.name}
image={watch.image}
/>
))}
</div>
</div>
<Footer />
</div>
)
}
export default Products