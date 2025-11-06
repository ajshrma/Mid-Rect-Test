import React, { useContext } from "react";
import SearchBar from "./components/SearchBar";
import UserDetails from "./components/UserDetails";
import UserList from "./components/UserList";
import { UserContext } from "./index";

export default function App() {



  const {  userFetchHandler, loading, error} = useContext(UserContext);


  // Loader and error visible at top of page
  return (
    <div className="app-container">
      <header>
        <h1>User Directory — Placeholder Test</h1>
        {/* Refetch button to refetch users from the API */}
        <button onClick={userFetchHandler}>Refetch Users</button>
        <p className="hint">This project contains placeholder components. Implement the required features.</p>
      </header>

      <main className="layout">
        <section className="left">
          {/* Loader and error clearly visible here */}
          {loading && (
            <div className="loader" style={{ marginBottom: "1em", textAlign: "center", fontWeight: "bold" }}>
              Loading users...
            </div>
          )}
          {error && (
            <div className="error" style={{ marginBottom: "1em", color: "red", textAlign: "center" }}>
              {error}
            </div>
          )}

          <SearchBar />

          <UserList />
        </section>

        <aside className="right">
          <UserDetails />
        </aside>
      </main>

      <footer>
        <small>Instructions: See README.md (root) for task details and bonus requirements.</small>
      </footer>
    </div>
  );
}
