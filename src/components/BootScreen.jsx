import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNexus } from '../context/nexusContext';
import './BootScreen.css';

const BOOT_LOGS = [
  '[OK] KERNEL_INIT :: SASIKUMAR.NEXUS v3.0',
  '[OK] ENTERPRISE_NODE :: TCS SYSTEM ENGINEER CORE',
  '[OK] ALGO_MATRIX :: 600+ LEETCODE NODES SYNCHRONIZED',
  '[OK] SILICON_BRIDGE :: IOT + DEEP LEARNING MODULES READY',
  '[OK] NEURAL_TWIN :: GEMINI 2.5 FLASH UPLINK ACTIVE',
];

export default function BootScreen() {
  const { booted, dismissBoot } = useNexus();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (booted) return undefined;
    const t1 = setInterval(() => {
      setStep((s) => (s < BOOT_LOGS.length ? s + 1 : s));
    }, 230);
    const t2 = setTimeout(() => {
      dismissBoot();
    }, 1550);
    return () => {
      clearInterval(t1);
      clearTimeout(t2);
    };
  }, [booted, dismissBoot]);

  return (
    <AnimatePresence>
      {!booted && (
        <motion.div
          className="boot-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="boot-core">
            <div className="boot-ring-wrap">
              <div className="boot-ring br-1" />
              <div className="boot-ring br-2" />
              <span className="boot-monogram syne-font">SK</span>
            </div>

            <div className="boot-title mono">
              SASIKUMAR<span className="boot-accent">.NEXUS</span> // INITIALIZING
            </div>

            <div className="boot-bar-track">
              <motion.div
                className="boot-bar-fill"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.35, ease: 'easeInOut' }}
              />
            </div>

            <div className="boot-logs mono">
              {BOOT_LOGS.slice(0, step + 1).map((line) => (
                <div key={line} className="boot-log-line">
                  {line}
                </div>
              ))}
            </div>

            <button type="button" className="boot-skip mono" onClick={dismissBoot}>
              SKIP INTRO →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
