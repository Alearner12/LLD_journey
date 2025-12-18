# Use Case Diagram

## Overview
A Use Case Diagram shows the interaction between users (actors) and the system. It describes what the system does from the user's perspective.

## Components

### 1. Actors
- External entities that interact with the system
- Can be users, other systems, or hardware
- Represented by stick figures

### 2. Use Cases
- Specific functionality or action
- Represented by ovals
- Named with verb phrases

### 3. System Boundary
- Rectangle containing use cases
- Shows scope of the system

### 4. Relationships

#### Association
- Connection between actor and use case
- Solid line

#### Include
- Mandatory behavior
- One use case includes another
- Dashed arrow with <<include>>

#### Extend
- Optional behavior
- One use case extends another
- Dashed arrow with <<extend>>

#### Generalization
- Inheritance between actors or use cases
- Solid line with hollow arrow

## Example: ATM System

```
                  ┌─────────────────────────┐
                  │      ATM System         │
                  │                         │
    User ◯────────│  ○ Withdraw Cash       │
                  │                         │
                  │  ○ Check Balance        │
                  │                         │
                  │  ○ Deposit Cash         │
                  │                         │
                  │  ○ Transfer Money       │
                  └─────────────────────────┘
                              │
                              │
                    Bank System ◯
```

## Benefits
- Easy to understand system functionality
- Identifies system requirements
- Shows user interactions
- Helps in requirement gathering
- Communication tool between stakeholders

## Best Practices
- Use clear, action-oriented names
- Keep diagrams simple
- Focus on user goals
- Don't show implementation details
- Include all relevant actors
- Group related use cases

## Common Mistakes
- Too much detail
- Showing internal system behavior
- Confusing actors with roles
- Mixing use case types
