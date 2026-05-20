// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
// Converted to ESM for Vite compatibility

import lexer from './lexer.js';
import { ast } from './ast.js';

function id(x) {
  return x[0];
}

const grammar = {
  Lexer: lexer,
  ParserRules: [
    {
      name: 'main$ebnf$1',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'main$ebnf$1',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'main$ebnf$2',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'main$ebnf$2',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'main',
      symbols: ['main$ebnf$1', 'CMP', 'main$ebnf$2'],
      postprocess: function (d) {
        return d[1];
      },
    },
    {
      name: 'CMP$ebnf$1',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'CMP$ebnf$1',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'CMP$ebnf$2',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'CMP$ebnf$2',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'CMP',
      symbols: ['AS', 'CMP$ebnf$1', { literal: '=' }, 'CMP$ebnf$2', 'AS'],
      postprocess: function (d) {
        return ast.binary('=', d[0], d[d.length - 1]);
      },
    },
    {
      name: 'CMP$ebnf$3',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'CMP$ebnf$3',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'CMP$ebnf$4',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'CMP$ebnf$4',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'CMP',
      symbols: ['AS', 'CMP$ebnf$3', { literal: '!=' }, 'CMP$ebnf$4', 'AS'],
      postprocess: function (d) {
        return ast.binary('!=', d[0], d[d.length - 1]);
      },
    },
    { name: 'CMP', symbols: ['AS'], postprocess: id },
    {
      name: 'P$ebnf$1',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'P$ebnf$1',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'P$ebnf$2',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'P$ebnf$2',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'P',
      symbols: [{ literal: '(' }, 'P$ebnf$1', 'CMP', 'P$ebnf$2', { literal: ')' }],
      postprocess: function (d) {
        return d[2];
      },
    },
    { name: 'P', symbols: ['N'], postprocess: id },
    {
      name: 'E$ebnf$1',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'E$ebnf$1',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'E$ebnf$2',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'E$ebnf$2',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'E',
      symbols: ['P', 'E$ebnf$1', { literal: '^' }, 'E$ebnf$2', 'E'],
      postprocess: function (d) {
        return ast.binary('^', d[0], d[d.length - 1]);
      },
    },
    { name: 'E', symbols: ['P'], postprocess: id },
    {
      name: 'MD$ebnf$1',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'MD$ebnf$1',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'MD$ebnf$2',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'MD$ebnf$2',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'MD',
      symbols: ['MD', 'MD$ebnf$1', { literal: '*' }, 'MD$ebnf$2', 'E'],
      postprocess: function (d) {
        return ast.binary('*', d[0], d[d.length - 1]);
      },
    },
    {
      name: 'MD$ebnf$3',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'MD$ebnf$3',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'MD$ebnf$4',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'MD$ebnf$4',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'MD',
      symbols: ['MD', 'MD$ebnf$3', { literal: '/' }, 'MD$ebnf$4', 'E'],
      postprocess: function (d) {
        return ast.binary('/', d[0], d[d.length - 1]);
      },
    },
    { name: 'MD', symbols: ['E'], postprocess: id },
    {
      name: 'AS$ebnf$1',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'AS$ebnf$1',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'AS$ebnf$2',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'AS$ebnf$2',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'AS',
      symbols: ['AS', 'AS$ebnf$1', { literal: '+' }, 'AS$ebnf$2', 'MD'],
      postprocess: function (d) {
        return ast.binary('+', d[0], d[d.length - 1]);
      },
    },
    {
      name: 'AS$ebnf$3',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'AS$ebnf$3',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'AS$ebnf$4',
      symbols: [lexer.has('WS') ? { type: 'WS' } : WS],
      postprocess: id,
    },
    {
      name: 'AS$ebnf$4',
      symbols: [],
      postprocess: function (d) {
        return null;
      },
    },
    {
      name: 'AS',
      symbols: ['AS', 'AS$ebnf$3', { literal: '-' }, 'AS$ebnf$4', 'MD'],
      postprocess: function (d) {
        return ast.binary('-', d[0], d[d.length - 1]);
      },
    },
    { name: 'AS', symbols: ['MD'], postprocess: id },
    {
      name: 'N',
      symbols: [lexer.has('number') ? { type: 'number' } : number],
      postprocess: function (d) {
        var t = d[0];
        return ast.num(t.value != null ? t.value : t);
      },
    },
  ],
  ParserStart: 'main',
};

export default grammar;
