type Tag = `v${number}.${number}`;

function isTag(text: string): text is Tag {
  return /^v\d+\.\d+$/.test(text);
}

console.log(isTag("v1.2"));
console.log(isTag("1.2"));
