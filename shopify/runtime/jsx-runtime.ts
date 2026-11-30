import { jsx as reactJsx, jsxs as reactJsxs, Fragment } from 'react/jsx-runtime';
import dimensions from '../media-dimensions.json';
export { Fragment };
const sizes = dimensions as Record<string, {width:number;height:number}>;
function imageProps(type: unknown, value: unknown) {
  const props = value as Record<string, unknown>;
  return type === 'img' && props && typeof props.src === 'string' && sizes[props.src]
    ? {...sizes[props.src], ...props} : props;
}
export const jsx: typeof reactJsx = (type, props, key) => reactJsx(type, imageProps(type, props), key);
export const jsxs: typeof reactJsxs = (type, props, key) => reactJsxs(type, imageProps(type, props), key);
