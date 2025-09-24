import React from 'react'
import Particles from './component/Backgroundimg'
import img from "./assets/home-main.svg"
import Secondpg from './component/Secondpg'

const App = () => {
  return (
    <>
    <div className='first-container'>
      <div className='particles-container'>
        <Particles />
      </div>

      <div className='hero-container'>

        <div className='Info-container'>
          <div className='child-info'>
            <h1 className='name-text'>I am Vaibhav Bajgude</h1>
            <h1 className='Edu-text'>Frontend Developer</h1>
            <p className='p-text'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto eligendi maxime ipsum autem temporibus quidem aspernatur tenetur illum deleniti tempora dolorum quisquam .</p>
          </div>

          <div >
            <a href="https://www.easycode.support/"><button className='btn'>Resume</button></a>
          </div>
        </div>

        <div className='Image-container'>
          <div className='image'>
            <img src={img} height={'100%'} width={'100%'} />
          </div>
        </div>
      </div>
    </div>

   <Secondpg />

    </>
  )
}

export default App
