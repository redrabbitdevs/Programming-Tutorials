const seats = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"] as const;
type Seat = (typeof seats)[number];

function isOrder(values: readonly string[]): values is readonly Seat[] {
  return (
    values.length === seats.length &&
    seats.every((seat) => values.includes(seat))
  );
}

console.log(isOrder([..."jihgfedcba"]), isOrder([..."aabcdefghi"]));
