import React, {useState} from 'react'
import PropTypes from 'prop-types'


export default function TextForm(props) {
      
      const [text, setText] = useState("");
     
      const [history, setHistory] = useState([]);
      const [future, setFuture] = useState([]);
      

     const handleOnchange = (event) => {
        console.log("On Change");
        setText(event.target.value);
    }
    const handleUpper = () => {
        console.log("Upper Case was Clicked: " + " " + text);
        let newText = text.toUpperCase();
        setText(newText)
    }

    const handleLower = () => {
        console.log("Lower Case was Clicked: " + " " + text);
        let newText = text.toLowerCase();
        setText(newText)
    }

    const handleClearBtn = () => {
      console.log("You cleared the text: " + "" + text);
      setText("")
    }

    const handleCopy = () => {
      console.log("I am copy")
      var text = document.getElementById("textBox");
      text.select();
      navigator.clipboard.writeText(text.value);
    }

    const handleRemoveSpaces = () => {
    let newText = text.replace(/\s+/g, ' ').trim();
    setText(newText);
    console.log("Extra spaces removed");
    }

    const handleReverseText = () => {
    let newText = text.split('').reverse().join('');
    setText(newText);
    console.log("Text reversed");
    }

    
    // ...existing code...
    const handleRedo = () => {
      if (future.length > 0) {
        setHistory([...history, text]);
        setText(future[future.length - 1]);
        setFuture(future.slice(0, -1));
      }
    }
// ...existing code...

  return (
    <>
    <div className="Container" style={{color: props.mode==='dark'?'white':'balck'}}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
        <textarea className="form-control" onChange={handleOnchange} style={{backgroundColor: props.mode==='dark'?'grey':'white', color: props.mode==='dark'?'white':'black'}} value={text} id="textBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={handleUpper}>Convert to Upper</button>
        <button className="btn btn-primary mx-1" onClick={handleLower}>Convert to Lower</button>
        <button className='btn btn-danger mx-1' onClick={handleClearBtn}>Clear Text</button>
        <button className="btn btn-success mx-1" onClick={handleRedo} disabled={future.length === 0}>Redo</button>
        <button className='btn btn-primary mx-1' onClick={handleCopy}>Copy Text</button>
        <button className='btn btn-primary mx-1' onClick={handleRemoveSpaces}>Remove Extra Spaces</button>
        <button className='btn btn-primary mx-1' onClick={handleReverseText}>reverse the Text</button>
        
    </div>
    <div className="Container my-4"  style={{color: props.mode==='dark'?'white':'black'}}>
         <h1>Your text summary</h1>
         <p> {text.split(" ").length} words and {text.length} charecters </p>
         <p>{0.08 * text.split(" ").length} Minutes to read</p>
         <h2>Preview</h2>
         <p>{text.length>0?text:"Enter int the text box above to privew it here"}</p>
    </div>
    </>
 )
}

TextForm.prototype = {
    textarea: PropTypes.string.isRequired
}