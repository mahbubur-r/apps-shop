import React, { Suspense, useState } from 'react';
import OurApp from '../OurApp/OurApp';

const OurApps = ({ appsData }) => {
    console.log(appsData);

    // const [allApps, setAllApps] = useState([])
    // const appsPromise = fetch('./appsData.json').then(res=>res.json())
    return (
        <div>
            <h1 className='text-4xl font-bold text-center mt-5'>Trending Apps</h1>
            <p className='text-lg text-center mt-1'>Explore All Trending Apps on the Market developed by us</p>
            <Suspense fallback={<span>Loading...</span>}>
                <div className='border-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 p-4 lg:pl-15'>
                    {
                        appsData.map((singleAppData) => <OurApp singleAppData={singleAppData} key={singleAppData.id}></OurApp>)
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default OurApps;