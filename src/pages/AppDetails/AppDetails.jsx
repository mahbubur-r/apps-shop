import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDb } from '../../Utility/addToDb';

const AppDetails = () => {
    const { id } = useParams();
    const appId = parseInt(id)
    const data = useLoaderData();
    const singleAppData = data.find(app => app.id === appId)
    const { image, title, description, appDetails, downloads, ratingAvg,reviews,size, companyName } = singleAppData;

    const handleInstall = id =>{
        // Stored woth Id
        // where to store
        // array or collection
        // if installed then show a alert
        // if book not exist then push in the collection or array
        addToStoreDb(id)
    }
    


    return (
        <div className='md:max-w-[1100px] mx-auto card bg-base-100 shadow-lg border-gray-200 mt-10'>
            <div className=" flex flex-col md:flex-row bg-base-100 shadow-sm">
                <figure><img src={image} className='w-[350px] h-[350px]' alt="Apps" /></figure>

                <div className="mt-5 p-4">
                    <h1 className="text-3xl font-bold">{title}</h1>
                    <p className='text-lg text-[#627382]'>{description}</p>
                    <h3 className='text-lg font-normal border-b border-gray-300 pb-2'>Developed by: {companyName}</h3>
                    <div className="mt-15 gap-5 flex justify-between items-center">
                        <div className='text-center'>
                            <i class="fa-solid text-[#00d390] text-xl fa-download"></i>
                            <p className='text-lg'>Downloads</p>
                            <p className="text-black font-bold text-4xl"> {downloads}</p>
                        </div>
                        <div className='text-center'>
                            <i class="fa-solid fa-star text-[#FF8811] text-xl"></i>
                            <p className='text-lg'>Average Ratings</p>
                            <p className="text-black font-bold  text-4xl"> {ratingAvg}</p>
                        </div>
                        <div className='text-center'>
                            <i class="fa-solid fa-thumbs-up text-[#FF8811] text-xl"></i>
                            <p className='text-lg'>Total Reviews</p>
                            <p className="text-black font-bold  text-4xl"> {reviews}</p>
                        </div>
                    </div>
                    <div className="card-actions mt-5">
                        <button onClick={()=> handleInstall(id)} className="btn rounded-lg text-white bg-[#00d390]">Install Now ({size}MB)</button>
                    </div>
                </div>
            </div>
            <div className='p-4 '>
                <h2 className='text-2xl font-semibold'>Description</h2>
                <p className='mt-3 text-lg text-[#627382] text-justify'>{appDetails}</p>
            </div>
        </div>
    );
};

export default AppDetails;