"use client";
import dynamic from "next/dynamic";
import react, { useState } from "react";
// import HeavyChart from '@/components/HeavyChart'
const HeavyChart = dynamic(() => import('@/components/HeavyChart'),
  {
    loading: () => <p>Loading...</p>,
  })

  const LineChart = dynamic(() => import('@/components/Charts').then((mod) => mod.LineChart))
  const BarChart = dynamic(() => import('@/components/Charts').then((bar) => bar.BarChart))
  const PieChart = dynamic(() => import('@/components/Charts').then((pie) => pie.PieChart))

const DashBoard = () => {
  const [click, setClick] = useState(false);
  const [showPieChart, setShowPieChart] = useState(false)
  return (
    <div className="p-30">
      <div className="mb-10">Dashboard</div>

      <button className="mb-10" onClick={() => setClick(true)}>Show Chart</button>
      {click && <HeavyChart/> }
      
      <div className="my-10">
        <h1>LineChart</h1>
      <LineChart/>

      </div>

      <div className="my-10">
      
         <h1 >BarChart</h1>
      <BarChart/>

      </div>
      <button onClick={() => setShowPieChart(true)}>Show PieChart</button>
       {showPieChart && <PieChart/> }
      
    </div>
  );
};

export default DashBoard;
