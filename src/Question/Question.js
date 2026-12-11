import React, { useState, useEffect } from "react";

import './question.css'

const Question = (props) => {
  let disabled = false;
  const { question, category, id } = props;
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
        className='item'>
        <div className='title'>
          <h3 className='number'>1</h3>
          <h3 className='category'>{category}</h3>
        </div>
        <section className='question__block'>
				<div className="image-block">
				<div><img src="https://quizfacile.altervista.org/images/segnali/p11100.gif" alt={category} /></div>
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
        </section>
      </li>
    );
  };

  const item = createItem();
  return item;
}
export default Question