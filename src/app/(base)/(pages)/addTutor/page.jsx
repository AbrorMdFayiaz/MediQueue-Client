import FormPage from "../../../../../components/addTotorPage/AddTutorForm";
import { addTutorAction } from "./actionsForAddTutorsForm";

export default function page() {
  return (
    <div>
      <FormPage addTutorAction={addTutorAction}></FormPage>
    </div>
  );
}
