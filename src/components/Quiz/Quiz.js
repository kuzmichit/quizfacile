import React from "react";
import {ListQuestions} from '../ListQuestions/ListQuestions.js';

const Quiz =  (props) => {
// ({ /* onFinish */ }) => {

	  const name = 'Kuzia'; 
		const { data } = props;

    return (
      <div className='wrapper'>
         <ListQuestions
        questions = {data}/>
      </div>
    );
}

export default Quiz;