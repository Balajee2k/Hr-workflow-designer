# HR Workflow Designer

A mini HR Workflow Designer module built with **React** and **React Flow** that allows HR admins to visually create, configure, and test internal workflows such as onboarding, leave approval, or document verification.

![HR Workflow Designer](https://res.cloudinary.com/dauowq4r3/image/upload/v1765285081/HR_WORKFLOW_iqwixg.png)

## 🚀 Features

### Workflow Canvas
- **Drag-and-drop** nodes from sidebar onto the canvas
- **Connect nodes** by dragging from handles
- **Select nodes** to edit their properties
- **Delete nodes/edges** using keyboard shortcuts (Delete/Backspace)
- **MiniMap** for easy navigation in large workflows
- **Zoom & Pan** controls

### Node Types
- **Start Node** - Workflow entry point with metadata
- **Task Node** - Human tasks with assignee, due date, custom fields
- **Approval Node** - Manager/HR approval with role and auto-approve threshold
- **Automated Step Node** - System-triggered actions (email, document generation)
- **End Node** - Workflow completion with summary option

### Node Configuration
- Dynamic forms for each node type
- Real-time updates
- Key-value editors for metadata and custom fields
- Integration with mock automation actions API

### Workflow Simulation
- Validate workflow structure
- Detect cycles and disconnected nodes
- Step-by-step execution simulation
- Timeline view of execution
- JSON export of workflow

---

## 🏗️ Architecture

### Folder Structure
```
src/
├── api/                    # API layer
│   └── mockApi.ts          # Mock API with GET /automations and POST /simulate
├── components/             # React components
│   ├── forms/              # Node configuration forms
│   │   ├── FormStyles.css
│   │   ├── KeyValueEditor.tsx
│   │   ├── StartNodeForm.tsx
│   │   ├── TaskNodeForm.tsx
│   │   ├── ApprovalNodeForm.tsx
│   │   ├── AutomatedNodeForm.tsx
│   │   ├── EndNodeForm.tsx
│   │   ├── NodeFormPanel.tsx
│   │   └── index.ts
│   ├── nodes/              # Custom React Flow nodes
│   │   ├── BaseNode.tsx
│   │   ├── StartNode.tsx
│   │   ├── TaskNode.tsx
│   │   ├── ApprovalNode.tsx
│   │   ├── AutomatedNode.tsx
│   │   ├── EndNode.tsx
│   │   ├── NodeStyles.css
│   │   └── index.ts
│   ├── Sidebar.tsx         # Draggable node palette
│   ├── Sidebar.css
│   ├── SimulationPanel.tsx # Workflow testing sandbox
│   ├── SimulationPanel.css
│   ├── WorkflowCanvas.tsx  # Main React Flow canvas
│   └── WorkflowCanvas.css
├── hooks/                  # Custom React hooks
│   ├── useWorkflow.ts      # Workflow state management
│   ├── useSimulation.ts    # Simulation logic
│   ├── useAutomations.ts   # Automation actions fetching
│   └── index.ts
├── types/                  # TypeScript type definitions
│   └── index.ts
├── App.tsx                 # Main application component
├── App.css
├── main.tsx
└── index.css
```

### Design Principles

1. **Separation of Concerns**
   - Canvas logic isolated in `WorkflowCanvas.tsx`
   - Node rendering in `components/nodes/`
   - Form logic in `components/forms/`
   - API logic in `api/`
   - State management in `hooks/`

2. **Reusable Custom Hooks**
   - `useWorkflow`: Manages nodes, edges, selection, validation
   - `useSimulation`: Handles workflow simulation state and API calls
   - `useAutomations`: Fetches and caches automation actions

3. **Type Safety**
   - Comprehensive TypeScript interfaces for all node types
   - Type-safe node data factories
   - Discriminated unions for node data

4. **Extensibility**
   - Easy to add new node types (create node component + form)
   - Form structure supports dynamic fields
   - Mock API layer can be replaced with real backend

### Component Hierarchy
```
App
├── Sidebar (Node Palette)
├── Main Area
│   ├── Toolbar
│   └── WorkflowCanvas (React Flow)
│       └── Custom Nodes (Start, Task, Approval, Automated, End)
└── Right Panel
    ├── NodeFormPanel (when editing)
    │   └── Node-specific Forms
    └── SimulationPanel (when testing)
```

---

## 🔌 Mock API

### GET /automations
Returns available automation actions:
```json
[
  { "id": "send_email", "label": "Send Email", "params": ["to", "subject", "body"] },
  { "id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient", "format"] },
  { "id": "send_slack", "label": "Send Slack Message", "params": ["channel", "message"] }
]
```

### POST /simulate
Accepts workflow JSON and returns step-by-step execution:
```json
{
  "success": true,
  "steps": [
    { "nodeId": "node-1", "nodeType": "start", "status": "completed", "message": "..." },
    { "nodeId": "node-2", "nodeType": "task", "status": "completed", "message": "..." }
  ],
  "totalDuration": 1500,
  "errors": [],
  "warnings": []
}
```

---

## 🧪 Workflow Validation

The system validates:
- ✅ At least one Start node exists
- ✅ At least one End node exists
- ✅ Start node has no incoming connections
- ✅ End node has no outgoing connections
- ✅ All nodes are connected (warns on disconnected)
- ✅ No cycles in the workflow graph

---

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone the repository
cd HR_workflow

# Install dependencies
npm install

# Start development server
npm run dev
```

### Usage
1. **Drag nodes** from the left sidebar onto the canvas
2. **Connect nodes** by clicking and dragging from output handles to input handles
3. **Click a node** to edit its properties in the right panel
4. **Open the Sandbox** panel to validate and simulate your workflow
5. **Export JSON** of your workflow for integration

---

## 🎨 Design Choices & Assumptions

### Assumptions
- Single workflow per session (no persistence required)
- Mock API responses are sufficient for demonstration
- No authentication or user management needed
- Workflows execute linearly (no parallel branches in simulation)

### Technical Decisions
1. **React Flow** - Industry-standard for node-based editors, excellent DX
2. **TypeScript** - Type safety for complex node data structures
3. **Local mocks** - Simpler than JSON Server for demo purposes
4. **CSS Modules alternative** - Plain CSS for simplicity, easy to migrate
5. **Custom hooks** - Clean separation of state logic from UI

### Future Enhancements
- [ ] Conditional branching (if/else nodes)
- [ ] Parallel execution paths
- [ ] Node templates/presets
- [ ] Workflow persistence (localStorage or backend)
- [ ] Undo/redo functionality
- [ ] Collaborative editing
- [ ] Export to various formats (BPMN, JSON, PNG)

---

## 📝 License

MIT

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
