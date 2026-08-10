/*
Pattern Recognition Audit 

File reviewed: src/hooks/useInternRepository.ts 

1. Is there any object that is created more than once but should be shared?
   → Possible Singleton? Yes — Reason: The React `InternContext` itself acts as a Singleton. It creates one shared state buffer (the interns array) that the whole application reads from, rather than every component fetching its own independent list of interns.

2. Is there any conditional block (if/else or switch) that creates different objects based on a type or string value?
   → Possible Factory? No — Reason: We only have one type of Intern right now. However, if we added "Contractor", "Junior", and "Senior" roles that calculated salaries differently, `createIntern(form)` would immediately need to become an InternFactory.

3. If a pattern applies: what would the refactored structure look like in one sentence?
   If we had multiple roles, `createIntern(roleType)` would become a Factory function returning a concrete class (e.g., `new JuniorIntern(form)`) that implements a shared `Employee` interface.

4. If no pattern applies: what is missing that would make the pattern unnecessary complexity here?
   Since all interns share the exact same fields and behaviors right now, creating an interface and a factory class for a single type is over-engineering. A plain JavaScript object is perfectly sufficient.
*/

/*Without Singleton, what would you need to do to achieve the same result?
Without a Singleton, I would have to manually pass a logger instance into every single factory function and 
generator class as an argument (e.g., `createReportGenerator('csv', logger)`). This is called "Prop Drilling" 
and it clutters up function signatures across the entire app just to support logging.
*/

// 1. Copying Logger Singleton (so file runs standalone seamlessly)
class Logger {
  private static instance: Logger | null = null;
  private logs: string[] = [];
  private constructor() {}
  public static getInstance(): Logger {
    if (!Logger.instance) Logger.instance = new Logger();
    return Logger.instance;
  }
  public log(message: string): void {
    this.logs.push(`[${new Date().toISOString()}] ${message}`);
  }
  public getLogs(): string[] { return [...this.logs]; }
}

// 2. Modifying generators to use the Singleton Logger
interface ReportGenerator {
  generate(data: Record<string, unknown>[]): string;
}

class CSVReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    Logger.getInstance().log(`CSVReportGenerator: generated report with ${data.length} rows`);
    return `csv_output`;
  }
}

class JSONReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    Logger.getInstance().log(`JSONReportGenerator: generated report with ${data.length} rows`);
    return `json_output`;
  }
}

class HTMLReportGenerator implements ReportGenerator {
  generate(data: Record<string, unknown>[]): string {
    Logger.getInstance().log(`HTMLReportGenerator: generated report with ${data.length} rows`);
    return `html_output`;
  }
}

function createReportGenerator(format: string): ReportGenerator {
  switch (format.toLowerCase()) {
    case 'csv': return new CSVReportGenerator();
    case 'json': return new JSONReportGenerator();
    case 'html': return new HTMLReportGenerator();
    default: throw new Error(`Unknown format`);
  }
}

// 3. Execution and Testing
const mockData = [{ name: 'Alice' }];

const csvGen = createReportGenerator('csv');
const jsonGen = createReportGenerator('json');
const htmlGen = createReportGenerator('html');

csvGen.generate(mockData);
jsonGen.generate(mockData);
htmlGen.generate(mockData);

console.log('--- Task 3.1: Combined Patterns ---');
console.log('Centralized Logs retrieved from Singleton:');
console.log(Logger.getInstance().getLogs());