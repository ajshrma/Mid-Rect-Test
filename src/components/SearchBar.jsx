import React, { useContext, useRef, useState } from "react";
import { UserContext } from "..";

export default function SearchBar() {
  // TODO: Replace this placeholder with a working controlled input that filters users by name.
  

  
    const { users, setUsers, userFetchHandler, filteredUsers, setFilteredUsers } = useContext(UserContext);

    const [searchTerm, setSearchTerm] = useState("");
    const [debounceTimeout, setDebounceTimeout] = useState(null);

    // Handler for search input using debounce
    const handleSearch = (e) => {
      const value = e.target.value;
      setSearchTerm(value);

      // Debounce
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
      debounceTimeout.current = setTimeout(() => {
        const normalized = value.trim().toLowerCase();
        if (!normalized) {
          // If search bar is cleared, show all users in filtered list
          setFilteredUsers(users);
        } else {
          setFilteredUsers(
            users.filter((user) => user.name.toLowerCase().includes(normalized))
          );
        }
      }, 350);
    };

    return (
      <div className="search-bar">
        <label>
          Search users by name:
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Type a name..."
          />
        </label>
      </div>
    );
  }
