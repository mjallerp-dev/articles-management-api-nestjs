/**
 * A fake output port: every method is a jest.Mock that can be checked directly in expect(...).
 * The ports are abstract classes, so jest.Mocked<Port> would make the linter report unbound methods.
 */
export type PortMock<T> = {[K in keyof T]: jest.Mock};

export const asPort = <T>(mock: PortMock<T>): T => mock as unknown as T;
