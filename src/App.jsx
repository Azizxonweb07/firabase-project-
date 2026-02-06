// React imports
import { useState, useEffect } from "react";

// custom hooks
import { useCollection } from "./hooks/useCollection";

// Firebase
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";
import { db } from "./firebase/config";

// components
import Transactions from "./components/Transactions";

const App = () => {
  const { data: trasactions } = useCollection("trasactions");

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const [editId, setEditId] = useState(null);


  // add new doc
  const hundleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      const transactionRef = doc(db, "trasactions", editId);
      updateDoc(transactionRef, {
        title,
        price: Number(price),
      })
        .then(() => {
          setEditId(null);
        })
        .catch((err) => console.log(err.message));
      return;
    }

    addDoc(collection(db, "trasactions"), {
      title,
      price: Number(price),
    })
      .then(() => alert("Success"))
      .catch((err) => alert(err.message));

    e.target.reset();
    setTitle("");
    setPrice("");
  };

  // edit doc
  const hundleEdit = (trasaction) => {
    setEditId(trasaction.id);
    setTitle(trasaction.title);
    setPrice(trasaction.price);
  };

  // cancel checking
  useEffect(() => {
    if (!editId) {
      setTitle("");
      setPrice("");
    }
  }, [editId]);

  // console.log(trasactions);
  return (
    <div>
      <h1>Firabse</h1>
      <form onSubmit={hundleSubmit}>
        <label>
          <span>Title:</span>
          <input
            type="text"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
          />
        </label>
        <label>
          <span>Price:</span>
          <input
            type="number"
            onChange={(e) => setPrice(e.target.value)}
            value={price}
          />
        </label>
        {editId && <button>Save Changes</button>}
        {!editId && <button>Submit</button>}
      </form>
      <ul>
        {trasactions &&
          trasactions.map((trasaction) => {
            return (
              <Transactions
                key={trasaction.id}
                trasaction={trasaction}
                editId={editId}
                hundleEdit={hundleEdit}
                cancelEditing={() => setEditId(null)}
              />
            );
          })}
      </ul>
    </div>
  );
};

export default App;

/*     const getDocuments = async () => {
      const querySnapshot = await getDocs(collection(db, "trasactions"));
      const data = [];
      querySnapshot.forEach((doc) => {
        data.push({ id: doc.id, ...doc.data() });
      });

      setTrasactions(data);
    };

    getDocuments();
    
*/

// // React imports
// import { useEffect, useState } from "react";

// // Firebase
// import {
//   collection,
//   onSnapshot,
//   addDoc,
//   doc,
//   deleteDoc,
// } from "firebase/firestore";
// import { db } from "./firebase/config";

// const App = () => {
//   const [trasactions, setTrasactions] = useState(null);

//   const [title, setTitle] = useState(null);
//   const [price, setPrice] = useState(null);

//   // add new data
//   const hundleSubmit = (e) => {
//     e.preventDefault();
//     addDoc(collection(db, "trasactions"), {
//       title,
//       price: Number(price),
//     })
//       .then(() => alert("Success"))
//       .catch((err) => alert(err.message));

//     e.target.reset();
//     setTitle(null);
//     setPrice(null);
//   };

//   // delete data
//   const deleteDocument = (id) => {
//     deleteDoc(doc(db, "trasactions", id))
//       .then(() => console.log("Success"))
//       .catch((err) => alert(err.message));
//   };

//   useEffect(() => {
//     const querySnapshot = onSnapshot(
//       collection(db, "trasactions"),
//       (querySnapshot) => {
//         const data = [];
//         querySnapshot.forEach((doc) => {
//           data.push({ id: doc.id, ...doc.data() });
//         });

//         setTrasactions(data);
//       },
//     );

//     return () => querySnapshot();
//   }, []);

//   console.log(trasactions);
//   return (
//     <div>
//       <h1>Firabse</h1>
//       <form onSubmit={hundleSubmit}>
//         <label>
//           <span>Title:</span>
//           <input type="text" onChange={(e) => setTitle(e.target.value)} />
//         </label>
//         <label>
//           <span>Price:</span>
//           <input type="number" onChange={(e) => setPrice(e.target.value)} />
//         </label>
//         <button>Submit</button>
//       </form>
//       <ul>
//         {trasactions &&
//           trasactions.map((trasaction) => {
//             return (
//               <li
//                 style={{ display: "flex", alignItems: "center", gap: 10 }}
//                 key={trasaction.id}
//               >
//                 <h4>{trasaction.title}</h4>
//                 <h4>${trasaction.price}</h4>
//                 <button onClick={() => deleteDocument(trasaction.id)}>
//                   Delete
//                 </button>
//               </li>
//             );
//           })}
//       </ul>
//     </div>
//   );
// };

// export default App;
