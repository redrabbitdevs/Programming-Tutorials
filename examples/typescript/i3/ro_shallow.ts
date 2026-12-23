type Team = { readonly name: string; readonly members: string[] };

const team: Team = { name: "Core", members: ["Ada"] };
team.members.push("Lin");
team.name = "Web";

console.log(team);
