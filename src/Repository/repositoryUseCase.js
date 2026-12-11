import data from './repository.js';

const repositoryUseCase = {
    get: () => {
    const currentData = structuredClone(data);
    //= [...data];
    
    return currentData;
  }
}

export default repositoryUseCase;