// src/App.jsx
import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";


export default function App() {
  return (
    <Authenticator>
      {({ user, signOut }) => (
        <main style={{ padding: 24 }}>
          <h1>Welcome, {user?.username}</h1>
          <button onClick={signOut}>Sign out</button>
        </main>
      )}
    </Authenticator>
  );
}
