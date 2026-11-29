export const areAllAvailableSelected = (selected: string[], available: string[]): boolean =>
  available.every((collectionName) => selected.includes(collectionName));

export const selectAllAvailable = (selected: string[], available: string[]): string[] => {
  const result = [...selected];
  const existing = new Set(selected);
  available.forEach((collectionName) => {
    if (!existing.has(collectionName)) {
      result.push(collectionName);
      existing.add(collectionName);
    }
  });
  return result;
};
