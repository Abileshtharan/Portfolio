import React from 'react'
import './Services.css' 
import theme_pattern from '../../assets/theme_pattern.svg'
import Services_Data from '../../assets/services_data'
import arrow_icon from '../../assets/arrow_icon.svg'

const Services = () => {
  return (
    <div id='services' className='Services'>
        <div className="servivces-title">
            <h1>My Services</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="services-container">
            {Services_Data.map((Service,index)=>{
                return <div key={index} className='Services-format'>
                    <h3>{Service.s_no}</h3>
                    <h2>{Service.s_name}</h2>
                    <p>{Service.s_desc}</p>
        
                    <div className="Services-readmore">
                        <a href={Service.s_Link}><p>Open To...</p></a>
                        <img src={arrow_icon} alt="" />
                    </div>
                </div>
            })}
        </div>

    </div>
  )
}

export default Services