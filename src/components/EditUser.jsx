import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import "../style/createAccount.css";
import { useDispatch, useSelector } from "react-redux";
import { editUser } from "../redux/dataReduxer";
import { useNavigate } from "react-router-dom";
const CreateAccount = () => {
  const { user } = useSelector((state) => state.data);
  const [name, setName] = useState("");
  const [craditAmount, setCratedAmount] = useState("");
  const [accountType, setAccountType] = useState("");
  const [error, setError] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = () => {
    let errors = {
      nameError: "",
      accountTypeError: "",
      creditAmountError: "",
    };

    if (!name) {
      errors.nameError = "Name is required";
    }
    if (!accountType) {
      errors.accountTypeError = "Account Type is required";
    }
    if (!craditAmount) {
      errors.creditAmountError = "Credit Amount is required";
    }
    if (accountType == "Saving") {
      if (craditAmount < 1000) {
        errors.creditAmountError = "Credit Amount is in sufficient";
      }
    }
    if (accountType == "Current") {
      if (craditAmount < 5000) {
        errors.creditAmountError = "Credit Amount is in sufficient";
      }
    }
    if (accountType == "Salary") {
      if (craditAmount < 10000) {
        errors.creditAmountError = "Credit Amount is in sufficient";
      }
    }

    setError(errors);
    if (
      errors.nameError ||
      errors.accountTypeError ||
      errors.creditAmountError
    ) {
      return;
    }
    let payload = {
      name: user.name,
      newName: name,
      accountType,
      amountCredit: craditAmount,
    };
    dispatch(editUser(payload));
    navigate("/dashboard", { replace: true });
  };
  useEffect(() => {
    setName(user.name);
    setAccountType(user.accountType);
    setCratedAmount(user.amountCredit);
  }, []);
  return (
    <div className="create-account-page">
      <div className="create-card">
        <h2>Create New Account</h2>
        <p className="subtitle">Fill the details to open a new bank account</p>

        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <span className="error">{error.nameError}</span>
        </div>

        <div className="form-group">
          <label>Account Type</label>
          <select onChange={(e) => setAccountType(e.target.value)}>
            <option value="">Choose Account</option>
            <option value="Current">Current</option>
            <option value="Savings">Savings</option>
            <option value="Salary">Salary</option>
          </select>
          <span className="error">{error.accountTypeError}</span>
        </div>

        <div className="form-group">
          <label>Initial Credit</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={craditAmount}
            onChange={(e) => setCratedAmount(e.target.value)}
          />
          <span className="error">{error.creditAmountError}</span>
        </div>

        <button className="primary-btn" onClick={handleSubmit}>
          Create Account
        </button>
      </div>
    </div>
  );
};

export default CreateAccount;
