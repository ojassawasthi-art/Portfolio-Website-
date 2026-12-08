import { renderToString } from 'react-dom/server';
import { AppStatic } from './AppStatic';

export function render(): string {
  return renderToString(<AppStatic />);
}
