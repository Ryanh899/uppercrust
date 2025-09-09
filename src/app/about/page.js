import Head from 'next/head'
import Layout from '../layout'

export default function About() {
    return (
        <>
            <Head>
                <title>About Us - Uppercrust Pizza</title>
                <meta name="description" content="Learn about our family story and tradition of authentic Italian cuisine" />
            </Head>

            <div className="page-header">
                <div className="container">

                </div>
            </div>

            <div className="page-content">
                <div className="container">
                    <div className="about-content">
                        <div className="about-text">
                            <h3>Eat Local. Eat Healthy.</h3>
                            <p>We at Upper Crust have always been passionate about the quality & healthy ingredients used in making our pizzas.</p>

                            <p>We have been blending our mozarella cheese for over 30 years to create a combination that has less fat.</p>

                            <h3>Quality over Quantity</h3>
                            <p>We make our dough fresh daily, using hi-gluten unbleached wheat flour that produces a crust consisting of complex carbohydrates. A whole wheat crust is also available.

                                We cut our vegetables daily to give you fresh, crisp mushrooms, red onions, bell peppers & diced tomatoes.</p>

                            <p>For pizza sauce we use fresh, packed tomatoes, minimally processed to preserve the natural enzymes and taste, released as your pizza is being baked.</p>
                        </div>
                        <div className="about-image">
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}