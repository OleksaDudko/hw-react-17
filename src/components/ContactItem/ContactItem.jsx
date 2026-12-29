
import { Item, Btn } from "./ContactItem.styled";

function ContactItem({ contact, deleteContact }) {
  return (
    <>
      <Item>
        {contact.name}: {contact.number}

        <Btn type="button" onClick={() => deleteContact(contact.id)}>
          Delete
        </Btn>
      </Item>
    </>
  );
}

export default ContactItem;
