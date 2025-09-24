import React from 'react'
import img from "../assets/home-main.svg"
import 'remixicon/fonts/remixicon.css'
// import DATA from './uteils/data'


const ProjectCard = (project) => {

    console.log(project?.project)
    return (
        <div className='project-card'>

            <div className='project-links'>
               <a href={project?.project?.github_link}> <span><i className="ri-github-fill"></i></span> </a>
               <a href={project?.project?.live_link}> <span><i className="ri-chrome-line"></i></span> </a>
            </div>

            <div >
                <img src={img} height={'120px'} />
            </div>

            <h2>{project?.project?.name}</h2>
            <p>{project?.project?.info}</p>

        </div>
    )
}

export default ProjectCard
