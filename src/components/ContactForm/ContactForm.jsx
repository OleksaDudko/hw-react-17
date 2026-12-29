
import { useState } from "react";
import { Form, Label, Btn } from "./ContactForm.styled";

function ContactForm({ addContact }) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleChange = (evt) => {
    const { name, value } = evt.target;

    if (name === "name") {
      setName(value);
    }

    if (name === "number") {
      setNumber(value);
    }
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();

    const isAdded = addContact(name, number);

    if (isAdded) {
      setName("");
      setNumber("");
    }
  };

  return (
    <>
      <Form onSubmit={handleSubmit}>
        <Label>
          Name
          <input
            type="text"
            name="name"
            value={name}
            onChange={handleChange}
            pattern="^[a-zA-Zа-яА-Я]+(([' -][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
            title="Name may contain only letters, apostrophe, dash and spaces."
            required
          />
        </Label>

        <Label>
          Number
          <input
            type="tel"
            name="number"
            value={number}
            onChange={handleChange}
            pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
            title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
            required
          />
        </Label>

        <Btn type="submit">Add contact</Btn>
      </Form>
    </>
  );
}

export default ContactForm;
