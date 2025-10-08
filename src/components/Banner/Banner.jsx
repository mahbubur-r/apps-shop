import React from 'react';

const Banner = () => {
    return (
        <div>
            <div>
                <h1 className='text-6xl font-bold text-center' >We Build <br /> <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>Productive</span> Apps</h1>
                <p className='text-center mt-3'>AtHERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting. <br /> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            </div>
            <div className='flex items-center justify-center mt-5'>
                <div className='flex justify-between items-center ml-10'>

                    <a className="btn w-[150px] text-black" href="https://www.apple.com/app-store/"><img className='h-[30px] w-[30px]' src="/src/assets/appstore.png" alt="" /> App Store</a>
                </div>

                <div className='flex justify-between items-center ml-10'>

                    <a className="btn w-[150px] text-black " href="https://play.google.com/store/apps?hl=en"><img className='h-[30px] w-[30px]' src="/src/assets/playstore.png" alt="" /> Play Store</a>
                </div>
            </div>

            <div className='border-2 border-red-500 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] pb-5 md:h-[400px] mx-auto mt-10'>
                <h1 className='text-5xl font-bold text-center mt-15 text-white'>Trusted by Millions, Built for You</h1>

                <div className='flex flex-col md:flex-row justify-center md:gap-25 items-center mt-10'>
                    <div class="text-white text-center items-center mt-5">
                        <p class="text-white">Total Downloads</p>
                        <h3 class="text-6xl font-bold">29.6M</h3>
                        <p class="text-[#1f2937]">21% more than last month</p>                         
                    </div>

                    <div class="text-white text-center items-center mt-5">
                        <p class="text-white">Total Reviews</p>
                        <h3 class="text-6xl font-bold">906K</h3>
                        <p class="text-[#1f2937]">46% more than last month</p>                         
                    </div>

                    <div class="text-white text-center items-center mt-5">
                        <p class="text-white">Active Apps</p>
                        <h3 class="text-6xl font-bold">132+</h3>
                        <p class="text-[#1f2937]">31 more will Launch</p>                         
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Banner;