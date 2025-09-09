'use client'
import Hero from './Hero'
import Features from './Features'
import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    const galleryItems = document.querySelectorAll('.gallery-item')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards'
          }, index * 100)
        }
      })
    }, { threshold: 0.3 })

    galleryItems.forEach(item => {
      item.style.opacity = '0'
      item.style.transform = 'translateY(20px)'
      observer.observe(item)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Hero />

      <Features />

      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2>Dine In or Take Out</h2>
              <p>Enjoy our authentic Italian cuisine in our warm, inviting dining room or order online for pickup and delivery.</p>
              <p>Whether you're celebrating a special occasion with us or bringing dinner home to the family, every dish is prepared with the same attention to quality and flavor.</p>
              <p>Fresh ingredients, traditional techniques, exceptional taste.</p>
            </div>
            <div className="about-image"></div>
          </div>
        </div>
      </section>
    </>
  )
}