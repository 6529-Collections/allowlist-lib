import { ItemSelectWalletsOwningTokenIdsOperation } from './item-select-wallets-owning-token-ids-operation';
import { defaultLogFactory } from './../../../logging/logging-emitter';
import { AllowlistState } from './../../../allowlist/state-types/allowlist-state';
import { ItemSelectWalletsOwningTokenIdsParams } from './item-select-wallets-owning-token-ids.types';
import {
  anAllowlistComponent,
  anAllowlistItem,
  anAllowlistPhase,
  anAllowlistState,
} from '../../../allowlist/state-types/allowlist-state.test.fixture';
import { anAllowlistLargeItemTokens } from '../../state-types/allowlist-state.test.fixture.large';
import { itValidatesItemTokenIds } from '../item-validation.test.fixture';

describe('ItemSelectWalletsOwningTokenIdsOperation', () => {
  const op = new ItemSelectWalletsOwningTokenIdsOperation(defaultLogFactory);
  itValidatesItemTokenIds(op);

  let state: AllowlistState;
  let params: ItemSelectWalletsOwningTokenIdsParams;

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
        params: {
          itemId: 'item-999',
          tokenIds: '1,2,3',
        },
        state,
      }),
    ).toThrow(`Invalid itemId`);
  });

  it('selects wallets owning token ids', () => {
    op.execute({
      params,
      state,
    });

    expect(
      state.phases['phase-1'].components['component-1'].items['item-1'].tokens,
    ).toEqual([
      { id: '1', owner: '0xA62DA2Ea9F5bB03a58174060535ae32131973178' },
      { id: '2', owner: '0xA62DA2Ea9F5bB03a58174060535ae32131973178' },
      { id: '3', owner: '0xA62DA2Ea9F5bB03a58174060535ae32131973178' },
      { id: '1', owner: '0xE16dF6503Acd3c79b6E032f62c61752bEC16eeF2' },
      { id: '2', owner: '0xE16dF6503Acd3c79b6E032f62c61752bEC16eeF2' },
      { id: '3', owner: '0xE16dF6503Acd3c79b6E032f62c61752bEC16eeF2' },
      { id: '4', owner: '0xE16dF6503Acd3c79b6E032f62c61752bEC16eeF2' },
      { id: '1', owner: '0x9769334FC882775F4951865aA473481880669D47' },
      { id: '2', owner: '0x9769334FC882775F4951865aA473481880669D47' },
      { id: '3', owner: '0x9769334FC882775F4951865aA473481880669D47' },
      { id: '4', owner: '0x9769334FC882775F4951865aA473481880669D47' },
      { id: '5', owner: '0x9769334FC882775F4951865aA473481880669D47' },
    ]);
  });
});
