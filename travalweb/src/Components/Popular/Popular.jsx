import React, {useEffect} from 'react'
import './Popular.css';
import { BsArrowLeft } from "react-icons/bs";
import { BsArrowRight } from "react-icons/bs";
import { BsArrowRightShort } from "react-icons/bs";
import { BsDot } from "react-icons/bs";

// import the images============================
import img2 from '../../Assets/image-13.jpg';
import img5 from '../../Assets/image-14.jpg';
import img7 from '../../Assets/image-18.jpg';
import img9 from '../../Assets/image-15.jpg';


import Aos from 'aos'
import 'aos/dist/aos.css'

const Data = [
  {
    id:1,
    imgSrc: img2,
    destTitle: 'Yumthang Valley, Sikkim - The Bowl Of Flowers',
    location: 'Sikkim',
    grade:'CULTURAL RELAX',
  },

  {
    id:2,
    imgSrc: img5,
    destTitle: 'Stok Kangri, Ladakh - The Paradise For Trekkers',
    location: 'Ladakh',
    grade:'CULTURAL RELAX',
  },

  {
    id:3,
    imgSrc: img7,
    destTitle: 'Nohkalikai Falls, Cherrapunji - Cascading Water That Changes Colour',
    location: 'Meghalaya',
    grade:'CULTURAL RELAX',
  },

  {
    id:4,
    imgSrc: img9,
    destTitle: 'Khajjiar, Himachal Pradesh - India’s  Version Of Switzerland',
    location: 'Himachal Pradesh',
    grade:'CULTURAL RELAX',
  }, 

]

const Popular = () => {

  useEffect(()=>{
    Aos.init({duration: 2000})
  },[])
  

  return (
    <section className='popular section container'>
      <div className="secContainer">
        <div className="secHeader flex">
          <div data-aos="fade-right" data-aos-duration="2500" className="textDiv">
            <h2 className="secTitle">Popular Destination</h2>
            <p>From historical cities to natural spectaculars, come see the best of the world!</p>
          </div>
          <div className="iconsDiv flex">
            <BsArrowLeft className='icon leftIcon' />
            <BsArrowRight className='icon' />
          </div>
        </div>

        <div className="mainContent grid">
          {
            Data.map(({id,imgSrc,destTitle,location,grade})=>{
              return(
                <div data-aos="fade-up" data-aos-duration="2500" className="singleDestination">
            <div className="destImage">

              <img src={imgSrc} alt="Image title"/>

              <div className="overlayInfo">
                <h3>{destTitle}</h3>
                <p>
                  {location}
                </p>

                <BsArrowRightShort  className='icon'/>
              </div>
            </div>
            <div className="destFooter">
              <div className="number">
                0{id}
              </div>

              <div className="destText flex">
                <h6>  
                  {location}
                </h6>
                  <span className='flex'>
                    <span className='dot'>
                        <BsDot className='icon'/>
                    </span>
                    Raj
                  </span>
               
              </div>
            </div>
          </div>
              )
            })
          }
        </div>
      </div>
    </section>
  );
}

export default Popular;
  