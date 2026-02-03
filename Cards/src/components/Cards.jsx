import React from 'react'
import {RiBookmarkLine } from '@remixicon/react'
import '../index.css'
import jobCardsData from './user.jsx'
import App from '../App.jsx'

const Cards = (props) => {
  // console.log(props.company);
  
  return (
    <div className='parent'>
        <div className='card'>
             <div className="top">
                <img src={props.logo} />
                <button> Save <RiBookmarkLine  size={15} color='
                #ADB8C2'/></button>
             </div>
             <div className="center">
                <h3>{props.company} <span>{props.posted}</span></h3>
                <div className='post'>
                    <h1>{props.post}</h1>
                </div>
                <div className='tag'>
                    <button>{props.emptype}</button>
                    <button>{props.worktyp}</button>
                </div>
             </div>
             <div className="bottom">
              <div className='bottom-text'><h2>${props.pay}</h2>
                <span>{props.location}</span></div>
                <button>Apply now</button>
             </div>
        </div>
    </div>
  )
}

export default Cards