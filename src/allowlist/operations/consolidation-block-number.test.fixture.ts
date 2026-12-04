/**
 * Shared specs for the consolidate-wallets operations, which validate
 * consolidationBlockNumber the same way. Both callbacks are read at test time,
 * so they see the params created in the caller's beforeEach.
 */
export function itValidatesConsolidationBlockNumber({
  params,
  execute,
}: {
  params: () => { consolidationBlockNumber?: unknown };
  execute: () => unknown;
}): void {
  it('should throw if consolidationBlockNumber is missing', () => {
    delete params().consolidationBlockNumber;
    expect(execute).toThrow('Missing consolidationBlockNumber');
  });

  it.each([
    ['not a number', '1'],
    ['negative', -1],
    ['not an integer', 1.1],
  ])('should throw if consolidationBlockNumber is %s', (_, value) => {
    params().consolidationBlockNumber = value;
    expect(execute).toThrow('Invalid consolidationBlockNumber');
  });
}
