import { customAlphabet } from "nanoid";

const ALPHABET = "0123456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const nanoid4 = customAlphabet(ALPHABET, 4);

export function generateTicketId(): string {
  return `TKT-${nanoid4()}`;
}

const nanoid8 = customAlphabet(ALPHABET, 8);
export function generatePublicRef(): string {
  return nanoid8();
}
