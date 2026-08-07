// Copying base classes to make this file standalone
interface Observer { update(data: unknown): void; }
class Subject {
  private observers: Observer[] = [];
  subscribe(o: Observer): void { this.observers.push(o); }
  protected notify(data: unknown): void { this.observers.forEach(o => o.update(data)); }
}

/*
File reviewed: intern-dashboard 

1. Is there any object that directly calls methods on multiple other objects in response to a state change?
   → Possible Observer problem? Yes —  In React, if saving a form requires us to manually call `updateList()`, `showToast()`, and `closeModal()`, we are tightly coupling the form to the UI. The Context API uses the Observer pattern under the hood to solve this by letting components "subscribe" to state changes.

2. Is there any function or method with a growing if/else block that selects different behaviour?
   → Possible Strategy problem? Yes —  If we had a `exportReport(format)` function with massive if/else chains for 'pdf', 'csv', 'json', it violates the open-closed principle.

3. Rule of three check:
   - If Strategy: If we add an 'xml' export, the switch statement grows again, confirming it's a Strategy candidate.

4. If a pattern fits: describe the refactored structure.
   We would extract each export logic into its own class, and pass the selected strategy into a `ReportGenerator` context.
*/


/*Trace through the output line by line and explain why each observer reacted.
1. Engine fires Monitor (18999 -> 14999):
   - PriceHistory fires (logs the change).
   - DiscountAlert fires (14999 is ~21% lower than 18999, which is > 10%).
   - BudgetTracker does NOT fire (14999 is NOT < 2000).

2. Engine fires Keyboard (2499 -> 1999):
   - PriceHistory fires (logs the change).
   - DiscountAlert fires (1999 is ~20% lower than 2499, which is > 10%).
   - BudgetTracker fires (1999 crossed below the 2000 threshold).

3. Engine fires Mouse (899 -> 849):
   - PriceHistory fires (logs the change).
   - DiscountAlert does NOT fire (849 is only ~5.5% lower than 899, which is < 10%).
   - BudgetTracker fires (849 is < 2000).
*/

type PriceChangeEvent = { product: string; oldPrice: number; newPrice: number };

class PricingEngine extends Subject {
  updatePrice(product: string, oldPrice: number, newPrice: number): void {
    this.notify({ product, oldPrice, newPrice });
  }
}

class DiscountAlertObserver implements Observer {
  update(data: any): void {
    const { product, oldPrice, newPrice } = data as PriceChangeEvent;
    const pctDrop = ((oldPrice - newPrice) / oldPrice) * 100;
    if (pctDrop > 10) {
      console.log(`[Discount] ${product} dropped by ${pctDrop.toFixed(1)}% — alert sent`);
    }
  }
}

class PriceHistoryObserver implements Observer {
  update(data: any): void {
    const { product, oldPrice, newPrice } = data as PriceChangeEvent;
    console.log(`[History] ${product}: ${oldPrice} -> ${newPrice}`);
  }
}

class BudgetTrackerObserver implements Observer {
  update(data: any): void {
    const { product, newPrice } = data as PriceChangeEvent;
    if (newPrice < 2000) {
      console.log(`[Budget] ${product} is now under budget at ${newPrice}`);
    }
  }
}

console.log('--- Task 3.1: Combined Observer & Strategy ---');
const engine = new PricingEngine();
engine.subscribe(new DiscountAlertObserver());
engine.subscribe(new PriceHistoryObserver());
engine.subscribe(new BudgetTrackerObserver());

engine.updatePrice('Monitor', 18999, 14999);
engine.updatePrice('Keyboard', 2499, 1999);
engine.updatePrice('Mouse', 899, 849);