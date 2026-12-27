import { join } from 'node:path';
import ts from 'typescript';

const OWN_FOLDERS = /\/src\/(data-table|form|labels|list|modal|page)\//;
const isComponent = (name) => /^[A-Z][a-z]/.test(name);

/** Declares the props each component adds to those of the element it draws. */
export function componentTypes(root, names) {
  const { config } = ts.readConfigFile(join(root, 'design/tsconfig.json'), ts.sys.readFile);
  const { options, fileNames } = ts.parseJsonConfigFileContent(
    { ...config, include: ['../src'] },
    ts.sys,
    join(root, 'design')
  );
  const program = ts.createProgram(fileNames, options);
  const checker = program.getTypeChecker();

  const found = new Map();
  for (const file of program.getSourceFiles()) {
    if (!file.fileName.startsWith(`${root}/src/`)) continue;
    const module = checker.getSymbolAtLocation(file);
    for (const symbol of module ? checker.getExportsOfModule(module) : []) {
      if (!isComponent(symbol.name)) continue;
      const origin = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol;
      const [signature] = checker.getTypeOfSymbolAtLocation(origin, file).getCallSignatures();
      if (signature) found.set(symbol.name, { signature, file: origin.declarations[0].getSourceFile() });
    }
  }

  const isOwn = (property) =>
    ['variant', 'size'].includes(property.name) ||
    property.declarations?.some((declaration) => declaration.getSourceFile().fileName.startsWith(`${root}/src/`));

  const drawProperty = (property, file) => {
    const optional = property.flags & ts.SymbolFlags.Optional;
    const comment = ts.displayPartsToString(property.getDocumentationComment(checker)).replace(/\s+/g, ' ');
    const type = checker
      .typeToString(
        checker.getTypeOfSymbolAtLocation(property, file),
        undefined,
        ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseAliasDefinedOutsideCurrentScope
      )
      .replace(optional ? / \| undefined$/ : /$^/, '');
    return `${comment && `  /** ${comment} */\n`}  ${property.name}${optional ? '?' : ''}: ${type};\n`;
  };

  const draw = (name) => {
    const { signature, file } = found.get(name);
    const [props] = signature.getParameters();
    const properties = props ? checker.getTypeOfSymbolAtLocation(props, file).getProperties().filter(isOwn) : [];
    const generics = (signature.typeParameters ?? []).map((parameter) => {
      const limit = parameter.getConstraint();
      const own = checker.typeToString(parameter);
      return { own, full: limit ? `${own} extends ${checker.typeToString(limit)}` : own };
    });
    const list = (key) => (generics.length ? `<${generics.map((generic) => generic[key]).join(', ')}>` : '');
    const body = properties.map((property) => drawProperty(property, file)).join('');
    return `export interface ${name}Props${list('full')} {${body && `\n${body}`}}
export declare function ${name}${list('full')}(props: ${name}Props${list('own')}): React.ReactElement;
`;
  };

  const missing = names.filter((name) => !found.has(name));
  if (missing.length) throw new Error(`The library has no component named ${missing.join(', ')}`);
  const own = [...found].filter(([, { file }]) => OWN_FOLDERS.test(file.fileName)).map(([name]) => name);

  return `// The props each component adds to those of the element it draws. Generated from the library's types.
import type * as React from "react";

${[...new Set([...names, ...own])].map(draw).join('\n')}`;
}
