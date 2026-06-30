import React from 'react'
import {Link} from 'react-router-dom'
const Featured = () => {
  return (
    <div>   <section class="part2">
        <div class="wrapper">
            <div class="top">
                <div class="left">
                    <span>Featured</span>
                    <h1>Weekly deals</h1>
                </div>
                <div class="right">
                    <div class="line"></div>
                </div>
            </div>
            <div class="bottom">
                <ul>
                    <li>
                        <img src="/src/assets/clothing2-products-pic8-300x300.jpg" />
                        <div class="star"><img src="/src/assets/star.svg" /></div>
                        <span>Quisque lorem tortor</span>
                        <p>&pound;28.00 - &pound;30.00</p>
                    </li>
                    <li>
                        <img src="/src/assets/clothing2-products-pic7-300x300.jpg" />
                        <div class="star"><img src="/src/assets/star.svg" /></div>
                        <span>Curabitur et ligula</span>
                        <div class="costs">
                            <p>&pound;12.50</p><strong>&pound;11.20</strong>
                        </div>
                    </li>
                    <li>
                        <img src="/src/assets/clothing2-products-pic6-300x300.jpg" />
                        <span>Etiam ullamcorper</span>
                        <p>&pound;12.00</p>
                    </li>
                    <li>
                        <img src="/src/assets/clothing2-products-pic5-300x300.jpg" />
                        <span>Nulla imperdiet sit amet</span>
                        <p>&pound;25.00</p>
                    </li>
                </ul>
                <Link to="/shop">
                    <div class="btn">
                        <button>See all products</button>
                        <img src="/src/assets/arrow_right.svg" />
                    </div>
                </Link>
            </div>
        </div>
    </section>

     <section class="part3">
        <div class="wrapper">
            <div class="top">
                <div class="left">
                    <span>Featured</span>
                    <h1>Weekly deals</h1>
                </div>
                <div class="right">
                    <div class="line"></div>
                </div>
            </div>
            <div class="bottom">
                <ul>
                    <li>
                        <img src="/src/assets/clothing2-products-pic2-300x300.jpg" />
                        <span>Aliquam erat ac ipsum</span>
                        <p>&pound;24.00</p>
                    </li>
                    <li>
                        <img src="/src/assets/clothing2-products-pic11-300x300.jpg" />
                        <span>Aliquam sem</span>
                        <p>&pound;16.00</p>
                    </li>
                    <li>
                        <img src="/src/assets/clothing2-products-pic7-300x300.jpg" />
                        <div class="star"><img src="/src/assets/star.svg" /></div>
                        <span>Curabitur et ligula</span>
                        <div class="costs">
                            <p>&pound;12.50</p><strong>&pound;11.20</strong>
                        </div>
                    </li>
                    <li>
                        <img src="/src/assets/clothing2-products-pic6-300x300.jpg" />
                        <span>Etiam ullamcorper</span>
                        <p>&pound;12.00</p>
                    </li>
                </ul>
                <Link to="/shop">
                    <div class="btn">
                        <button>See all products</button>
                        <img src="/src/assets/arrow_right.svg" />
                    </div>
                </Link>
            </div>
        </div>
    </section>
</div>
  )
}

export default Featured