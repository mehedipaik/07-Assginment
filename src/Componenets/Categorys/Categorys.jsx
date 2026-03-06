import React, { useEffect, useState } from 'react';
import Category from '../Category/Category';

const Categorys = ({handleBidNow, handleTotalAmount}) => {
    const [data, setData] = useState([]);
    useEffect(() => {
        fetch("/Data.json")
            .then(res => res.json())
            .then(data => setData(data))
    },[])
    console.log(data)
    return (
        <div>
            {
                data.map(category => <Category key={category.id} category={category}
                     handleBidNow={handleBidNow} handleTotalAmount={handleTotalAmount}></Category>)
            }

        </div>
    );
};

export default Categorys;
