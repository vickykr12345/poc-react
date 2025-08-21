import React, { useState } from 'react';

const App = () => {
  
  
  
  return (
    <>
      <nav className='bg-black py-5 px-10 shadow flex flex-row justify-between max-w-screen'>
        <h2 className='text-white font-bold text-2xl uppercase text1'>clothinghub</h2>
        <div className='flex flex-row items-center justify-end text-yellow-300 font-bold text1 capitalize'>
          <h4 className='px-2'>home</h4>
          <h4 className='px-2'>about</h4>
          <h4 className='px-2'>contact</h4>
          <h4 className='px-2'>services</h4>
        </div>
      </nav>
    </>
  );
};

export default App;
