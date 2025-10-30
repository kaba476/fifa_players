// src/Player.js
import React from "react";
import { Card } from "react-bootstrap";

function Player({ nom, equipe, nationalite, numero, age, image }) {
  return (
    <Card style={{ width: '18rem', margin: '10px', textAlign: 'center', boxShadow: "0 5px 15px rgba(0,0,0,0.3)" }}>
      <Card.Img variant="top" src={image} style={{ height: "200px", objectFit: "cover" }} />
      <Card.Body>
        <Card.Title>{nom}</Card.Title>
        <Card.Text>Équipe : {equipe}</Card.Text>
        <Card.Text>Nationalité : {nationalite}</Card.Text>
        <Card.Text>Numéro : {numero}</Card.Text>
        <Card.Text>Âge : {age}</Card.Text>
      </Card.Body>
    </Card>
  );
}

// Props par défaut
Player.defaultProps = {
  nom: "Inconnu",
  equipe: "Inconnue",
  nationalite: "Inconnue",
  numero: 0,
  age: 0,
  image: "https://via.placeholder.com/200"
};

export default Player;
