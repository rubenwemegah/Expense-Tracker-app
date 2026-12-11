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
const action = document.querySelector(".action");
const realerror = document.querySelector(".realerror");
const totalrowcontainer = document.querySelector(".totalrowcontainer");
const updatecontainer = document.querySelector(".updatecontainer");
const totalAmount = document.querySelector(".totalAmount");
const rowinfo = document.querySelector(".rowinfo");
const rowUpdate = document.querySelector(".rowUpdate");

const user = [];
const buttonArray = [];
totalrowcontainer.textContent = "No expenses Yet";
rowUpdate.textContent = "No expenses Yet";

let i = 0;

addButton.addEventListener("click", function () {
  // collecting details
  let inputDescription = description.value;
  let inputAmount = +amount.value;
  let inputCategory = category.value;
  let inputDate = date.value;

  //checking inputAmount and informing USER of any errors!

  if (
    Number.isFinite(inputAmount) &&
    inputAmount > 0 &&
    inputDescription !== "" &&
    inputCategory !== ""
  ) {
    inputAmount = `$${inputAmount}`;
    if (i === 0) {
      //   totalrowcontainer.innerHTML = "";
      updatecontainer.innerHTML = "";
    }

    //converting category to lowerCase
    inputCategory = inputCategory.toLowerCase();

    //now lets check if the USER entered a category which exits

    const isThereCategory = user.some(function (el) {
      return el.category === inputCategory;
    });

    // if the USER entered a category thatexists;

    if (isThereCategory) {
      const obj = {
        description: inputDescription,
        amount: inputAmount,
        category: inputCategory,
        date: inputDate,
      };

      user.push(obj);

      totalrowcontainer.innerHTML = "";

      user
        .sort(function (a, b) {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        })
        .forEach(function (obj) {
          const html = `<div class="rowinfo">
                    <div class="date1${obj.category}${obj.date}">${obj.date}</div>
                    <div class="${obj.category}${obj.Date}">${obj.category}</div>
                    <div class="reason${obj.category}${obj.date}">${obj.description}</div>
                    <div class="inamount${obj.category}${obj.date}">${obj.amount}</div>
                    <button class="delete/${obj.category}/${obj.date}">Delete</button>
                    </div>`;

          totalrowcontainer.insertAdjacentHTML("beforeend", html);
        });

      buttonArray.push(
        document.querySelector(`.delete${obj.category}${obj.date}`),
      );

      const updatedValue = user
        .filter(function (obj) {
          if (obj.category === inputCategory) return obj;
        })
        .reduce(function (acc, obj) {
          return acc + Number(obj.amount.slice("1"));
        }, 0);

      console.log(updatedValue);

      document.querySelector(`.amount${inputCategory}`).textContent =
        updatedValue;

      const realtotalAmount = user.reduce(function (acc, obj) {
        return acc + Number(obj.amount.slice("1"));
      }, 0);

      totalAmount.textContent = realtotalAmount;
    }

    //if the user entered a category that doesnt exist;
    if (!isThereCategory) {
      //then we have to push the new object into the user array, update the expense list , create a new row in the total area

      //push into the user array
      const obj = {
        description: inputDescription,
        amount: inputAmount,
        category: inputCategory,
        date: inputDate,
      };

      user.push(obj);

      //update the expense list and total list

      totalrowcontainer.innerHTML = "";

      user
        .sort(function (a, b) {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        })
        .forEach(function (obj) {
          const html = `<div class="rowinfo">
                    <div class="date1${obj.category}${obj.date}">${obj.date}</div>
                    <div class="${obj.category}${obj.Date}">${obj.category}</div>
                    <div class="reason${obj.category}${obj.date}">${obj.description}</div>
                    <div class="inamount${obj.category}${obj.date}">${obj.amount}</div>
                    <button class="delete/${obj.category}/${obj.date}">Delete</button>
                    </div>`;

          totalrowcontainer.insertAdjacentHTML("beforeend", html);
        });

      buttonArray.push(
        document.querySelector(`.delete${obj.category}${obj.date}`),
      );

      const innerhtml = `<div class="rowUpdate">
                        <div class="${inputCategory}">${inputCategory}</div>
                        <div class="amount${inputCategory}">${inputAmount}</div>
                        </div>`;

      updatecontainer.insertAdjacentHTML("beforeend", innerhtml);

      const realtotalAmount = user.reduce(function (acc, obj) {
        return acc + Number(obj.amount.slice("1"));
      }, 0);

      totalAmount.textContent = realtotalAmount;
    }
  } else if (
    !Number.isFinite(inputAmount) ||
    inputAmount < 0 ||
    inputAmount === ""
  ) {
    //showing the USER an error message ! // and of course the function for this click ends!
    realerror.textContent = "Enter a Real Number!";
  } else if (inputDescription === "") {
    realerror.textContent = "!!!enter a description";
  } else if (inputCategory === "") {
    realerror.textContent = "!!!!enter a category";
  }

  i++;
});

// Listen on the container that ALREADY exists on the page
totalrowcontainer.addEventListener("click", function (e) {
  // 1. Ignore clicks that aren't on a Delete button
  if (!e.target.className.startsWith("delete/")) return;

  // 2. Get item and date from the button's class (not textContent, which is "Delete")
  const [name, item, date] = e.target.className.split("/");

  // 3. Find the matching item (return true/false, not the index)
  const indexToDelete = user.findIndex(function (obj) {
    return obj.category === item && obj.date === date;
  });

  // 4. Remove it and redraw the list
  if (indexToDelete !== -1) {
    user.splice(indexToDelete, 1);

    totalrowcontainer.innerHTML = "";
    user
      .sort(function (a, b) {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      })
      .forEach(function (obj) {
        const html = `<div class="rowinfo">
                      <div class="date1${obj.category}${obj.date}">${obj.date}</div>
                      <div class="${obj.category}${obj.date}">${obj.category}</div>
                      <div class="reason${obj.category}${obj.date}">${obj.description}</div>
                      <div class="inamount${obj.category}${obj.date}">${obj.amount}</div>
                      <button class="delete/${obj.category}/${obj.date}">Delete</button>
                    </div>`;
        totalrowcontainer.insertAdjacentHTML("beforeend", html);

        const realtotalAmount = user.reduce(function (acc, obj) {
          return acc + Number(obj.amount.slice("1"));
        }, 0);

        totalAmount.textContent = realtotalAmount;
      });
  }
});

// console.log(buttonArray);

// buttonArray.forEach(function (button) {
//   const [name, item, date] = button.className.split("/");

//   console.log(item, date);
//   button.addEventListener("click", function () {
//     console.log("hi");
//     const objtodelte = user.findIndex(function (obj, i) {
//       if (obj.category === item && obj.date === date) return i;
//     });

//     user.splice(objtodelte, 1);

//     totalrowcontainer.innerHTML = "";

//     user.forEach(function (obj) {
//       const html = `<div class="rowinfo">
//                     <div class="date1${obj.category}${obj.date}">${obj.date}</div>
//                     <div class="${obj.category}${obj.Date}">${obj.category}</div>
//                     <div class="reason${obj.category}${obj.date}">${obj.description}</div>
//                     <div class="inamount${obj.category}${obj.date}">${obj.amount}</div>
//                     <button class="delete/${obj.category}/${obj.date}">Delete</button>
//                     </div>`;

//       totalrowcontainer.insertAdjacentHTML("beforeend", html);
//     });
//   });
// });

//RETURN AN INDEX BASED ON THE RETURNED CONDITIONS , REDUCE BASED ON RETURNED CONDTIONS , FIND BASED ON RETURNED CONDTIIONS
