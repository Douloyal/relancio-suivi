export async function readAllRows<T>(
  read: (from: number) => PromiseLike<{ data: T[] | null; error: unknown }>,
): Promise<T[]> {
  const all: T[] = [];
  let from = 0;
  for (;;) {
    const result = await read(from);
    if (result.error) throw new Error("Impossible de charger les données.");
    const batch = result.data ?? [];
    all.push(...batch);
    if (batch.length === 0) return all;
    from += batch.length;
  }
}
