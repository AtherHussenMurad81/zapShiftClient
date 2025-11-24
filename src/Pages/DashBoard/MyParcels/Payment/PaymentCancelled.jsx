import React from "react";
import { Link } from "react-router";

const PaymentCancelled = () => {
  return (
    <div>
      <h2 className="text-4xl text-center">
        Payment is Cancelled. please try again
        <Link to="/dashBoard/myParcels">
          <button className="btn btn-primary text-black">Try Again</button>
        </Link>
      </h2>
    </div>
  );
};

export default PaymentCancelled;
