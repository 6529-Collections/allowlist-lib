interface ItemOperation {
  validate(params: unknown): boolean;
}

type InvalidInput = [
  reason: string,
  params: Record<string, unknown>,
  message: string,
];

export function itValidatesItemCount(op: ItemOperation): void {
  it.each<InvalidInput>([
    ['itemId is missing', { count: 2 }, 'Missing itemId'],
    ['itemId is not a string', { itemId: 1, count: 2 }, 'Invalid itemId'],
    ['count is missing', { itemId: 'item-1' }, 'Missing count'],
    [
      'count is not a number',
      { itemId: 'item-1', count: '2' },
      'Invalid count',
    ],
    ['count is negative', { itemId: 'item-1', count: -1 }, 'Invalid count'],
  ])('throws error if %s', (_, params, message) => {
    expect(() => op.validate(params)).toThrow(message);
  });
}

export function itValidatesItemTokenIds(op: ItemOperation): void {
  it.each<InvalidInput>([
    ['itemId is missing', { tokenIds: '1,2,3' }, 'Missing itemId'],
    [
      'itemId is not a string',
      { itemId: 1, tokenIds: '1,2,3' },
      'Invalid itemId',
    ],
    ['itemId is empty', { itemId: '', tokenIds: '1,2,3' }, 'Invalid itemId'],
    ['tokenIds is missing', { itemId: 'item-1' }, 'Missing tokenIds'],
    [
      'tokenIds is not a string',
      { itemId: 'item-1', tokenIds: 1 },
      'Invalid tokenIds',
    ],
    [
      'tokenIds is empty',
      { itemId: 'item-1', tokenIds: '' },
      'Invalid tokenIds',
    ],
    [
      'itemIds is not valid',
      { itemId: 'item-1', tokenIds: '1,2,3,x' },
      'Invalid tokenIds',
    ],
  ])('throws error if %s', (_, params, message) => {
    expect(() => op.validate(params)).toThrow(message);
  });
}

export function itValidatesItemId(op: ItemOperation): void {
  it.each<InvalidInput>([
    ['itemId is missing', {}, 'Missing itemId'],
    ['itemId is not a string', { itemId: 1 }, 'Invalid itemId'],
    ['itemId is empty', { itemId: '' }, 'Invalid itemId'],
  ])('throws error if %s', (_, params, message) => {
    expect(() => op.validate(params)).toThrow(message);
  });
}
