"use client";
import react, { useState } from "react";
import HeavyChart from '@/components/HeavyChart'

const DashBoard = () => {
  const [click, setClick] = useState(false);
  return (
    <div className="p-30">
      <div className="mb-10">Dashboard</div>

      <button className="mb-10" onClick={() => setClick(true)}>Show Chart</button>
      {click && <HeavyChart/> }
      
    </div>
  );
};

export default DashBoard;
