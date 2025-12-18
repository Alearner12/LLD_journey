// Flyweight Pattern
// Minimizes memory usage by sharing common data among multiple objects

// Flyweight Interface
interface TreeType {
    draw(canvas: string, x: number, y: number): void;
}

// Concrete Flyweight (Intrinsic State - Shared)
class TreeTypeImpl implements TreeType {
    constructor(
        private name: string,
        private color: string,
        private texture: string
    ) {
        console.log(`Creating tree type: ${name}`);
    }

    draw(canvas: string, x: number, y: number): void {
        console.log(`Drawing ${this.name} tree at (${x}, ${y}) on ${canvas} with color ${this.color}`);
    }
}

// Flyweight Factory
class TreeFactory {
    private static treeTypes: Map<string, TreeType> = new Map();

    static getTreeType(name: string, color: string, texture: string): TreeType {
        const key = `${name}-${color}-${texture}`;
        
        if (!this.treeTypes.has(key)) {
            this.treeTypes.set(key, new TreeTypeImpl(name, color, texture));
        }
        
        return this.treeTypes.get(key)!;
    }

    static getTotalTreeTypes(): number {
        return this.treeTypes.size;
    }
}

// Context (Extrinsic State - Unique to each object)
class Tree {
    constructor(
        private x: number,
        private y: number,
        private type: TreeType
    ) {}

    draw(canvas: string): void {
        this.type.draw(canvas, this.x, this.y);
    }
}

// Client
class Forest {
    private trees: Tree[] = [];

    plantTree(x: number, y: number, name: string, color: string, texture: string): void {
        const type = TreeFactory.getTreeType(name, color, texture);
        const tree = new Tree(x, y, type);
        this.trees.push(tree);
    }

    draw(canvas: string): void {
        console.log(`Drawing forest on ${canvas}:`);
        this.trees.forEach(tree => tree.draw(canvas));
    }

    getTreeCount(): number {
        return this.trees.length;
    }
}

// Example 2: Character Rendering
interface CharacterStyle {
    render(character: string, x: number, y: number): void;
}

class CharacterStyleImpl implements CharacterStyle {
    constructor(
        private font: string,
        private size: number,
        private color: string
    ) {
        console.log(`Creating character style: ${font}, ${size}pt, ${color}`);
    }

    render(character: string, x: number, y: number): void {
        console.log(`Rendering '${character}' at (${x}, ${y}) with ${this.font} ${this.size}pt ${this.color}`);
    }
}

class StyleFactory {
    private static styles: Map<string, CharacterStyle> = new Map();

    static getStyle(font: string, size: number, color: string): CharacterStyle {
        const key = `${font}-${size}-${color}`;
        
        if (!this.styles.has(key)) {
            this.styles.set(key, new CharacterStyleImpl(font, size, color));
        }
        
        return this.styles.get(key)!;
    }

    static getTotalStyles(): number {
        return this.styles.size;
    }
}

class Character {
    constructor(
        private char: string,
        private x: number,
        private y: number,
        private style: CharacterStyle
    ) {}

    render(): void {
        this.style.render(this.char, this.x, this.y);
    }
}

class TextEditor {
    private characters: Character[] = [];

    addCharacter(char: string, x: number, y: number, font: string, size: number, color: string): void {
        const style = StyleFactory.getStyle(font, size, color);
        const character = new Character(char, x, y, style);
        this.characters.push(character);
    }

    render(): void {
        console.log('Rendering text:');
        this.characters.forEach(char => char.render());
    }

    getCharacterCount(): number {
        return this.characters.length;
    }
}

// Example 3: Particle System
interface ParticleType {
    draw(x: number, y: number, velocity: number): void;
}

class ParticleTypeImpl implements ParticleType {
    constructor(
        private color: string,
        private sprite: string
    ) {
        console.log(`Creating particle type: ${color} ${sprite}`);
    }

    draw(x: number, y: number, velocity: number): void {
        console.log(`Drawing ${this.color} ${this.sprite} particle at (${x}, ${y}) with velocity ${velocity}`);
    }
}

class ParticleFactory {
    private static types: Map<string, ParticleType> = new Map();

    static getType(color: string, sprite: string): ParticleType {
        const key = `${color}-${sprite}`;
        
        if (!this.types.has(key)) {
            this.types.set(key, new ParticleTypeImpl(color, sprite));
        }
        
        return this.types.get(key)!;
    }
}

class Particle {
    constructor(
        private x: number,
        private y: number,
        private velocity: number,
        private type: ParticleType
    ) {}

    draw(): void {
        this.type.draw(this.x, this.y, this.velocity);
    }
}

class ParticleSystem {
    private particles: Particle[] = [];

    createParticle(x: number, y: number, velocity: number, color: string, sprite: string): void {
        const type = ParticleFactory.getType(color, sprite);
        this.particles.push(new Particle(x, y, velocity, type));
    }

    draw(): void {
        this.particles.forEach(particle => particle.draw());
    }
}

// Usage
const forest = new Forest();

// Plant many trees (but only a few tree types are created)
forest.plantTree(10, 20, 'Oak', 'Green', 'Oak Texture');
forest.plantTree(15, 25, 'Oak', 'Green', 'Oak Texture');
forest.plantTree(20, 30, 'Pine', 'Dark Green', 'Pine Texture');
forest.plantTree(25, 35, 'Oak', 'Green', 'Oak Texture');
forest.plantTree(30, 40, 'Pine', 'Dark Green', 'Pine Texture');

console.log(`Total trees: ${forest.getTreeCount()}`);
console.log(`Total tree types (flyweights): ${TreeFactory.getTotalTreeTypes()}`);

forest.draw('Canvas1');

export { TreeType, TreeFactory, Tree, Forest, TextEditor, ParticleSystem };
