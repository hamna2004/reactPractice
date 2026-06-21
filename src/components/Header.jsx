

function Header() {

    return (

    <div className='flex p-5 pl-40 max-sm:pl-5 max-sm:justify-evenly max-sm:px-0'>

        <input type = "checkbox" id = "nav" className='peer hidden'/>


        <div className=' pt-4 pb-4 peer-checked:hidden max-sm:py-0'>
          <img src = 'logo.png' className='w-60 h-10 max-sm:w-30 max-sm:h-6 max-sm:mt-2'/> 
        </div>

        <div className='sm:hidden flex h-10 text-align justify-evenly bg-[#43A046] text-xl pt-1 w-40 rounded text-white peer-checked:hidden'>
          <div>Register Now</div>
          <img src = 'arrow.png' className='mb-5'/>
        </div>


        <label htmlFor = "nav" className='sm:hidden text-2xl text-[#4D4D4D] mr-1'>☰</label>


        <div className='sm:flex hidden peer-checked:flex'>
        

            <div className='text-lg p-3 mr-18 ml-120 pt-5 text-[#4D4D4D] max-sm:m-0 max-sm:p-0.5'>
            Home
            </div>

            <div className='text-lg p-3 mr-10 pt-5 text-[#4D4D4D] max-sm:m-0 max-sm:p-0.5'>
            Features
            </div>

            <div className='text-lg p-3 mr-10 pt-5 text-[#4D4D4D] max-sm:m-0 max-sm:p-0.5'>
            Community
            </div>
            
            <div className='text-lg p-3 mr-10 pt-5 text-[#4D4D4D] max-sm:m-0 max-sm:p-0.5'>
            Blog
            </div>

            <div className='text-lg p-3 mr-10 pt-5 text-[#4D4D4D] max-sm:m-0 max-sm:p-0.5'>
            Pricing
            </div>

        </div>

        

        <div className='flex justify-evenly bg-[#43A046] text-xl pt-5 w-60 rounded text-white max-sm:hidden'>
          <div>Register Now</div>
          <img src = 'arrow.png' className='mb-5'/>
        </div>

      
    </div>
        
    )
}

export default Header;