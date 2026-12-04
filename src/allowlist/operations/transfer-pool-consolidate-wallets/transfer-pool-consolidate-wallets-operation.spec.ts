import { TransferPoolConsolidateWalletsOperation } from './transfer-pool-consolidate-wallets-operation';
import { defaultLogFactory } from './../../../logging/logging-emitter';
import { AllowlistState } from './../../../allowlist/state-types/allowlist-state';
import { TransferPoolConsolidateWalletsParams } from './transfer-pool-consolidate-wallets.types';
import {
  aTransferPool,
  anAllowlistState,
} from '../../../allowlist/state-types/allowlist-state.test.fixture';
import { Mutable } from '../../../app-types';
import { itValidatesConsolidationBlockNumber } from '../consolidation-block-number.test.fixture';
import { anAllowlistLargeTransfers } from '../../state-types/allowlist-state.test.fixture.large';

describe('TransferPoolConsolidateWalletsOperation', () => {
  const op = new TransferPoolConsolidateWalletsOperation(defaultLogFactory);
  let state: AllowlistState;
  let params: Mutable<
    TransferPoolConsolidateWalletsParams,
    'transferPoolId' | 'consolidationBlockNumber'
  >;

  beforeEach(() => {
    state = anAllowlistState({
      transferPools: [
        aTransferPool({
          transfers: anAllowlistLargeTransfers(),
        }),
      ],
    });
    params = {
      transferPoolId: 'transfer-pool-1',
      consolidationBlockNumber: 1,
    };
  });

  it('should throw if transferPoolId is missing', () => {
    delete params.transferPoolId;
    expect(() => op.execute({ params, state })).toThrow(
      'Missing transferPoolId',
    );
  });

  it('should throw if transferPoolId is not a string', () => {
    params.transferPoolId = 1 as any;
    expect(() => op.execute({ params, state })).toThrow(
      'Invalid transferPoolId',
    );
  });

  it('should throw if transferPoolId is empty', () => {
    params.transferPoolId = '';
    expect(() => op.execute({ params, state })).toThrow(
      'Invalid transferPoolId',
    );
  });

  itValidatesConsolidationBlockNumber({
    params: () => params,
    execute: () => op.execute({ params, state }),
  });

  it('validates params', () => {
    expect(op.validate(params)).toBe(true);
  });

  it('throws if transferPoolId does not exist', () => {
    params.transferPoolId = 'does-not-exist';
    expect(() => op.execute({ params, state })).toThrow(
      'Transfer pool does-not-exist not found',
    );
  });

  it('leaves transfer wallets unchanged', () => {
    op.execute({ params, state });
    expect(state.transferPools[params.transferPoolId].transfers).toEqual(
      anAllowlistLargeTransfers(),
    );
  });
});
