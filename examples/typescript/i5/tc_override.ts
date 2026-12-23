class Logger {
  log(message: string): void {
    console.log(message);
  }
}

class TimedLogger extends Logger {
  log(message: string): void {
    super.log(`[12:00] ${message}`);
  }
}

new TimedLogger().log("started");
export {};
