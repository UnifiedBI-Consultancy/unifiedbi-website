import React, { useState, useEffect } from 'react';
import styles from '../styles/HeroVisualizer.module.css';

// Define static nodes for our network visualization
const NODES = [
  { id: 1, x: 100, y: 150, type: 'standard' },
  { id: 2, x: 220, y: 80, type: 'accent' },
  { id: 3, x: 350, y: 120, type: 'standard' },
  { id: 4, x: 80, y: 280, type: 'standard' },
  { id: 5, x: 200, y: 240, type: 'standard' },
  { id: 6, x: 320, y: 260, type: 'standard' },
  { id: 7, x: 420, y: 200, type: 'accent' },
  { id: 8, x: 150, y: 380, type: 'standard' },
  { id: 9, x: 280, y: 360, type: 'standard' },
  { id: 10, x: 380, y: 340, type: 'standard' }
];

// Define connections between nodes
const CONNECTIONS = [
  { source: 1, target: 2 },
  { source: 1, target: 4 },
  { source: 1, target: 5 },
  { source: 2, target: 3 },
  { source: 2, target: 5 },
  { source: 3, target: 6 },
  { source: 3, target: 7 },
  { source: 4, target: 5 },
  { source: 4, target: 8 },
  { source: 5, target: 6 },
  { source: 5, target: 8 },
  { source: 5, target: 9 },
  { source: 6, target: 7 },
  { source: 6, target: 9 },
  { source: 6, target: 10 },
  { source: 7, target: 10 },
  { source: 8, target: 9 },
  { source: 9, target: 10 }
];

export function HeroVisualizer() {
  const [activeStreams, setActiveStreams] = useState([]);
  const [activeNodes, setActiveNodes] = useState([]);

  useEffect(() => {
    // Randomly activate data streams and nodes to simulate live processing
    const interval = setInterval(() => {
      // Pick 3 random connections to light up
      const streams = [];
      const nodes = new Set();
      
      for (let i = 0; i < 4; i++) {
        const randIndex = Math.floor(Math.random() * CONNECTIONS.length);
        const duration = Math.random() * 2 + 1; // 1s to 3s
        streams.push({ index: randIndex, duration, reverse: Math.random() > 0.5 });
        
        nodes.add(CONNECTIONS[randIndex].source);
        nodes.add(CONNECTIONS[randIndex].target);
      }
      
      setActiveStreams(streams);
      setActiveNodes(Array.from(nodes));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.glowBg}></div>
      
      <svg className={styles.svgLayer} viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
        <g className={styles.floatingGroup}>
          
          {/* Base Connection Lines */}
          {CONNECTIONS.map((conn, i) => {
            const source = NODES.find(n => n.id === conn.source);
            const target = NODES.find(n => n.id === conn.target);
            return (
              <line 
                key={`line-${i}`}
                x1={source.x} 
                y1={source.y} 
                x2={target.x} 
                y2={target.y} 
                className={styles.connectionLine}
              />
            );
          })}

          {/* Animated Data Streams */}
          {CONNECTIONS.map((conn, i) => {
            const source = NODES.find(n => n.id === conn.source);
            const target = NODES.find(n => n.id === conn.target);
            const activeStream = activeStreams.find(s => s.index === i);
            const isActive = !!activeStream;
            
            return (
              <line 
                key={`stream-${i}`}
                x1={source.x} 
                y1={source.y} 
                x2={target.x} 
                y2={target.y} 
                className={`${styles.dataStream} ${isActive ? styles.dataStreamActive : ''} ${isActive && activeStream.reverse ? styles.dataStreamReverse : ''}`}
                style={isActive ? { animationDuration: `${activeStream.duration}s` } : {}}
              />
            );
          })}

          {/* Nodes */}
          {NODES.map((node) => {
            const isActive = activeNodes.includes(node.id);
            let nodeClass = styles.gridNode;
            
            if (isActive) {
              nodeClass = `${styles.gridNode} ${styles.gridNodeActive}`;
            } else if (node.type === 'accent') {
              nodeClass = `${styles.gridNode} ${styles.gridNodeAccent}`;
            }

            return (
              <g key={`node-${node.id}`}>
                <circle 
                  cx={node.x} 
                  cy={node.y} 
                  r={node.type === 'accent' ? 5 : 4} 
                  className={nodeClass}
                />
              </g>
            );
          })}

          {/* Structured Data Blocks floating at the output edges */}
          <g transform="translate(370, 70)">
            <rect className={styles.dataBlock} width="80" height="26" />
            <text className={styles.dataText} x="12" y="17">ML MODEL</text>
          </g>
          <g transform="translate(360, 400)">
            <rect className={styles.dataBlock} width="100" height="26" />
            <text className={styles.dataText} x="12" y="17">ETL PIPELINE</text>
          </g>
          <g transform="translate(60, 100)">
            <rect className={styles.dataBlock} width="70" height="26" />
            <text className={styles.dataText} x="12" y="17">RAW SQL</text>
          </g>
          
        </g>
      </svg>
    </div>
  );
}
