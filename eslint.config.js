import antfu, { GLOB_SRC } from '@antfu/eslint-config'
import mdStyle from 'eslint-plugin-md-style'

export default antfu(
  {
    markdown: true,
  },
  mdStyle.configs.all,
  {
    files: [`**/*.md`, `**/*.md/${GLOB_SRC}`],
    rules: {
      'md-style/valid-heading-anchor': 'off',
    },
  },
)
