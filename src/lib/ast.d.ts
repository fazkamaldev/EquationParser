export interface AstNode {
  type: string;
  value?: number;
  op?: string;
  left?: AstNode;
  right?: AstNode;
}

export const ast: {
  num(value: number): AstNode;
  binary(op: string, left: AstNode, right: AstNode): AstNode;
};

export function evalAst(node: AstNode): number | boolean;
