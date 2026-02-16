import React from "react";
import "../style/table.css";

const Table = ({ data, handleDelete,handleEdit }) => {
  return (
    <div className="table-container">
      <div className="table-header">
        <div>S.No</div>
        <div>Name</div>
        <div>Account Type</div>
        <div>Credit Amount</div>
        <div>Delete</div>
        <div>Edit</div>
      </div>

      {data.map((item, idx) => (
        <div className="table-row" key={idx}>
          <div>{idx+1}</div>
          <div>{item.name}</div>
          <div>{item.accountType}</div>
          <div>₹ {item.amountCredit}</div>
          <div>
            <button onClick={() => handleDelete(item.name)}>Delete</button>
          </div>
          <div>
            <button onClick={() => handleEdit(item.name)}>Edit</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Table;
