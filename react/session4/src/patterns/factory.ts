/*what is the benefit of the caller only importing ReportGenerator and the factory? 
The benefit is Decoupling (Separation of Concerns). The caller doesn't need to know *how* the HTML or CSV is generated, 
nor do they need to import 5 different classes. If the factory didn't exist, the caller would need a massive 
`if/else` block full of `new CSVReportGenerator()`, `new JSONReportGenerator()`, etc., tightly coupling the UI to the data layer.
*/

interface ReportGenerator {
  generate(data: Record<string, unknown>[]): string;
}

class CSVReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    if (data.length === 0) return '';
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(row => Object.values(row).join(',')).join('\n');
    return `${headers}\n${rows}`;
  }
}

class JSONReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    return JSON.stringify(data, null, 2);
  }
}

class HTMLReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    if (data.length === 0) return '<table></table>';
    const rows = data.map(row => `<tr>${Object.values(row).map(v => `<td>${v}</td>`).join('')}</tr>`).join('');
    return `<table>${rows}</table>`;
  }
}

function createReportGenerator(format: string): ReportGenerator {
  switch (format.toLowerCase()) {
    case 'csv': return new CSVReportGenerator();
    case 'json': return new JSONReportGenerator();
    case 'html': return new HTMLReportGenerator();
    default: 
      throw new Error(`createReportGenerator: unknown format '${format}', expected one of: csv, json, html`);
  }
}

console.log('--- Task 2.1: Report Factory ---');
const data = [
  { name: 'Alice', score: 91, department: 'Backend' },
  { name: 'Bob',   score: 84, department: 'Frontend' },
];

const csv = createReportGenerator('csv');
const json = createReportGenerator('json');
const html = createReportGenerator('html');

console.log(csv.generate(data));
console.log(json.generate(data));
console.log(html.generate(data));

/*
What does the identical send() call tell you about the interface?
It proves the power of Polymorphism. The interface guarantees that every notifier acts exactly the same from the 
caller's perspective. If there were no interface, the caller might have to do: `email.sendEmail()`, `sms.sendText()`, 
meaning we couldn't loop through them cleanly.

How many lines of existing code did you have to change to support Slack?
I had to change exactly 2 lines of existing code (1 to add 'slack' to the array loop, 1 to add the case to the switch statement). 
This shows the Factory pattern follows the Open-Closed Principle beautifully: it is highly open to extension, but requires minimal modification to existing logic.
*/

interface Notifier {
  send(recipient: string, message: string): void;
}

class EmailNotifier implements Notifier {
  send(recipient: string, message: string): void { console.log(`[Email] To: ${recipient} — ${message}`); }
}
class SMSNotifier implements Notifier {
  send(recipient: string, message: string): void { console.log(`[SMS] To: ${recipient} — ${message}`); }
}
class PushNotifier implements Notifier {
  send(recipient: string, message: string): void { console.log(`[Push] To: ${recipient} — ${message}`); }
}
// Task 2.3 - Extending with Slack
class SlackNotifier implements Notifier {
  send(recipient: string, message: string): void { console.log(`[Slack] To: ${recipient} — ${message}`); }
}

function createNotifier(channel: string): Notifier {
  switch (channel.toLowerCase()) {
    case 'email': return new EmailNotifier();
    case 'sms': return new SMSNotifier();
    case 'push': return new PushNotifier();
    case 'slack': return new SlackNotifier(); // Task 2.3 addition
    default: 
      throw new Error(`createNotifier: unknown channel '${channel}'`);
  }
}

console.log('\n--- Task 2.2 & 2.3: Notification Factory ---');
const channels = ['email', 'sms', 'push', 'slack']; // Added 'slack'
for (const channel of channels) {
  const notifier = createNotifier(channel);
  notifier.send('user@example.com', 'Your order has been confirmed.');
}