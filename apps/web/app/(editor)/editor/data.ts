export const INITIAL_CHART = `graph TD
    A[Private Node] --> B{Process Data}
    B -->|Encrypted| C[Local Storage]
    B -->|Anonymized| D[Public Cloud]
    C --> E[Final Result]
    D --> E
    
    style A fill:#D136FE22,stroke:#D136FE,stroke-width:2px
    style E fill:#00E5FF22,stroke:#00E5FF,stroke-width:2px`;

export const TEMPLATES = [
  {
    name: "System Flow",
    code: INITIAL_CHART
  },
  {
    name: "Sequence",
    code: `sequenceDiagram
    User->>AI Assistant: Process this data
    AI Assistant->>Private Node: Execute Workflow
    Private Node-->>AI Assistant: Result (Encrypted)
    AI Assistant-->>User: Here is your insight`
  },
  {
    name: "Architecture",
    code: `graph LR
    subgraph Client
    A[Next.js App]
    end
    subgraph Node
    B[Worker] --> C[(Local DB)]
    end
    A <--> B`
  },
  {
    name: "State Map",
    code: `stateDiagram-v2
    [*] --> Idle
    Idle --> Processing: Input Received
    Processing --> Completed: Success
    Processing --> Error: Failure
    Error --> Idle
    Completed --> [*]`
  },
  {
    name: "Class Diagram",
    code: `classDiagram
    class Project {
        +String name
        +Date created
        +plan()
    }
    class Node {
        +execute()
    }
    Project --> Node`
  },
  {
    name: "ER Diagram",
    code: `erDiagram
    USER ||--o{ PROJECT : creates
    PROJECT ||--|{ NODE : contains
    NODE ||--o{ LOG : generates`
  },
  {
    name: "User Journey",
    code: `journey
    title App Onboarding
    section Setup
      Download: 5: User
      Registration: 3: User, System
    section Usage
      Create Plan: 5: User
      AI Refinement: 4: AI`
  },
  {
    name: "Mindmap",
    code: `mindmap
  root((Project Alpha))
    Planning
      Infrastructure
      Team
    Development
      API
      Frontend
    Launch
      Marketing
      Operations`
  },
  {
    name: "Gantt Chart",
    code: `gantt
    title Deployment Schedule
    dateFormat  YYYY-MM-DD
    section Strategy
    Concept      :a1, 2024-01-01, 30d
    Design       :after a1  , 20d
    section Implementation
    Beta Setup   :2024-02-15  , 12d
    Production   : 24d`
  },
  {
    name: "Pie Chart",
    code: `pie title Infrastructure Distribution
    "Local Nodes" : 45
    "Private Cloud" : 30
    "Public Relay" : 25`
  },
  {
    name: "Git Graph",
    code: `gitGraph
    commit
    branch hotfix
    checkout hotfix
    commit
    checkout main
    merge hotfix
    commit`
  },
  {
    name: "Requirement",
    code: `requirementDiagram
    requirement test_req {
    id: 1
    text: the test text.
    risk: high
    verifymethod: test
    }
    element test_entity {
    type: simulation
    }
    test_entity - satisfies -> test_req`
  },
  {
    name: "C4 Architecture",
    code: `C4Context
    title System Context diagram for Internet Banking System
    Person(customer, "Banking Customer")
    System(banking_system, "Internet Banking System")
    Rel(customer, banking_system, "Uses")`
  },
  {
    name: "Timeline",
    code: `timeline
    title History of ArielFlow
    1990 : Inception
    2023 : Architecture
    2024 : v1.0 Launch`
  }
];
