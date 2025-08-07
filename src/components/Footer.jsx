import React from 'react'
import { FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faSkype, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-sm text-gray-800">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-semibold">IJMRE</h2>
          <p className="mt-1 text-gray-600">
            Advanced Journal Of Dental & Medical Research Excellence
          </p>
          <p className="mt-4">
            <strong>Email:</strong> info@ajdmre.in <br />
            <strong>Phone:</strong> +91-9314226135
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">Useful Links</h3>
          <ul className="gap-5 text-sm text-gray-700">
            <li><NavLink to='/'><p>› Home</p></NavLink></li>
            <li><NavLink to='/about'><p>› About us</p></NavLink></li>
            <li><NavLink to='/services'><p>› Services</p></NavLink></li>
            <li><NavLink to='/terms'><p>› Terms of service</p></NavLink></li>
            <li><NavLink to='/rules'><p>› Rule & Regulations</p></NavLink></li>
            <li><NavLink to='/refund'><p>› Refund Policy</p></NavLink></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-2">Major Categories</h3>
          <ul className="gap-5 text-sm text-gray-700">
            <li><NavLink to='/dental-and-medical'><p>› Dental And Medical</p></NavLink></li>
          </ul>
        </div>
      </div>

      {/* Blue Box */}
      <div className="bg-cyan-400 text-black px-4 py-6 text-sm">
        <div className="max-w-7xl mx-auto space-y-1">
          <p>Submit Your article : <strong>info@ajdmre.in</strong></p>
          <p>Frequency : <strong>4 Issues Per Year</strong></p>
          <p>ISSN :</p>
          <p>Subject : <strong>Dental & Medical</strong></p>
          <p>Published By : <strong>Tilak Sikshan Samiti</strong></p>
          <p className="mt-2"><strong>Call for Papers:</strong></p>
          <p>Last Date for Manuscript Submission:</p>
          <p className="mt-2">
            <strong>Acceptance Notification:</strong> <br />
            <strong>Within 7 days from the date of manuscript submission.</strong>
          </p>
          <p>Publication Date:</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-100 border-t border-gray-200 px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p>© Copyright <strong>AJDMRE</strong>. All Rights Reserved</p>
            <p>
              Designed by <a href="#" className="text-green-600">Coderbot robotech & It Pvt Ltd</a>
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-3">
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              <FontAwesomeIcon icon={faTwitter} size="2x" />
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              <FontAwesomeIcon icon={faFacebook} size="2x" />
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              <FontAwesomeIcon icon={faInstagram} size="2x" />
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              <FontAwesomeIcon icon={faSkype} size="2x" />
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
              <FontAwesomeIcon icon={faLinkedin} size="2x" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
