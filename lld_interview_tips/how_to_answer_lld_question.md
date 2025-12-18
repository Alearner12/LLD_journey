# How to Answer a Low-Level Design Interview Question

## Step-by-Step Approach

### 1. **Clarify Requirements (5-10 minutes)**
- Ask clarifying questions about the problem
- Understand functional requirements (what the system should do)
- Understand non-functional requirements (scalability, performance, etc.)
- Define the scope clearly
- Identify users/actors
- List out all use cases

**Example Questions:**
- "What are the main features we need to support?"
- "What is the expected scale? (number of users, requests per second)"
- "Are there any specific constraints or limitations?"
- "Should we consider real-time updates?"
- "Do we need to handle concurrency?"

### 2. **Define Core Entities/Classes (5-10 minutes)**
- Identify main entities/objects in the system
- List their attributes (properties)
- List their behaviors (methods)
- Define relationships between entities

**Example:**
```
User
  - id
  - name
  - email
  + login()
  + logout()
```

### 3. **Define Relationships (5 minutes)**
- **Association**: General relationship
- **Composition**: Strong "has-a" (lifecycle dependency)
- **Aggregation**: Weak "has-a" (independent lifecycle)
- **Inheritance**: "is-a" relationship
- **Implementation**: Interface implementation

### 4. **Create Class Diagram (10 minutes)**
- Draw or describe the class diagram
- Show all classes, attributes, and methods
- Show relationships with proper notation
- Keep it clean and organized

### 5. **Apply Design Patterns (5-10 minutes)**
- Identify which design patterns fit the problem
- Explain why you're using each pattern
- Common patterns:
  - **Singleton**: Database connections, Config managers
  - **Factory**: Object creation based on type
  - **Builder**: Complex object construction
  - **Observer**: Event-driven systems, notifications
  - **Strategy**: Multiple algorithms/behaviors
  - **Decorator**: Adding features dynamically
  - **Facade**: Simplifying complex subsystems

### 6. **Apply SOLID Principles (Throughout)**
- **S**: Each class has one responsibility
- **O**: Open for extension, closed for modification
- **L**: Subtypes must be substitutable
- **I**: No fat interfaces, segregate them
- **D**: Depend on abstractions, not concrete classes

### 7. **Code Implementation (15-20 minutes)**
- Start with interfaces/abstract classes
- Implement core classes
- Focus on clean, readable code
- Add comments for complex logic
- Handle edge cases

### 8. **Discuss Extensibility (5 minutes)**
- How can the system be extended?
- How to add new features without breaking existing code?
- Scalability considerations
- Performance optimizations

### 9. **Handle Follow-up Questions**
- Be ready to modify your design
- Discuss trade-offs
- Explain your decisions
- Consider alternative approaches

## Common Mistakes to Avoid

❌ **Jumping into coding immediately**
- Always clarify requirements first

❌ **Over-engineering**
- Don't add unnecessary complexity
- Start simple, then extend

❌ **Under-engineering**
- Don't miss important requirements
- Consider scalability and extensibility

❌ **Ignoring edge cases**
- Think about error handling
- Consider null/empty scenarios

❌ **Poor naming**
- Use descriptive, meaningful names
- Follow naming conventions

❌ **Not explaining your thought process**
- Think out loud
- Explain your decisions

## Time Management

| Phase | Time | Importance |
|-------|------|------------|
| Clarification | 5-10 min | Critical |
| Design | 15-20 min | Critical |
| Coding | 20-25 min | Important |
| Discussion | 5-10 min | Important |

**Total: 45-65 minutes**

## Communication Tips

✅ **Do:**
- Think out loud
- Ask clarifying questions
- Explain trade-offs
- Be open to feedback
- Show enthusiasm

❌ **Don't:**
- Stay silent for long periods
- Dismiss interviewer's suggestions
- Get defensive
- Rush through

## Sample Structure

```
1. Clarify Requirements
   - List functional requirements
   - List non-functional requirements
   - Define scope

2. Identify Core Entities
   - Entity 1: attributes, methods
   - Entity 2: attributes, methods
   - ...

3. Define Relationships
   - Entity1 has Entity2
   - Entity3 is-a Entity1
   - ...

4. Apply Design Patterns
   - Pattern 1: Why and where
   - Pattern 2: Why and where
   - ...

5. Write Code
   - Interfaces first
   - Core classes
   - Helper classes

6. Discuss
   - Extensibility
   - Scalability
   - Trade-offs
```

## Key Takeaways

1. **Communication is key** - Express your thought process clearly
2. **Requirements first** - Never skip clarification
3. **Design before code** - Think through the design
4. **Patterns and principles** - Apply them appropriately
5. **Clean code** - Write maintainable, readable code
6. **Be flexible** - Adapt based on feedback
7. **Consider trade-offs** - Everything has pros and cons
8. **Practice** - The more you practice, the better you get

## Resources

- Practice with real problems
- Review common design patterns
- Study SOLID principles
- Analyze existing systems
- Do mock interviews
