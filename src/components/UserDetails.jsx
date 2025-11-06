import { default as React, useContext } from "react"; 
import { UserContext } from "../index.js";

export default function UserDetails() {
  // TODO: Implement details view for the selected user.
  // Should display: Name, Username, Email, Phone, Website
  const { selectedUser } = useContext(UserContext);
  if (!selectedUser) {
    return <div>No user selected</div>;
  }
  return (
    <div>
      <h2>User Details</h2>
      <p>Name: {selectedUser?.name}</p>
      <p>Username: {selectedUser?.username}</p>
      <p>Email: {selectedUser?.email}</p>
      <p>Phone: {selectedUser?.phone}</p>
      <p>Website: {selectedUser?.website}</p>
    </div>
  );
}
