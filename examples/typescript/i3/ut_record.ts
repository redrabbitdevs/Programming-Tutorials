type Role = "admin" | "editor" | "reader";

const canDelete: Record<Role, boolean> = {
  admin: true,
  editor: false,
  reader: false,
};

type Staff = Exclude<Role, "reader">;
type Writer = Extract<Role, "editor" | "author">;

const staff: Staff[] = ["admin", "editor"];
const writer: Writer = "editor";

console.log(staff.filter((r) => canDelete[r]), writer);
