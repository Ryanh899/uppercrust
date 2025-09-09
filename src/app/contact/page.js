'use client'
import Head from 'next/head'
import Layout from '../layout'
import { useEffect } from 'react'

export default function Contact() {
  useEffect(() => {
    const cards = document.querySelectorAll('.location-card')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fadeInUp 0.6s ease forwards'
        }
      })
    }, { threshold: 0.1 })
    
    cards.forEach(card => {
      card.style.opacity = '0'
      card.style.transform = 'translateY(20px)'
      observer.observe(card)
    })
    
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Head>
        <title>Contact Us - Uppercrust Pizza</title>
        <meta name="description" content="Contact Uppercrust Pizza - phone numbers, locations, hours, and more" />
      </Head>

      <div className="page-content" style={{marginTop: '3rem'}} >
        <div className="container">
          <div className="locations">
            <div className="location-card">
              <h3>🏪 Vista Restaurant</h3>
              <div className="location-info">
                <p><strong>📍 Address:</strong> Vista, CA 92081</p>
                <p><strong>📞 Phone:</strong> (760) 555-PIZZA</p>
                <p><strong>📧 Email:</strong> vista@uppercrustpizza.com</p>
                <p><strong>🕐 Hours:</strong></p>
                <p>Mon-Thu: 11:00 AM - 9:00 PM</p>
                <p>Fri-Sat: 11:00 AM - 10:00 PM</p>
                <p>Sunday: 12:00 PM - 9:00 PM</p>
              </div>
              <div style={{marginTop: '1.5rem'}}>
                <p><strong>Order Online:</strong> <a href="#" style={{color: '#CD853F'}}>Order Now</a></p>
                <p><strong>Delivery Available:</strong> Yes</p>
                <p><strong>Catering:</strong> Available for all events</p>
              </div>
            </div>
            <div className="location-card">
              <h3>🏪 Oceanside Restaurant</h3>
              <div className="location-info">
                <p><strong>📍 Address:</strong> Oceanside, CA 92054</p>
                <p><strong>📞 Phone:</strong> (760) 555-CRUST</p>
                <p><strong>📧 Email:</strong> oceanside@uppercrustpizza.com</p>
                <p><strong>🕐 Hours:</strong></p>
                <p>Mon-Thu: 11:00 AM - 9:00 PM</p>
                <p>Fri-Sat: 11:00 AM - 10:00 PM</p>
                <p>Sunday: 12:00 PM - 9:00 PM</p>
              </div>
              <div style={{marginTop: '1.5rem'}}>
                <p><strong>Order Online:</strong> <a href="#" style={{color: '#CD853F'}}>Order Now</a></p>
                <p><strong>Delivery Available:</strong> Yes</p>
                <p><strong>Catering:</strong> Available for all events</p>
              </div>
            </div>
          </div>
          
          <div style={{textAlign: 'center', marginTop: '3rem', marginBottom: '3rem', padding: '2rem', background: '#FDF5E6', borderRadius: '15px'}}>
            <h3 style={{color: '#8B4513', fontFamily: "'Brush Script MT', cursive", fontSize: '2rem', marginBottom: '1rem'}}>Questions or Special Requests?</h3>
            <p style={{fontSize: '1.1rem', marginBottom: '1.5rem'}}>We&apos;re here to help! Call either location or send us a message.</p>
            <p style={{color: '#CD853F', fontWeight: 'bold', fontSize: '1.2rem'}}>🍕 Follow us on social media for specials and updates! 🍕</p>
          </div>
        </div>
      </div>
    </>
  )
}