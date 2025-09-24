import React from 'react';
import '../App.css';

const Footer = () => {
  return (
    <>

    <footer>
    <p>&copy; 2019 Sample Company. All rights reserved.</p>
    <p><a href="mailto:info@sample.com">info@sample.com</a></p>
    <p><a href="#">Privacy Policy</a></p>
    <p><a href="#">Terms of Use</a></p>

    <a class="social" href="#"><i class="fab fa-facebook-f"></i></a>
    <a class="social" href="#"><i class="fab fa-twitter"></i></a>
    <a class="social" href="#"><i class="fab fa-instagram"></i></a>
    <a class="social" href="#"><i class="fab fa-linkedin-in"></i></a>
    <a class="social" href="#"><i class="fab fa-youtube"></i></a>
    <a class="social" href="#"><i class="fab fa-pinterest"></i></a>
</footer>
    </>
  )
}

export default Footer