import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "..";

export default function UserList() {
  // Show loading indicator while fetching
  // Display error if fetch fails
  // Display a list/table with Name, Email, Website of the users
  // Clicking a user should set the selected user for details view
  // Pagination: 5 items per page

  const { filteredUsers, loading, error, setSelectedUser } = useContext(UserContext);

  // Pagination state
  const ITEMS_PER_PAGE = 5;
  const [currentPage, setCurrentPage] = useState(1);

  // Whenever filteredUsers changes, reset page to 1
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredUsers]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = startIdx + ITEMS_PER_PAGE;
  const usersToDisplay = filteredUsers.slice(startIdx, endIdx);

  useEffect(() => {
    // for debugging pagination
    //console.log(`Page: ${currentPage}, Users on page:`, usersToDisplay);
  }, [currentPage, usersToDisplay]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (filteredUsers.length === 0) {
    return <div>No users found</div>;
  }

  return (
    // User table Structure data
    <div>
      <h1>Users</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Website</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {usersToDisplay.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                  {user.website}
                </a>
              </td>
              <td>
                <button onClick={() => setSelectedUser(user)}>View Details</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div style={{ marginTop: '1em', display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx + 1}
              onClick={() => setCurrentPage(idx + 1)}
              style={{
                fontWeight: currentPage === idx + 1 ? "bold" : "normal",
                textDecoration: currentPage === idx + 1 ? "underline" : "none"
              }}
            >
              {idx + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
