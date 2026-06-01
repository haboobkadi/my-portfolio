"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { AlertTriangle, Brain, Shield } from "lucide-react";

const ALERTS = [
  { id: 1, level: "warn", text: "Anomalous packet burst · IoT-Node-04" },
  { id: 2, level: "crit", text: "SYN flood pattern detected · edge gateway" },
  { id: 3, level: "info", text: "Random Forest · attack class (confidence 0.91)" },
  { id: 4, level: "warn", text: "Cooja trace segment flagged · batch #1284" },
];

const NODES = [
  { id: "ids", label: "IDS", x: 200, y: 36, role: "monitor" },
  { id: "gw", label: "Gateway", x: 200, y: 140, role: "hub" },
  { id: "n1", label: "Sensor", x: 72, y: 72, role: "device" },
  { id: "n2", label: "Camera", x: 328, y: 72, role: "device" },
  { id: "n3", label: "Actuator", x: 72, y: 208, role: "device" },
  { id: "n4", label: "Node-04", x: 328, y: 208, role: "threat" },
] as const;

const LINKS: { from: string; to: string; attack?: boolean; dur: string; delay: string }[] = [
  { from: "n1", to: "gw", dur: "2.8s", delay: "0s" },
  { from: "n2", to: "gw", dur: "3.2s", delay: "0.4s" },
  { from: "n3", to: "gw", dur: "3s", delay: "0.8s" },
  { from: "n4", to: "gw", attack: true, dur: "1.6s", delay: "0.2s" },
  { from: "gw", to: "ids", dur: "2.4s", delay: "0.6s" },
  { from: "ids", to: "gw", dur: "2.6s", delay: "1s" },
];

function getNode(id: string) {
  return NODES.find((n) => n.id === id)!;
}

function linkPath(from: string, to: string) {
  const a = getNode(from);
  const b = getNode(to);
  return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
}

export function IoTIdsDefenseScene() {
  const [alertIndex, setAlertIndex] = useState(0);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    const alertTimer = setInterval(() => {
      setAlertIndex((i) => (i + 1) % ALERTS.length);
    }, 3200);
    const analysisTimer = setInterval(() => {
      setAnalysisStep((s) => (s + 1) % 3);
    }, 2800);
    return () => {
      clearInterval(alertTimer);
      clearInterval(analysisTimer);
    };
  }, []);

  const activeAlert = ALERTS[alertIndex];
  const analysisLabels = ["Ingesting trace…", "Feature extraction…", "Random Forest classify"];

  return (
    <div className="ids-defense-scene overflow-hidden rounded-2xl border border-border/60 bg-surface/30 backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-3 md:px-5">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-accent" />
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            Cyber defense · live view
          </span>
        </div>
        <span className="ids-defense-live flex items-center gap-1.5 font-mono text-[10px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Monitoring
        </span>
      </div>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        {/* Side panels */}
        <div className="flex flex-col gap-3 border-b border-border/50 p-4 lg:border-b-0 lg:border-r lg:p-5">
          {/* AI analysis */}
          <div className="ids-defense-panel rounded-xl p-4">
            <div className="mb-3 flex items-center gap-2">
              <Brain className="h-4 w-4 text-indigo-400" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-300/90">
                AI analysis
              </span>
            </div>
            <p className="font-display text-sm font-semibold text-foreground">
              Random Forest classifier
            </p>
            <motion.div
              key={analysisStep}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 font-mono text-xs text-accent"
            >
              {analysisLabels[analysisStep]}
            </motion.div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between font-mono text-[10px] text-muted">
                <span>Threat score</span>
                <span className="text-amber-400">87%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-surface-elevated">
                <motion.div
                  className="ids-defense-threat-bar h-full rounded-full"
                  animate={{ width: ["62%", "87%", "74%", "87%"] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <div className="flex justify-between font-mono text-[10px] text-muted">
                <span>Prediction</span>
                <span className="text-red-400/90">Attack · DDoS-like</span>
              </div>
            </div>
          </div>

          {/* Alerts */}
          <div className="ids-defense-panel rounded-xl p-4">
            <div className="mb-3 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Detection alerts
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAlert.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.35 }}
                className={`ids-defense-alert ids-defense-alert-${activeAlert.level} rounded-lg px-3 py-2.5 font-mono text-[11px] leading-relaxed`}
              >
                {activeAlert.text}
              </motion.div>
            </AnimatePresence>
            <ul className="mt-3 space-y-1.5">
              {ALERTS.map((a, i) => (
                <li
                  key={a.id}
                  className={`truncate font-mono text-[10px] transition-opacity ${
                    i === alertIndex ? "text-muted" : "text-muted/40"
                  }`}
                >
                  › {a.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Network topology */}
        <div className="relative min-h-[260px] p-4 md:min-h-[300px] md:p-6">
          <svg
            viewBox="0 0 400 250"
            className="h-full w-full"
            aria-label="IoT network topology with intrusion detection"
          >
            <defs>
              <radialGradient id="ids-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(34,211,238,0.15)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <filter id="ids-node-glow">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width="400" height="250" fill="url(#ids-glow)" />

            {/* Topology links */}
            {LINKS.map((link) => (
              <line
                key={`${link.from}-${link.to}`}
                x1={getNode(link.from).x}
                y1={getNode(link.from).y}
                x2={getNode(link.to).x}
                y2={getNode(link.to).y}
                className={`ids-defense-link ${link.attack ? "ids-defense-link-attack" : ""}`}
              />
            ))}

            {/* Moving packets */}
            {!reducedMotion &&
              LINKS.map((link) => (
                <circle
                  key={`pkt-${link.from}-${link.to}`}
                  r={link.attack ? 3.5 : 2.5}
                  className={
                    link.attack ? "ids-defense-packet-attack" : "ids-defense-packet"
                  }
                >
                  <animateMotion
                    dur={link.dur}
                    repeatCount="indefinite"
                    begin={link.delay}
                    path={linkPath(link.from, link.to)}
                  />
                </circle>
              ))}

            {/* Nodes */}
            {NODES.map((node) => (
              <g key={node.id} filter={node.role === "threat" ? "url(#ids-node-glow)" : undefined}>
                {node.role === "threat" && (
                  <>
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="22"
                      className="ids-defense-threat-ring"
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="28"
                      className="ids-defense-threat-ring ids-defense-threat-ring-outer"
                    />
                  </>
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.role === "hub" ? 18 : 14}
                  className={`ids-defense-node ids-defense-node-${node.role}`}
                />
                <text
                  x={node.x}
                  y={node.y + (node.role === "hub" ? 32 : 28)}
                  textAnchor="middle"
                  className="ids-defense-label"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>

          {/* Threat indicator legend */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-2.5 py-1.5 backdrop-blur-sm"
          >
            <span className="ids-defense-threat-dot h-2 w-2 rounded-full" />
            <span className="font-mono text-[10px] text-red-300/90">Threat · Node-04</span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
