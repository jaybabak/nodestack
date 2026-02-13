interface NodeDefinition {
  name: string;
  kind: 'entity' | 'plugin' | 'integration';
  description?: string;
}

export function compile(nodes: NodeDefinition[]): void {
  // TODO: transform the UI-authored graph into Prisma/NestJS artifacts.
  // Leaving a stub to wire into the API once the DSL is defined.
  if (!nodes.length) {
    // eslint-disable-next-line no-console
    console.warn('No nodes supplied to compiler');
  }
}

if (require.main === module) {
  // Quick manual test hook while the real CLI is designed.
  compile([]);
}
