import React from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Login from "./login";

function App() {
  return (
    <GoogleOAuthProvider clientId="">
      <Login />
    </GoogleOAuthProvider>
  );
}

export default App;
