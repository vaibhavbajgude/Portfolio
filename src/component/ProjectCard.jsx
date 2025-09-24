import React from 'react'
import img from "../assets/home-main.svg"
import 'remixicon/fonts/remixicon.css'

const ProjectCard = () => {
    return (
        <div className='project-card'>

            <div className='project-links'>
               <a href={github_link}> <span><i className="ri-github-fill"></i></span> </a>
               <a href={live_link}> <span><i className="ri-chrome-line"></i></span> </a>
            </div>

            <div >
                <img src={img} height={'120px'} />
            </div>

            <h2>{name}</h2>
            <p>{info}</p>

        </div>
    )
}

export default ProjectCard
