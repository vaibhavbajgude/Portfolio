import React from 'react'
import ProjectCard from './ProjectCard'
import img from "../assets/home-main.svg"
import { DATA } from './uteils/data'


const Secondpg = () => {
    return (
        <div className='second-container'>

            <h1 className='second-heading'>My Summary</h1>
            <p className='summery-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum, nobis? Quia repellat ducimus dicta itaque exercitationem eligendi vel natus odio dolorem! Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia quo aperiam deserunt rem a quos dolore sapiente velit eos modi saepe sunt, quas optio, impedit nobis expedita, nam fugit similique! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Mollitia exercitationem quod pariatur sunt delectus. Ducimus dolorum voluptas aliquam aliquid provident, earum unde, maxime suscipit dolore facere laudantium, officiis eos velit? Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam maiores voluptatibus nulla, soluta adipisci provident laudantium! In cupiditate magni veniam voluptates autem, error labore delectus amet obcaecati doloremque animi maiores! Lorem ipsum dolor sit, amet consectetur adipisicing elit. Possimus facere odio, explicabo voluptatum deserunt libero, rem non perferendis obcaecati deleniti et natus molestias aspernatur. Illo recusandae ratione accusantium. Nihil, voluptas. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dolorum porro recusandae quos consequatur excepturi corporis iusto, esse alias accusamus sequi iure dolore, asperiores reprehenderit eaque! Amet sit soluta assumenda recusandae?</p>


 
            <div className='project-card'>
               
               {
                 DATA?.map((project)=>{
                     <ProjectCard img={project?.img} name={project?.name} info={project?.info} github_link={project?.github_link}
                      live_link={project?.live_link}/>
                 })
               }

            </div>


        </div>
    )
}

export default Secondpg
