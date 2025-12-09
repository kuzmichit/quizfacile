import React, { useState, useEffect } from "react";

import './question.css'

const Question = (props) => {
  let disabled = false;
  const {question, category}  = props.question;
	// const question  = "props.question";
	// const category  = "props.category";
  /*const [changing, setChanging] = useState(false);
  const [inputValue, setInputValue] = useState(text);*/

  const createItem = () => {
    const onValueChange = e => setInputValue(e.target.value)

    return (
      <li
        className='item'>
				<div className="image-block">
				<div><img src="#" alt={category} /></div>
				<div><span>{category}</span></div>
				</div>
        <p className= 'question'>{question}</p>
        <div className='buttons-block'>
        <button className="button button-vero"
        disabled={disabled}
       // onClick={ }>
       >V</button>
        <button className="button button-false"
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