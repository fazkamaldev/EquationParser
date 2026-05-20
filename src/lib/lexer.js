import moo from 'moo';

const lexer = moo.compile({
  WS: { match: /[ \t\n\r]+/, lineBreaks: true },
  number: {
    match: /(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)/,
    value: (s) => parseFloat(s),
  },
  neq: '!=',
  eq: '=',
  plus: '+',
  minus: '-',
  times: '*',
  divide: '/',
  pow: '^',
  lparen: '(',
  rparen: ')',
});

export default lexer;
