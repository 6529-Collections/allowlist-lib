import { AlchemyClient } from '../services/alchemy-client';
import { AllowlistCreator } from './allowlist-creator';
import { AllowlistCreatorConfig } from './allowlist-creator.config';
import { AllowlistOperationCode } from './allowlist-operation-code';
import { OfacApi } from '../services/screening/listproviders/ofac/ofac.api';
import { Http } from '../services/http';

const getBaseConfig = (): AllowlistCreatorConfig => ({
  etherscanApiKey: 'test-etherscan-key',
  alchemy: {} as AlchemyClient,
  seizeApiPath: 'https://example.com',
  storage: {
    transfersStorage: {} as any,
    tokenPoolStorage: {
      getTokenPoolTokens: jest.fn().mockResolvedValue([
        {
          id: '1',
          contract: '0x123',
          owner: '0xowner',
        },
      ]),
    },
  },
});

describe('AllowlistCreator configuration', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  const operations = [
    {
      code: AllowlistOperationCode.CREATE_ALLOWLIST,
      params: {
        id: 'allowlist-1',
        name: 'Allowlist 1',
        description: 'Allowlist 1 description',
      },
    },
    {
      code: AllowlistOperationCode.CREATE_TOKEN_POOL,
      params: {
        id: 'token-pool-1',
        name: 'Token Pool 1',
        description: 'Token Pool 1 description',
        tokenIds: null,
        contract: '0x123',
        blockNo: 123,
        consolidateBlockNo: null,
      },
    },
  ];

  it('skips the OFAC request when the check is explicitly disabled', async () => {
    const getSanctionedWallets = jest
      .spyOn(OfacApi.prototype, 'getSanctionedWallets')
      .mockRejectedValue(new Error('OFAC should not be requested'));
    const creator = AllowlistCreator.getInstance({
      ...getBaseConfig(),
      ofacCheckEnabled: false,
    });

    const state = await creator.execute(operations);

    expect(getSanctionedWallets).not.toHaveBeenCalled();
    expect(state.tokenPools['token-pool-1'].tokens).toHaveLength(1);
  });

  it('defaults the OFAC check to enabled', async () => {
    const getSanctionedWallets = jest
      .spyOn(OfacApi.prototype, 'getSanctionedWallets')
      .mockResolvedValue([]);
    const creator = AllowlistCreator.getInstance(getBaseConfig());

    await creator.execute(operations);

    expect(getSanctionedWallets).toHaveBeenCalledTimes(1);
  });

  it('replays a saved TOKEN_POOL_CONSOLIDATE_WALLETS operation without HTTP requests', async () => {
    const getResponse = jest.spyOn(Http.prototype, 'getResponse');
    const creator = AllowlistCreator.getInstance({
      ...getBaseConfig(),
      ofacCheckEnabled: false,
    });

    const state = await creator.execute([
      ...operations,
      {
        code: AllowlistOperationCode.TOKEN_POOL_CONSOLIDATE_WALLETS,
        params: {
          tokenPoolId: 'token-pool-1',
          consolidationBlockNumber: 123,
        },
      },
    ]);

    expect(getResponse).not.toHaveBeenCalled();
    expect(state.tokenPools['token-pool-1'].tokens).toEqual([
      { id: '1', contract: '0x123', owner: '0xowner' },
    ]);
  });

  it('rejects non-boolean OFAC check values at runtime', () => {
    expect(() =>
      AllowlistCreator.getInstance({
        ...getBaseConfig(),
        ofacCheckEnabled: 'false' as unknown as boolean,
      }),
    ).toThrow('ofacCheckEnabled must be a boolean.');
  });
});
