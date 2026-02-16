import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import "../style/createAccount.css";
import { useDispatch, useSelector } from "react-redux";
import { setData } from "../redux/dataReduxer";
import { useNavigate } from "react-router-dom";
const CreateAccount = () => {
  let userData = useSelector((state) => state.data.userData);
  const [name, setName] = useState("");
  const [craditAmount, setCratedAmount] = useState("");
  const [accountType, setAccountType] = useState("");
  const [error, setError] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const hanndleName = (value) => {
    setName(value);
    setError({ ...error, nameError: "" });
  };
  const hanndleAccountType = (value) => {
    setAccountType(value);
    setError({ ...error, accountTypeError: "" });
  };
  const hanndleCraditAmount = (value) => {
    setCratedAmount(value);
    setError({ ...error, creditAmountError: "" });
  };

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

    if (accountType === "Saving") {
      if (craditAmount < 1000) {
        errors.creditAmountError = "Credit Amount is in sufficient";
      }
    }
    if (accountType === "Current") {
      if (craditAmount < 5000) {
        errors.creditAmountError = "Credit Amount is in sufficient";
      }
    }
    if (accountType === "Salary") {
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
      sno: userData.length,
      name,
      accountType,
      amountCredit: craditAmount,
    };
    dispatch(setData(payload));
    navigate("/dashboard", { replace: true });
  };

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
            onChange={(e) => hanndleName(e.target.value)}
          />
          <span className="error">{error.nameError}</span>
        </div>

        <div className="form-group">
          <label>Account Type</label>
          <select onChange={(e) => hanndleAccountType(e.target.value)}>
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
            onChange={(e) => hanndleCraditAmount(e.target.value)}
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
