// Copyright (c) 2026 Peter Lulham. Licensed under the MIT License.

import { afterEach, describe, expect, test, vi } from 'vitest';
import { getRandomColour } from '../app.js';

describe('getRandomColour', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    test('returns a hash followed by six lowercase hex digits', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0.75);
        expect(getRandomColour()).toMatch(/^#[0-9a-f]{6}$/);
    });

    test('pads the lowest colour with leading zeroes', () => {
        vi.spyOn(Math, 'random').mockReturnValue(0);
        expect(getRandomColour()).toBe('#000000');
    });

    test('produces distinct colours across the random range', () => {
        const random = vi.spyOn(Math, 'random');
        const colours = new Set();
        // Sample evenly spaced inputs so the test cannot fail due to a random collision.
        for (let i = 0; i < 200; i++) {
            random.mockReturnValue(i / 200);
            colours.add(getRandomColour());
        }
        expect(colours.size).toBe(200);
    });
});
