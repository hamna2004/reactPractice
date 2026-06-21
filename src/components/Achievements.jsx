
function Achievements() {
    return (

        <div className='flex bg-[#F5F7FA] max-sm:flex-col max-sm:pb-10'>

        <div className='p-25 pl-70 pr-80 max-sm:p-10'>
          <div className='text-[#4D4D4D] text-5xl font-semibold leading-15 max-sm:text-4xl max-sm:leading-10'>Helping a local<br/><span className='text-[#43A046]'>business reinvent itself</span></div>
          <div className='text-[#717171] text-xl mt-4 max-sm:text-lg'>We reached here with our hard work and dedication</div>
        </div>

        <div className='flex'>

          <div className='flex flex-col justify-center gap-17 mr-3 max-sm:mr-1 max-sm:ml-7'>
            <div>
              <img src = 'iconn1.png' className='h-13 w-13 max-sm:h-10 max-sm:w-10'/>
            </div>

            <div>
              <img src = 'iconn3.png' className='h-13 w-13 max-sm:h-10 max-sm:w-10'/>
            </div>
          </div>

          <div className='flex flex-col justify-center mr-20 max-sm:mr-5'>          
            <div className='flex text-[#4D4D4D] text-4xl font-semibold max-sm:text-2xl'>2,245,341</div>
            <div className='flex text-[#717171] text-xl mt-1 max-sm:text-lg max-sm:mt-0'>Members</div>
            <div className='flex text-[#4D4D4D] text-4xl font-semibold mt-13 max-sm:text-2xl'>828,867</div>
            <div className='flex text-[#717171] text-xl mt-1 max-sm:text-lg max-sm:mt-0'>Event Bookings</div>
          </div>

          <div className='flex flex-col justify-center gap-17 mr-3 max-sm:mr-1'>
            <div>
              <img src = 'iconn2.png' className='h-13 w-13 max-sm:h-10 max-sm:w-10'/>
            </div>

            <div>
              <img src = 'iconn4.png' className='h-13 w-13 max-sm:h-10 max-sm:w-10'/>
            </div>
          </div>

          <div className='flex flex-col justify-center'>          
            <div className='flex text-[#4D4D4D] text-4xl font-semibold max-sm:text-2xl'>46,328</div>
            <div className='flex text-[#717171] text-xl mt-1 max-sm:text-lg max-sm:mt-0'>Clubs</div>
            <div className='flex text-[#4D4D4D] text-4xl font-semibold mt-13 max-sm:text-2xl'>1,926,436</div>
            <div className='flex text-[#717171] text-xl mt-1 max-sm:text-lg max-sm:mt-0'>Payments</div>
          </div>

        </div>

      </div>



    )
}

export default Achievements;

