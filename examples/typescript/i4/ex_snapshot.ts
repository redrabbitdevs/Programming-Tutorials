type Job = { result: string | null };

function finish(job: Job, after: () => void): number {
  const { result } = job;
  if (result === null) return 0;
  after();
  return result.length;
}

const job: Job = { result: "done" };
console.log(finish(job, () => (job.result = null)), job.result);
