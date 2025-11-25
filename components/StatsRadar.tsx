import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { Stats } from '../types';

interface StatsRadarProps {
  stats: Stats;
  compareStats?: Partial<Stats>; // For mission requirements
  width?: string | number;
  height?: string | number;
}

const StatsRadar: React.FC<StatsRadarProps> = ({ stats, compareStats, width = '100%', height = 300 }) => {
  // Transform data for Recharts
  const data = Object.keys(stats).map((key) => {
    const statKey = key as keyof Stats;
    return {
      subject: key,
      A: stats[statKey], // Character Stats
      B: compareStats ? (compareStats[statKey] || 0) : 0, // Mission Requirements
      fullMark: 10,
    };
  });

  return (
    <div style={{ width, height }} className="relative">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#004d40" />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#00f3ff', fontSize: 12, fontFamily: 'Share Tech Mono' }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
          
          {/* Mission Requirements (Red/Pink Layer) - Rendered first to be behind or blended */}
          {compareStats && (
            <Radar
              name="Mission Req"
              dataKey="B"
              stroke="#ef4444" // Red-500
              strokeWidth={2}
              fill="#ef4444"
              fillOpacity={0.3}
            />
          )}

          {/* Character Stats (Cyan Layer) */}
          <Radar
            name="Character"
            dataKey="A"
            stroke="#00f3ff"
            strokeWidth={2}
            fill="#00f3ff"
            fillOpacity={compareStats ? 0.4 : 0.2}
          />
        </RadarChart>
      </ResponsiveContainer>
      
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-cyan-500/50"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-cyan-500/50"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-cyan-500/50"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-cyan-500/50"></div>
    </div>
  );
};

export default StatsRadar;