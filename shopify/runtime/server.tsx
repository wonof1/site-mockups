import { renderToString } from 'react-dom/server';
import Storefront from '../../src/components/storefront/Storefront';
import { StorePreferences } from '../../src/components/storefront/StorePreferences';
import { RouterProvider } from './router';
export function render(path:string) {
  return renderToString(<RouterProvider path={path} router={{push(){}}}><StorePreferences><Storefront /></StorePreferences></RouterProvider>);
}
