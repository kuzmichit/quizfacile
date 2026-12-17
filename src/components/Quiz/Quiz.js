import React from "react";
import {ListQuestions} from '../ListQuestions/ListQuestions.js';
import User from '../User_data/User.js';

const Quiz =  (props) => {
// ({ /* onFinish */ }) => {
	const { data } = props;

    return (
      <div className='wrapper'>
				<User/>
        <ListQuestions
        questions = {data}/>
      </div>
    );
}

export default Quiz;