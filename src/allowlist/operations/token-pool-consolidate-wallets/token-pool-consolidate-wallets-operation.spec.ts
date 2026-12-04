import { TokenPoolConsolidateWalletsOperation } from './token-pool-consolidate-wallets-operation';
import { defaultLogFactory } from './../../../logging/logging-emitter';
import { AllowlistState } from './../../../allowlist/state-types/allowlist-state';
import { TokenPoolConsolidateWalletsParams } from './token-pool-consolidate-wallets.types';
import {
  aTokenOwnership,
  aTokenPool,
  anAllowlistState,
} from '../../../allowlist/state-types/allowlist-state.test.fixture';
import { Mutable } from '../../../app-types';
import { itValidatesConsolidationBlockNumber } from '../consolidation-block-number.test.fixture';
import { TokenOwnership } from '../../state-types/token-ownership';

const tokens = (): TokenOwnership[] => [
  aTokenOwnership({ id: '1', owner: '0x1' }),
  aTokenOwnership({ id: '2', owner: '0x2' }),
  aTokenOwnership({ id: '3', owner: '0x3' }),
];

describe('TokenPoolConsolidateWalletsOperation', () => {
  const op = new TokenPoolConsolidateWalletsOperation(defaultLogFactory);
  let state: AllowlistState;
  let params: Mutable<
    TokenPoolConsolidateWalletsParams,
    'tokenPoolId' | 'consolidationBlockNumber'
  >;

  beforeEach(() => {
    state = anAllowlistState({
      tokenPools: [
        aTokenPool({
          tokens: tokens(),
        }),
      ],
    });
    params = {
      tokenPoolId: 'token-pool-1',
      consolidationBlockNumber: 1,
    };
  });

  it('should throw if tokenPoolId is missing', () => {
    delete params.tokenPoolId;
    expect(() => op.execute({ params, state })).toThrow('Missing tokenPoolId');
  });

  it('should throw if tokenPoolId is not a string', () => {
    params.tokenPoolId = 1 as any;
    expect(() => op.execute({ params, state })).toThrow('Invalid tokenPoolId');
  });

  it('should throw if tokenPoolId is empty', () => {
    params.tokenPoolId = '';
    expect(() => op.execute({ params, state })).toThrow('Invalid tokenPoolId');
  });

  itValidatesConsolidationBlockNumber({
    params: () => params,
    execute: () => op.execute({ params, state }),
  });

  it('should validate params', () => {
    expect(op.validate(params)).toBe(true);
  });

  it('should throw if tokenPool does not exist', () => {
    params.tokenPoolId = 'does-not-exist';
    expect(() => op.execute({ params, state })).toThrow('Token pool not found');
  });

  it('leaves token owners unchanged', () => {
    op.execute({ params, state });
    expect(state.tokenPools[params.tokenPoolId].tokens).toEqual(tokens());
  });
});
