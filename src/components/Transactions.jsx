// firebase imports
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/config";

const Transactions = ({ trasaction, editId, hundleEdit, cancelEditing }) => {
  // delete data
  const deleteDocument = (id) => {
    deleteDoc(doc(db, "trasactions", id))
      .then(() => console.log("Success"))
      .catch((err) => alert(err.message));
  };

  const isEditing = editId == trasaction.id;
  
  return (
    <div>
      <li style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <h4>{trasaction.title}</h4>
        <h4>${trasaction.price}</h4>
        {isEditing ? (
          <button onClick={cancelEditing}>Cancel</button>
        ) : (
          <button onClick={() => hundleEdit(trasaction)}>Edit</button>
        )}
        <button onClick={() => deleteDocument(trasaction.id)}>Delete</button>
      </li>
    </div>
  );
};

export default Transactions;
