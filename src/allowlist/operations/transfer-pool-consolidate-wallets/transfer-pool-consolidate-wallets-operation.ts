import { AllowlistOperationExecutor } from '../../allowlist-operation-executor';
import { TransferPoolConsolidateWalletsParams } from './transfer-pool-consolidate-wallets.types';
import { AllowlistState } from '../../../allowlist/state-types/allowlist-state';
import { Logger, LoggerFactory } from '../../../logging/logging-emitter';
import { BadInputError } from '../../bad-input.error';

/**
 * Kept so saved allowlists that include this operation still run. It validates
 * its params and checks that the pool exists, then leaves transfer wallets unchanged.
 * It makes no API calls.
 */
export class TransferPoolConsolidateWalletsOperation
  implements AllowlistOperationExecutor
{
  private readonly logger: Logger;

  constructor(loggerFactory: LoggerFactory) {
    this.logger = loggerFactory.create(
      TransferPoolConsolidateWalletsOperation.name,
    );
  }

  validate(params: any): params is TransferPoolConsolidateWalletsParams {
    if (!params.hasOwnProperty('transferPoolId')) {
      throw new BadInputError('Missing transferPoolId');
    }

    if (typeof params.transferPoolId !== 'string') {
      throw new BadInputError('Invalid transferPoolId');
    }

    if (!params.transferPoolId.length) {
      throw new BadInputError('Invalid transferPoolId');
    }

    if (!params.hasOwnProperty('consolidationBlockNumber')) {
      throw new BadInputError('Missing consolidationBlockNumber');
    }

    if (typeof params.consolidationBlockNumber !== 'number') {
      throw new BadInputError('Invalid consolidationBlockNumber');
    }

    if (params.consolidationBlockNumber < 0) {
      throw new BadInputError('Invalid consolidationBlockNumber');
    }

    if (params.consolidationBlockNumber % 1 !== 0) {
      throw new BadInputError('Invalid consolidationBlockNumber');
    }

    return true;
  }

  async execute({
    params,
    state,
  }: {
    params: TransferPoolConsolidateWalletsParams;
    state: AllowlistState;
  }) {
    if (!this.validate(params)) {
      throw new BadInputError('Invalid params');
    }

    if (!state.transferPools.hasOwnProperty(params.transferPoolId)) {
      throw new BadInputError(
        `Transfer pool ${params.transferPoolId} not found`,
      );
    }

    this.logger.info('Executed TransferPoolConsolidateWallets operation');
  }
}
