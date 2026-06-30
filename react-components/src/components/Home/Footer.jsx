import React from 'react'
import {Link} from 'react-router-dom'
const Footer = () => {
  return (
    <div>
        <section class="footer">
        <div class="wrapper">
            <div class="contacts">
                <div class="logo">
                    <img src="/src/assets/logo.png" />
                </div>
                <div class="mobile">
                    <img src="/src/assets/phone.svg" />
                    <p>+61 (0) 383 766 284</p>
                </div>
                <div class="mail">
                    <img src="/src/assets/mail.svg" />
                    <p>noreply@envato.com</p>
                </div>
                <div class="images">
                    <img src="/src/assets/clothing2-footer-pic1.png" />
                </div>
            </div>
            <div class="ul1">
                <ul>
                    <li>
                        <strong>Delivery</strong>
                        <ul>
                            <li><Link to="/delivery">-How it Works</Link></li>
                            <li><Link to="/delivery">-Free Delivery</Link></li>
                            <li><Link to="/faq">-FAQ</Link></li>
                            <li><Link to="/payment">-Payment methods</Link></li>
                            <li><Link to="/delivery-areas">-Delivery areas</Link></li>
                        </ul>
                    </li>
                </ul>
            </div>
            <div class="ul2">
                <ul>
                    <li>
                        <strong>Customer service</strong>
                        <ul>
                            <li><Link to="/orders">-Orders</Link></li>
                            <li><Link to="/downloads">-Downloads</Link></li>
                            <li><Link to="/addresses">-Addresses</Link></li>
                            <li><Link to="/account">-Account details</Link></li>
                            <li><Link to="/logout">-Logout</Link></li>
                            <li><Link to="/lost-password">-Lost password</Link></li>
                        </ul>
                    </li>
                </ul>
            </div>
            <div class="ul3">
                <ul>
                    <li>
                        <strong>Useful links</strong>
                        <ul>
                            <li><Link to="/contact">-Contact us</Link></li>
                            <li><Link to="/help">-Help & About us</Link></li>
                            <li><Link to="/shipping">-Shipping & Returns</Link></li>
                            <li><Link to="/refund-policy">-Refund Policy</Link></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
        <div class="line">

        </div>
        <div class="bottom-wrapper">
            <div class="copywright">
                <p>&copy; 2021 - BeTheme. Muffin group - HTML by BeantownThemes</p>
            </div>
            <div class="policies">
                <Link to="/terms">Terms and conditions</Link>
                <Link to="/privacy">Privacy policy</Link>
                <Link to="/cookies">Cookies</Link>
                <Link to=".header">
                    <img src="/src/assets/arrowup.svg" />
                </Link>
            </div>
        </div>
    </section>
    </div>
  )
}

export default Footer