
import { Label } from "./Filter.styled";

function Filter({ value, onChange }) {
  return (
    <>
      <Label>
        Find contacts by name
        <input type="text" value={value} onChange={onChange} />
      </Label>
    </>
  );
}

export default Filter;
