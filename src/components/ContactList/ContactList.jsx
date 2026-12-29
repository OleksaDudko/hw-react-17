
import ContactItem from "../ContactItem/ContactItem";
import { List } from "./ContactList.styled";

function ContactList({ contacts, deleteContact }) {
  return (
    <>
      <List>
        {contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            deleteContact={deleteContact}
          />
        ))}
      </List>
    </>
  );
}

export default ContactList;
