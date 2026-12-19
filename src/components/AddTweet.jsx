import { useState } from "react";
import axios from "axios";
import UserAvatar from "./UserAvatar";

// CREATE TWEET (POST)
export default function AddTweet({ onRefresh }) {
  const [tweet, setTweet] = useState({ text: "", imageUrl: "" ,phone: ""});

  const handleChange = (e) => {
    setTweet({ ...tweet, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    axios
      .post("http://localhost:3000/api/tweets", tweet)
      .then(() => {
        alert("Tweet posted!");
        onRefresh();
      })
      .catch((error) => {
        console.error("Error creating tweet:", error);
      });
  };

  return (
    <div className="composer-box">
      <UserAvatar />
      <div className="composer-content">
        <input name="text" value={tweet.text} onChange={handleChange} 
        placeholder="Enter the Name"/>

        <input name="imageUrl" value={tweet.imageUrl} onChange={handleChange} 
        placeholder="Enter iamge URL"/>

         <input name="phone" value={tweet.phone} onChange={handleChange} 
         placeholder="Enter phone number"/>
         
        <div className="composer-actions">
          <button
            type="button"
            className="composer-submit-btn"
            onClick={handleSubmit}
          >
            Tweet
          </button>
        </div>
      </div>
    </div>
  );
}
