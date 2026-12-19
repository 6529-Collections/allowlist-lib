import { defaultLogFactory } from '../../../logging/logging-emitter';
import { AllowlistState } from '../../state-types/allowlist-state';
import {
  anAllowlistState,
  anAllowlistPhase,
  anAllowlistComponent,
  anAllowlistItem,
  anAllowlistItemToken,
} from '../../state-types/allowlist-state.test.fixture';
import { ItemSelectTokenIdsOperation } from './item-select-token-ids-operation';
import { ItemSelectTokenIdsParams } from './item-select-token-ids.types';
import { itValidatesItemTokenIds } from '../item-validation.test.fixture';

describe('ItemSelectTokenIdsOperation', () => {
  const op = new ItemSelectTokenIdsOperation(defaultLogFactory);
  itValidatesItemTokenIds(op);

  let state: AllowlistState;
  let params: ItemSelectTokenIdsParams;

  beforeEach(() => {
    state = anAllowlistState({
      phases: [
        anAllowlistPhase({
          components: [
            anAllowlistComponent({
              items: [
                anAllowlistItem({
                  tokens: [
                    anAllowlistItemToken(),
                    anAllowlistItemToken({
                      id: '2',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });
    params = {
      itemId: 'item-1',
      tokenIds: '1,2,3',
    };
  });

  it('validates params', () => {
    expect(
      op.validate({
        itemId: 'item-1',
        tokenIds: '1,2,3',
      }),
    ).toEqual(true);
  });

  it('throws error if item does not exist', () => {
    expect(() =>
      op.execute({
        params: { ...params, itemId: 'item-2' },
        state,
      }),
    ).toThrow(
      "ITEM_SELECT_TOKEN_IDS: Item 'item-2' does not exist, itemId: item-2",
    );
  });

  it('selects tokens for item', () => {
    op.execute({
      params: { ...params, tokenIds: '2' },
      state,
    });

    expect(
      state.phases['phase-1'].components['component-1'].items['item-1'].tokens,
    ).toEqual([
      anAllowlistItemToken({
        id: '2',
      }),
    ]);
  });
});
