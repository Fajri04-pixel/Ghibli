import { Card, Button } from "flowbite-react";
import { Link } from "react-router-dom";

export default function CardComp({ item, type }) {
    const title = type === "film" ? item.title : item.name;

    const description =
        type === "film"
            ? item.description
            : `Gender: ${item.gender}, Age: ${item.age}`;

    const detailRoute =
        type === "film" ? `/films/${item.id}` : `/people/${item.id}`;

    const cardContent = (
        <div className="flex flex-col h-full">
            <h5 className="text-xl font-bold tracking-tight text-white line-clamp-1">
                {title}
            </h5>

            <p className="font-normal text-sm text-gray-200 line-clamp-3 mb-4 mt-2 flex-grow">
                {description}
            </p>

            <Link to={detailRoute} className="mt-auto block">
                <Button
                    size="sm"
                    className="w-full bg-red-700 hover:bg-red-800 text-white border-none"
                >
                    Lihat Detail
                </Button>
            </Link>
        </div>
    );

    const cardStyle = "max-w-sm h-full border border-red-700/50 bg-gradient-to-br from-red-800 to-red-900 shadow-lg hover:shadow-red-900/30 transition-all duration-300";
    const cardStyleNoImage = "max-w-sm h-full border border-red-700/50 bg-gradient-to-br from-red-800 to-red-900 shadow-lg hover:shadow-red-900/30 transition-all duration-300";

    if (type === "film") {
        return (
            <Card
                className={cardStyle}
                imgAlt={title}
                imgSrc={item.image}
            >
                {cardContent}
            </Card>
        );
    } else {
        return (
            <Card className={cardStyleNoImage}>
                {cardContent}
            </Card>
        );
    }
}