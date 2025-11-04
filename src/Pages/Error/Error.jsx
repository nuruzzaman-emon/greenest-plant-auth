import React from 'react';
import errorImg from '../../assets/error-404.png'

const Error = () => {
    return (
        <div className="flex flex-col justify-center items-center">
            <h1 className='text-4xl font-bold text-red-500'>Page Not Found</h1>
            <img src={errorImg} alt="" />
        </div>
    );
};

export default Error;