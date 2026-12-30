export function dataUrlForBase(base: string): string {
  return `${base.replace(/\/+$/, '')}/data.json`;
}
