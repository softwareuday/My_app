import ContactForm from '../components/contact/ContactForm';
import ContactInfo from '../components/contact/ContactInfo';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <div className="container">
      <h1 className="contact-title">Get in Touch</h1>
      <div className="contact-grid">
        <ContactInfo />
        <ContactForm />
      </div>
    </div>
  );
}