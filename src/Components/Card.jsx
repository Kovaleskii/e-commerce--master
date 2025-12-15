import Button from 'react-bootstrap/Button';
import { useNavigate } from "react-router-dom";

function Card({ produto }) {
  const navigate = useNavigate();

  if (!produto) {
    return <div className="card-loading">Carregando produtos...</div>;
  }

  function abrirProduto(id) {
    navigate(`/produto/${id}`);
  }

  return (
    <div className="card-item">
      <img 
        className="card-image"
        src={produto.imagem} 
        alt={`${produto.marca} ${produto.modelo}`} 
      />
      <div className="card-content">
        <h3 className="card-title card-title-gothic">
          {produto.marca} {produto.modelo}
        </h3>
        <p className="card-description">
          <strong>Ano:</strong> {produto.ano}<br />
          <strong>Combustível:</strong> {produto.combustivel}<br />
          <strong>Cor:</strong> {produto.cor}<br />
          <strong>Portas:</strong> {produto.portas}<br />
        </p>
        <div className="card-actions">
          <Button 
            className="card-btn card-btn--primary" 
            onClick={() => abrirProduto(produto.id)}
          >
            Mais informações
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Card;