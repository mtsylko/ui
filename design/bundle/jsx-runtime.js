const React = window.React;
const CONTEXT = Symbol.for('react.context');
const adapted = new WeakMap();

/** React 19 passes `ref` as a prop and renders a context itself; React 18 needs forwardRef and a Provider. */
export function forReact18(type) {
  if (type?.$$typeof === CONTEXT) return type.Provider;
  if (typeof type !== 'function' || type.prototype?.isReactComponent) return type;
  if (!adapted.has(type)) {
    const component = React.forwardRef((props, ref) => type(ref === null ? props : { ...props, ref }));
    component.displayName = type.displayName || type.name;
    adapted.set(type, component);
  }
  return adapted.get(type);
}

export function jsx(type, { children, ...props }, key) {
  // A context with no value is its Consumer in both versions.
  const element = type?.$$typeof === CONTEXT && !('value' in props) ? type : forReact18(type);
  if (key !== undefined) props.key = key;
  if (children === undefined) return React.createElement(element, props);
  return React.createElement(element, props, ...(Array.isArray(children) ? children : [children]));
}

export { jsx as jsxs, jsx as jsxDEV };
export const Fragment = React.Fragment;
