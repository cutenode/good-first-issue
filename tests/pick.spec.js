const pick = require('../lib/pick')

test('first flag always picks the first issue', () => {
    expect(pick(5, true)).toBe(0)
})

test('random pick can return the last issue', () => {
    const spy = jest.spyOn(Math, 'random').mockReturnValue(0.999)
    expect(pick(5, false)).toBe(4)
    spy.mockRestore()
})

test('random pick stays within bounds', () => {
    for (let i = 0; i < 1000; i++) {
        const key = pick(3, false)
        expect(key).toBeGreaterThanOrEqual(0)
        expect(key).toBeLessThan(3)
    }
})