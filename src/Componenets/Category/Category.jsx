import React from 'react';
import { BiDroplet } from "react-icons/bi";
import { CiHeart } from "react-icons/ci";

const Category = ({category, handleBidNow, handleTotalAmount}) => {
    return (
        <div className='flex justify-around text-center items-center bg-gray-200 p-4 m-2 rounded-lg border'>
            <img className='size-20 rounded-2xl' src={category.cover} alt="" />
            <h1>{category.title}</h1>
            <p>${category.current_bid}</p>
            <p>{category.time_left}</p>
            <button onClick={()=> handleBidNow(category, handleTotalAmount)}><CiHeart /></button>

        </div>
    );
};

export default Category;