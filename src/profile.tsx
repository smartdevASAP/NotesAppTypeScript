import { useAuth } from "./context";
function Profile() {
  const { username, email, password } = useAuth();
  return (
    <div>
      <h1>Profile</h1>
      <p>username:{username}</p>
      <p>email:{email}</p>
      <p>password:{password}</p>
    </div>
  );
}

export default Profile;
