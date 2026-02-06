import React from "react";
import {ListQuestions} from './ListQuestions/ListQuestions.js';
import repositoryUseCase from './Repository/repositoryUseCase.js';
import Question from "./Question/Question.js";

import './reset.css';
import './index.css';

const data = repositoryUseCase.get();
console.log(repositoryUseCase.get().toString);
class App extends React.Component {
  
  render() {
    const name = 'Kuzia';
    const  tmp = repositoryUseCase.get()
    return (
      <>
        <h1>
					Hello {name}
        </h1>
				{/*<ul className="wrapper">
					<Question question={data[0]}
				/></ul>*/}
        { <ListQuestions
        questions = {data}/>}
      </>
    );
  }
}

export default App;
