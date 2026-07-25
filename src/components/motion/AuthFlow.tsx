import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function AuthFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });
  const [key, setKey] = useState(0);

  const steps = [
    { x: 50, label: 'User', sub: 'Email + Password', color: '#171717' },
    { x: 185, label: 'Server', sub: 'Verify credentials', color: '#525252' },
    { x: 320, label: 'Token', sub: 'JWT / Session ID', color: '#737373' },
    { x: 455, label: 'Session', sub: 'Access granted', color: '#404040' },
  ];

  return (
    <div ref={ref} className="my-8 rounded-2xl bg-white/80 dark:bg-neutral-900/70 p-6 shadow-beautiful-sm border border-neutral-200/70 dark:border-neutral-800">
      <svg key={key} viewBox="0 0 530 120" className="w-full h-auto" role="img" aria-label="Auth Flow">
        {/* Connecting lines */}
        {steps.slice(0, -1).map((step, i) => (
          <motion.line
            key={`line-${i}`}
            x1={step.x + 45} y1="45" x2={steps[i + 1].x - 5} y2="45"
            stroke="#d4d4d4" strokeWidth="2" strokeDasharray="4 3"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ delay: 0.5 + i * 0.6, duration: 0.5 }}
          />
        ))}

        {/* Step nodes */}
        {steps.map((step, i) => (
          <g key={i}>
            <motion.rect
              x={step.x - 5} y="20" width="60" height="50" rx="10"
              fill="white" stroke={step.color} strokeWidth="2"
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.5, duration: 0.4 }}
            />
            <motion.text
              x={step.x + 25} y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill={step.color}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: i * 0.5 + 0.2 }}
            >
              {step.label}
            </motion.text>
            <motion.text
              x={step.x + 25} y="90" textAnchor="middle" fontSize="8" fill={step.color} opacity={0.6}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 0.6 } : {}}
              transition={{ delay: i * 0.5 + 0.3 }}
            >
              {step.sub}
            </motion.text>
          </g>
        ))}

        {/* Traveling dot */}
        <motion.circle
          r="5" fill="#171717"
          initial={{ cx: 75, cy: 45, opacity: 0 }}
          animate={isInView ? {
            cx: [75, 210, 345, 480],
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
