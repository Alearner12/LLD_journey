# Sequence Diagram

## Overview
A Sequence Diagram shows how objects interact with each other over time. It displays the sequence of messages exchanged between objects.

## Components

### 1. Actors/Objects
- Represented at the top as boxes
- Lifeline: vertical dashed line below each object

### 2. Messages
- **Synchronous**: Solid line with filled arrow
- **Asynchronous**: Solid line with open arrow
- **Return**: Dashed line with open arrow
- **Create**: Dashed line with "create" label
- **Destroy**: X at end of lifeline

### 3. Activation Box
- Thin rectangle on lifeline
- Shows when object is active/processing

### 4. Fragments
- **alt**: Alternative (if-else)
- **opt**: Optional (if)
- **loop**: Iteration
- **par**: Parallel execution

## Example: User Login

```
User          →  UI         →  Controller  →  Database
 │                │               │              │
 │  Enter Login  │               │              │
 │─────────────→ │               │              │
 │               │  Validate     │              │
 │               │─────────────→ │              │
 │               │               │  Query User  │
 │               │               │────────────→ │
 │               │               │  User Data   │
 │               │               │←──────────── │
 │               │  Success      │              │
 │               │←───────────── │              │
 │  Dashboard    │               │              │
 │←───────────── │               │              │
```

## When to Use
- Show interaction flow
- Document API calls
- Design system behavior
- Debug complex interactions
- Document message passing

## Best Practices
- Order objects logically
- Keep messages clear and concise
- Use fragments for complex logic
- Show return values when important
- Avoid too many objects in one diagram
- Focus on one scenario per diagram

## Common Patterns
- Request-Response
- Publish-Subscribe
- Chain of Responsibility
- Command Pattern

## Tools
- PlantUML
- SequenceDiagram.org
- Draw.io
- Lucidchart
- Visual Paradigm
