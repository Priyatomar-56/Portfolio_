import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg";
import { Form } from "../Form/Form";

export function Contact() {
  return (
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Ready to get started on your project? </p>
        <p>Contact me now for a Free consultation.</p>
      </header>
      <div className="contacts">
        <div>
          <a href="mailto:priyatomar721@gmail.com">
            <img src={emailIcon} alt="Email" />
          </a>
          <a href="mailto:priyatomar721@gmail.com">priyatomar721@gmail.com</a>
        </div>
        <div>
          <a href="tel:+917303452025">
            <img src={phoneIcon} alt="Phone No" />
          </a>
          <a href="tel:+917303452025">(+91) 7303452025</a>
        </div>
      </div>
      <Form></Form>
    </Container>
  );
}
