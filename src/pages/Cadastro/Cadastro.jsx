import { useState } from "react";
import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

function Cadastro() {
  const [ano, setAno] = useState('');
  const [combustivel, setCombustivel] = useState('');
  const [portas, setPortas] = useState('');
  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [cor, setCor] = useState('');
  const [imagem, setImagem] = useState('');

  async function cadastrar() {
    try {
      const produtoData = {
        ano: Number(ano),
        combustivel,
        portas: Number(portas),
        marca,
        modelo,
        cor,
        imagem
      };

      const docRef = await addDoc(collection(db, "produto"), produtoData);
      console.log("Produto cadastrado com sucesso! ID:", docRef.id);

      // Resetar os campos (opcional)
      setAno('');
      setCombustivel('');
      setPortas('');
      setMarca('');
      setModelo('');
      setCor('');
      setImagem('');
    } catch (error) {
      console.error("Erro ao cadastrar produto: ", error);
    }
  }

  return (
    <div>
      <h1>Produto</h1>
      <label>Ano</label><br />
      <input
        type="number"
        placeholder="Ano"
        value={ano}
        onChange={(e) => setAno(e.target.value)}
      />
      <br /><br />

      <label>Combustível</label><br />
      <input
        type="text"
        placeholder="Combustível"
        value={combustivel}
        onChange={(e) => setCombustivel(e.target.value)}
      />
      <br /><br />

      <label>Portas</label><br />
      <input
        type="number"
        placeholder="Portas"
        value={portas}
        onChange={(e) => setPortas(e.target.value)}
      />
      <br /><br />

      <label>Marca</label><br />
      <input
        type="text"
        placeholder="Marca"
        value={marca}
        onChange={(e) => setMarca(e.target.value)}
      />
      <br /><br />

      <label>Modelo</label><br />
      <input
        type="text"
        placeholder="Modelo"
        value={modelo}
        onChange={(e) => setModelo(e.target.value)}
      />
      <br /><br />

      <label>Cor</label><br />
      <input
        type="text"
        placeholder="Cor"
        value={cor}
        onChange={(e) => setCor(e.target.value)}
      />
      <br /><br />

      <label>Imagem</label><br />
      <input
        type="text"
        placeholder="URL da imagem"
        value={imagem}
        onChange={(e) => setImagem(e.target.value)}
      />
      <br /><br />

      <button onClick={cadastrar}>Cadastrar</button>
    </div>
  );
}

export default Cadastro; 