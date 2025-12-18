// LRU (Least Recently Used) Cache Implementation

class LRUCache<K, V> {
    private capacity: number;
    private cache: Map<K, V>;

    constructor(capacity: number) {
        if (capacity <= 0) {
            throw new Error('Capacity must be greater than 0');
        }
        this.capacity = capacity;
        this.cache = new Map<K, V>();
    }

    get(key: K): V | undefined {
        if (!this.cache.has(key)) {
            return undefined;
        }

        // Move to end (most recently used)
        const value = this.cache.get(key)!;
        this.cache.delete(key);
        this.cache.set(key, value);
        
        return value;
    }

    put(key: K, value: V): void {
        // If key exists, remove it first
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }

        // If at capacity, remove the least recently used (first item)
        if (this.cache.size >= this.capacity) {
            const firstKey = this.cache.keys().next().value;
            this.cache.delete(firstKey);
            console.log(`Evicted: ${firstKey}`);
        }

        // Add new item (most recently used)
        this.cache.set(key, value);
    }

    size(): number {
        return this.cache.size;
    }

    clear(): void {
        this.cache.clear();
    }

    has(key: K): boolean {
        return this.cache.has(key);
    }

    display(): void {
        console.log('\nCache contents (Most Recent -> Least Recent):');
        const entries = Array.from(this.cache.entries()).reverse();
        entries.forEach(([key, value], index) => {
            console.log(`${index + 1}. Key: ${key}, Value: ${value}`);
        });
    }
}

// Example 2: LRU Cache with Node-based implementation (Double Linked List)
class Node<K, V> {
    key: K;
    value: V;
    prev: Node<K, V> | null = null;
    next: Node<K, V> | null = null;

    constructor(key: K, value: V) {
        this.key = key;
        this.value = value;
    }
}

class LRUCacheWithLinkedList<K, V> {
    private capacity: number;
    private cache: Map<K, Node<K, V>>;
    private head: Node<K, V> | null = null; // Most recently used
    private tail: Node<K, V> | null = null; // Least recently used

    constructor(capacity: number) {
        this.capacity = capacity;
        this.cache = new Map<K, Node<K, V>>();
    }

    private removeNode(node: Node<K, V>): void {
        if (node.prev) {
            node.prev.next = node.next;
        } else {
            this.head = node.next;
        }

        if (node.next) {
            node.next.prev = node.prev;
        } else {
            this.tail = node.prev;
        }
    }

    private addToHead(node: Node<K, V>): void {
        node.next = this.head;
        node.prev = null;

        if (this.head) {
            this.head.prev = node;
        }
        this.head = node;

        if (!this.tail) {
            this.tail = node;
        }
    }

    get(key: K): V | undefined {
        const node = this.cache.get(key);
        if (!node) {
            return undefined;
        }

        // Move to head (most recently used)
        this.removeNode(node);
        this.addToHead(node);

        return node.value;
    }

    put(key: K, value: V): void {
        let node = this.cache.get(key);

        if (node) {
            // Update existing node
            node.value = value;
            this.removeNode(node);
            this.addToHead(node);
        } else {
            // Create new node
            node = new Node(key, value);

            if (this.cache.size >= this.capacity) {
                // Remove least recently used (tail)
                if (this.tail) {
                    console.log(`Evicting: ${this.tail.key}`);
                    this.cache.delete(this.tail.key);
                    this.removeNode(this.tail);
                }
            }

            this.cache.set(key, node);
            this.addToHead(node);
        }
    }

    size(): number {
        return this.cache.size;
    }

    display(): void {
        console.log('\nCache contents (Most Recent -> Least Recent):');
        let current = this.head;
        let index = 1;
        while (current) {
            console.log(`${index}. Key: ${current.key}, Value: ${current.value}`);
            current = current.next;
            index++;
        }
    }
}

// Usage Examples
console.log('=== Simple LRU Cache ===');
const cache = new LRUCache<string, number>(3);

cache.put('A', 1);
cache.put('B', 2);
cache.put('C', 3);
cache.display();

console.log('\nGet A:', cache.get('A')); // A becomes most recent
cache.display();

cache.put('D', 4); // B gets evicted (least recently used)
cache.display();

console.log('\nGet C:', cache.get('C')); // C becomes most recent
cache.display();

cache.put('E', 5); // D gets evicted
cache.display();

console.log('\n=== LRU Cache with Linked List ===');
const cache2 = new LRUCacheWithLinkedList<number, string>(3);

cache2.put(1, 'One');
cache2.put(2, 'Two');
cache2.put(3, 'Three');
cache2.display();

console.log('\nGet 1:', cache2.get(1)); // 1 becomes most recent
cache2.display();

cache2.put(4, 'Four'); // 2 gets evicted
cache2.display();

cache2.put(2, 'Two'); // Add 2 again, 3 gets evicted
cache2.display();

export { LRUCache, LRUCacheWithLinkedList };
