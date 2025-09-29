import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/profile_img_me.jpeg'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-section">
            <div className="about-left">
                <img src={profile_img} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I'm a recent graduate in Computer Science with a strong interest in full stack web development. I enjoy turning complex problems into simple, beautiful, and intuitive solutions.</p>
                    <p>My passion for Full Stack Development—great for your portfolio, LinkedIn summary, resume, or a personal introduction.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"80%"}} /></div>
                    <div className="about-skill"><p>Bootstarp</p><hr style={{width:"50%"}} /></div>
                    <div className="about-skill"><p>Javascript</p><hr style={{width:"70%"}} /></div>
                    <div className="about-skill"><p>React.Js</p><hr style={{width:"60%"}} /></div>
                    <div className="about-skill"><p>Java</p><hr style={{width:"50%"}} /></div>
                    <div className="about-skill"><p>Spring Boot</p><hr style={{width:"30%"}} /></div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>Fresher</h1>
                <p>YEAR OF EXPERIENCE</p>
            </div>
            <hr />
             <div className="about-achievement">
                <h1>7</h1>
                <p>PROJECTS COMPLETD</p>
            </div>
            <hr />
             <div className="about-achievement">
                <h1>3</h1>
                <p>HAPPY CLIENTS</p>
            </div>
        </div>
    </div>
  )
}

export default About