const symbols = Symbol as { metadata?: symbol };
symbols.metadata ??= Symbol("Symbol.metadata");
