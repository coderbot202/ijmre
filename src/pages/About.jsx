import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <section className='align-items-center d-flex flex-column bg-blue-100 p-5'>
        <h1 className='text-center p-2'>About Us</h1>
        <p className='text-center p-2'>AJDMRE is Scholarly open access journals, Peer-reviewed, and Refereed Journal, AI-Powered Research Tool, Multidisciplinary, Quarterly, Indexing in all major database & Metadata, Citation Generator, Digital Object Identifier(DOI) with Open-Access Publications...</p>
      </section>

      <section>
        <div className='flex flex-col-reverse md:flex-row'>
          <div className='p-10 w-[50%]'>
            <h2 className='text-xl'>OUR MISSION</h2>
            <p className=''>Advanced Journal Of Dental & Medical Research Excellence (AJDMRE) is a Open-Access publisher of journals covering a wide range of academic disciplines. AJDMRE serves the world's research and scholarly communities and aims to be one of the largest publishers for professional and scholarly societies. AJDMRE'S journals maintain the highest standards of peer review patterns, with some internationally-recognized editors serving on the editorial boards of AJDMRE'S journals. AJDMRE is not only a publisher, but also a hub for scientists, research scholar, academicians. AJDMRE'S is a platform offering excellent resources for research. It connects traditional publishing with the opportunities afforded by new technologies. Through publishing with AJDMRE, your work can enjoy worldwide reach and you can get a quick response from your colleagues worldwide. AJDMRE is a world’s most prestigious learned groups and publishers. Our goal is to bring high quality research work.</p>
          </div>
          <div className='p-10 w-[50%]'>
            <img src={assets.about} alt='About Us' className='w-full h-auto' />
          </div>
        </div>
      </section>

      <section>
        <div className='flex flex-col-reverse md:flex-row'>
          <div className='p-10 w-[50%]'>
            <img src={assets.about} alt='About Us' className='w-full h-auto' />
          </div>
          <div className='p-10 w-[50%]'>
            <h2 className='text-xl'>OUR VISION</h2>
            <p className=''>Advanced Journal Of Dental & Medical Research Excellence (AJDMRE) is a publishing model that provides immediate, worldwide access to the full text of research articles without requiring a subscription to the journal. Accordingly, readers are allowed to copy, use, distribute and display the work publicly and to make and distribute derivative works, in any digital medium for any responsible purpose, subject to proper attribution of authorship. In this model, the publication costs are usually covered by the author’s institution or research funds. These Open Access charges replace subscription charges and allow the publishers to make the published material freely available to all interested online readers. At the same time, authors who publish in Open Access journals retain the copyright of their article.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
