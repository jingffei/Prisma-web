import { appRoot } from '@prisma/composer';
import service from './service.mjs';

export default appRoot('igac', ({ provision }) => {
  provision(service);
});
