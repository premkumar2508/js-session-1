/* Why must sort() return a new array? What bug would appear if you sorted in place?
If sorted in place, you mutate the original global state. If a user clicks "Sort by Price", it permanently scrambles the original array for everyone else using it. 
Example Bug: 
const state = [3, 1, 2];
const sorted = state.sort(); // Mutates state!
console.log(state); // Now [1, 2, 3] everywhere, original order is lost forever.
*/

type Product = { name: string; price: number; rating: number; salesCount: number };

interface SortStrategy {
  sort(products: Product[]): Product[];
}

class SortByName implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
  }
}

class SortByPrice implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => a.price - b.price);
  }
}

class SortByRating implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => b.rating - a.rating);
  }
}

class SortByPopularity implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => b.salesCount - a.salesCount);
  }
}

class ProductCatalogue {
  private strategy: SortStrategy;
  constructor(strategy: SortStrategy) { this.strategy = strategy; }
  setStrategy(strategy: SortStrategy): void { this.strategy = strategy; }
  sort(products: Product[]): Product[] { return this.strategy.sort(products); }
}

const products: Product[] = [
  { name: 'Keyboard', price: 2499, rating: 4.3, salesCount: 1200 },
  { name: 'Monitor',  price: 18999, rating: 4.7, salesCount: 340 },
  { name: 'Headset',  price: 3499, rating: 4.1, salesCount: 870 },
  { name: 'Webcam',   price: 1999, rating: 3.9, salesCount: 2100 },
  { name: 'Mouse',    price: 899, rating: 4.5, salesCount: 3400 },
];

/*The `sort()` call on `catalogue` looks identical in all cases. What does this tell you?
It highlights Polymorphism. The Context (`ProductCatalogue`) relies entirely on the interface contract, remaining ignorant of the underlying algorithms. Compared to an if/else version, this prevents `ProductCatalogue` from turning into a bloated, 500-line "God Class" full of different sorting algorithms.
*/

console.log('--- Task 2.2: Strategy Output ---');
const catalogue = new ProductCatalogue(new SortByName());
console.log('By name:',       catalogue.sort(products).map(p => p.name));
catalogue.setStrategy(new SortByPrice());
console.log('By price:',      catalogue.sort(products).map(p => p.name));
catalogue.setStrategy(new SortByRating());
console.log('By rating:',     catalogue.sort(products).map(p => p.name));
catalogue.setStrategy(new SortByPopularity());
console.log('By popularity:', catalogue.sort(products).map(p => p.name));


/* How many existing lines of code changed to add this strategy?
Zero existing lines were modified. I simply created a new class and passed it in. If I had used an if/else block inside `catalogue.sort()`, I would have had to crack open the core business logic, risking breaking existing sort methods just to add a new one.
*/

class SortByPriceDesc implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => b.price - a.price);
  }
}

console.log('\n--- Task 2.3: New Strategy Output ---');
catalogue.setStrategy(new SortByPriceDesc());
console.log('By price desc:', catalogue.sort(products).map(p => p.name));



/*When would you prefer class-based strategy over function-based?
You prefer class-based strategies when the strategy requires internal State or external Dependencies. For example, if your sort strategy needed a `direction` state (`new SortByField('price', 'desc')`) or needed to inject a `Logger` via dependency injection, a class is required. Functions are only sufficient for pure, stateless algorithms.
*/

type SortFn = (products: Product[]) => Product[];
const sortByName:  SortFn = p => [...p].sort((a, b) => a.name.localeCompare(b.name));
const sortByPrice: SortFn = p => [...p].sort((a, b) => a.price - b.price);

function applySort(products: Product[], fn: SortFn): Product[] {
  return fn(products);
}

console.log('\n--- Task 2.4: Function-based strategies ---');
console.log('By name:', applySort(products, sortByName).map(p => p.name));
console.log('By price:', applySort(products, sortByPrice).map(p => p.name));