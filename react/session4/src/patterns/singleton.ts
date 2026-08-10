/* What would happen if you removed the private constructor?
If the constructor were public, developers could write `new Logger()` anywhere in the app. 
This would create multiple separate logger instances, meaning logs would be scattered across different 
arrays rather than centralized. We would detect this breakage if `loggerA === loggerB` returned false, 
or if a centralized dashboard failed to display logs from certain parts of the app.
*/

export class Logger {
  private static instance: Logger | null = null;
  private logs: string[] = [];

  // Private constructor prevents 'new Logger()' from outside
  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public log(message: string): void {
    const entry = `[${new Date().toISOString()}] ${message}`;
    this.logs.push(entry);
    console.log(entry);
  }

  public getLogs(): string[] {
    return [...this.logs];
  }

  // Added for testing (Task 1.3 fix)
  public static resetInstance(): void {
    Logger.instance = null;
  }
}

console.log('--- Task 1.1: Logger Test ---');
const a = Logger.getInstance();
const b = Logger.getInstance();
a.log('system started');
b.log('request received');
console.log('Same object?', a === b);             // true
console.log('Total logs:', a.getLogs().length);   // 2

/* If ConfigManager.get() returns an empty string for missing keys instead of throwing, what kind of failure is that?
That is a "Silent Failure". If the app expects an API URL but gets an empty string, it might make a 
broken network request (`http://localhost/`) that fails deep in the networking layer, causing a hard-to-diagnose bug. 
Throwing an error immediately (Failing Fast) is much safer because it points exactly to the missing config key.
*/

export class ConfigManager {
  private static instance: ConfigManager | null = null;
  private config: Record<string, string> = {};

  private constructor() {
    this.config['env'] = 'development';
    this.config['port'] = '3000';
    this.config['apiUrl'] = 'http://localhost:3000';
  }

  public static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  public set(key: string, value: string): void {
    this.config[key] = value;
  }

  public get(key: string): string {
    if (!(key in this.config)) {
      throw new Error(`ConfigManager: missing key '${key}'`);
    }
    return this.config[key];
  }
}

console.log('\n--- Task 1.2: Config Test ---');
const config = ConfigManager.getInstance();
config.set('apiUrl', 'http://localhost:3001');

const sameConfig = ConfigManager.getInstance();
console.log('ApiUrl:', sameConfig.get('apiUrl')); // 'http://localhost:3001'
console.log('Same config object?', config === sameConfig);     // true

/*Why did the second test get a wrong result? What does this tell you about Singleton and test isolation?
The second test expected exactly 1 log, but it got more because the `Logger` instance persisted from `testLoggerStartsEmpty()` 
and the tests from Task 1.1. Singletons inherently break test isolation because they act like global state. 
To fix this in a real test suite, we need to add a cleanup method (like `Logger.resetInstance()` that sets instance to null) 
and call it in the `beforeEach` or `afterEach` hooks of our testing framework.
*/

console.log('\n--- Task 1.3: Testing Problem ---');
function testLoggerStartsEmpty() {
  const logger = Logger.getInstance();
  logger.log('left over from a previous operation');
  const fresh = Logger.getInstance();
  console.log('Logs should be empty (but they are not):', fresh.getLogs().length);
}

function testLoggerCountsCorrectly() {
  const logger = Logger.getInstance();
  logger.log('entry one');
  console.log('Expected 1 log, got:', logger.getLogs().length);
}

testLoggerStartsEmpty();
testLoggerCountsCorrectly();