import { useState, useEffect, useRef } from 'react'
import './chat-app-ai.css'

function ChatAppAI() {
  const [count, setCount] = useState(0);
  const [promptSubmit, disablePromptSubmit] = useState(true);
  const divRef = useRef(null);

  const chat_title = "Welcome to the AI-based Chat Application!";
  const chat_help_text = "Please enter the prompt to get response from AI Model."

  function handlePromptText(e) {
    var prompt = e.target.value;
    if (prompt.trim().length > 1) {
      disablePromptSubmit(false);
    }
    else {
      disablePromptSubmit(true);
    }
  }

  const handleKeyDown = (e) => {
    var prompt = e.target.value;
    if (e.shiftKey && e.key === 'Enter') {
      if (prompt.trim().length > 1) {
        // code here.
      }
    }
  };

  useEffect(() => {
    if (count.type) {
      const prompt = document.getElementById("prompt-textarea").value.replace(/[\r\n]+/gm, '<br />');
      disablePromptSubmit(true)
      appendUserMessage(prompt)
      appendAIModelMessage(prompt)
      
      clearPromptText();
    }
  }, [count]);

  function clearPromptText() {
    document.getElementById('prompt-textarea').value = '';
  }

  function scrollToBottom(element) {
    element.scrollIntoView({ behavior: "smooth" });
  };

  function appendUserMessage(prompt) {
    let divDomElement = document.createElement('div');
    divDomElement.className = "text-end";
    let spanDomElement = document.createElement('span');
    spanDomElement.className = "fw-light";
    spanDomElement.textContent = "User Prompt";
    let pDomElement = document.createElement('p');
    pDomElement.className = "text-bg-primary";
    pDomElement.innerHTML = prompt;
    divDomElement.appendChild(spanDomElement);
    divDomElement.appendChild(pDomElement);
    divRef.current.appendChild(divDomElement);
    scrollToBottom(divDomElement)
  }

  async function appendAIModelMessage(prompt) {
    let divDomElement1 = document.createElement('div');
    divDomElement1.className = "text-start";
    let spanDomElement1 = document.createElement('span');
    spanDomElement1.className = "fw-light";
    spanDomElement1.textContent = "Response from AI Model";
    let pDomElement2 = document.createElement('p');
    pDomElement2.className = "fw-lighter fst-italic";
    pDomElement2.textContent = "Thinking...";
    divDomElement1.appendChild(spanDomElement1);
    divDomElement1.appendChild(pDomElement2);
    divRef.current.appendChild(divDomElement1);
    let pDomElement1 = document.createElement('p');
    pDomElement1.className = "text-bg-secondary";
    pDomElement1.textContent = await handlePrompt(prompt);
    divDomElement1.appendChild(pDomElement1);
    scrollToBottom(divDomElement1)
  }

  async function handlePrompt(prompt) {
    const postData = { "prompt": prompt };

    try {
      const response = await fetch('http://127.0.0.1:8000/model-response', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      return data.response
    } catch (error) {
      console.error('Error:', error);
    }
  }

  return (
    <>
      <div className="container w-100 border">
      <h1 className="text-start fw-bold fst-italic">{chat_title}</h1>
      <div className="inner-cont w-100 bg-light">
        <div className="help-text">
          <h4 className="text-start fst-italic">{chat_help_text}</h4>
        </div>
        <div className="messages" ref={divRef}></div>
      </div>
      <div className="form-elements">
        <label for="exampleFormControlTextarea1" className="form-label">Enter Prompt.</label>
        <textarea className="form-control" id="prompt-textarea" rows="3" placeholder="Please type the Prompt here and press Submit button.." onChange={handlePromptText} onKeyDown={handleKeyDown}></textarea>
        <div className="text-end" >
          <button type="submit" disabled={promptSubmit} onClick={setCount} id="prompt-submit" className="btn btn-primary btn-submit">Submit</button>
        </div>
      </div>
    </div>
    </>
  )
}

export default ChatAppAI
