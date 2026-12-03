import { useState } from "react";

function ContactForm() {
  // STATE: one piece of memory for each thing that changes
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");   // text shown under the form
  const [isError, setIsError] = useState(false);  // true = red message, false = green

  // Runs when the form is submitted
  function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading

    // LOOP: count how many fields are empty
    const fields = [name, email, message];
    let emptyCount = 0;
    for (let i = 0; i < fields.length; i++) {
      if (fields[i].trim() === "") {
        emptyCount = emptyCount + 1;
      }
    }

    // CONDITIONS: check the input and choose what to show
    if (emptyCount > 0) {
      setIsError(true);
      setFeedback("Please fill in all fields.");
    } else if (!email.includes("@") || !email.includes(".")) {
      setIsError(true);
      setFeedback("Please enter a valid email, like name@example.com.");
    } else if (message.trim().length < 10) {
      setIsError(true);
      setFeedback("Your message must be at least 10 characters.");
    } else {
      setIsError(false);
      setFeedback("Thank you! Your message passed the checks. (Demo only: nothing was sent.)");
      setName("");
      setEmail("");
      setMessage("");
    }
  }

  return (
    <section id="contact">
      <h2>Contact</h2>
      <p>This is a demo form. It does not send anything, so please do not enter private details.</p>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Message
          <textarea rows="4" value={message} onChange={(e) => setMessage(e.target.value)} />
        </label>
        <button type="submit" className="btn active">Send message</button>
      </form>

      {feedback && <p className={isError ? "error" : "success"}>{feedback}</p>}
    </section>
  );
}

export default ContactForm;
