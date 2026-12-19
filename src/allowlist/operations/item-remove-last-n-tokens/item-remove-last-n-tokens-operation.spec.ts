import { defaultLogFactory } from '../../../logging/logging-emitter';
import { AllowlistState } from '../../state-types/allowlist-state';
import {
  anAllowlistState,
  anAllowlistPhase,
  anAllowlistComponent,
  anAllowlistItem,
} from '../../state-types/allowlist-state.test.fixture';
import { anAllowlistLargeItemTokens } from '../../state-types/allowlist-state.test.fixture.large';
import { ItemRemoveLastNTokensOperation } from './item-remove-last-n-tokens-operation';
import { ItemRemoveLastNTokensParams } from './item-remove-last-n-tokens.types';
import { itValidatesItemCount } from '../item-validation.test.fixture';

describe('ItemRemoveLastNTokensOperation', () => {
  const op = new ItemRemoveLastNTokensOperation(defaultLogFactory);
  itValidatesItemCount(op);

  let state: AllowlistState;
  let params: ItemRemoveLastNTokensParams;

  beforeEach(() => {
    state = anAllowlistState({
      phases: [
        anAllowlistPhase({
          components: [
            anAllowlistComponent({
              items: [
                anAllowlistItem({
                  tokens: anAllowlistLargeItemTokens(),
                }),
              ],
            }),
          ],
        }),
      ],
    });
    params = {
      itemId: 'item-1',
      count: 2,
    };
  });

  it('validates params', () => {
    expect(() =>
      op.validate({
        itemId: 'item-1',
        count: 2,
      }),
    ).not.toThrow();
  });

  it('throws error if item does not exist', () => {
    expect(() =>
      op.execute({
        params: { ...params, itemId: 'item-2' },
        state,
      }),
    ).toThrow(
      "ITEM_REMOVE_LAST_N_TOKENS: Item 'item-2' does not exist, itemId: item-2",
    );
  });

  it('removes the last n tokens from the item', () => {
    op.execute({
      params,
      state,
    });

    expect(
      state.phases['phase-1'].components['component-1'].items['item-1'].tokens,
    ).toEqual(anAllowlistLargeItemTokens().slice(0, -params.count));
  });
});
