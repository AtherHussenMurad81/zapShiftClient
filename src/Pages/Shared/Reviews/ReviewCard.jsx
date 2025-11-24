import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const { userName, user_photoURL, review: testimonial } = review;
  return (
    <div className="max-w-sm p-6 rounded-2xl bg-base-100 shadow-md border border-gray-200">
      {/* Quote Icon */}
      <FaQuoteLeft className="text-3xl text-primary mb-3 opacity-60" />

      {/* Text */}
      <p className="text-gray-600 leading-relaxed mb-4">{testimonial}</p>

      {/* Divider */}
      <div className="border-t border-dashed border-gray-300 my-4"></div>

      {/* Profile */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full ">
          <img className="rounded-full" src={user_photoURL} alt="" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{userName}</h3>
          <p className="text-sm text-gray-500">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
