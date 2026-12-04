/**
 * Runs the action and returns what it threw. The domain exceptions have private constructors,
 * so they cannot be passed to toThrow(Class); use expect(thrownBy(...)).toBeInstanceOf(Class) instead.
 */
export const thrownBy = (action: () => unknown): unknown => {
    try {
        action();
    } catch (error) {
        return error;
    }
    throw new Error("The action was expected to throw, but it did not.");
};
