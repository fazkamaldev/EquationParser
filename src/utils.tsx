import type { ParserOutput } from './types';

export const titleCase = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1);

export const hasOutput = (output: ParserOutput | null) =>
  output !== null && output.output !== null;

export const hasError = (output: ParserOutput | null) =>
  output !== null && output.error !== null;
