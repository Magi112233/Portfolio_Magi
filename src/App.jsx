import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import Header from './components/Header'
import homeimg from './assets/home_img.jpg'
import pimg1 from './assets/laptop.jpg'
import html from './assets/4844522.png'
import css from './assets/css33.png'
import js from './assets/javascript.webp'
import react from './assets/react.png'


export default function App(){
  return(
    <div>
      {/* Home */}
        <section id="home" className="w-full min-h-screen pt-24 px-5 md:px-14 lg:px-20" >
          <div className="flex flex-col lg:flex-row items-center gap-10 md:py-4 lg:py-10">
            {/* img */}
            <div className="w-full lg:w-[35%] flex justify-center order-1 lg:order-2" >
              <img src={homeimg}
                alt="profile"className="w-[220px] md:w-[260px] lg:w-[300px] rounded-full border-4 border-[#333]"/>
            </div>

            {/* Content */}
            <div className="w-full lg:w-[75%] text-center lg:text-left order-2 lg:order-1">
              <h1 className="text-[28px] md:text-[38px] lg:text-[50px] font-bold">Hi, I'm <span className="text-[#DB7093]">Mageswari</span></h1>

              <h3 className="text-[18px] md:text-[22px] lg:text-[25px] text-[#494848] font-medium mt-2">Front-End Developer & UI/UX Enthusiast</h3>

              <p className="text-[#494848] mt-4 text-[15px] md:text-[18px] lg:text-[22px]">
                Passionate about creating beautiful, responsive web applications using React.js and modern JavaScript.
              I build user-friendly interfaces that combine clean code with exceptional user experience.</p>

              {/* Buttons */}
              <div className="flex justify-center lg:justify-start gap-5 mt-6">
                <a href="#" className="px-4 py-2 text-sm md:text-base bg-[#DB7093] text-white rounded-xl border hover:bg-white hover:text-[#DB7093]">
                  View My Work</a>

                <a
                  href="#"
                  className="px-4 py-2 text-sm md:text-base text-[#DB7093] bg-white border rounded-xl hover:bg-[#DB7093] hover:text-white">
                  Get In Touch</a>
              </div>

              {/* CONTACT */}
              <div className="flex flex-col md:flex-row gap-6 mt-8 justify-center lg:justify-start">
                <div className="flex items-center gap-4">
                  <i className="fa-solid fa-envelope text-[#DB7093] text-xl"></i>
                  <div className='text-left'>
                    <h4 className="font-semibold text-sm">Email</h4>
                    <span className="text-[#494848] text-sm">mageswarimagi07@gmail.com</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <i className="fa-solid fa-phone text-[#DB7093] text-xl"></i>
                  <div className='text-left'>
                    <h4 className="font-semibold text-sm">Phone</h4>
                    <span className="text-[#494848] text-sm">+91 9698358807</span>
                  </div>
                </div>
              </div>

              {/* SOCIAL */}
              <div className="flex justify-start gap-6 text-2xl mt-6">
                <a href="https://github.com/your-username" rget="_blank" rel="noopener noreferrer" className="text-[#DB7093] hover:text-black">
                  <i className="fa-brands fa-github"></i>
                </a>

                <a href="https://linkedin.com/in/your-username" target="_blank" rel="noopener noreferrer" className="text-[#DB7093] hover:text-black">
                  <i className="fa-brands fa-linkedin"></i>
                </a>
              </div>

            </div>
          </div>
        </section>

         {/* Project   */}

        <div className="w-full px-5 md:px-3 " id='projects'>  
          <h2 className="text-[25px] pt-20 font-bold text-center md:text-[35px] md:pt-[85px] ">My Projects</h2>
          <div className="border-2 border-[#DB7093] w-[70px] mx-auto m-2"></div>

          {/* 3 Cards  */}
          <div className="grid grid-cols-1 py-8 sm:grid-cols-2 lg:grid-cols-3 gap-10  md:mx-10 place-items-center md:my-10 ">

            {/* Card 1 */}
            <div className="relative w-70 lg:w-96 group overflow-hidden rounded-md md:w-80">
              <img className="w-full rounded-md" src={pimg1} alt="" />

              <div className="absolute inset-0 bg-black/60 text-white flex flex-col items-center justify-center 
                              translate-y-full group-hover:translate-y-0 transition-all duration-500">
                <h3 className="text-[30px] font-bold">Portfolio</h3>
                <p className="text-[18px] mb-3">React Tailwind</p>
                <a className="bg-[#DB7093] text-white p-3 rounded-2xl" href="#">View</a>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative w-70 lg:w-96 group overflow-hidden rounded-md md:w-80">
              <img className="w-full rounded-md" src={pimg1} alt="" />

              <div className="absolute inset-0 bg-black/60 text-white flex flex-col items-center justify-center 
                              translate-y-full group-hover:translate-y-0 transition-all duration-500">
                <h3 className="text-[30px] font-bold">E-Commerce</h3>
                <p className="text-[18px] mb-3">React Tailwind</p>
                <a className="bg-[#DB7093] text-white p-3 rounded-2xl" href="#">View</a>
              </div>
            </div>

            {/* Card 3 */}
            <div className="relative w-70 lg:w-96 group overflow-hidden rounded-md md:w-80">
              <img className="w-full rounded-md" src={pimg1} alt="" />

              <div className="absolute inset-0 bg-black/60 text-white flex flex-col items-center justify-center 
                              translate-y-full group-hover:translate-y-0 transition-all duration-500">
                <h3 className="text-[30px] font-bold">Landing Page</h3>
                <p className="text-[18px] mb-3">HTML CSS</p>
                <a className="bg-[#DB7093] text-white p-3 rounded-2xl" href="#">View</a>
              </div>
            </div>

          </div>
        </div>

        {/* About */}

            <section className='bg-white' id='about'>
              <h2 className='text-[25px] md:text-[35px] pt-20 font-bold text-center md:pt-[85px]'>About Me</h2>
              <div className="border-2 border-[#DB7093] w-[70px] mx-auto m-2"></div>
              <div className="flex flex-col px-8 lg:flex-row justify-center items-center gap-10 md:py-10 md:px-20">
                  <div  className='lg:w-[50%] w-full'>
                      <h3 className='text-[22px] md:text-[28px] text-black p-[20px-0] font-bold'>Passionate Front-End Developer</h3>
                      <p className='text-[18px] text-[#494848] mb-3 mt-3 font-normal'>I'm a results-oriented Web Developer with experience building and maintaining responsive web applications using React.js, JavaScript, and modern frontend technologies. I specialize in creating scalable UIs, optimizing web performance, and delivering pixel-perfect layouts.</p>
                      <p className='text-[18px] text-[#494848] mb-[30px] font-normal'>With a strong understanding of component architecture, REST APIs, and Agile collaboration, I bring clean, efficient code and UI/UX best practices to innovative development teams.</p>
                      
                      
                  <span className="text-[18px] text-[#494848] mb-2 flex items-center">
                    <i className="fa-solid fa-location-dot text-[#DB7093] mr-2"></i>
                    Chennai, Tamil Nadu
                  </span>

                  <span className="text-[18px] text-[#494848] mb-2 flex items-center">
                    <i className="fa-solid fa-graduation-cap text-[#DB7093] mr-2"></i>
                    B.E. Computer Science
                  </span>

                  <span className="text-[18px] text-[#494848] mb-2 flex items-center">
                    <i className="fa-solid fa-language text-[#DB7093] mr-2"></i>
                    English, Tamil
                  </span>
              
                  </div>
                  <div className='lg:w-[50%] grid grid-cols-2 gap-5 md:w-full pb-8'>
                      <p className='bg-[#fce0e5] text-[18px] p-2 md:p-7 md:text-[20px] text-center rounded-xl '><span className='text-[25px] font-bold md:text-[30px] text-[#DB7093]'>10+</span> <br />React Components</p>
                      <p className='bg-[#fce0e5] text-[18px] p-2 md:p-7 md:text-[20px] text-center rounded-xl '><span className='text-[25px] font-bold md:text-[30px] text-[#DB7093]'>5+</span><br />Projects</p>
                      <p className='bg-[#fce0e5] text-[18px] p-2 md:p-7 md:text-[20px] text-center rounded-xl '><span className='text-[25px] font-bold md:text-[30px] text-[#DB7093]'>4+</span><br />Certifications</p>
                      <p className='bg-[#fce0e5] text-[18px]p-2 md:p-7 md:text-[20px] text-center rounded-xl '><span className='text-[25px] font-bold md:text-[30px] text-[#DB7093]'>25%</span><br />Performance Boost</p>
                  </div>
              </div>
          </section>

      {/* Skils */}

        <div className='bg-[#fce0e5]' id='skills'>
          <h2 className="pt-20 text-[25px] md:text-[35px] font-bold text-center md:pt-25">Skils</h2>
          <div className="border-2 border-[#DB7093] w-[30px] md:w-[70px] mx-auto my-2"></div>

            <div className='grid grid-cols-2 px-15 gap-2  md:flex-row md:flex md:justify-center lg:gap-20 md:px-20 md:gap-10'>
              <div className='bg-white my-6 py-0 w-35 md:w-40 rounded-xl md:my-20 hover:shadow-2xl'>
                <img className='w-40 p-2.5' src={html} alt="" />
                <h1 className='text-[18px] font-bold  md:pb-2.5 text-center '>HTML</h1>
              </div>

              <div className='bg-white  my-6 py-0 w-35 md:w-40 rounded-xl md:my-20 hover:shadow-2xl'>
                <img className='w-40 p-2.5' src={css} alt="" />
                <h1 className='text-[18px] font-bold pb-2.5 text-center '>CSS</h1>
              </div>
              
              <div className='bg-white  my-6 py-0 w-35 md:w-40 rounded-xl md:my-20 hover:shadow-2xl'>
                <img className='w-40 p-2.5' src={js} alt="" />
                <h1 className='text-[18px] font-bold pb-2.5 text-center '>JAVASCRIPT</h1>
              </div>

              <div className='bg-white my-6  py-0 w-35 md:w-40 rounded-xl md:my-20 hover:shadow-2xl'>
                <img className='w-40 p-2.5' src={react} alt="" />
                <h1 className='text-[18px] font-bold pb-2.5 text-center '>REACT</h1>
              </div>


            </div>
        </div>

        {/* Eduction */}
            <section className='bg-[#fce0e5]' id="education">
              <h2 className='pt-20 text-[25px] md:text-[35px] font-bold text-center md:pt-[85px]'>Eduction</h2>
        <div className="border-2 border-[#DB7093] w-[70px] mx-auto m-2"></div>

              <div className='px-10 pt-3 md:pt-[30px] pb-[50px]'>
              
                  <div className='bg-white px-3 py-2 md:px-7 rounded-sm shadow-[0px_4px_10px_rgba(0,0,0,0.1)] my-[30px] mx-auto lg:w-[40%] md:w-[60%]'>
                      <div className='flex justify-between items-center  md:items-center'>
                          <h3 className=' text-[18px] md:text-[22px] font-bold pt-2'>BSC(Computer Science)</h3>
                          <button className='bg-[#DB7093] text-white px-3 rounded-3xl md:py-2 md:px-4 '>2024</button>
                      </div>
                      <p className='text-[#494848] text:[15px] md:text-[18px]'>CGPA: 8.07</p>
                  </div>

                  <div className='bg-white px-3 py-2 md:px-7 rounded-sm shadow-[0px_4px_10px_rgba(0,0,0,0.1)] my-[30px] mx-auto lg:w-[40%] md:w-[60%]'>
                      <div className='flex justify-between items-center md:items-center'>
                          <h3 className='text-[18px] md:text-[22px] pt-2 font-bold'>Higher Secondary Certificate (HSC)</h3>
                          <button className='bg-[#DB7093] text-white px-3 rounded-3xl md:py-2 md:px-4 '>2021</button>
                      </div>
                      <p className='text-[#494848] text-[15px] md:text-[18px]'>Percentage: 85.6%</p>
                  </div>

                  <div className='bg-white px-3 py-2 md:px-7 rounded-sm shadow-[0px_4px_10px_rgba(0,0,0,0.1)] my-[30px] mx-auto lg:w-[40%] md:w-[60%]'>
                      <div className='flex justify-between items-center gap-20 md:items-center'>
                          <h3 className='text-[18px] md:text-[22px] pt-2 font-bold'>Secondary School Leaving Certificate (SSLC)</h3>
                          <button className='bg-[#DB7093] text-white px-3 rounded-3xl md:py-2 md:px-4 '>2019</button>
                      </div>
                      <p className='text-[#494848] text-[15px] md:text-[18px]'>Percentage: 85.6%</p>
                  </div>
              </div>

        </section>

       {/* contact */}

      <section className="bg-white md:pt-[70px] px-2" id='contact'>
        <h2 className="text-[25px] pt-20 md:text-[35px] font-bold text-center md:pt-4">Get In Touch</h2>
        <div className="border-2 border-[#DB7093] w-[70px] mx-auto my-2"></div>

        <p className="text-center text-[20px] text-[#494848] p-2 md:px-9">
          I'm always interested in new opportunities and collaborations.
          Let's discuss how we can work together!
        </p>


        <div className="grid grid-cols-1 px-5 py-6 lg:grid-cols-2 gap-24 md:mt-10 max-w-[1100px] mx-auto md:ml-13 ">
          <div className='md:p-9 lg:p-1'>
            <h3 className="text-[25px] md:text-[28px] font-bold text-black mb-4">Let's Connect</h3>

            <p className="text-[18px] text-[#494848] mb-6">
              Whether you have a project in mind, want to collaborate, or just want to say hello,
              I'd love to hear from you. Reach out through any of the channels below.
            </p>

      <div className="space-y-6">
        {/* Email */}
        <div className="flex items-center gap-4">
          <i className="fa-solid fa-envelope text-[#DB7093] text-2xl md:text-3xl"></i>
          <div>
            <h4 className="md:text-[20px] font-semibold">Email</h4>
            <span className="text-[#494848]">mageswarimagi07@gmail.com</span>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-4">
          <i className="fa-solid fa-phone text-[#DB7093] text-2xl md:text-3xl"></i>
          <div>
            <h4 className="md:text-[20px] font-semibold">Phone</h4>
            <span className="text-[#494848]">+91 9698358807</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-4">
          <i className="fa-solid fa-location-dot text-[#DB7093] text-2xl md:text-3xl"></i>
          <div>
            <h4 className="md:text-[20px] font-semibold">Location</h4>
            <span className="text-[#494848]">Chennai, Tamil Nadu, India</span>
          </div>
        </div>
      </div>
    </div>
{/* -------------------------------------- */}
      {/* form */}
    <div className=" p-5 md:p-8 shadow-lg rounded-xl bg-[#fce0e5] lg:w-full md:w-4/5 md:m-auto">
      <form className="space-y-4">
        <h3 className="text-[23px] md:text-[26px] font-bold  text-black md:mb-7 ml-0">
          Send a Message
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-[18px] text-black font-medium ">First Name</label>
            <input
              type="text"
              placeholder="Your first name"
              className="w-full border border-1px border-[#ccc] p-1 md:p-3 rounded-lg focus:outline-[#DB7093] bg-white"
            />
          </div>

          <div>
            <label className="text-[18px] text-black font-medium">Last Name</label>
            <input
              type="text"
              placeholder="Your last name"
              className="w-full border border-1px border-[#ccc] p-3 rounded-lg focus:outline-[#DB7093] bg-white"/>
          </div>
        </div>


          <label className="text-[18px] text-black font-medium">Email</label>
          <input
            type="email"
            placeholder="Your.email@example.com"
            className="w-full border border-1px border-[#ccc] p-1 md:p-3  rounded-lg focus:outline-[#DB7093] bg-white"/>

          <label className="text-[18px] text-black font-medium">Subject</label>
          <input
            type="text"
            placeholder="What's this about?"
            className="w-full border border-1px border-[#ccc] p-1 md:p-3  rounded-lg focus:outline-[#DB7093] bg-white" />


          <label className="text-[18px] text-black font-medium">Message</label>
          <textarea
            rows="2"
            placeholder="Tell me about your project or just say hello!"
            className="w-full border border-1px border-[#ccc] p-1 md:p-3  rounded-lg focus:outline-[#DB7093] bg-white">
          </textarea>

        <button
          type="submit"
          className="bg-[#DB7093] text-white px-6 py-3 rounded-lg w-full font-semibold hover:bg-[#c35e82] transition">
          Send Message <i className="fa-solid fa-paper-plane ml-2"></i>
        </button>
        
      </form>
    </div>
    </div>
    </section>


    </div>
  )
}


