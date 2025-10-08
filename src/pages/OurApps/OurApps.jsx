import React, { Suspense } from 'react';
import OurApp from '../OurApp/OurApp';
import { Link } from 'react-router';

const OurApps = ({ appsData }) => {
    // console.log(appsData);
    const top8Apps = appsData.slice(0, 8); // Show only first 8 apps

    return (
        <div>
            <h1 className='text-4xl font-bold text-center mt-5'>Trending Apps</h1>
            <p className='text-lg text-center mt-1'>Explore All Trending Apps on the Market developed by us</p>
            <Suspense fallback={<span>Loading...</span>}>
                <div className='border-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 p-3  md:max-w-[2500px] mx-auto'>
                    {
                        top8Apps.map(singleAppData => <OurApp singleAppData={singleAppData} key={singleAppData.id}></OurApp>)
                    }
                </div>
            </Suspense>
            <div className='text-center mt-10'>
                <Link to='/apps'><button className=" btn text-xl text-white [background:linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]"> Show All Apps</button></Link>
            </div>
        </div>
    );
};

export default OurApps;