
import { useState } from "react";
import { nanoid } from "nanoid";

import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import Filter from "./components/Filter/Filter";
import { GlobalStyle } from "./GlobalStyle";

function App() {
  const [contacts, setContacts] = useState([]);
  const [filter, setFilter] = useState("");

  const addContact = (name, number) => {
    const isDuplicate = contacts.some(
      (contact) => contact.name.toLowerCase() === name.toLowerCase(),
    );

    if (isDuplicate) {
      alert(`${name} is already in contacts.`);
      return false;
    }

    const newContact = {
      id: nanoid(),
      name,
      number,
    };

    setContacts((prev) => [...prev, newContact]);

    return true;
  };

  const changeFilter = (evt) => {
    setFilter(evt.target.value);
  };

  const deleteContact = (contactId) => {
    setContacts((prev) =>
      prev.filter((contact) => contact.id !== contactId),
    );
  };

  const getVisibleContacts = () => {
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(filter.toLowerCase()),
    );
  };

  const visibleContacts = getVisibleContacts();

  return (
    <>
      <GlobalStyle />
      <h1>Phonebook</h1>

      <ContactForm addContact={addContact} />

      <h2>Contacts</h2>

      <Filter value={filter} onChange={changeFilter} />

      <ContactList
        contacts={visibleContacts}
        deleteContact={deleteContact}
      />
    </>
  );
}

export default App;
