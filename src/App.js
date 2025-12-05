
import React from "react";
import {ListQuestions} from './ListQuestions/ListQuestions.js';
import repositoryUseCase from './Repository/repositoryUseCase.js';

const data = repositoryUseCase.get();
class App extends React.Component {
  render() {
    const name = 'Kuzia';
    return (
      <>
        <h1>
          Hello {name}
        </h1>
        <ListQuestions
        questions = {data}/>
      </>
    );
  }
}

export default App;
