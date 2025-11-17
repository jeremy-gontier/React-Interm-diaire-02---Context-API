import { useState } from "react";

import UserProfile from "./components/UserProfile";
import UserContext from "./contexts/UserContext";

function App() {
  const [IsOnline, setIsOnline] = useState("offline");
  

  return (
    <UserContext value={{IsOnline : IsOnline, setIsOnline : setIsOnline}}>
      <UserProfile />
    </UserContext>
  );
}

export default App;