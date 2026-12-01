let compilerUrl;

export function initialize(options) {
  compilerUrl = options.compilerUrl;
}

export function resolve(specifier, context, nextResolve) {
  if (specifier === 'typescript') return { url: compilerUrl, shortCircuit: true };
  return nextResolve(specifier, context);
}
