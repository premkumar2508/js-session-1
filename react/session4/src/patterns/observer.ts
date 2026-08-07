
/* Why is `notify` marked `protected` instead of `public`?
If `notify` were `public`, any external code could trigger notifications on behalf of the Subject. 
For example, a random caller could do `store.notify({ fake: 'data' })`, which would spam all observers 
with false events, bypassing the actual `placeOrder` logic. `protected` ensures only the Subject (or its subclasses) 
can emit events regarding its own state changes.
*/

export interface Observer {
  update(data: unknown): void;
}

export class Subject {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: Observer): void {
    this.observers = this.observers.filter(o => o !== observer);
  }

  protected notify(data: unknown): void {
    this.observers.forEach(o => o.update(data));
  }
}

/*How many lines of OrderStore did you have to change to add AuditLog as a subscriber?
Zero lines inside `OrderStore` were changed! I only had to instantiate `AuditLog` and call `store.subscribe(audit)` from the outside. 
This tells us that the Observer pattern is incredibly open to extension but closed to modification (OCP). We can add infinite new requirements without touching the core business logic.
*/

type Order = { id: string; customerEmail: string; total: number };

class OrderStore extends Subject {
  private orders: Order[] = [];

  placeOrder(order: Order): void {
    this.orders.push(order);
    this.notify({ type: 'PLACE', order });
  }

  cancelOrder(id: string): void {
    const orderIndex = this.orders.findIndex(o => o.id === id);
    if (orderIndex !== -1) {
      const order = this.orders.splice(orderIndex, 1)[0];
      this.notify({ type: 'CANCEL', cancelled: true, order });
    }
  }

  getOrders(): Order[] {
    return [...this.orders];
  }
}

class ShipmentQueue implements Observer {
  update(data: any): void {
    if (data.type === 'PLACE') console.log(`[ShipmentQueue] scheduling delivery for ${data.order.id}`);
  }
}

class EmailService implements Observer {
  update(data: any): void {
    if (data.type === 'PLACE') console.log(`[EmailService] sending confirmation to ${data.order.customerEmail}`);
  }
}

class AuditLog implements Observer {
  update(data: any): void {
    if (data.type === 'PLACE') console.log(`[AuditLog] recorded order ${data.order.id} at ${new Date().toISOString()}`);
  }
}

console.log('--- Task 1.2: OrderStore Observers ---');
const store = new OrderStore();
const shipment = new ShipmentQueue();
const email = new EmailService();
const audit = new AuditLog();

store.subscribe(shipment);
store.subscribe(email);
store.subscribe(audit);

store.placeOrder({ id: 'ORD-001', customerEmail: 'alice@example.com', total: 1500 });
store.placeOrder({ id: 'ORD-002', customerEmail: 'bob@example.com', total: 800 });

/* In a real system, when would you want to unsubscribe an observer at runtime? 
1. UI Components: When a React component (like a live chat widget) unmounts, it must unsubscribe from the WebSocket message subject to prevent memory leaks.
2. Feature Toggles/Trials: If a user's premium trial expires, the system can unsubscribe their account from real-time premium data feeds without shutting down the whole app.
*/

console.log('\n--- Task 1.3: Unsubscribe AuditLog ---');
store.unsubscribe(audit);
store.placeOrder({ id: 'ORD-003', customerEmail: 'carol@example.com', total: 200 });

console.log('\n--- Re-subscribe AuditLog ---');
store.subscribe(audit);
store.placeOrder({ id: 'ORD-004', customerEmail: 'dave@example.com', total: 500 });


/* From reading `placeOrder` alone, can you tell that four different things happen? Is that a problem?
No, you can't tell—this is called "Implicit Invocation". It becomes a problem during debugging, because tracing the execution flow requires finding every hidden subscriber rather than just reading a top-to-bottom function. 
If the observer chain becomes very long (and synchronous), the cost is performance latency: `placeOrder` will freeze until all 40 observers finish processing.
*/

class AnalyticsService implements Observer {
  update(data: any): void {
    if (data.type === 'PLACE') console.log(`[AnalyticsService] tracking purchase event for order ${data.order.id}, value: ${data.order.total}`);
  }
}

const analytics = new AnalyticsService();
store.subscribe(analytics);

console.log('\n--- Task 1.4: Add Analytics Observer ---');
store.placeOrder({ id: 'ORD-005', customerEmail: 'eve@example.com', total: 1200 });