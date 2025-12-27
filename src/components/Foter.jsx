


const Foter =()=>{

    return(
        <div>
            
                {/* footer */}
            
                    <footer className='bg-[#111] text-white py-7 px-10 md:flex md:justify-between items-center '>
                        <div className=''>
                            <p className='m-0 py-1 md:text-[17px]'>&copy; 2024 <span className='text-[#DB7093]'> Mageswari D</span>. All rights reserved.</p>
                        </div>
                        <div className='flex justify-center gap-3 items-center md:gap-7'>
                            <a className='text-[20px] md:text-[24px] text-white' href="https://linkedin.com/in/yourusername" target="_blank">
                                <i className="fa-brands fa-linkedin hover:text-[#DB7093] "></i>
                            </a>
                            <a className=' text-[20px] md:text-[24px] text-white'  href="https://github.com/yourusername" target="_blank">
                                <i className="fa-brands fa-github hover:text-[#DB7093]"></i>
                            </a>
                            <a className='text-[20px] md:text-[24px] text-white'  href="mailto:mageswarimagi07@gmail.com">
                                <i className="fa-solid fa-envelope hover:text-[#DB7093]"></i>
                            </a>
                        </div>
                    </footer>



        </div>
    )
}


export default Foter