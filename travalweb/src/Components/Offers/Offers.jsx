import React ,{useEffect} from 'react'
import './Offers.css'
import { MdAirportShuttle, MdBathtub, MdKingBed, MdLocationOn } from 'react-icons/md'
import { FaWifi } from 'react-icons/fa'
import { BsArrowRightShort } from 'react-icons/bs'

// use import imges...........

import img6 from '../../Assets/image-15.jpg'
import img7 from '../../Assets/image-20.jpg'
import img8 from '../../Assets/image-19.jpg'


import Aos from 'aos'
import 'aos/dist/aos.css'

const Offer =[
  {
    id:1,
    imgSrc: img6,
    stTdeitle: 'Khajjiar ',
    location: 'Himachal Pradesh',
    price: '₹45000'
  },

  {
    id:2,
    imgSrc: img7,
    stTdeitle: ' Palolem Beach',
    location: 'Goa',
    price: '₹40000'
  },

  {
    id:3,
    imgSrc: img8,
    stTdeitle: 'Tawang Monastery',
    location: 'Arunachal Pradesh',
    price: '₹35000'
  },

]

const Offers = () => {

  useEffect(()=>{
    Aos.init({duration: 2000})
  },[])

  return (
    <section className='offer container section'>
      <div className="secContainer">
        <div data-aos="fade-up" data-aos-duration="2000" className="secIntro">
          <h2 className="secTitle">
            Special offer
          </h2>
          <p>
            From historical cities to natural specteculars, come see the best of the world! 
          </p>
        </div>

        <div className="mainContent grid">

          {
             Offer.map(( {id, imgSrc, stTdeitle, location, price})=>{
              return(
                <div data-aos="fade-up" data-aos-duration="2500" className="singleOffer">
            <div  data-aos="fade-up" data-aos-duration="3000" className="destImage">
              <img src={imgSrc} alt={stTdeitle} />

              <span  className="discount">
                30% off
              </span>
            </div>
            
            <div data-aos="fade-up" data-aos-duration="2500" className="offerBody">
              <div className="price flex">
                <h4>
                {price}
                </h4>
                <span className="status">
                  For Rent
                </span>
              </div>
              
              <div className="amenitites flex">
                <div className="singleAmenity flex">
                  <MdKingBed className='icon'/>
                  <small>2 beds</small>
                </div>
                <div className="singleAmenity flex">
                  <MdBathtub className='icon'/>
                  <small>1 Bath</small>
                </div>
                <div className="singleAmenity flex">
                  <FaWifi className='icon'/>
                  <small>wi-fi</small>
                </div>
                <div className="singleAmenity flex">
                  <MdAirportShuttle className='icon'/>
                  <small>Shuttle</small>
                </div>
              </div>
              <div className="location flex">
                <MdLocationOn className='icon'/>
                 {location}
              </div>

              <button className='btn flex'>
                  View Details 
                  <BsArrowRightShort className='icon'/>
              </button>
            </div>
          </div>
              )
             })
          }

        </div>
      </div>
    </section>
  )
}

export default Offers
 