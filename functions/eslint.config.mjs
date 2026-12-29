import tseslint from 'typescript-eslint';
import globals from 'globals';

export default [
  { ignores: ['dist/**', 'lib/**', 'node_modules/**'] },
  { languageOptions: { globals: { ...globals.node } } },

  ...tseslint.configs.recommended,

  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
];
