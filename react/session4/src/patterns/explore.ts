//EXPLORE 1git add src/patterns/
/*What happens if one observer throws an error? Does AuditLog still run? How would you fix this?
ANSWER: By default, if `EmailService` throws an error, the `forEach` loop in `Subject.notify()` crashes immediately. 
Any observer subscribed *after* the email service (like `AuditLog`) will NEVER run.
FIX: We fix this by wrapping the execution of each observer in a `try/catch` block inside the Subject's `notify` method, 
so one failing observer doesn't bring down the entire event chain.
*/

interface Observer { update(data: unknown): void; }
class SafeSubject {
  private observers: Observer[] = [];
  subscribe(observer: Observer): void { this.observers.push(observer); }
  
  protected notify(data: unknown): void {
    this.observers.forEach((o) => {
      try {
        o.update(data);
      } catch (err) {
        console.error(`[Subject] Observer failed, but continuing chain. Error:`, (err as Error).message);
      }
    });
  }
}

class BuggyEmailService implements Observer {
  update(data: any): void {
    if (data.total > 1000) throw new Error('Email server timed out!');
    console.log(`[EmailService] Sent to ${data.customerEmail}`);
  }
}

class ReliableAuditLog implements Observer {
  update(data: any): void { console.log(`[AuditLog] Logged order ${data.id}`); }
}

console.log('--- Explore 1: Safe Subject ---');
const safeStore = new SafeSubject();
safeStore.subscribe(new BuggyEmailService());
safeStore.subscribe(new ReliableAuditLog());

// This will cause the EmailService to throw, but the AuditLog WILL still run!
// @ts-ignore (ignoring missing fields for brevity)
safeStore.notify({ id: 'ORD-999', customerEmail: 'test@test.com', total: 5000 });