import nearley from 'nearley';
import grammar from './grammar.js';
import { evalAst } from './ast.js';

import type { ParserOutput } from '../types';

export const parse = (equation: string): ParserOutput => {
  try {
    const parser = new nearley.Parser(nearley.Grammar.fromCompiled(grammar));
    parser.feed(equation.trim());
    const ast = parser.results[0];
    if (ast == null) {
      return {
        output: null,
        ast: null,
        error: { message: 'Could not parse equation' },
      };
    }

    return {
      output: evalAst(ast),
      ast,
      error: null,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Parse error';
    return {
      output: null,
      ast: null,
      error: { message },
    };
  }
};
