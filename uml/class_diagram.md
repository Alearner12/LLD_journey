# Class Diagram

## Overview
A Class Diagram shows the static structure of a system by displaying classes, their attributes, methods, and relationships between classes.

## Components

### 1. Classes
- **Name**: Class identifier
- **Attributes**: Properties/fields (with visibility)
- **Methods**: Operations/functions (with visibility)

### 2. Visibility Modifiers
- `+` Public
- `-` Private
- `#` Protected
- `~` Package/Default

### 3. Relationships

#### Association
- Simple relationship between classes
- Represented by a solid line

#### Aggregation (Has-A)
- Weak "has-a" relationship
- Parts can exist independently
- Represented by hollow diamond

#### Composition (Contains-A)
- Strong "has-a" relationship
- Parts cannot exist independently
- Represented by filled diamond

#### Inheritance (Is-A)
- Parent-child relationship
- Represented by hollow triangle arrow

#### Realization/Implementation
- Interface implementation
- Represented by dashed line with hollow triangle

#### Dependency
- One class uses another
- Represented by dashed arrow

## Example

```
┌─────────────────────┐
│      Person         │
├─────────────────────┤
│ - name: string      │
│ - age: number       │
├─────────────────────┤
│ + getName(): string │
│ + getAge(): number  │
└─────────────────────┘
         △
         │
         │ inherits
         │
┌─────────────────────┐
│      Employee       │
├─────────────────────┤
│ - employeeId: string│
│ - salary: number    │
├─────────────────────┤
│ + getSalary()       │
└─────────────────────┘
```

## Best Practices
- Keep diagrams focused and not too complex
- Use appropriate relationship types
- Include only relevant attributes and methods
- Use proper naming conventions
- Group related classes together

## Tools
- PlantUML
- Draw.io
- Lucidchart
- Visual Paradigm
- StarUML
