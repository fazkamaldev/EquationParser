export const ast = {
  num(value) {
    return { type: 'num', value };
  },
  binary(op, left, right) {
    return { type: 'binary', op, left, right };
  },
};

export function evalAst(node) {
  switch (node.type) {
    case 'num':
      return node.value;
    case 'binary': {
      const left = evalAst(node.left);
      const right = evalAst(node.right);
      switch (node.op) {
        case '+':
          return left + right;
        case '-':
          return left - right;
        case '*':
          return left * right;
        case '/':
          return left / right;
        case '^':
          return Math.pow(left, right);
        case '=':
          return left === right;
        case '!=':
          return left !== right;
        default:
          throw new Error(`Unknown operator: ${node.op}`);
      }
    }
    default:
      throw new Error(`Unknown node type: ${node.type}`);
  }
}
