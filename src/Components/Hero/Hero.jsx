import React from 'react'
import './Hero.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import profile_img from '../../assets/Abi_icon.png'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={profile_img} alt="" />
        <h1> <span>I'm Abileshtharan,</span> FullStack Developer</h1>
        <p>I am a passionate and self-motivated Full Stack Developer with a strong foundation in front-end and back-end web technologies. Recently graduated in <b>[B.E - Computer Science and engineering], </b> I have hands-on experience building responsive and dynamic web applications through academic projects and self-learning.

Proficient in HTML, CSS, JavaScript, and modern frameworks like React.js on the front end, and comfortable working with Java on the back end. I have a basic understanding of RESTful APIs, Git version control, and database management.

I enjoy solving real-world problems through code and continuously improving my skills. Eager to contribute to meaningful projects and grow as a developer in a collaborative environment.</p>
       <div className="hero-action">
        <div className="hero-connect"> <AnchorLink className='anchor-link' offset={50} href='#contact'>Conect With Me</AnchorLink></div>
        <div className="hero-resume">My resume</div>

       </div>

    </div>
  )
}

export default Hero