import React from "react";
import repositoryUseCase from '../../Repository/repository.js';
import {ListQuestions} from '../ListQuestions/ListQuestions.js';
const  data = repositoryUseCase.get()

const Quiz =  () => {
// ({ /* onFinish */ }) => {

	  const name = 'Kuzia'; 

    return (
      <div className='wrapper'>
        <h2>
					User {name}
        </h2>
        {/* <ListQuestions
        questions = {data}/> */}
      </div>
    );
}

export default Quiz;