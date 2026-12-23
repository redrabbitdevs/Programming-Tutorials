type Reply = {
  author: string;
  replies: Reply[];
};

function countReplies(reply: Reply): number {
  let total = 1;
  for (const child of reply.replies) {
    total += countReplies(child);
  }
  return total;
}

const thread: Reply = {
  author: "ana",
  replies: [
    { author: "ben", replies: [{ author: "ana", replies: [] }] },
    { author: "cy", replies: [] },
  ],
};

console.log(countReplies(thread));
