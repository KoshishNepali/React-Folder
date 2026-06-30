import React from 'react'
import {Link} from 'react-router-dom'

const About = () => {
  return (
    <div> <section class="part4">
        <div class="wrapper">
            <div class="header">
                <h1>Who we are</h1>
            </div>
            <div class="contents">
                <div class="image">
                    
                </div>
                <div class="story">
                    <h4>Our story</h4>
                    <span>Ut ultricies imperdiet sodales. Aliquam fringilla
                        aliquam ex sit amet elementum eleifend erat at
                        justo fringilla imperdiet id ac magna ac magna.</span>
                    <p>Fusce ut velit laoreet, tempus arcu eu, molestie tortor. Nam
                        vel justo cursus, faucibus lorem eget, egestas eros. Maecenas
                        eleifend erat at justo fringilla imperdiet id ac magna eu,
                        molestie tortor lorem eget egestas.</p>
                        <Link to="/about">
                            <div class="btn">
                                <img src="src/assets/arrow_right.svg" />
                                <button>Learn more</button>
                            </div>
                        </Link>
                </div>
            </div>
        </div>
    </section></div>
  )
}

export default About