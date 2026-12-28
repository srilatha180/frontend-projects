var account={
    holderName:"Srilatha",
    accountNumber:"12345678",
    balance:25000
}
var transactions=[
   
];


var balanceBtn=document.getElementById("balanceBtn");
balanceBtn.addEventListener("click",function(){
    var Accountholder=document.getElementById("holdName").value;
    var AccountNumber=document.getElementById("acNmbr").value;
    var balanceMsg=document.getElementById("balanceMsg");
     var balanceAmt=document.getElementById("balanceAmt");
    if(Accountholder==account.holderName && AccountNumber==account.accountNumber){
        
        balanceMsg.innerHTML="Avalable balance is:" +account.balance;
       
        balanceMsg.style.textAlign="center";
        balanceMsg.style.color="green";

    }else{
        balanceMsg.innerHTML="Chcek your account details";
        balanceMsg.style.color="red";
    }
})

var withdrawlBtn=document.getElementById("WithdrawlBtn");
withdrawlBtn.addEventListener("click",function(){
   var withdrawlholderName=document.getElementById("withdrawlholderName").value;
   var withdrawlacNmbr=document.getElementById("withdrawlacNmbr").value;
   var withdrawlAmt=Number(document.getElementById("withdrawlAmt").value);
   var withdrawlres=document.getElementById("withdrawlres");
   var withdrawlMsg=document.getElementById("withdrawlMsg");
   if(withdrawlholderName==account.holderName && withdrawlacNmbr==account.accountNumber){
    if(withdrawlAmt<=0){
        withdrawlMsg.innerHTML="Please enter valid amount";
        withdrawlMsg.style.color="red";
       
        
    }else if(withdrawlAmt<=account.balance){
        withdrawlres.innerHTML="WithdrawlAmount is:"+withdrawlAmt;
        withdrawlres.style.textAlign="center";
        account.balance=account.balance-withdrawlAmt;
        transactions.push({
            date: new Date().toLocaleString(),
            description: "Cash Withdrawal",
            type: "Debit",
            amount: withdrawlAmt,
             balance: account.balance
        })
        withdrawlMsg.innerHTML="The Available balance is:" +account.balance;
        withdrawlMsg.style.color="green";
        withdrawlMsg.style.textAlign="center"
       

    }else if(withdrawlAmt>account.balance){
        withdrawlMsg.innerHTML="In sufficinet balance";
        withdrawlMsg.style.color="red";
    }

   }
   else{
    withdrawlMsg.innerHTML="Please enter valid Account details";
    withdrawlMsg.style.color="red";
   }

})
var depositBtn=document.getElementById("depositBtn");
depositBtn.addEventListener("click",function(){
    var depositholderName=document.getElementById("depositholderName").value;
    var depositacNmbr=document.getElementById("depositacNmbr").value;
    var depositAmt=Number(document.getElementById("depositAmt").value);
    var depositres=document.getElementById("depositres");
    var depositMsg=document.getElementById("depositMsg");

    if(depositholderName==account.holderName && depositacNmbr==account.accountNumber){
        if(depositAmt<=0){
            depositMsg.innerHTML="Please enter valid amount";
            depositMsg.style.color="red";
        }else if(depositAmt>0){
            depositres.innerHTML="Deposit amount is:" +depositAmt;
            account.balance=account.balance+depositAmt;
            transactions.push({
             date: new Date().toLocaleString(),
              description: "Cash Deposit",
               type: "Credit",
               amount: depositAmt,
                balance: account.balance
});
            depositMsg.innerHTML="The available balance is: "+account.balance;
        }
    }
    else{
        depositMsg.innerHTML="Please enter valid details"
    }


})

var statementsviewBtn=document.getElementById("statementsviewBtn");
statementsviewBtn.addEventListener("click",function(){
    var miniholderName=document.getElementById("miniholderName").value;
    var miniacNmbr=document.getElementById("miniacNmbr").value;
    var minihead=document.getElementById("minihead");
    var minibody=document.getElementById("minibody");
    var res=document.getElementById("res");
      minibody.innerHTML = "";
         res.innerHTML = "";
    if(miniholderName==account.holderName && miniacNmbr==account.accountNumber){
        minihead.style.display="table-header-group";
        if(transactions.length==0){
           res.innerHTML= "No transactions found";
           return

        }
      
        transactions.forEach(function(item){
            var tr=document.createElement("tr");
            var td1=document.createElement("td");
            td1.textContent=item.date;
            var td2=document.createElement("td");
            td2.textContent=item.description;
            var td3=document.createElement("td");
            td3.textContent=item.type;
            var td4=document.createElement("td");
            td4.textContent=item.amount;
            var td5=document.createElement("td");
            td5.textContent=item.balance;

            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tr.appendChild(td4);
            tr.appendChild(td5);
            minibody.appendChild(tr);
           
           


        })
    

    }
    else{
        res.innerHTML="Please enter valid details";
    }

})



 
    
    

 