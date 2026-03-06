import { useState } from 'react';
import './App.css'
import Categorys from './Componenets/Categorys/Categorys'
import Hero from './Componenets/Navbar/Hero/Hero'
import Navbar from './Componenets/Navbar/Navbar'
import { BiDroplet } from "react-icons/bi";
import { MdCancel } from "react-icons/md";
import Footer from './Componenets/Footer/Footer';

function App() {
  const [totalBids, setTotalBids] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  
  const handleBidNow = (category, handleTotalAmount) => {
    setTotalBids([...totalBids, category])
    handleTotalAmount(category.current_bid);
  }

  const handleTotalAmount = (amount) => {
    setTotalAmount(totalAmount + amount);
  }
  
const handleRemoveBid = (id, amount) => {
  const updatedBids = totalBids.filter(bid => bid.id !== id);
  setTotalBids(updatedBids);
  setTotalAmount(totalAmount - amount);
}
  
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
       
      <div className="main-container flex items-center text-center bg-gray-100 p-4 m-2 rounded-lg border">
        <div className="left-conatiner w-[70%]">
          <div className='active-section pl-25 mb-7 items-start'>
        <h1 className='text-3xl font-bold'>Active Actions</h1>
        <p>Discover and bid on extraordinary items</p>

       </div>
          <Categorys handleBidNow={handleBidNow} handleTotalAmount={handleTotalAmount}></Categorys>
        </div>
        
        <div className="right-container w-[30%] bg-gray-100 rounded-lg position sticky top-4">
         <div>
            {
              totalBids.map(bid => <div key={bid.id} className='flex justify-around text-center items-center bg-gray-200 p-4 m-2 rounded-lg'>
                <table>
                  <tr>
                    <td><img className='size-20 rounded-2xl' src={bid.cover} alt="" /></td>
                    <td><h1>{bid.title}</h1></td>
                    <td><p>${bid.current_bid}</p></td>
                    <td><p>{bid.time_left}</p></td>
                    <td><button onClick={() => handleRemoveBid(bid.id, bid.current_bid)}><MdCancel /></button></td>
                  </tr>
                </table>

              </div>)
             }
         </div>
             <div>
                    <h1 className="text-xl font-bold">Total Bids Amount : ${totalAmount.toFixed(2)}</h1>
             </div>
           
             
        </div>
       
      </div>
      <div>
         <Footer></Footer>
      </div>
    </>
  )
}

export default App


//  in want to make it like if i click on bid now button then the price will be added in the right container and also the total bid amount will be shown in the right container.
