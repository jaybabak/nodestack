import React, { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  Edge,
  MiniMap,
  Node,
} from "reactflow";
import "reactflow/dist/style.css";
import "./main.css";

const initialNodes: Node[] = [
  {
    id: "postgres",
    position: { x: 0, y: 50 },
    data: { label: "Postgres" },
    type: "input",
  },
  {
    id: "compiler",
    position: { x: 250, y: 50 },
    data: { label: "Compiler" },
  },
  {
    id: "api",
    position: { x: 500, y: 0 },
    data: { label: "NestJS + GraphQL" },
  },
  {
    id: "ui",
    position: { x: 500, y: 120 },
    data: { label: "UI Builder" },
    type: "output",
  },
];

const initialEdges: Edge[] = [
  {
    id: "db-compiler",
    source: "postgres",
    target: "compiler",
    label: "introspect / generate",
  },
  {
    id: "compiler-api",
    source: "compiler",
    target: "api",
    label: "emit resolvers",
  },
  { id: "compiler-ui", source: "compiler", target: "ui", label: "emit SDK" },
];

function App() {
  const fitViewOptions = useMemo(() => ({ padding: 0.2 }), []);

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">MVP canvas</p>
          <h1>NodeStack flow</h1>
          <p className="lede">
            Visualize the core components before wiring the DSL and compiler.
          </p>
        </div>
        <div className="badge">React Flow</div>
      </header>
      <section className="canvas">
        <ReactFlow
          nodes={initialNodes}
          edges={initialEdges}
          fitView
          fitViewOptions={fitViewOptions}
        >
          <MiniMap zoomable pannable />
          <Controls />
          <Background gap={16} />
        </ReactFlow>
      </section>
    </main>
  );
}

export default App;
