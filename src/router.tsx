import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import Landing from "./Landing";
import Home from "./Home";
import Chatbot from "./Chatbot";
import WordList from "./WordList";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Landing /> }, // show landing first
      { path: "/home", element: <Home /> }, // your original home
      {path : "/word-list", element: <WordList />},  
      { path: "/chat-with-grandma", element: <Chatbot /> },
    ],
  },
]);
