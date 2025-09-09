'use client'
import Head from 'next/head'
import Layout from '../layout'
import { useEffect } from 'react'
import Image from 'next/image'

export default function Locations() {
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
        <title>Locations - Uppercrust Pizza</title>
        <meta name="description" content="Visit our Vista and Oceanside locations for fresh Italian food" />
      </Head>

      <div className="page-header">
        <div className="container">
                  <div className="container" style={{ textAlign:'center', paddingTop: '10px', paddingBottom: '10px' }} >
                    <Image src="/uppercrust-logo.jpg" alt="Delicious pizza with fresh ingredients" width={250} height={150} style={{ borderRadius: '15px', marginTop: '1rem', marginBottom: '1rem' }} >
                      
                    </Image>
                  </div>
        </div>
      </div>

      <div className="page-content" style={{marginBottom: '4rem'}} >
        <div className="container">
          <div className="locations">
            <div className="location-card">
              <h3>📍 Vista Location</h3>
              <div className="location-info">
                <p><strong>Address:</strong> Vista, CA</p>
                <p><strong>Phone:</strong> (760) 555-PIZZA</p>
                <p><strong>Hours:</strong></p>
                <p>Monday - Thursday: 11:00 AM - 9:00 PM</p>
                <p>Friday - Saturday: 11:00 AM - 10:00 PM</p>
                <p>Sunday: 12:00 PM - 9:00 PM</p>
              </div>
              <p><strong>Services:</strong> Dine-in, Takeout, Delivery</p>
            </div>
            <div className="location-card">
              <h3>📍 Oceanside Location</h3>
              <div className="location-info">
                <p><strong>Address:</strong> Oceanside, CA</p>
                <p><strong>Phone:</strong> (760) 555-CRUST</p>
                <p><strong>Hours:</strong></p>
                <p>Monday - Thursday: 11:00 AM - 9:00 PM</p>
                <p>Friday - Saturday: 11:00 AM - 10:00 PM</p>
                <p>Sunday: 12:00 PM - 9:00 PM</p>
              </div>
              <p><strong>Services:</strong> Dine-in, Takeout, Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}