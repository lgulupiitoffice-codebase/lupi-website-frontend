type AuthEvent = "unauthorized";

type AuthEventListener = () => void;

const listeners = new Set<AuthEventListener>();

export const subscribeToAuthEvent = (
  listener: AuthEventListener,
): (() => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

export const emitAuthEvent = (event: AuthEvent): void => {
  if (event === "unauthorized") {
    listeners.forEach((listener) => listener());
  }
};