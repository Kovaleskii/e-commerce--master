import Card from "./Card";
import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

function Grid() {
  const [produtos, setProdutos] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "produto"), (snapshot) => {
      const produtosData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProdutos(produtosData);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="cards-container">
      {produtos.slice(0, 9).map((produto) => (
        <Card key={produto.id} produto={produto} />
      ))}
    </div>
  );
}

export default Grid;
