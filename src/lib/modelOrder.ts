export function moveModel(values: string[], source: string, target: string, after = false): string[] {
  if (source === target || !values.includes(source) || !values.includes(target)) return values
  const result = values.filter(value => value !== source)
  result.splice(result.indexOf(target) + Number(after), 0, source)
  return result
}
