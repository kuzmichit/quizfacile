import React, { useState, useEffect } from "react";

import './question.css'

const Question = (props) => {
  let disabled = false;
  const { key, question, category, id } = props.question;
  // const question  = "props.question";
  // const category  = "props.category";
  const [btnVeroChanged, setBtnVeroChanged] = useState(false);
  const [btnFalsoChanged, setBtnFalsoChanged] = useState(false);
  const [changed, setChenged] = useState('none');

  const onButtonVeroClick = () => {
    //console.log(666)
    setBtnVeroChanged(true)
    setBtnFalsoChanged(false)
  }
  const onButtonFalsoClick = () => {
    //console.log(777)
    setBtnVeroChanged(false)
    setBtnFalsoChanged(true)
  }

  const createItem = () => {
    return (
      <li
       id = {id}
       key = {key}
        className='item'>
				<div className="image-block">
				<div><img src="#" alt={category} /></div>
				<div><span>{category}</span></div>
				</div>
        <p className= 'question'>{question}</p>
        <div className='buttons-block'>
        <button className={`button button-vero
        ${btnVeroChanged ? 'changed' : ''} `}
        disabled = {btnVeroChanged}
        onClick={onButtonVeroClick}
        >V</button>
        
        <button className = { 
        `button button-falso
        ${btnFalsoChanged ? 'changed' : ''} ` }
        disabled = {btnFalsoChanged}
        onClick={onButtonFalsoClick}
        > F </button>
        </div>
        
      </li>
    );
  };

  const item = createItem();
  return item;
}
export default Question