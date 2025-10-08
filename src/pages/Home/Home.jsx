import React from 'react';
import Banner from '../../components/Banner/Banner';
import OurApps from '../OurApps/OurApps';
import { useLoaderData } from 'react-router';

const Home = () => {
    // Received data from routes loader
    const appsData = useLoaderData();
    console.log(appsData);
    
    return (
        <div>
            <Banner></Banner>
            <OurApps appsData={appsData}></OurApps>
            
        </div>
    );
};

export default Home;