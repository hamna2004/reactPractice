function Hero() {
    return (

        <div className='bg-[#F5F7FA]'>

        <div className='flex max-sm:flex-col'>

          <div className='p-45 max-sm:p-5'>
            <div className='text-8xl text-[#4D4D4D] font-semibold max-sm:text-4xl'>Lessons and Insights<br/><span className='text-[#43A046]'>from 8 years</span></div>
            <div className='text-[#717171] text-2xl mt-10 mb-12 max-sm:text-lg max-sm:mt-5 max-sm:mb-5'>Where to grow your business as a photographer: site or social media?</div>

            <div className='flex justify-center bg-[#43A046] text-xl pt-5 pb-5 w-40 rounded text-white max-sm:w-50 max-sm:py-3'>
              <div>Register</div>
            </div>

          </div>

          <div className='pt-25 max-sm:pt-5 max-sm:ml-10'>
            <img src = 'illustration.png' height='550' width='550' className='max-sm:h-60 max-sm:w-60'/>
          </div>

        </div>

        <div className='flex justify-center p-5'>
          <img src='dot.png'/>
        </div>

      </div>



    )
}

export default Hero;

