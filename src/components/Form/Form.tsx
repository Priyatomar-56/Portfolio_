import { Container, ContainerSucces } from "./styles";
import { useForm, ValidationError } from "@formspree/react";
import { useEffect, useState } from "react";
import validator from "validator";

export function Form() {
  const [state, handleSubmit] = useForm("xknkpqry");

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [validEmail, setValidEmail] = useState(true);

  // validate email when user types
  function checkEmail(value: any) {
    setEmail(value);

    if (validator.isEmail(value)) {
      setValidEmail(true);
    } else {
      setValidEmail(false);
    }
  }

  // show console message when form is submitted
  useEffect(() => {
    if (state.succeeded) {
      console.log("Message sent successfully");
    }
  }, [state.succeeded]);

  // success screen
  if (state.succeeded) {
    return (
      <ContainerSucces>
        <h3>Thanks for contacting me!</h3>
        <p>I will get back to you soon.</p>

        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top
        </button>
      </ContainerSucces>
    );
  }

  return (
    <Container>
      <h2>Contact Me</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter your email"
          id="email"
          type="email"
          name="email"
          value={email}
          onChange={(e) => checkEmail(e.target.value)}
          required
        />

        {!validEmail && (
          <p style={{ color: "red", fontSize: "14px" }}>
            Please enter a valid email
          </p>
        )}

        <ValidationError prefix="Email" field="email" errors={state.errors} />

        <textarea
          placeholder="Write your message..."
          id="message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <ValidationError
          prefix="Message"
          field="message"
          errors={state.errors}
        />

        <button
          type="submit"
          disabled={state.submitting || !validEmail || !message}
        >
          {state.submitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </Container>
  );
}
