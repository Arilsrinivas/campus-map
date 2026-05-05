import { nodes, edges, GraphNode, GraphEdge } from '@/data/campusGraph';

export interface PathResult {
  path: string[];
  pathNodes: GraphNode[];
  totalDistance: number;
  estimatedTime: number; // minutes
  instructions: string[];
}

function buildAdjacencyList(): Map<string, { to: string; weight: number; instruction: string }[]> {
  const adj = new Map<string, { to: string; weight: number; instruction: string }[]>();

  for (const node of nodes) {
    adj.set(node.id, []);
  }

  for (const edge of edges) {
    adj.get(edge.from)?.push({ to: edge.to, weight: edge.weight, instruction: edge.instruction });
    adj.get(edge.to)?.push({ to: edge.from, weight: edge.weight, instruction: reverseInstruction(edge) });
  }

  return adj;
}

function reverseInstruction(edge: GraphEdge): string {
  const toNode = nodes.find((n) => n.id === edge.from);
  if (toNode) {
    return `Head towards ${toNode.label}`;
  }
  return `Continue along the path`;
}

const adjacencyList = buildAdjacencyList();

// Heuristic: Euclidean distance between two nodes
function heuristic(nodeId1: string, nodeId2: string): number {
  const n1 = nodes.find((n) => n.id === nodeId1);
  const n2 = nodes.find((n) => n.id === nodeId2);
  if (!n1 || !n2) return 0;
  
  const dx = n1.x - n2.x;
  const dy = n1.y - n2.y;
  // Divide by 2 to ensure it doesn't vastly overestimate edge weights
  return Math.sqrt(dx * dx + dy * dy) / 2;
}

export function findShortestPath(startId: string, endId: string): PathResult | null {
  const startNode = nodes.find((n) => n.id === startId);
  const endNode = nodes.find((n) => n.id === endId);
  
  if (!startNode || !endNode) return null;

  const edgeUsed = new Map<string, { instruction: string }>();
  
  // Start RBFS algorithm
  const { result, gCost } = rbfs(
    startId, 
    endId, 
    0, 
    heuristic(startId, endId), 
    Infinity, 
    [startId], 
    edgeUsed
  );

  if (!result) return null;

  const pathNodes = result
    .map((id) => nodes.find((n) => n.id === id))
    .filter((n): n is GraphNode => n !== undefined);

  const instructions: string[] = [];
  for (let i = 1; i < result.length; i++) {
    const instr = edgeUsed.get(result[i]);
    if (instr) {
      instructions.push(instr.instruction);
    }
  }

  const estimatedTime = Math.max(1, Math.ceil(gCost / 80)); // ~80m/min walking speed

  return { 
    path: result, 
    pathNodes, 
    totalDistance: gCost, 
    estimatedTime, 
    instructions 
  };
}

// Recursive Best-First Search (RBFS)
function rbfs(
  nodeId: string, 
  endId: string, 
  g: number, 
  f: number,
  fLimit: number, 
  path: string[],
  edgeUsed: Map<string, { instruction: string }>
): { result: string[] | null, fValue: number, gCost: number } {
  if (nodeId === endId) {
    return { result: [...path], fValue: fLimit, gCost: g };
  }

  const neighbors = adjacencyList.get(nodeId) || [];
  if (neighbors.length === 0) {
    return { result: null, fValue: Infinity, gCost: Infinity };
  }

  interface Successor {
    id: string;
    g: number;
    f: number;
    instruction: string;
  }
  
  const successors: Successor[] = [];
  for (const neighbor of neighbors) {
    if (path.includes(neighbor.to)) continue; // Avoid cycles

    const gSuccessor = g + neighbor.weight;
    const hSuccessor = heuristic(neighbor.to, endId);
    
    // Inherit the parent's f-value if it's higher (keeps f-values monotonically non-decreasing)
    const fSuccessor = Math.max(gSuccessor + hSuccessor, f);
    
    successors.push({
      id: neighbor.to,
      g: gSuccessor,
      f: fSuccessor,
      instruction: neighbor.instruction
    });
  }

  if (successors.length === 0) {
    return { result: null, fValue: Infinity, gCost: Infinity };
  }

  while (true) {
    successors.sort((a, b) => a.f - b.f);
    const best = successors[0];

    // If the best node exceeds our current limit, unwind the recursion
    if (best.f > fLimit) {
      return { result: null, fValue: best.f, gCost: Infinity };
    }

    // The alternative is the second best node's f-value (or Infinity if only 1 successor)
    const alternative = successors.length > 1 ? successors[1].f : Infinity;
    
    // Recurse into the best path
    path.push(best.id);
    edgeUsed.set(best.id, { instruction: best.instruction });
    
    const { result, fValue, gCost } = rbfs(
      best.id, 
      endId, 
      best.g, 
      best.f,
      Math.min(fLimit, alternative), 
      path, 
      edgeUsed
    );
    
    // Update the successor's f-value with the backed-up value from the search
    best.f = fValue;

    if (result !== null) {
      return { result, fValue, gCost };
    }
    
    // Backtrack if the path failed
    path.pop();
    edgeUsed.delete(best.id);
  }
}

export function getNodeById(id: string): GraphNode | undefined {
  return nodes.find((n) => n.id === id);
}
