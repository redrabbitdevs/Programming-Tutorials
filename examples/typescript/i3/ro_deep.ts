type Team = {
  readonly name: string;
  readonly members: readonly string[];
};

const team: Team = { name: "Core", members: ["Ada"] };
const bigger: Team = { ...team, members: [...team.members, "Lin"] };

console.log(team.members, bigger.members);
