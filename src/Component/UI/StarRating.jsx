import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

function StarRating({ rating }) {
  const roundOff = Math.round(rating * 2) / 2;

  const renderStars = () => {
    const stars = [];

    for (let i = 0; i < 5; i++) {
      const StarIcon =
        i + 0.5 === roundOff
          ? FaStarHalfAlt
          : i + 1 <= roundOff
          ? FaStar
          : FaRegStar;

      stars.push(<StarIcon key={i} className="text-yellow-500" />);
    }

    return stars;
  };

  return <div className="flex gap-1">{renderStars()}</div>;
}

export default StarRating;
