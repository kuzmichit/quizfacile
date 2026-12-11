import React from "react";
import {ListQuestions} from './ListQuestions/ListQuestions.js';
import repositoryUseCase from './Repository/repositoryUseCase.js';
import Question from "./Question/Question.js";

import './reset.css';
import './index.css';

const data = repositoryUseCase.get();

class App extends React.Component {
  
  render() {
    const name = 'Kuzia'; 
    const  tmp = repositoryUseCase.get()
    return (
      <div className='wrapper'>
        <h1>
					Hello {name}
        </h1>
        <ListQuestions
        questions = {data}/>
      </div>
    );
  }
}

export default App;
