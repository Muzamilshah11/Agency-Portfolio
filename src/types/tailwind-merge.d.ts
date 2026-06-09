declare module "tailwind-merge" {
  export function twMerge(...inputs: (string | undefined | null | false | Record<string, boolean>)[]): string;
}
