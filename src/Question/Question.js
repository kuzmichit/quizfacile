import React, { useState, useEffect } from "react";

import './question.css'

const Question = (props) => {
  let disabled = false;
  const {question, category}  = props;
  /*const [changing, setChanging] = useState(false);
  const [inputValue, setInputValue] = useState(text);*/

  const createItem = () => {
    const onValueChange = e => setInputValue(e.target.value)

    return (
      <li
        className='item'>
        <p className= 'question'>{question}</p>
        <div className='btns'>
        <button
        disabled={disabled}
       // onClick={ }>
       >V</button>
        <button
        //onClick={ () => onDeleteClick(id)} >
        > F </button>
        </div>
        
      </li>
    );
  };

  const item = createItem();
  return item;
}
export default Question