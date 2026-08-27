import React,{useEffect} from 'react'
import './Footer.css'
import { MdOutlineTravelExplore } from "react-icons/md";
import { ImFacebook } from "react-icons/im";
import { BsTwitterX } from "react-icons/bs";
import { AiFillInstagram } from "react-icons/ai";

import Aos from 'aos'
import 'aos/dist/aos.css'

const Footer = () => {

  useEffect(()=>{
    Aos.init({duration: 2000})
  },[])

  return (
    <div className="footer">
      <div className="secContainer container grid">
          <div  data-aos="fade-up" data-aos-duration="2000" className="logoDive">
            <div  data-aos="fade-up" data-aos-duration="2000" className="footerLogo">
              <a href="#" className="logo flex">
                <h1>
                  <MdOutlineTravelExplore className="icon"/>
                  Raj
                </h1>
              </a>
            </div>
            <div  data-aos="fade-up" data-aos-duration="3000" className="socials flex">
                <ImFacebook className="icon"/>
                <BsTwitterX className="icon"/>
               <AiFillInstagram  className="icon"/>
           </div>
          </div>
        
          <div  data-aos="fade-up" data-aos-duration="3000" className="footerLinks">
              <span className="likeTitle">
                Information
              </span>
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">Explore</a>
              </li>
              <li>
                <a href="#">Travel</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
            </div> 

            <div  data-aos="fade-up" data-aos-duration="4000" className="footerLinks">
              <span className="likeTitle">
                Helpful Links
              </span>
              <li>
                <a href="#">Destination</a>
              </li>
              <li>
                <a href="#">Support</a>
              </li>
              <li>
                <a href="#">Travel & Condition</a>
              </li>
              <li>
                <a href="#">Privacy</a>
              </li>
            </div> 

            <div   data-aos="fade-up" data-aos-duration="5000" className="footerLinks">
              <span className="likeTitle">
                Contact us
              </span>
        <span className='phone'>+91 8780206272</span>
        <span className='email'>raj12@gmail.com</span>
            </div>     

      </div>
    </div>
  )
}

export default Footer 