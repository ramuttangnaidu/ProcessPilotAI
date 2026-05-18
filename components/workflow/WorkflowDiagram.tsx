'use client';

import { useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  type Node,
  type Edge,
  type NodeTypes,
  BackgroundVariant,
  MiniMap,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import type { ApprovalNode } from '@/types';

const ACTION_CONFIG = {
  review: { label: 'Review', color: '#3B82F6', bg: '#EFF6FF', border: '#BFDBFE' },
  approve: { label: 'Approve', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
  'sign-off': { label: 'Sign-Off', color: '#F97316', bg: '#FFF7ED', border: '#FED7AA' },
  notify: { label: 'Notify', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
};

function WorkflowNode({ data }: { data: ApprovalNode & { isFirst: boolean; isLast: boolean } }) {
  const cfg = ACTION_CONFIG[data.action as keyof typeof ACTION_CONFIG] ?? ACTION_CONFIG.review;
  return (
    <div style={{
      background: data.isFirst || data.isLast ? 'linear-gradient(135deg, #F97316, #F59E0B)' : 'white',
      border: `2px solid ${data.isFirst || data.isLast ? 'transparent' : cfg.border}`,
      borderRadius: '14px',
      padding: '14px 18px',
      minWidth: '180px',
      maxWidth: '220px',
      boxShadow: data.isFirst || data.isLast
        ? '0 8px 24px rgba(249,115,22,0.25)'
        : '0 2px 12px rgba(0,0,0,0.06)',
      fontFamily: 'inherit',
    }}>
      <div style={{
        display: 'inline-block',
        fontSize: '10px',
        fontWeight: 700,
        padding: '2px 8px',
        borderRadius: '999px',
        background: data.isFirst || data.isLast ? 'rgba(255,255,255,0.2)' : cfg.bg,
        color: data.isFirst || data.isLast ? 'white' : cfg.color,
        border: `1px solid ${data.isFirst || data.isLast ? 'rgba(255,255,255,0.3)' : cfg.border}`,
        marginBottom: '6px',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      }}>
        {cfg.label}
      </div>
      <div style={{
        fontWeight: 700,
        fontSize: '13px',
        color: data.isFirst || data.isLast ? 'white' : '#1C1917',
        marginBottom: '3px',
        lineHeight: 1.3,
      }}>
        {data.stage}
      </div>
      <div style={{
        fontSize: '11px',
        color: data.isFirst || data.isLast ? 'rgba(255,255,255,0.8)' : '#78716C',
        marginBottom: '6px',
      }}>
        {data.approver} · {data.role}
      </div>
      <div style={{
        fontSize: '10px',
        fontWeight: 600,
        color: data.isFirst || data.isLast ? 'rgba(255,255,255,0.7)' : '#A8A29E',
      }}>
        ⏱ {data.timeLimit}
      </div>
      {data.conditions && (
        <div style={{
          marginTop: '6px',
          fontSize: '10px',
          padding: '4px 8px',
          borderRadius: '6px',
          background: data.isFirst || data.isLast ? 'rgba(255,255,255,0.15)' : '#F5F4EF',
          color: data.isFirst || data.isLast ? 'rgba(255,255,255,0.9)' : '#78716C',
        }}>
          {data.conditions}
        </div>
      )}
    </div>
  );
}

const nodeTypes: NodeTypes = { workflowNode: WorkflowNode };

interface Props {
  nodes: ApprovalNode[];
}

export function WorkflowDiagram({ nodes }: Props) {
  const rfNodes: Node[] = useMemo(() => {
    const cols = 3;
    return nodes.map((node, i) => ({
      id: node.id,
      type: 'workflowNode',
      position: {
        x: (i % cols) * 260,
        y: Math.floor(i / cols) * 160,
      },
      data: { ...node, isFirst: i === 0, isLast: i === nodes.length - 1 },
    }));
  }, [nodes]);

  const rfEdges: Edge[] = useMemo(() =>
    nodes.slice(0, -1).map((node, i) => ({
      id: `e-${node.id}-${nodes[i + 1].id}`,
      source: node.id,
      target: nodes[i + 1].id,
      type: 'smoothstep',
      animated: true,
      style: { stroke: '#F97316', strokeWidth: 2, strokeDasharray: '6 3' },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#F97316' },
    })), [nodes]);

  return (
    <div style={{ width: '100%', height: '420px', borderRadius: '16px', overflow: 'hidden', border: '1px solid #E7E5E0', background: '#FAFAF8' }}>
      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        minZoom={0.4}
        maxZoom={1.5}
        attributionPosition="bottom-right"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#E7E5E0" />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor="#F97316"
          maskColor="rgba(249,246,242,0.8)"
          style={{ background: 'white', border: '1px solid #E7E5E0', borderRadius: '10px' }}
        />
      </ReactFlow>
    </div>
  );
}
