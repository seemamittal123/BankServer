import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "../style/fund.css";
import { useNavigate } from "react-router-dom";
import { editUser } from "../redux/dataReduxer";

const FundTransfer = () => {
  const { userData } = useSelector((state) => state.data);

  const [toAccount, setToAccount] = useState("");
  const [fromAccount, setFromAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState({});
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSenderName = (value) => {
    setFromAccount(value);
    setError({ ...error, fromAccountError: "" });
  };
  const handleReciverName = (value) => {
    setToAccount(value);
    setError({ ...error, toAccountError: "" });
  };

  const handleAmount = (value) => {
    setAmount(value);
    setError({ ...error, amountError: "" });
  };

  const handleSubmit = () => {
    let errors = {};
    if (!toAccount) errors.toAccountError = "To account is required";
    if (!fromAccount) errors.fromAccountError = "From account is required";
    if (!amount) errors.amountError = "Amount is required";

    const sender = userData.find(
      (user) => user.name.toLowerCase() === fromAccount.toLowerCase(),
    );
    const receiver = userData.find(
      (user) => user.name.toLowerCase() === toAccount.toLowerCase(),
    );

    if (!sender) errors.fromAccountError = "Sender account not found";
    if (!receiver) errors.toAccountError = "Receiver account not found";

    setError(errors);

    if (errors.toAccountError || errors.fromAccountError || errors.amountError)
      return;

    if (sender.amountCredit < Number(amount)) {
      errors.amountError = "Insufficient balance";
      setError(errors);   
    } else {
      dispatch(
        editUser({
          name: sender.name,
          newName: sender.name,
          accountType: sender.accountType,
          amountCredit: sender.amountCredit - amount,
        }),
      );
      dispatch(
        editUser({
          name: receiver.name,
          newName: receiver.name,
          accountType: receiver.accountType,
          amountCredit: receiver.amountCredit + Number(amount),
        }),
      );
      navigate("/dashboard");
      setToAccount("");
      setFromAccount("");
      setAmount("");
    }
  };

  return (
    <div className="fund-transfer-page">
      <div className="fund-transfer-card">
        <h2>Fund Transfer</h2>
        <p className="subtitle">Send money between accounts</p>

        <div className="form-group">
          <label>From Account</label>
          <input
            type="text"
            placeholder="Sender name"
            value={fromAccount}
            onChange={(e) => handleSenderName(e.target.value)}
          />
          <span className="error">{error.fromAccountError}</span>
        </div>

        <div className="form-group">
          <label>To Account</label>
          <input
            type="text"
            placeholder="Receiver name"
            value={toAccount}
            onChange={(e) => handleReciverName(e.target.value)}
          />
          <span className="error">{error.toAccountError}</span>
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => handleAmount(e.target.value)}
          />
          <span className="error">{error.amountError}</span>
        </div>

        <button className="primary-btn" onClick={handleSubmit}>
          Transfer
        </button>
      </div>
    </div>
  );
};

export default FundTransfer;
