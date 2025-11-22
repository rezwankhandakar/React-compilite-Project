import React from 'react';

import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root';
import ErrorPage from '../Pages/ErrorPage';
import Home from '../Pages/Home';
import Login from '../Pages/Login';
 
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
     errorElement: <ErrorPage></ErrorPage>,
    
    children: [
        {
            index: true,
            path:"/",
            Component: Home
        },
        {
            path: "login",
            Component: Login
        }
    ]
  },
]);