import React from "react";

interface CardProps {
    title: string;
    description: string;
    imageUrl: string;
}

const Cards: CardProps[] = [
    {
        title: "Card 1",
        description: "This is the first card.",
        imageUrl: "/images/card1.jpg",
    },
    {
        title: "Card 2",
        description: "This is the second card.",
        imageUrl: "/images/card2.jpg",
    },
    {
        title: "Card 3",
        description: "This is the third card.",
        imageUrl: "/images/card3.jpg",
    },
];

const Card: React.FC<CardProps> = ({ title, description, imageUrl }) => {
    return <div className="card flex gap-4 space-between">
        <img src={imageUrl} alt={title} className="card-image" />
        <div className="card-content">
            <h2 className="card-title">{title}</h2>
            <p className="card-description">{description}</p>
        </div>
    </div>;
};

const CardsList: React.FC = () => {
    return <div className="cards-list">
        {Cards.map((card, index) => (
            <Card key={index} {...card} />
        ))}
    </div>;
};

export default CardsList;
