import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Contact() {
return (
<div className='bg-black text-white min-h-screen'>
<Navbar />
<section className='pt-40 pb-24 px-6 max-w-4xl mx-auto'>
<h1 className='text-6xl font-bold text-teal-400 mb-12'>
Contact Us
</h1>
<div className='bg-gray-900 border border-white/10 rounded-3xl p-10'>
<form className='space-y-6'>
<input
type='text'
placeholder='Your Name'
className='w-full bg-black border border-gray-700 rounded-xl p-5
outline-none focus:border-teal-400'
/>
<input
type='email'
placeholder='Your Email'
className='w-full bg-black border border-gray-700 rounded-xl p-5
outline-none focus:border-teal-400'
/>
<textarea
rows='6'
placeholder='Your Message'
className='w-full bg-black border border-gray-700 rounded-xl p-5
outline-none focus:border-teal-400'
></textarea>
<button className='bg-teal-400 text-black px-8 py-4 rounded-full
font-semibold hover:bg-teal-300 transition'>
Send Inquiry
</button>
</form>
<div className='mt-16 border-t border-white/10 pt-10'>
<h2 className='text-2xl font-semibold mb-6'>
Connect With Us
</h2>
<a
href='https://www.instagram.com/aadvee_watches/'
target='_blank'
className='flex items-center gap-4 text-teal-400 hover:textteal-300 transition'
>
<span>📸</span>
@aadvee_watches
</a>
</div>
</div>
</section>
<Footer />
</div>
)
}
export default Contact
