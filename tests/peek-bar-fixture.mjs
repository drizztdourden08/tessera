/* @layer tooling-scripts @kind test */
const fakeBar = () => {
  const listeners = {};
  const view = {
    addEventListener: (type, listener) => { listeners[type] = listener; },
    removeEventListener: (type) => { delete listeners[type]; },
  };
  const bar = {
    ownerDocument: { defaultView: view },
    parentElement: { getBoundingClientRect: () => ({ top: 0 }) },
    contains: (node) => node === bar,
  };
  return { listeners, bar, ref: { current: bar } };
};

export { fakeBar };
