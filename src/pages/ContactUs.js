import React from 'react';
import ContactForm from '../components/ContactForm';
import brandImage from '../assets/brand.jpg'; // using About Us background
import '../styles/ContactUs.css';

function ContactUs() {
  return (
    <section
      className="contact-page"
      style={{ backgroundImage: `url(${brandImage})` }}
    >
      <div className="contact-form">
        <ContactForm />
      </div>
    </section>
  );
}

export default ContactUs;
