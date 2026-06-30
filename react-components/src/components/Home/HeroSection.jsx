import {Link} from 'react-router-dom'
const HeroSection = () => {
  return (
    <section class="part1">
        <div class="header">
            <div class="left-header">
                <div class="logo">
                    <Link to="/"><img src="/src/assets/logo.png" /></Link>
                </div>
                <div class="navbar">
                    <Link to="/">Home</Link>
                    <Link to="/about">About us</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/contact">Contact</Link>
                </div>
                <div class="buy">
                    <Link to="/shop"><button>Buy now</button></Link>
                </div>
            </div>
            <div class="right-header">
                <div class="icons">
                    <img src="/src/assets/shopping.gif" />
                    <img src="/src/assets/search.svg" />
                </div>
                <div class="btn">
                    <button>My account</button>
                    <img src="/src/assets/arrow_right.svg" />
                </div>
            </div>
            <div class="hamburger">
                <img src="/src/assets/hamburger_menu.svg" id="hambtn" onclick="hamfunc()"/>
            </div>
        </div>
        <div class="container">
            <div class="spring">
                <div class="top">
                    <span>2020</span>
                    <div class="line"></div>
                </div>
                <div class="mid">
                    <div class="imgs">
                        <img src="/src/assets/arrowleft.svg" />
                        <img src="/src/assets/arrowright.svg" />
                    </div>
                    <div class="words">
                        <p>Spring collection</p>
                    </div>
                </div>
                <div class="bottom">
                    <p>spring sale | up to 50% off</p>
                    <Link to="/shop">
                        <button>Our collection</button>
                    </Link>
                </div>
            </div>
            <div class="images">
                <div class="top-image">
                    <img src="/src/assets/clothing2-slider-pic4.png" />
                </div>
                <div class="bottom-images">
                    <div class="img1"> 
                    <img src="/src/assets/clothing2-slider-pic2.jpg" />
                    <p>Woman</p>
                    <div class="line"></div>
                </div> 
                    <div class="img2"> 
                    <img src="/src/assets/clothing2-slider-pic3.jpg" />
                    <p>Men</p>
                    <div class="line"></div>
                </div>
                </div>
            </div>
        </div>
        {/* <!-- Hamburger Navbar --> */}
        <div class="separatenavbar  animate__animated hide" id="separatenavbar">
            <div class="img">
                <img src="/src/assets/close.svg" id="close"/>
            </div>
            <Link to="/">Home</Link>
            <Link to="/about">About us</Link>
            <Link to="/shop">Shop</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/shop">
                <button>Buy now</button>
            </Link>
            <Link to="/account">
                <button>My account</button>
            </Link>
        </div>
    </section>
  )
}

export default HeroSection