// Info: 1) Union type
export type TextOrNumber = string | number;
console.log("1) Union type:", "Salom" as TextOrNumber, 42 as TextOrNumber);

// Info: 2) Function that returns "Matn" for string and "Raqam" for number
export function detectType(value: TextOrNumber): "Matn" | "Raqam" {
  return typeof value === "string" ? "Matn" : "Raqam";
}
console.log("2) detectType:", detectType("Salom"), detectType(42));

// Info: 3) Object type via type
export type Person = {
  id: number;
  name: string;
  age: number;
};
const person: Person = { id: 1, name: "Ali", age: 20 };
console.log("3) Person:", person);

// Info: 4) Object type via interface with an optional property
export interface UserProfile {
  id: number;
  name: string;
  age?: number;
}
const user: UserProfile = { id: 2, name: "Vali" };
console.log("4) UserProfile:", user);

// Info: 5) Tuple example
export const tupleExample: [string, number, boolean] = ["A", 1, true];
console.log("5) Tuple:", tupleExample);

// Info: 6) Number array type
export type NumberArray = number[];
export const numbers: NumberArray = [1, 2, 3];
console.log("6) NumberArray:", numbers);

// Info: 7) Enum-like example (erasable syntax safe)
export const Status = {
  Pending: "Pending",
  Active: "Active",
  Disabled: "Disabled",
} as const;
export type Status = (typeof Status)[keyof typeof Status];
const currentStatus: Status = Status.Active;
console.log("7) Status:", currentStatus);
