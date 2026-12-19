import axios from "axios";
import UserAvatar from "./UserAvatar";

// READ / UPDATE / DELETE TWEET CARDS
export default function TweetCard({ tweets, onRefresh }) {
  // UPDATE TWEET (PUT)
  const handleEdit = (tweet) => {
    const newText = prompt("Edit tweet:", tweet.text);
    const newPhone = prompt("Edit phone:", tweet.phone);
    // console.log(newText,"newText")
    if (!newText) return;

    axios
      .put(`http://localhost:3000/api/tweets/${tweet._id}`, { text: newText, phone:newPhone })
      .then(() => {
        alert("Tweet updated!");
        onRefresh();
      })
      .catch((error) => {
        console.error("Error updating tweet:", error);
      });
  };

  // DELETE TWEET (DELETE)
  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3000/api/tweets/${id}`)
      .then(() => {
        alert("Tweet deleted!");
        onRefresh();
      })
      .catch((error) => {
        console.error("Error deleting tweet:", error);
      });
  };

  return (
    <div>
      {tweets.map((item, index) => (
        <article key={index} className="tweet-card">
          <div className="tweet-row">
            <UserAvatar />

            <div className="tweet-body">
              <div className="tweet-header">
                <div className="tweet-card-actions">
                  <button type="button" className="edit-btn" onClick={() => handleEdit(item)}>
                    Edit
                  </button>
                  <button type="button" className="delete-btn" onClick={() => 
                    handleDelete(item._id)}>
                    Delete
                  </button>
                </div>
              </div>

              <p className="tweet-text">{item.text}</p>
              <p className="tweet-text">{item.phone}</p>
              <img src={item.imageUrl} alt="Tweet" className="tweet-image" />
            </div>
          </div>
        </article>
      ))}
    
    </div>
  );
}
