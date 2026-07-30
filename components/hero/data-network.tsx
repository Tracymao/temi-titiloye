"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function generateNodes() {
  const nodes = [];

  const rows = 5;
  const cols = 7;

  const xSpacing = 80 / (cols - 1);
  const ySpacing = 70 / (rows - 1);

  let id = 1;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      nodes.push({
        id: id++,

        x:
          10 +
          col * xSpacing +
          (Math.random() - 0.5) * 5,

        y:
          15 +
          row * ySpacing +
          (Math.random() - 0.5) * 5,
      });
    }
  }

  return nodes;
}

const nodes = generateNodes();

const MAX_DISTANCE = 24;

const connections: [number, number][] = [];

nodes.forEach((node) => {
  nodes.forEach((other) => {
    if (node.id >= other.id) return;

    const distance = Math.hypot(
      node.x - other.x,
      node.y - other.y
    );

    if (distance < MAX_DISTANCE) {
      connections.push([node.id, other.id]);
    }
  });
});

const connectionPaths = connections.map(([startId, endId]) => {
  const start = nodes.find((n) => n.id === startId)!;
  const end = nodes.find((n) => n.id === endId)!;

  return {
    id: `${startId}-${endId}`,
    d: `M ${start.x} ${start.y} L ${end.x} ${end.y}`,
  };
});

export function DataNetwork() {
  const [mouse, setMouse] = useState({ x: -1000, y: -1000 });

    useEffect(() => {
      const handleMove = (e: MouseEvent) => {
        const rect = document.documentElement.getBoundingClientRect();
      
        setMouse({
          x: (e.clientX / rect.width) * 100,
          y: (e.clientY / rect.height) * 100,
        });
      };
    
      window.addEventListener("mousemove", handleMove);
    
      return () => window.removeEventListener("mousemove", handleMove);
    }, []);
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >

      <defs>
       <filter id="nodeGlow">
         <feGaussianBlur stdDeviation="0.4" result="blur" />

         <feMerge>
           <feMergeNode in="blur" />
           <feMergeNode in="SourceGraphic" />
         </feMerge>
       </filter>
      </defs>

      <radialGradient id="networkGradient">
        <stop offset="0%" stopColor="white" stopOpacity="1" />
        <stop offset="65%" stopColor="white" stopOpacity="0.9" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
        
      <mask id="networkMask">
        <rect width="100%" height="100%" fill="black" />
        
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="url(#networkGradient)"
        />
      </mask>

      <g mask="url(#networkMask)">
      {/* Connections */}
      {connectionPaths.map((path) => (
        <path
          key={path.id}
          d={path.d}
          fill="none"
          stroke="rgba(139,92,246,0.12)"
          strokeWidth="0.1"
        />
      ))}

      {connectionPaths.map((path, index) => (
        <circle
          key={`packet-${path.id}`}
          r="0.35"
          fill="#C4B5FD"
          // filter="url(#nodeGlow)"
        >
          <animateMotion
            dur={`${4 + (index % 3)}s`}
            repeatCount="indefinite"
            begin={`${index * 0.4}s`}
            path={path.d}
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            dur={`${4 + (index % 3)}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}

      {/* Nodes */}
      {nodes.map((node) => {
        const distance = Math.hypot(
          mouse.x - node.x,
          mouse.y - node.y
        );
      
        const active = distance < 12;
      
        return (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={active ? 1.0 : 0.7}
            fill={active ? "#E9D5FF" : "#A78BFA"}
            filter="url(#nodeGlow)"
            animate={{
              cy: [
                node.y,
                node.y - 0.8,
                node.y + 0.8,
                node.y,
              ],
            }}
            transition={{
              duration: 6 + (node.id % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: node.id * 0.15,
            }}
          />
        );
      })}
      </g>
    </svg>
  );
}

