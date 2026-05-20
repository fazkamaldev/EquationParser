export type ParserOutput = {
  output: boolean | number | null;
  ast: unknown;
  error: { message: string } | null;
};