import React from 'react'

const Contact = () => {
  return (
    <div className='flex flex-col md:flex-row gap-10 p-5'>
      {/* left side */}
        <section className="max-w-3xl mx-auto px-4 py-12 text-gray-800">
        {/* Location */}
        <div className="flex items-start gap-4 mb-10">
          <div className="bg-green-100 p-3 rounded-full">
            {/* Location Pin SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 10.5c0 6-7.5 11.25-7.5 11.25S4.5 16.5 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Location:</h2>
            <p className="font-bold">Dr. Ajay Saini</p>
            <p className="text-gray-700">
              C/O Tilak Public School, Behind Bank of Baroda,<br />
              Sharma Colony, Kukas, Jaipur 302028
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-4 mb-10">
          <div className="bg-green-100 p-3 rounded-full">
            {/* Email Icon SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2.25 2.25 0 002.22 0L21 8m-18 8h18a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0021 4.5H3A1.5 1.5 0 001.5 6v9A1.5 1.5 0 003 16z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Email:</h2>
            <p className="text-gray-700">info@ajdmre.in</p>
          </div>
        </div>

        {/* Call */}
        <div className="flex items-start gap-4">
          <div className="bg-green-100 p-3 rounded-full">
            {/* Phone Icon SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5.25l2.25-1.5A2.25 2.25 0 018.25 4.5l1.5 3a2.25 2.25 0 01-.75 2.75l-1.5 1.25a12 12 0 005.75 5.75l1.25-1.5a2.25 2.25 0 012.75-.75l3 1.5a2.25 2.25 0 01.75 3L18.75 21A3.75 3.75 0 0115 21C8.61 21 3 15.39 3 9a3.75 3.75 0 01.75-2.25z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Call:</h2>
            <p className="text-gray-700">+91-9314226135</p>
          </div>
        </div>
      </section>
      
      {/* right side */}
      <div>
        <form action="submit" className='flex flex-col gap-4'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div className='flex flex-col gap-2'>
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" className='border border-gray-300 p-2 rounded' required />
            </div>
            
            <div className='flex flex-col gap-2'>
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" className='border border-gray-300 p-2 rounded' required />
            </div>
          </div>

          <div className='flex flex-col gap-2'>
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" className='border border-gray-300 p-2 rounded' required />
          </div>
          
          <div className='flex flex-col gap-2'>
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" className='border border-gray-300 p-2 rounded' rows="4" required></textarea>
          </div>
          
          <button type="submit" className='bg-blue-500 text-white p-2 rounded'>Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
