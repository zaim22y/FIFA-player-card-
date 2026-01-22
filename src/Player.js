import React from 'react';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
    const cardStyle = {
        width: '18rem',
        margin: '10px',
        boxShadow: '0 4px 8px 0 rgba(0,0,0,0.2)',
        transition: '0.3s',
        backgroundColor: '#fff',
        color: '#333'
    };

    return (
        <Card style={cardStyle} className="player-card">
            <Card.Img variant="top" src={imageUrl} style={{ height: '300px', objectFit: 'cover' }} />
            <Card.Body>
                <Card.Title style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{name}</Card.Title>
                <Card.Text style={{ fontStyle: 'italic', color: '#555' }}>
                    {team}
                </Card.Text>
            </Card.Body>
            <ListGroup className="list-group-flush">
                <ListGroup.Item>Nationality: {nationality}</ListGroup.Item>
                <ListGroup.Item>Jersey Number: {jerseyNumber}</ListGroup.Item>
                <ListGroup.Item>Age: {age}</ListGroup.Item>
            </ListGroup>
        </Card>
    );
};

Player.defaultProps = {
    name: "Unknown Player",
    team: "Free Agent",
    nationality: "World",
    jerseyNumber: 0,
    age: 18,
    imageUrl: "https://placehold.co/300x300?text=Unknown+Player"
};

export default Player;
