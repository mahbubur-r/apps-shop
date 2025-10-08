import React from 'react';

const Footer = () => {
    return (
        <div className='border-2 border-red-500 text-white bg-[#000000] md:mt-10 md:max-w-[2500px] md:h-[300px] mx-auto'>
            <div className=' flex justify-between md:ml-10 items-center'>
                <div className='flex justify-between items-center ml-2 md:ml-10'>
                    <img className='h-[40px] w-[40px]' src="/src/assets/logo.png" alt="" />
                    <p className=" ml-3 font-bold text-xl text-white">HERO.IO</p>
                </div>
                
                <div className='footer-card items-center md:w-[170px] mr-2 mt-3 md:mt-10'>
                    <h2 className='font-bold'>Social Links</h2>
                    <div className='flex items-center ml-4 mt-2'>
                        <i class="mr-2 fa-brands fa-x-twitter"></i>
                        <i class="mr-2 fa-brands fa-linkedin"></i>
                        <i class="mr-2 fa-brands fa-facebook"></i>
                    </div>
                </div>
            </div>
            <div className='mt-3 md:mt-20 h-[100px]'>
                <div class="border-t border-gray-700 max-w-[1600px] mx-auto"></div>
                <p className='text-[#fafafa] font-light text-center mt-2 md:mt-10 py-3'>Copyright © 2025 - All right reserved</p>
            </div>
        </div>
    );
};

export default Footer;