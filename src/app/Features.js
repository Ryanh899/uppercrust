'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const demoReviews = [
    {
        name: "Jane D.",
        rating: 5,
        text: "Absolutely love this place! The pizza crust is perfect and toppings are fresh.",
        image: "/demo-reviews/jane.jpg"
    },
    {
        name: "Mark S.",
        rating: 4,
        text: "Great family atmosphere and delicious food. Will be back for sure!",
        image: "/demo-reviews/mark.jpg"
    },
    {
        name: "Emily R.",
        rating: 5,
        text: "Best pizza in town! Friendly staff and cozy vibe. A must-visit!",
        image: "/demo-reviews/emily.jpg"
    },
    {
        name: "Carlos M.",
        rating: 4,
        text: "Fresh ingredients and amazing flavors. Loved the Margherita pizza!",
        image: "/demo-reviews/carlos.jpg"
    }
]

function StarRating({ stars }) {
    return (
        <div className="flex space-x-1">
            {Array(5).fill(0).map((_, i) => (
                <span key={i} className={i < stars ? 'text-yellow-400' : 'text-gray-300'}>
                    ★
                </span>
            ))}
        </div>
    )
}

export default function YelpDemoGallery() {
    return (
        <section className="features">
            <div className="container mx-auto">
                {/* <h2 className="text-3xl font-bold text-center mb-8">Customer Reviews</h2> */}
                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    spaceBetween={30}
                    slidesPerView={3}
                    autoplay={{ delay: 6000 }}
                    pagination={{ clickable: true }}
                    navigation
                >
                    {demoReviews.map((review, idx) => (
                        <SwiperSlide key={idx}>
                            <div className="review-card">
                                <img className="yelp-logo" src="/yelp-logo.png" alt="Yelp logo" />
                                {/* <img src={review.image} alt={review.name} /> */}
                                <h3>{review.name}</h3>
                                <div className="stars">
                                    {Array(review.rating).fill('★').join('')}
                                </div>
                                <p>"{review.text}"</p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    )
}
