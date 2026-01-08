
fetch("http://localhost:5000/api/wallet",{headers:{Authorization:localStorage.token}})
.then(r=>r.json()).then(d=>balance.innerText="Balance: "+d.balance+" USDT");
