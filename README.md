# React JS - AI-Based Chat Application.

This project contains the simple React Component for Chat applications in AI-based backend projects.

To use the component in your React project, you need to follow below steps.

1. Clone the repository in your local machine.
2. Copy the component code to the src/components directory in your React application.
3. Go to ChatAppAI.jsx, and update the backend API URL on line #88.
4. Make sure the API endpoint accepts POST method with below request body.
```json
{
  "prompt": "What is AWS?"
}
```
5. Also ensure that the backend API returns the response in below format.
```
{
  "response": "AWS stands for Amazon Web Services."
}
```
6. Add below code in you JSX file to use the component in your React application.
```js
import ChatAppAI from './components/chat-app-ai/ChatAppAI.jsx'

// Add below line in your createRoot().render() method.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChatAppAI />
  </StrictMode>,
)
```
7. Include Bootstrap from the [link](https://getbootstrap.com/docs/5.3/getting-started/download/#cdn-via-jsdelivr) to load the styling and JS libraries. You can also download the Bootstrap libraries and include in the React App as necessary if CDN is not preferred.

## Chat Application - UI Example
![React-based Chat App for AI applications.](/docs/AI-based-Chat-Application.png "This is a demo image.")
![React-based Chat App for AI applications.](/docs/AI-based-Chat-Application-Msgs.png "This is a demo image.")