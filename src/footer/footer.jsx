import React from 'react'
import './footer.css'
import Logo from '../assets/blewmlogo.webp'

const footer = () => {
  return (
    <div className='footer'>
        <div className='route'>
            <div className='contact-section'>
                <h1>Contact</h1>
                <ul>
                    <li>info@blewm.com</li>
                </ul>
            </div>
            <div className='access-section'>
                <h1>Access</h1>
                <ul>
                    <li>IM Therapy</li>
                    <li>IV Therapy</li>
                    <li>Test Kits</li>
                    <li>Test Kits</li>
                    <li>Concierge Medicine</li>
                    <li>Packages</li>
                    <li>Gift Cards</li>
                </ul>               
            </div>
            <div className='action-section'>
                <h1>Actions</h1>
                <ul>
                    <li>Learn About Blewm</li>
                    <li>Frequently Asked Questions</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div className='logo-section'>
                <img src={Logo} alt="" />
            </div>
        </div>
        <div className='copyright'> 
            <p>BLEWM © 2025. All Rights Reserved.</p>
        </div>
        
    </div>
  )
}

export default footer