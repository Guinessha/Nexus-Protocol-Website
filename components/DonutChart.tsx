'use client';
import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';

export default function DonutChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  const data = [
    { label: 'Community & Ecosystem', value: 40, color: '#00F5FF' }, // cyan
    { label: 'Treasury DAO', value: 20, color: '#9B5DE5' }, // violet
    { label: 'Team', value: 15, color: '#F0F4FF' }, // white
    { label: 'Early Investors', value: 15, color: '#5A6480' }, // muted
    { label: 'Liquidity Bootstrapping', value: 10, color: '#04787A' }, // dark cyan
  ];

  let cumulativePercent = 0;
  
  const getCoordinatesForPercent = (percent: number) => {
    const x = Math.cos(2 * Math.PI * percent);
    const y = Math.sin(2 * Math.PI * percent);
    return [x, y];
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 w-full" ref={ref}>
      <div className="relative w-32 h-32 flex-shrink-0">
        <svg viewBox="-1 -1 2 2" className="w-full h-full transform -rotate-90">
          <circle cx="0" cy="0" r="0.8" stroke="#1a202c" strokeWidth="0.3" fill="none" />
          {data.map((slice, index) => {
            const startX = getCoordinatesForPercent(cumulativePercent)[0] * 0.8;
            const startY = getCoordinatesForPercent(cumulativePercent)[1] * 0.8;
            cumulativePercent += slice.value / 100;
            const endX = getCoordinatesForPercent(cumulativePercent)[0] * 0.8;
            const endY = getCoordinatesForPercent(cumulativePercent)[1] * 0.8;
            
            const largeArcFlag = slice.value > 50 ? 1 : 0;
            const pathData = [
              `M ${startX} ${startY}`,
              `A 0.8 0.8 0 ${largeArcFlag} 1 ${endX} ${endY}`,
            ].join(' ');

            return (
              <motion.path
                key={index}
                d={pathData}
                fill="none"
                stroke={slice.color}
                strokeWidth="0.3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                transition={{ duration: 1.5, delay: index * 0.2, ease: "easeOut" }}
                className="hover:stroke-[0.35] transition-all duration-300 cursor-pointer"
              />
            );
          })}
        </svg>
      </div>
      
      <div className="flex flex-col gap-2 w-full font-space text-[10px] uppercase tracking-wide">
        {data.map((item, index) => (
          <motion.div 
            key={index}
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
          >
            <span style={{ color: item.color }}>●</span>
            <span className="text-nexus-muted flex-1">{item.label}</span>
            <span className="text-nexus-white font-bold">{item.value}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
