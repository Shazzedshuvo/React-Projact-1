import React from 'react';

const Sheyer = (miniTaikel,titel,buton ) => {
    return (
        
            <div>
      <div className="text-[#0071DC] text-xl font-bol"> <h1>{miniTaikel}</h1></div>
      <div className="font-bold text-5xl">{titel}</div>
      <div><button className="bg-[#0071DC] hover:bg-yellow-400 text-white font-semibold py-4 px-10 rounded">
{buton}
    </button></div>

        </div>
    );
};

export default Sheyer;