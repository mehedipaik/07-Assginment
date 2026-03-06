import React from 'react';

const Footer = () => {
  return (
    <div>

      <footer className="footer footer-horizontal footer-center bg-base-200 text-base-content  p-10">
        <h1 className='font-bold text-2xl text-indigo-950'>Auction Gallery</h1>
        <nav className="grid grid-flow-col gap-4">
          <a className="link link-hover">Home</a>
          <a className="link link-hover">Actions</a>
          <a className="link link-hover">Categories</a>
          <a className="link link-hover">How To Work</a>
        </nav>
        <nav>
          <div className='flex gap-3 font-semibold'>
            <h1>Bid.</h1>
            <h1>Win.</h1>
            <h1>Won.</h1>
          </div>
        </nav>
        <aside>
          <p>Copyright © {new Date().getFullYear()} - auctionHub - All right reserved</p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;