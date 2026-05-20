    function Card() {
  return (
    <div className="card">
      <div className="avatar-container">
        <img 
          src="https://volleybox.net/media/upload/players/17617880597zfjm.png" 
          alt="Foto da Sassá Victória" 
        />
      </div>
      <h2 className="user-name">Sassá Victória</h2>
      <div className="user-info">
        <p><strong>Posição:</strong> Ponteira</p>
        <p><strong>Idade:</strong> 21 anos</p>
        <p><strong>Altura:</strong> 1,82 m</p>
        <p><strong>Esporte:</strong> Vôlei de Quadra</p>
      </div>
      <button className="btn-seguir">Seguir Atleta</button>
    </div>
  );
}

export default Card;