import data from './repository.js';

const repositoryUseCase = {
  get: () => {
    const currentData = Object.assign({}, data);
    return currentData;
  }
}

export default repositoryUseCase;