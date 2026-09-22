import React, { useState, useEffect} from "react";
import Question from '../Question/Question.js';

//import './ListQuestions.css'

export const ListQuestions = (props) => {

  const [changing, setChanging] = useState(false);
  const [inputValue, setInputValue] = useState(' ');
  
  const { questions } = props;
  for (var prop in props.questions) {
  
  console.log(prop, '======')}
  const createList = () => {

    const list = questions.map((item, i) => {
      return (
        <Question
        key={i}
        text={item.text}
        category={item.category}
        id= {i}/>
        )
    } )

    return list;
}

//  const ListQuestions = createList();

  return (
    <ul>
    
  {
  //ListQuestions
  }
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
