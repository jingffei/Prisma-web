import nodeBuild from '@prisma/composer/node';
import { compute } from '@prisma/composer-prisma-cloud';

export default compute({
  name: 'web',
  deps: {},
  build: nodeBuild({
    module: import.meta.url,
    dir: './dist',
    entry: './index.js',
    dependencies: 'external',
  }),
});
