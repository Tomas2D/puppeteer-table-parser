export const asObject =
  <T extends string>(getColumnName: (i: number) => T) =>
  (row: string[]): Record<T, string> => {
    return row.reduce(
      (acc, value, index) => {
        const key = getColumnName(index);
        acc[key] = value;
        return acc;
      },
      {} as Record<T, string>,
    );
  };

export const asCsv = (separator: string, newLine: string) => {
  const escapeCell = (value: string) => {
    const cell = String(value ?? '');
    if (
      /["\r\n]/.test(cell) ||
      (separator && cell.includes(separator)) ||
      (newLine && cell.includes(newLine))
    ) {
      return `"${cell.replace(/"/g, '""')}"`;
    }
    return cell;
  };

  return (row: string[]) => row.map(escapeCell).join(separator);
};

export const asArray = () => (row: string[]) => {
  return row;
};
