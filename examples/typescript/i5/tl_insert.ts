const byTopic = new Map<string, string[]>();

byTopic.getOrInsert("types", []).push("generics");
byTopic.getOrInsert("types", []).push("unions");

console.log(byTopic);
export {};
