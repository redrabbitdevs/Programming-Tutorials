type Job = { result: string | null };

function clear(job: Job): void {
  job.result = null;
}

const job: Job = { result: "done" };

if (job.result !== null) {
  clear(job);
  try {
    console.log(job.result.length);
  } catch (error) {
    console.log((error as Error).name);
  }
}
