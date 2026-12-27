import { createColumnHelper } from '@tanstack/react-table';
import { toast } from 'sonner';

import '../dist/theme.css';
import * as Icons from './icons.js';
import { forReact18 } from './jsx-runtime.js';

const modules = import.meta.glob(
  [
    '../../src/{components,hooks,lib}/*.{ts,tsx}',
    '../../src/{data-table,form,labels,list,modal,page}/index.ts'
  ],
  { eager: true }
);

const parts = Object.assign({}, ...Object.values(modules));
const isComponent = (name) => /^[A-Z][a-z]/.test(name) && typeof parts[name] === 'function';

for (const name of Object.keys(parts).filter(isComponent)) parts[name] = forReact18(parts[name]);

export default { ...parts, toast, createColumnHelper, Icons };
