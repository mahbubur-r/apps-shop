import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className='text-center'>
            <img className='inline' src="/src/assets/error-404.png" alt="" />
            <h1 className='text-center text-4xl text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>Oops, page not found!</h1>
            <p className=' text-lg text-gray-500'>The page you are looking for is not available.</p>
            <Link to='/'><button className='btn mt-5 text-white [background:linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]'>Go Back !</button></Link>
        </div>
    );
};

export default ErrorPage;