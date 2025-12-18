# Activity Diagram

## Overview
An Activity Diagram shows the flow of control or data in a system. It's similar to a flowchart and describes the dynamic aspects of the system.

## Components

### 1. Start Node
- Filled circle
- Entry point of the flow

### 2. End Node
- Circle with filled circle inside
- Exit point of the flow

### 3. Activity/Action
- Rounded rectangle
- Represents a task or operation

### 4. Decision Node
- Diamond shape
- Conditional branching (if-else)

### 5. Merge Node
- Diamond shape
- Combines multiple flows

### 6. Fork Node
- Thick horizontal/vertical bar
- Splits flow into parallel activities

### 7. Join Node
- Thick horizontal/vertical bar
- Synchronizes parallel activities

### 8. Swimlanes
- Vertical or horizontal partitions
- Show responsibility/ownership

## Example: Order Processing

```
        ●  (Start)
        │
        ▼
   ┌─────────┐
   │ Receive │
   │  Order  │
   └─────────┘
        │
        ▼
      ◇ Valid?
     / \
   Yes  No
    │    │
    │    ▼
    │  ┌──────────┐
    │  │  Reject  │
    │  │  Order   │
    │  └──────────┘
    │       │
    ▼       │
 ┌─────────┐│
 │ Process ││
 │ Payment ││
 └─────────┘│
     │      │
     ▼      │
   ┌─────┐  │
   │Ship │  │
   └─────┘  │
     │      │
     ▼      ▼
        ◉  (End)
```

## When to Use
- Business process modeling
- Workflow documentation
- Algorithm visualization
- Use case realization
- Parallel processing design

## Best Practices
- Flow from top to bottom
- Use clear, action-oriented labels
- Show decision points clearly
- Use swimlanes for complex systems
- Avoid crossing lines
- Keep it simple and readable

## Types of Activity Diagrams
1. **High-level**: Business processes
2. **Low-level**: Detailed operations
3. **Parallel**: Concurrent activities
4. **Conditional**: With decision points

## Swimlane Example

```
┌─────────────┬──────────────┬─────────────┐
│   Customer  │    System    │   Warehouse │
├─────────────┼──────────────┼─────────────┤
│ Place Order │              │             │
│     │       │              │             │
│     ▼       │              │             │
│             │ Verify Order │             │
│             │     │        │             │
│             │     ▼        │             │
│             │              │ Pack Items  │
│             │              │     │       │
│             │              │     ▼       │
│             │ Send Conf.   │             │
│     ◄───────┤              │             │
└─────────────┴──────────────┴─────────────┘
```

## Tools
- Draw.io
- Lucidchart
- Microsoft Visio
- PlantUML
- Visual Paradigm
