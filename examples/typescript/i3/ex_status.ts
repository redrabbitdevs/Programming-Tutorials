const Status = {
  Draft: "draft",
  Sent: "sent",
  Paid: "paid",
} as const;

type Status = (typeof Status)[keyof typeof Status];

const next: Record<Status, Status | null> = {
  draft: Status.Sent,
  sent: Status.Paid,
  paid: null,
};

let step: Status | null = Status.Draft;
while (step !== null) {
  console.log(step);
  step = next[step];
}
