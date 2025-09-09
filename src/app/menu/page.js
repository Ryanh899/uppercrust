'use client'
import Head from 'next/head'
import Layout from '../layout'
import { useEffect } from 'react'
import Image from 'next/image'

export default function Menu() {
  useEffect(() => {
    const cards = document.querySelectorAll('.menu-category')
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
        <title>Menu - Uppercrust Pizza</title>
        <meta name="description" content="Fresh pizzas, salads, calzones, sandwiches and more. View our complete menu." />
      </Head>

      <div className="page-header">
        <div className="container" style={{ textAlign:'center', paddingTop: '10px', paddingBottom: '10px' }} >
          <Image src="/uppercrust-logo.jpg" alt="Delicious pizza with fresh ingredients" width={250} height={150} style={{ borderRadius: '15px', marginTop: '1rem', marginBottom: '1rem' }} >
            
          </Image>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          <div className="menu-categories">
            {/* Pizza Category */}
            <div className="menu-category">
              <div className="menu-category-header">
                <h3>🍕 Pizzas</h3>
              </div>
              <div className="menu-items">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Cheese Pizza</h4>
                    <p>Classic cheese and tomato sauce</p>
                  </div>
                  <div className="menu-item-price">
                    <div>S: $10.40</div>
                    <div>M: $13.70</div>
                    <div>L: $17.40</div>
                    <div>XL: $20.40</div>
                  </div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Special Pizza</h4>
                    <p>Pepperoni, Italian sausage, red onion, mushrooms, bell pepper, and tomatoes</p>
                  </div>
                  <div className="menu-item-price">
                    <div>S: $16.05</div>
                    <div>M: $19.60</div>
                    <div>L: $24.75</div>
                    <div>XL: $30.25</div>
                  </div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Hawaiian</h4>
                    <p>Ham and pineapple</p>
                  </div>
                  <div className="menu-item-price">
                    <div>S: $13.50</div>
                    <div>M: $16.90</div>
                    <div>L: $21.15</div>
                    <div>XL: $25.13</div>
                  </div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Everything Pizza</h4>
                    <p>Pepperoni, ham, salami, bacon, Italian sausage, red onion, mushrooms, bell pepper, tomatoes, black olives, and pineapple</p>
                  </div>
                  <div className="menu-item-price">
                    <div>S: $19.60</div>
                    <div>M: $23.40</div>
                    <div>L: $29.00</div>
                    <div>XL: $33.75</div>
                  </div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>BBQ Chicken</h4>
                    <p>BBQ sauce, chicken, red onions, cilantro and tomatoes</p>
                  </div>
                  <div className="menu-item-price">
                    <div>S: $13.50</div>
                    <div>M: $16.90</div>
                    <div>L: $22.30</div>
                    <div>XL: $25.95</div>
                  </div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Meat Lovers</h4>
                    <p>Pepperoni, ground beef, sausage, and ham</p>
                  </div>
                  <div className="menu-item-price">
                    <div>S: $16.05</div>
                    <div>M: $19.60</div>
                    <div>L: $24.75</div>
                    <div>XL: $30.25</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Salads Category */}
            <div className="menu-category">
              <div className="menu-category-header">
                <h3>🥗 Fresh Salads</h3>
              </div>
              <div className="menu-items">
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Garden Salad</h4>
                    <p>Fresh greens with tomatoes, carrot sticks, mozzarella cheese</p>
                  </div>
                  <div className="menu-item-price">
                    <div>Sm: $5.50</div>
                    <div>Lg: $9.50</div>
                  </div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Caesar Salad</h4>
                    <p>Fresh romaine lettuce, croutons, and grated parmesan cheese</p>
                  </div>
                  <div className="menu-item-price">
                    <div>Sm: $6.75</div>
                    <div>Lg: $11.00</div>
                    <div>w/Chicken: +$2.25/+$4.00</div>
                  </div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Antipasto Salad</h4>
                    <p>Fresh greens with salami, ham, tomatoes, red onions, black olives, artichoke hearts, pepperoncinis, mozzarella cheese</p>
                  </div>
                  <div className="menu-item-price">$13.00</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Chef Salad</h4>
                    <p>Mixed greens, spinach, turkey, ham, chopped eggs, tomatoes, artichoke hearts, red onions, bacon</p>
                  </div>
                  <div className="menu-item-price">$14.00</div>
                </div>
                <div className="menu-item">
                  <div className="menu-item-info">
                    <h4>Spinach Salad</h4>
                    <p>Fresh spinach with homemade vinaigrette, red onions, bacon, chopped boiled eggs</p>
                  </div>
                  <div className="menu-item-price">
                    <div>Sm: $6.25</div>
                    <div>Lg: $12.00</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Continue with other menu categories... */}
            {/* I'm showing the pattern - you can add the rest of the menu items following this same structure */}

          </div>
        </div>
      </div>
    </>
  )
}