import data from './repository.js';

const repositoryUseCase = {
  get: () => {
    const currentData = Object.assign({}, data);
    return currentData;
    console.log('repositoryUseCase', data)
  }
}

export default repositoryUseCase;