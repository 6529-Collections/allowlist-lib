import { CreateWalletPoolOperation } from './create-wallet-pool-operation';
import { WalletPool } from '../../state-types/wallet-pool';
import { anAllowlistState } from '../../../allowlist/state-types/allowlist-state.test.fixture';
import { defaultLogFactory } from '../../../logging/logging-emitter';
import { AllowlistState } from '../../state-types/allowlist-state';

describe('CreateWalletPoolOperation', () => {
  const op = new CreateWalletPoolOperation(defaultLogFactory);
  let state: AllowlistState;
  let params: WalletPool;

  beforeEach(() => {
    state = anAllowlistState();
    params = {
      id: 'wp-1',
      name: 'wp 1',
      description: 'wp 1 description',
      wallets: [
        '0xfd22004806a6846ea67ad883356be810f0428793',
        '0xc6400a5584db71e41b0e5dfbdc769b54b91256cd',
      ],
    };
  });

  for (const field of ['id', 'name', 'description']) {
    it(`throws if ${field} is missing`, () => {
      const input = { ...params };
      delete input[field];
      expect(() => op.validate(input)).toThrow(`Missing ${field}`);
    });

    it.each([
      ['not a string', 1],
      ['empty', ''],
    ])(`throws if ${field} is %s`, (_, value) => {
      expect(() => op.validate({ ...params, [field]: value })).toThrow(
        `Invalid ${field}`,
      );
    });
  }

  it('throws if wallets is missing', () => {
    expect(() =>
      op.validate({
        id: 'wp-1',
        name: 'wp 1',
        description: 'wp 1 description',
      }),
    ).toThrow('Missing wallets');
  });

  it('throws if wallets is not an array', () => {
    expect(() =>
      op.validate({
        id: 'wp-1',
        name: 'wp 1',
        description: 'wp 1 description',
        wallets: 1,
      }),
    ).toThrow('Invalid wallets');
  });

  it('throws if wallets is empty', () => {
    expect(() =>
      op.validate({
        id: 'wp-1',
        name: 'wp 1',
        description: 'wp 1 description',
        wallets: [],
      }),
    ).toThrow('Invalid wallets');
  });

  it('throws if wallets contains non-string values', () => {
    expect(() =>
      op.validate({
        id: 'wp-1',
        name: 'wp 1',
        description: 'wp 1 description',
        wallets: [1, 2],
      }),
    ).toThrow('Invalid wallets');
  });

  it('throws if wallets contains empty strings', () => {
    expect(() =>
      op.validate({
        id: 'wp-1',
        name: 'wp 1',
        description: 'wp 1 description',
        wallets: ['', ''],
      }),
    ).toThrow('Invalid wallets');
  });

  it('throws if wallets contains invalid addresses', () => {
    expect(() =>
      op.validate({
        id: 'wp-1',
        name: 'wp 1',
        description: 'wp 1 description',
        wallets: ['0x123', '0x456'],
      }),
    ).toThrow('Invalid wallets');
  });

  it('throws if wallets contains duplicate addresses', () => {
    expect(() =>
      op.validate({
        id: 'wp-1',
        name: 'wp 1',
        description: 'wp 1 description',
        wallets: [
          '0xfd22004806a6846ea67ad883356be810f0428793',
          '0xfd22004806a6846ea67ad883356be810f0428793',
        ],
      }),
    ).toThrow('Invalid wallets');
  });

  it('validates params', () => {
    expect(() =>
      op.validate({
        id: 'wp-1',
        name: 'wp 1',
        description: 'wp 1 description',
        wallets: [
          '0xfd22004806a6846ea67ad883356be810f0428793',
          '0xc6400a5584db71e41b0e5dfbdc769b54b91256cd',
        ],
      }),
    ).not.toThrow();
  });

  it('creates a new wallet pool', () => {
    op.execute({ params, state });
    expect(state.walletPools[params.id]).toEqual(params);
  });
});
