import { useDispatch, useSelector } from "react-redux";
import Table from "./Table";
import { Link, useNavigate } from "react-router-dom";
import "../style/dashboard.css";
import { useEffect, useState } from "react";
import { deleteData, findUser } from "../redux/dataReduxer";
const Dashboard = () => {
  const { userData } = useSelector((state) => state.data);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState({});
  const [toggle, setToggle] = useState(false);
  const [data, setData] = useState([]);
  const dispatch = useDispatch();
  const navigator = useNavigate();
  const { name } = useSelector((state) => state.name);

  const handleData = (value) => {
    if (value == "All") {
      setData(userData);
      return;
    }
    let collectData = userData.filter((item, idx) => {
      if (value == item.accountType) return item;
    });
    setData(collectData);
  };

  const handleSearch = (value) => {
    setSearch(value);
    let filterData = userData.filter((item) =>
      item.name.toUpperCase().includes(search.toUpperCase()),
    );
    setData(filterData);
  };

  const handleDelete = (user) => {
    setToggle(true);
    document.body.style.overflow = "hidden";
    setUser(user);
  };
  const handleClose = () => {
    setToggle(!toggle);
    document.body.style.overflowY = "scroll";
  };
  const deleteUser = () => {
    dispatch(deleteData(user));
    setToggle(false);
    document.body.style.overflowY = "scroll";
  };
  const handleEdit = (user) => {
    dispatch(findUser(user));
    navigator("/edit-user");
  };
  useEffect(() => {
    setData(userData);
  }, [userData]);
  useEffect(() => {
    if (search == "") setData(userData);
  }, [search]);

  return (
    <div className="container">
      <div className="dashboard">
        <header className="dashboard-header">
          <h2>Bank Dashboard</h2>
          <div className="user-info">Welcome , {name}</div>
        </header>
        <section className="actions">
          <Link to="/create-account" className="primary-btn">
            + Create Account
          </Link>
          <Link to="/fund-transfer" className="secondary-btn">
            Fund Transfer
          </Link>
        </section>

        <section className="filters">
          <input
            placeholder="Search account..."
            onChange={(e) => handleSearch(e.target.value)}
            value={search}
          />
          <div className="filter-buttons">
            <button onClick={() => handleData("All")}>All</button>
            <button onClick={() => handleData("Current")}>Current</button>
            <button onClick={() => handleData("Savings")}>Savings</button>
            <button onClick={() => handleData("Salary")}>Salary</button>
          </div>
        </section>

        <section className="table-section">
          <Table
            data={data}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        </section>
        {toggle && (
          <div className="delete-model">
            <div className="model-text-section">
              <p>Make Sure are you delete this account</p>
              <div className="btns-wrapper">
                <button onClick={deleteUser}>Confirm</button>
                <button onClick={handleClose}>No</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
