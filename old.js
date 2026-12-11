"use strict";

const description = document.querySelector(".description");
const amount = document.querySelector(".amount");
const category = document.querySelector(".category");
const date = document.querySelector(".date");
const addButton = document.querySelector(".addButton");
const date1 = document.querySelector(".date1");
const item = document.querySelector(".item");
const reason = document.querySelector(".reason");
const amount1 = document.querySelector(".inamount");
const actualdetails = document.querySelector(".actualdetails");
const calculation = document.querySelector(".calculation");

const user = [];
let i = 0;

const adderFunction = function (user) {};

addButton.addEventListener("click", function () {
  const reason11 = description.value;
  const amount11 = Number(amount.value);
  const category11 = category.value;
  const date11 = date.value;

  if (i === 0) {
    actualdetails.innerHTML = "";
    calculation.innerHTML = "";
  }

  const obj = {
    description: reason11,
    amount: amount11,
    category: category11,
    date: date11,
  };

  const some = user.some(function (el) {
    return el.category === category11;
  });

  if (some) {
    user.push(obj);

    const fillHtml = `<div class="rowinfo">
                  <div class="date1">${user[i].date}</div>
                 <div class="item">${user[i].category}</div>
                 <div class="reason">${user[i].description}</div>
                 <div class="inamount">${user[i].amount}</div>
                 <button class="action">Delete</button>
                 </div>`;

    actualdetails.insertAdjacentHTML("beforeend", fillHtml);
    document.querySelector(`.amount${category11}`).textContent = user.reduce(
      function (acc, el) {
        return acc + el.amount;
      },
      0,
    );
  } else {
    user.push(obj);

    const fillHtml = `<div class="rowinfo">
                  <div class="date1">${user[i].date}</div>
                 <div class="item">${user[i].category}</div>
                 <div class="reason">${user[i].description}</div>
                 <div class="inamount">${user[i].amount}</div>
                 <button class="action">Delete</button>
                 </div>`;

    actualdetails.insertAdjacentHTML("beforeend", fillHtml);

    const html = `       <div class="rowUpdate">
          <div class="${category11}">${user[i].category}</div>
          <div class="amount${category11}">${user[i].amount}</div>
        </div>`;

    calculation.insertAdjacentHTML("beforeend", html);
  }

  description.value = "";
  amount.value = "";
  category.value = "";
  date.value = "";

  //   Object.values(user).forEach(function (element) {
  //     const html = `<div class="rowinfo">
  //           <div class="date1">${element[3]}</div>
  //           <div class="item">${element[2]}</div>
  //           <div class="reason">${element[0]}</div>
  //           <div class="inamount">${element[1]}</div>
  //           <button class="action">Delete</button>
  //         </div>`;

  //     actualdetails.insertAdjacentHTML("beforeend", html);
  //   });

  i++;
});
