type Link = { id: number; next: Link };

type DeepKeys<T, Depth extends 0[] = []> = Depth["length"] extends 3
  ? never
  : {
      [K in keyof T & string]: T[K] extends object
        ? K | `${K}.${DeepKeys<T[K], [...Depth, 0]>}`
        : K;
    }[keyof T & string];

type LinkPath = DeepKeys<Link>;

function read(link: Link, path: LinkPath): unknown {
  let value: unknown = link;
  for (const key of path.split(".")) {
    value = (value as Record<string, unknown>)[key];
  }
  return value;
}

const ring: Link = { id: 1, get next() { return other; } };
const other: Link = { id: 2, next: ring };
const paths: LinkPath[] = ["id", "next.id", "next.next.id"];
console.log(paths.map((path) => read(ring, path)).join(" "));

export function tooDeep(): unknown {
  // @ts-expect-error paths stop after three levels
  return read(ring, "next.next.next.id");
}
