import { useState } from "react";
import API from "../services/api";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [account, setAccount] = useState(null);
  const [amount, setAmount] = useState("");
  const [toAccountId, setToAccountId] = useState("");
  const [transactions, setTransactions] = useState([]);

  const createAccount = async () => {

    try {
      const res = await API.post(
        `/accounts/create?userId=${user.id}&type=SAVINGS&balance=1000`
      );

      setAccount(res.data);

    } catch (err) {
      console.error(err);
      alert("Error creating account");
    }
  };

  const deposit = async () => {

    try {

      await API.post(
        `/transactions/deposit?accountId=${account.id}&amount=${amount}`
      );

      await refreshAccount();

      alert("Deposit successful");

    } catch (err) {
      alert("Error");
    }
  };

  const withdraw = async () => {

    try {

      await API.post(
        `/transactions/withdraw?accountId=${account.id}&amount=${amount}`
      );

      await refreshAccount();

      alert("Withdraw successful");

    } catch (err) {
      alert("Error");
    }
  };

  const transfer = async () => {

    try {

      await API.post(
        `/transactions/transfer?fromId=${account.id}&toId=${toAccountId}&amount=${amount}`
      );

      await refreshAccount();

      alert("Transfer successful");

    } catch (err) {
      alert(err.response?.data || "Transfer failed");
    }
  };

  const loadHistory = async () => {
    const res = await API.get(
      `/transactions/history?accountId=${account.id}`
    );
    setTransactions(res.data);
  };

  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };
  const refreshAccount = async () => {
    const res = await API.get(`/accounts/${account.id}`);
    setAccount(res.data);
  };

  return (
    <div>

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-primary px-4">
        <h4 className="text-white">Digital Bank</h4>
        <button className="btn btn-light" onClick={logout}>
          Logout
        </button>
      </nav>

      <div className="dashboard-container">

        <h3>Welcome {user?.name}</h3>

        <div className="card-box">

          <button className="btn btn-success" onClick={createAccount}>
            Create Account
          </button>

        </div>

        {account && (
          <>

            <div className="card-box">
              <h5>Account Details</h5>
              <p><b>Account Number:</b> {account.accountNumber}</p>
              <p><b>Balance:</b> ₹{account.balance}</p>
            </div>

            <div className="card-box">

              <h5>Transactions</h5>

              <input
                className="form-control"
                placeholder="Enter Amount"
                onChange={(e) => setAmount(e.target.value)}
              />

              <br />

              <button className="btn btn-primary me-2" onClick={deposit}>
                Deposit
              </button>

              <button className="btn btn-warning" onClick={withdraw}>
                Withdraw
              </button>

              <hr />

              <input
                className="form-control"
                placeholder="Receiver Account ID"
                onChange={(e) => setToAccountId(e.target.value)}
              />

              <br />

              <button className="btn btn-danger" onClick={transfer}>
                Transfer
              </button>

            </div>

            <div className="card-box">

              <button className="btn btn-dark" onClick={loadHistory}>
                Load Transactions
              </button>

              {transactions.map((t) => (
                <p key={t.id}>
                  {t.type} — ₹{t.amount}
                </p>
              ))}

            </div>

          </>
        )}

      </div>

    </div>
  );
}

export default Dashboard;