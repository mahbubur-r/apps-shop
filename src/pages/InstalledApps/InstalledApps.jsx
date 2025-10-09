import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getInstalledApp } from '../../Utility/addToDb';
import InstalledAppCard from '../InstalledAppCard/InstalledAppCard';

const InstalledApps = () => {
    //will set in a state use state for 
    const [installedList, setInstalledList] = useState([])

    // using this we called data from routes loader
    const data = useLoaderData() 
    // console.log(data);
    // To get something from outside like local server 
    useEffect(() => {
        const installedAppData = getInstalledApp();
        // console.log(installedAppData);
        // converted 
        const convertedInstalledApps = installedAppData.map(id => parseInt(id))
        // console.log(convertedInstalledApps); 
        // did filter for all data and got single installedApp and filter will give one array
        const myInstalledApp = data.filter(installedApp=>convertedInstalledApps.includes(installedApp.id));
        // console.log(myInstalledApp);
        setInstalledList(myInstalledApp);
        
        
    },[])
      
    
    return (
        <div>
            <h1 className='text-2xl md:text-4xl font-bold text-center mt-5'>Your Installed Apps {installedList.length}</h1>
            <p className='text-sm md:text-xl text-center my-3'>Explore All Trending Apps on the Market developed by us.</p>
            <div>
                {
                installedList.map(app=> <InstalledAppCard key={app.id} appData={app}></InstalledAppCard>)
            }
            </div>
        </div>
    );
};

export default InstalledApps;