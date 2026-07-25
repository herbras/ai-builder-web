import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function DeployPipeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [key, setKey] = useState(0);

  const steps = [
    { x: 65, label: 'Push', sub: 'git push', icon: '\u2191', color: '#171717' },
    { x: 210, label: 'Build', sub: 'npm run build', icon: '\u2699', color: '#525252' },
    { x: 355, label: 'Deploy', sub: 'CDN global', icon: '\uD83D\uDE80', color: '#737373' },
    { x: 490, label: 'Live!', sub: 'yoursite.com', icon: '\u2713', color: '#404040' },
  ];

  return (
    <div ref={ref} className="my-8 rounded-2xl bg-white/80 dark:bg-neutral-900/70 p-6 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800">
      <svg key={key} viewBox="0 0 550 110" className="w-full h-auto" role="img" aria-label="Deploy Pipeline">
        {/* Connecting line */}
        <motion.line
          x1="95" y1="40" x2="465" y2="40"
          stroke="#d4d4d4" strokeWidth="2" strokeDasharray="4 3" opacity={0.5}
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : {}}
          transition={{ duration: 1 }}
        />

        {/* Steps */}
        {steps.map((step, i) => (
          <g key={i}>
            <motion.circle
              cx={step.x} cy="40" r="22"
              fill="white" stroke={step.color} strokeWidth="2.5"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.4, type: 'spring', stiffness: 200 }}
            />
            <motion.text
              x={step.x} y="45" textAnchor="middle" fontSize="14" fill={step.color}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 + i * 0.4 }}
            >
              {step.icon}
            </motion.text>
            <motion.text
              x={step.x} y="78" textAnchor="middle" fontSize="11" fontWeight="700" fill={step.color}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 + i * 0.4 }}
            >
              {step.label}
            </motion.text>
            <motion.text
              x={step.x} y="92" textAnchor="middle" fontSize="8" fill={step.color} opacity={0.5}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 0.5 } : {}}
              transition={{ delay: 0.7 + i * 0.4 }}
            >
              {step.sub}
            </motion.text>
          </g>
        ))}

        {/* Traveling dot */}
        <motion.circle
          r="5" fill="#171717"
          initial={{ cx: 65, cy: 40, opacity: 0 }}
          animate={isInView ? {
            cx: [65, 210, 355, 490],
            opacity: [0, 1, 1, 1],
          } : {}}
          transition={{ delay: 2, duration: 2, ease: "easeInOut" }}
        />
      </svg>

      <div className="mt-3 flex justify-center">
        <button
          onClick={() => setKey(k => k + 1)}
          className="text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 font-medium transition-colors"
        >
          &#8635; Replay
        </button>
      </div>
    </div>
  );
}
