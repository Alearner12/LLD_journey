# State Machine Diagram

## Overview
A State Machine Diagram (or State Diagram) shows the different states an object can be in and how it transitions between states based on events.

## Components

### 1. State
- Rounded rectangle
- Represents a condition or situation
- Can have entry, exit, and do activities

### 2. Initial State
- Filled circle
- Starting point

### 3. Final State
- Circle with filled circle inside
- End point

### 4. Transition
- Arrow from one state to another
- Labeled with: **event [guard] / action**
  - **event**: Trigger
  - **guard**: Condition (optional)
  - **action**: What happens (optional)

### 5. Choice
- Diamond shape
- Conditional branching

### 6. Composite State
- State containing sub-states
- Has its own state machine

## Example: Order State Machine

```
        ●  (Initial)
        │
        ▼
   ┌──────────┐
   │  Pending │
   └──────────┘
        │ place order
        ▼
   ┌──────────┐
   │Confirmed │
   └──────────┘
        │ payment received
        ▼
   ┌──────────┐
   │Processing│◄─────┐
   └──────────┘      │
        │            │ retry
        │ ship       │
        ▼            │
   ┌──────────┐      │
   │ Shipped  │      │
   └──────────┘      │
        │            │
        │ deliver    │
        ▼            │
   ┌──────────┐      │
   │Delivered │      │
   └──────────┘      │
        │            │
        ▼            │
        ◉            │
                     │
        cancel ──────┘
        │
        ▼
   ┌──────────┐
   │Cancelled │
   └──────────┘
        │
        ▼
        ◉
```

## Example: Traffic Light

```
        ●
        │
        ▼
   ┌────────┐
   │  Red   │←──────────┐
   └────────┘           │
        │ timer expires │
        ▼               │
   ┌────────┐           │
   │ Green  │           │
   └────────┘           │
        │ timer expires │
        ▼               │
   ┌────────┐           │
   │ Yellow │           │
   └────────┘           │
        │ timer expires │
        └───────────────┘
```

## State Types

### 1. Simple State
- No internal structure

### 2. Composite State
- Contains sub-states
- Has internal state machine

### 3. Orthogonal State
- Multiple independent regions
- Concurrent states

## When to Use
- Object lifecycle modeling
- Protocol design
- User interface flows
- Game state management
- Workflow states
- Connection states

## State vs Activity Diagram
- **State**: Focuses on states and transitions
- **Activity**: Focuses on flow of activities

## Best Practices
- Start with high-level states
- Define clear transitions
- Use meaningful state names
- Document guards and actions
- Avoid too many states
- Group related states

## Common Patterns
- Finite State Machine (FSM)
- Hierarchical State Machine
- State Pattern (Design Pattern)

## Real-World Examples
- TCP Connection (CLOSED, LISTEN, ESTABLISHED, etc.)
- Thread States (NEW, RUNNABLE, BLOCKED, TERMINATED)
- Order Processing (PENDING, CONFIRMED, SHIPPED, DELIVERED)
- Media Player (STOPPED, PLAYING, PAUSED)

## Tools
- PlantUML
- Draw.io
- Lucidchart
- Visual Paradigm
- StarUML
