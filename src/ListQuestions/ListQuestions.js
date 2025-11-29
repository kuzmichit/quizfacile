import React, { useState, useEffect} from "react";

import {Question} from 'Question';

import './ListQuestions.css'

export const ListQuestions = (props) => {

  const [changing, setChanging] = useState(false);
  const [inputValue, setInputValue] = useState(' ');
  
  const { questions } = props;

  const createList = () => {

    const list = questions.map((item, i) => {
      return (
        <ItemQuestion
        key={i}
        className='item'
        text={item.text}
        id= {i}
        onDeleteClick={ onDeleteClick} />
        )
    } )

    return list;
}
  const ListTodo = createList();

  return (
    <ul>
  {ListTodo}
  </ul>
  )
}

/*const ItemQuestion = (props) => {
  let disabled = false;
  const { text, id } = props;
  const [changing, setChanging] = useState(false);
  const [inputValue, setInputValue] = useState(text);

  const createItem = () => {
    const onValueChange = e => setInputValue(e.target.value)

    return (
      <li
        className='item'>
        <p className= 'question'>{text}</p>
        <div className='btns'>
        /*<button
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
*/
