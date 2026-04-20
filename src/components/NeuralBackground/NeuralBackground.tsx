'use client';

import { useEffect, useRef } from 'react';
import styles from './NeuralBackground.module.css';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface Edge {
  from: number;
  to: number;
  distance: number;
}

const CLUSTER_POINTS = [
  [0.46, 0.12],
  [0.38, 0.28],
  [0.58, 0.22],
  [0.33, 0.48],
  [0.56, 0.46],
  [0.44, 0.66],
  [0.66, 0.7],
  [0.52, 0.86]
] as const;
const BASE_FRAME_INTERVAL_MS = 1000 / 28;

interface NeuralBackgroundProps {
  speedMultiplier?: number;
}

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function createNodes(width: number, height: number) {
  const clusterCount = Math.max(6, Math.round((width * height) / 125000));
  const floatingCount = Math.max(10, Math.round((width * height) / 220000));
  const nodes: NodePoint[] = [];

  CLUSTER_POINTS.forEach(([cx, cy], clusterIndex) => {
    const count = clusterCount + (clusterIndex % 2 === 0 ? 2 : 0);

    for (let index = 0; index < count; index += 1) {
      const spreadX = width * randomBetween(0.035, 0.075);
      const spreadY = height * randomBetween(0.035, 0.085);
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random();

      nodes.push({
        x: cx * width + Math.cos(angle) * spreadX * distance,
        y: cy * height + Math.sin(angle) * spreadY * distance,
        vx: randomBetween(-0.09, 0.09),
        vy: randomBetween(-0.09, 0.09),
        radius: randomBetween(3.8, 6.4)
      });
    }
  });

  for (let index = 0; index < floatingCount; index += 1) {
    nodes.push({
      x: randomBetween(width * 0.04, width * 0.96),
      y: randomBetween(height * 0.04, height * 0.96),
      vx: randomBetween(-0.07, 0.07),
      vy: randomBetween(-0.07, 0.07),
      radius: randomBetween(3.6, 5.6)
    });
  }

  return nodes;
}

function buildEdges(nodes: NodePoint[], width: number, height: number) {
  const maxDistance = Math.max(170, Math.min(260, width * 0.16));
  const maxDistanceSquared = maxDistance * maxDistance;
  const maxConnections = width < 900 ? 4 : 6;
  const connectionCounts = new Array(nodes.length).fill(0);
  const edges: Edge[] = [];

  for (let from = 0; from < nodes.length; from += 1) {
    const candidates: Edge[] = [];

    for (let to = from + 1; to < nodes.length; to += 1) {
      const dx = nodes[from].x - nodes[to].x;
      const dy = nodes[from].y - nodes[to].y;
      const distanceSquared = dx * dx + dy * dy;

      if (distanceSquared <= maxDistanceSquared) {
        candidates.push({
          from,
          to,
          distance: Math.sqrt(distanceSquared)
        });
      }
    }

    candidates.sort((left, right) => left.distance - right.distance);

    for (const edge of candidates) {
      if (
        connectionCounts[edge.from] >= maxConnections ||
        connectionCounts[edge.to] >= maxConnections
      ) {
        continue;
      }

      connectionCounts[edge.from] += 1;
      connectionCounts[edge.to] += 1;
      edges.push(edge);
    }
  }

  return edges.filter((edge) => edge.distance <= Math.max(width, height) * 0.2);
}

function drawNetwork(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  nodes: NodePoint[],
  edges: Edge[]
) {
  const rootStyles = getComputedStyle(document.documentElement);
  const lineRgb = rootStyles.getPropertyValue('--network-line-rgb').trim() || '96, 129, 168';
  const lineSoftRgb = rootStyles.getPropertyValue('--network-line-soft-rgb').trim() || '147, 181, 222';
  const nodeRgb = rootStyles.getPropertyValue('--network-node-rgb').trim() || '122, 161, 208';
  const nodeCoreRgb = rootStyles.getPropertyValue('--network-node-core-rgb').trim() || '241, 248, 255';
  const nodeShadowRgb = rootStyles.getPropertyValue('--network-node-shadow-rgb').trim() || '72, 114, 163';
  const nodeRingRgb = rootStyles.getPropertyValue('--network-node-ring-rgb').trim() || '132, 170, 214';

  context.clearRect(0, 0, width, height);

  for (const edge of edges) {
    const from = nodes[edge.from];
    const to = nodes[edge.to];
    const intensity = 1 - edge.distance / Math.max(190, width * 0.18);

    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.strokeStyle = `rgba(${lineRgb}, ${0.12 + intensity * 0.18})`;
    context.lineWidth = intensity > 0.55 ? 1.35 : 1;
    context.stroke();

    if (intensity > 0.62) {
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(to.x, to.y);
      context.strokeStyle = `rgba(${lineSoftRgb}, ${0.06 + intensity * 0.08})`;
      context.lineWidth = 0.85;
      context.stroke();
    }
  }

  for (const node of nodes) {
    context.beginPath();
    context.arc(node.x, node.y, node.radius * 1.9, 0, Math.PI * 2);
    context.fillStyle = `rgba(${nodeRgb}, 0.09)`;
    context.fill();

    context.beginPath();
    context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(${nodeCoreRgb}, 0.92)`;
    context.shadowBlur = 7;
    context.shadowColor = `rgba(${nodeShadowRgb}, 0.26)`;
    context.fill();
    context.shadowBlur = 0;

    context.beginPath();
    context.arc(node.x, node.y, node.radius + 0.7, 0, Math.PI * 2);
    context.strokeStyle = `rgba(${nodeRingRgb}, 0.18)`;
    context.lineWidth = 0.85;
    context.stroke();
  }
}

export function NeuralBackground({ speedMultiplier = 1 }: NeuralBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext('2d');

    if (!context) {
      return;
    }

    let frameId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let nodes: NodePoint[] = [];
    let edges: Edge[] = [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastFrameTime = 0;
    let isPageVisible = document.visibilityState === 'visible';

    const render = () => {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(bounds.width));
      const height = Math.max(1, Math.floor(bounds.height));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = createNodes(width, height);
      edges = buildEdges(nodes, width, height);
      drawNetwork(context, width, height, nodes, edges);
    };

    const animate = (timestamp: number) => {
      if (!isPageVisible) {
        return;
      }

      if (timestamp - lastFrameTime < BASE_FRAME_INTERVAL_MS / Math.max(speedMultiplier, 0.25)) {
        frameId = window.requestAnimationFrame(animate);
        return;
      }

      lastFrameTime = timestamp;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      nodes.forEach((node) => {
        node.x += node.vx * speedMultiplier;
        node.y += node.vy * speedMultiplier;

        if (node.x < width * 0.03 || node.x > width * 0.97) {
          node.vx *= -1;
        }

        if (node.y < height * 0.03 || node.y > height * 0.97) {
          node.vy *= -1;
        }
      });

      edges = buildEdges(nodes, width, height);
      drawNetwork(context, width, height, nodes, edges);
      frameId = window.requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      isPageVisible = document.visibilityState === 'visible';

      if (!isPageVisible && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        return;
      }

      if (isPageVisible && !reducedMotion && !frameId) {
        lastFrameTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    };

    render();

    if (!reducedMotion) {
      frameId = window.requestAnimationFrame(animate);
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);

    resizeObserver = new ResizeObserver(() => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }

      render();

      if (!reducedMotion && isPageVisible) {
        lastFrameTime = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    });

    resizeObserver.observe(canvas);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }

      document.removeEventListener('visibilitychange', handleVisibilityChange);

      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [speedMultiplier]);

  return (
    <div aria-hidden="true" className={styles.background}>
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
