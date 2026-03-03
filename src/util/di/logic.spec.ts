import { di, diSubstitute, condsReplace } from './logic';

describe('DI Utility Functions', () => {
  describe('di()', () => {
    it('should wrap a factory function', () => {
      const factory = ({ dep1, dep2 }: { dep1: string; dep2: number }) => {
        return dep1 + dep2;
      };

      const wrappedFactory = di(factory);
      const result = wrappedFactory({ dep1: 'test', dep2: 42 });

      expect(result).toBe('test42');
    });

    it('should mark the function with _isDiFactory flag', () => {
      const factory = (deps: any) => deps;
      const wrappedFactory = di(factory);

      expect((wrappedFactory as any)._isDiFactory).toBe(true);
    });
  });

  describe('condsReplace()', () => {
    it('should create a replacement tuple', () => {
      const original = () => 'original';
      const replacement = () => 'replacement';

      const result = condsReplace(original, replacement);

      expect(result).toEqual([[original, replacement]]);
    });
  });

  describe('diSubstitute()', () => {
    it('should substitute component when found in substitutions', () => {
      const original = () => 'original';
      const replacement = () => 'replacement';

      const result = diSubstitute(original, [[original, replacement]]);

      expect(result).toBe(replacement);
    });

    it('should return original when not found in substitutions', () => {
      const original = () => 'original';
      const other = () => 'other';
      const replacement = () => 'replacement';

      const result = diSubstitute(original, [[other, replacement]]);

      expect(result).toBe(original);
    });

    it('should apply multiple substitutions', () => {
      const comp1 = () => 'comp1';
      const comp2 = () => 'comp2';
      const replacement2 = () => 'replacement2';

      const result = diSubstitute(
        comp2,
        [
          [comp1, () => 'replacement1'],
          [comp2, replacement2]
        ]
      );

      expect(result).toBe(replacement2);
    });
  });
});
