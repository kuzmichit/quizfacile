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
    return (
      <>
        <h1>
					Hello {name}
        </h1>
				<ul className="wrapper">
					<Question question={data[0]}
				/></ul>
        {/* <ListQuestions
        questions = {data}/> */}
      </>
    );
  }
}

export default App;
