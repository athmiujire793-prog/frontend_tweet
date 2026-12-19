import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import LeftSidebar from "./components/LeftSidebar";
import AddTweet from "./components/AddTweet";
import TweetCard from "./components/TweetCard";
import RightSidebar from "./components/RightSidebar";

export function App() {
  const [tweets, setTweets] = useState([]);
  const [refresh, setRefresh] = useState(false);

  // READ ALL TWEETS (GET) - runs on load and whenever refresh changes
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/tweets")
      .then((response) => {
        setTweets(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching tweets:", error);
      });
  }, [refresh]);

  return (
    <div className="app-layout">
      <LeftSidebar />

      <main className="main-feed">
        <header className="feed-header">
          <h1>Home</h1>
        </header>

        <AddTweet onRefresh={() => setRefresh(!refresh)} />

        <TweetCard tweets={tweets} onRefresh={() => setRefresh(!refresh)} />
      </main>

      <RightSidebar />
    </div>
  );
}

export default App;
