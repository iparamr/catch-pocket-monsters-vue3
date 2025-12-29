import { describe, expect, it } from 'vitest';
import { didThrowFail, randomGen1Id, shouldRunAway } from '@/utils/gameLogic';

describe('gameLogic', () => {
    it('randomGen1Id returns values 1..151', () => {
        const rng = () => 0; // => 1
        expect(randomGen1Id(rng)).toBe(1);

        const rng2 = () => 0.999999; // => 151
        expect(randomGen1Id(rng2)).toBe(151);
    });

    it('didThrowFail is deterministic with injected rng', () => {
        // rng = 0 => floor(0*3)=0 => fail
        expect(didThrowFail(() => 0)).toBe(true);

        // rng = 0.5 => floor(1.5)=1 => not fail
        expect(didThrowFail(() => 0.5)).toBe(false);

        // rng = 0.9 => floor(2.7)=2 => not fail
        expect(didThrowFail(() => 0.9)).toBe(false);
    });

    it('shouldRunAway triggers on 2nd failure', () => {
        expect(shouldRunAway(0)).toBe(false);
        expect(shouldRunAway(1)).toBe(false);
        expect(shouldRunAway(2)).toBe(true);
        expect(shouldRunAway(3)).toBe(true);
    });
});
