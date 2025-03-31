import { useCallback, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type OnConnect,
  Edge,
  Panel,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { nodeTypes } from "./nodes";
import { edgeTypes } from "./edges";
import { AppNode } from "./nodes/types";
import { PanelState } from "./types";

const initialNodes: AppNode[] = [];
const initialEdges: Edge[] = [];
const initPanelState: PanelState = "default";
export default function App() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [panelState, setPanelState] = useState(initPanelState);
  const onConnect: OnConnect = useCallback(
    (connection) => setEdges((edges) => addEdge(connection, edges)),
    [setEdges]
  );
  const handleStateBtn = () => {
    switch (panelState) {
      case "default":
        setPanelState("adding");
        break;
      case "adding":
        setPanelState("default");
    }
  };
  const stateBtnLabel = () => {
    switch (panelState) {
      case "default":
        return "add";
      case "adding":
        return "to default";
    }
  };

  return (
    <ReactFlow
      nodes={nodes}
      nodeTypes={nodeTypes}
      onNodesChange={onNodesChange}
      edges={edges}
      edgeTypes={edgeTypes}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      fitView
    >
      <Background />
      <MiniMap />
      <Controls />
      <Panel position="top-right">
        <button onClick={handleStateBtn}>{stateBtnLabel()}</button>
        <p>{panelState}</p>
      </Panel>
    </ReactFlow>
  );
}
