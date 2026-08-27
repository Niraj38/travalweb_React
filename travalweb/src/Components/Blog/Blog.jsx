import React,{useEffect} from 'react'
import './Blog.css'
import { BsArrowRightShort } from 'react-icons/bs'

// Import img for use

import img from '../../Assets/imge-21.jpg'
import img2 from '../../Assets/Image-22.jpg'
import img3 from '../../Assets/Image-23.jpg'
import img4 from '../../Assets/Image-24.jpg'

import Aos from 'aos'
import 'aos/dist/aos.css'

const Posts = [
  {
    id: 1,
    postImage: img,
    title: 'Exploring the Himalayas',
    desc: 'Discover the majestic beauty of the Himalayan mountains. From trekking trails to scenic vistas, the Himalayas offer an unparalleled adventure experience.'
  },
  {
    id: 2,
    postImage: img2,
    title: 'The Beaches of Goa',
    desc: 'Experience the vibrant culture and pristine beaches of Goa. Enjoy the nightlife, water sports, and the rich heritage that make Goa a top travel destination.'
  },
  {
    id: 3,
    postImage: img3,
    title: 'The Backwaters of Kerala',
    desc: 'Navigate the serene backwaters of Kerala in a houseboat. Enjoy the lush green landscapes, unique wildlife, and the tranquil atmosphere of this beautiful region.'
  },
  {
    id: 4,
    postImage: img4,
    title: 'Historic Rajasthan',
    desc: 'Explore the rich history and stunning architecture of Rajasthan. From the palaces of Jaipur to the deserts of Jaisalmer, Rajasthan is a land of vibrant colors and cultural treasures.'
  }
];




const Blog = () => {

  useEffect(()=>{
    Aos.init({duration: 2000})
  },[])

  return (
   <section className='blog container section'>
    <div className="secContainer">
      <div className="secIntro">
        <h2 data-aos="fade-up" data-aos-duration="2000" className='secTitle'>
          Our best Blog
        </h2>
        <p data-aos="fade-up" data-aos-duration="2500">
          An insight to the incredible experince in the world.
        </p>
      </div>

      <div className="mainContainer grid">
            {
                Posts.map(({ id, postImage,title, desc})=>{
                  return(
                    <div data-aos="fade-up" data-aos-duration="2000" className="singlePost grid">
              <div className="imgDiv">
                <img src={postImage} alt={title} />
              </div>
              <div className="postDetils">
                   <h3 data-aos="fade-up" data-aos-duration="3000">
                    {title}
                    </h3>
                  <p data-aos="fade-up" data-aos-duration="4000">
                    {desc}
                  </p>
              </div>

              <a href="" className="flex" data-aos="fade-up" data-aos-duration="4500">
                Read more
                <BsArrowRightShort className='icon'/>
              </a>
            </div>
                  )
                })
            }
      </div>
    </div>
   </section>
  )
}

export default Blog 