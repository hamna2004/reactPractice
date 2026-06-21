function Customer() {
    return (

        <div className='flex bg-[#F5F7FA] p-10 max-sm:flex-col'>

        <div className='ml-50 mr-40 max-sm:m-3'>

          <img src = 'image 9.png' className='w-100 h-100 max-sm:h-70'/>

        </div>

        <div className='max-sm:mt-7'>

          <div className='max-sm:hidden text-[#717171] text-xl'>Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus<br/>tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida<br/>enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie<br/>mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse<br/>eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien,<br/>vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum<br/>id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</div>
          <div className='sm:hidden text-[#717171] text-lg'>Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.</div>
          
          <div className='text-[#43A046] text-2xl mt-7 font-medium'>Tim Smith</div>
          <div className='text-[#89939E] text-xl mt-2'>British Dragon Boat Racing Association</div>

          <div className='flex mt-11 justify-between'>

            <div>
              <img src = 'logo1a.png' className='w-17 h-17 max-sm:w-9 max-sm:h-9'/>
            </div>

            <div>
              <img src = 'logo2.png' className='w-17 h-17 max-sm:w-9 max-sm:h-9'/>
            </div>

            <div>
              <img src = 'logo3.png' className='w-17 h-17 max-sm:w-9 max-sm:h-9'/>
            </div>

            <div>
              <img src = 'logo4.png' className='w-17 h-17 max-sm:w-9 max-sm:h-9'/>
            </div>

            <div>
              <img src = 'logo5.png' className='w-17 h-17 max-sm:w-9 max-sm:h-9'/>
            </div>

            <div>
              <img src = 'logo6.png' className='w-17 h-17 max-sm:w-9 max-sm:h-9'/>
            </div>

            <div className='flex items-center max-sm:hidden'>
              <div className='text-[#43A046] text-2xl font-medium'>Meet all customers</div>
              <div className='mt-2 ml-2'>
                <img src = 'arrow.png' className='h-10 w-10'/>
              </div>
            </div>

          </div>

          <div className='flex items-center justify-evenly sm:hidden'>
            <div className='text-[#43A046] text-2xl font-medium'>Meet all customers</div>
            <div className='mt-2 ml-1'>
              <img src = 'arrow.png' className='h-10 w-10'/>
            </div>
          </div>
          
        </div>

      </div>


    )
}

export default Customer;

