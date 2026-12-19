import { AddPhaseOperation } from './add-phase-operation';
import { anAllowlistState } from '../../state-types/allowlist-state.test.fixture';
import { defaultLogFactory } from '../../../logging/logging-emitter';

describe('AddPhaseOperation', () => {
  const op = new AddPhaseOperation(defaultLogFactory);

  const phase = {
    id: 'phase-1',
    name: 'Phase 1',
    description: 'Phase 1 description',
  };
  for (const field of ['id', 'name', 'description']) {
    it(`should throw an error if ${field} is missing`, () => {
      const input = { ...phase };
      delete input[field];
      expect(() => op.validate(input)).toThrow(`Missing ${field}`);
    });

    it.each([
      ['not a string', 1],
      ['empty', ''],
    ])(`should throw an error if ${field} is %s`, (_, value) => {
      expect(() => op.validate({ ...phase, [field]: value })).toThrow(
        `Invalid ${field}`,
      );
    });
  }

  it('should validate a valid params object', () => {
    expect(() =>
      op.validate({
        id: 'phase-1',
        name: 'Phase 1',
        description: 'Phase 1 description',
      }),
    ).not.toThrow();
  });

  it('should add a new phase with correct insertion order', () => {
    const state = anAllowlistState();
    op.execute({
      params: {
        id: 'phase-2',
        name: 'Phase 2',
        description: 'Phase 2 description',
      },
      state: state,
    });
    expect(state.phases['phase-2']._insertionOrder).toEqual(1);
  });
});
