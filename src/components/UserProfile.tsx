import { useContext } from "react";


import UserContext from "../contexts/UserContext";

function UserProfile() {
  const {IsOnline, setIsOnline} = useContext(UserContext);
  console.log(IsOnline)
  return (
    <>
      <p>User is {IsOnline}</p>

      <button onClick={() => {setIsOnline(prev => prev === "online" ? "offline" : "online");}}>click to change user status </button>
    </>
  );
}

export default UserProfile;