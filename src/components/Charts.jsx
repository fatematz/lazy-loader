"use client";

import React from 'react';
import { ResponsiveContainer, LineChart as LChart, Line, BarChart as BChart, Bar, PieChart as PChart, Pie, Cell, Tooltip, XAxis } from 'recharts';

// ডামি ডাটা
const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

// ১. Line Chart Component
export function LineChart() {
  return (
    <div style={{ width: '100%', height: 150, border: '1px solid blue', padding: '10px' }}>
        
      <ResponsiveContainer>
        <LChart data={data}>
          <XAxis dataKey="name" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} />
        </LChart>
      </ResponsiveContainer>
    </div>
  );
}

// ২. Bar Chart Component
export function BarChart() {
  return (
    <div style={{ width: '100%', height: 150, border: '1px solid green', padding: '10px' }}>
      <ResponsiveContainer>
        <BChart data={data}>
          <XAxis dataKey="name" />
          <Tooltip />
          <Bar dataKey="value" fill="#82ca9d" />
        </BChart>
      </ResponsiveContainer>
    </div>
  );
}

// ৩. Pie Chart Component
export function PieChart() {
  return (
    <div style={{ width: '100%', height: 150, border: '1px solid red', padding: '10px' }}>
      <ResponsiveContainer>
        <PChart>
          <Tooltip />
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={40}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PChart>
      </ResponsiveContainer>
    </div>
  );
}