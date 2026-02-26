import { useState } from "react";

function UserForm() {
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [feedback, setFeedback] = useState("");

 return (
 <div style={{ textAlign: "center", marginTop: "20px" }}>
  <h1>User Form</h1>
  <form> 
    <label>
      Name:
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </label>
    <br />
    <label>
      Email:
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    </label>

    <br />
    <label>
      Feedback:
      <input
        type="text"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />
  </label>
  </form>
  <div className = "form"> 
  <h2>Preview</h2> 
  <p>Name: {name}</p>
  <p>Email: {email}</p>
<p>Feedback: {feedback}</p>
<p> character: {feedback.split("").length} </p> 
</div>
  </div>
 );
}

export default UserForm;
