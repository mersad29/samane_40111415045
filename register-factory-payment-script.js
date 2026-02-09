// Factory Payment Page JavaScript

// DOM Elements
const createPaymentBtn = document.getElementById('createPaymentBtn');
const modal = document.getElementById('paymentModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const cancelBtn = document.getElementById('cancelBtn');
const paymentForm = document.getElementById('paymentForm');
const paymentTableBody = document.getElementById('paymentTableBody');
const searchInput = document.getElementById('searchInput');

// Current data storage
let paymentRecords = [
  {
    id: 1,
    year: '1402',
    title: 'Factory Payment - Q1',
    factory: 'Industrial Factory A',
    amount: '$50,000',
    date: '2024-01-15'
  }
];

let nextId = 2;

// Open Modal
function openModal() {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
  paymentForm.reset();
}

// Add Event Listeners for Modal
createPaymentBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Handle Form Submission
// paymentForm.addEventListener('submit', (e) => {
//   e.preventDefault();

//   const year = document.getElementById('agriculturalYear').value;
//   const title = document.getElementById('paymentTitle').value;
//   const factory = document.getElementById('factoryName').value;
//   const amount = document.getElementById('amount').value;
//   const date = document.getElementById('paymentDate').value;

//   if (year && title && factory && amount && date) {
//     const newRecord = {
//       id: nextId++,
//       year,
//       title,
//       factory,
//       amount: `$${parseFloat(amount).toLocaleString()}`,
//       date
//     };

//     paymentRecords.push(newRecord);
//     renderTable();
//     closeModal();
//     console.log('[v0] New payment record added:', newRecord);
//   }
// });

// Render Table
function renderTable(filteredRecords = null) {
  const records = filteredRecords || paymentRecords;
  
  paymentTableBody.innerHTML = '';

  if (records.length === 0) {
    paymentTableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 30px; color: #999;">No factory payments found</td></tr>';
    return;
  }

  records.forEach(record => {
    const row = document.createElement('tr');
    row.setAttribute('data-id', record.id);
    row.innerHTML = `
      <td>${record.year}</td>
      <td>${record.title}</td>
      <td>${record.factory}</td>
      <td>${record.amount}</td>
      <td>${record.date}</td>
      <td>
        <button class="btn-delete" title="Delete" data-id="${record.id}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </td>
    `;
    paymentTableBody.appendChild(row);
  });

  // Add delete event listeners
  addDeleteListeners();
}

// Add Delete Event Listeners
function addDeleteListeners() {
  const deleteButtons = document.querySelectorAll('.btn-delete');
  deleteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = parseInt(btn.getAttribute('data-id'));
      deleteRecord(id);
    });
  });
}

// Delete Record
function deleteRecord(id) {
  if (confirm('Are you sure you want to delete this factory payment record?')) {
    paymentRecords = paymentRecords.filter(record => record.id !== id);
    renderTable();
    console.log('[v0] Record deleted with ID:', id);
  }
}

// Search Functionality
searchInput.addEventListener('keyup', () => {
  const searchTerm = searchInput.value.toLowerCase();
  
  if (searchTerm.trim() === '') {
    renderTable();
  } else {
    const filtered = paymentRecords.filter(record => 
      record.year.toLowerCase().includes(searchTerm) ||
      record.title.toLowerCase().includes(searchTerm) ||
      record.factory.toLowerCase().includes(searchTerm) ||
      record.amount.toLowerCase().includes(searchTerm) ||
      record.date.toLowerCase().includes(searchTerm)
    );
    renderTable(filtered);
  }
});

// Initialize Dropdowns from main script
document.addEventListener('DOMContentLoaded', () => {
  // Initialize sidebar dropdowns if not already done
  const dropdownMenus = document.querySelectorAll('.menu-item.dropdown');
  dropdownMenus.forEach(menu => {
    const toggle = menu.querySelector('.menu-item-text') || menu;
    if (!menu.querySelector('.submenu-open')) {
      toggle.addEventListener('click', (e) => {
        if (e.target === menu.querySelector('.dropdown-icon') || e.target === toggle) {
          const submenu = menu.querySelector('.submenu');
          const icon = menu.querySelector('.dropdown-icon');
          
          submenu.style.maxHeight = submenu.style.maxHeight ? null : submenu.scrollHeight + 'px';
          icon.style.transform = submenu.style.maxHeight ? 'rotate(180deg)' : 'rotate(0deg)';
        }
      });
    }
  });

  // Initial table render
  renderTable();
});



// get all factories
const GET_FACTORY_API_URL = "https://edu-api.havirkesht.ir/factory_payment/?sort_by=updated_at&sort_order=desc&crop_year_id=13&crop_year_id=13";

async function loadData() {
    const tableBody = document.getElementById("table-body");
    const token = localStorage.getItem("authToken");
  
    if (!token) {
      tableBody.innerHTML = `<tr><td colspan="3" class="error">توکن یافت نشد</td></tr>`;
      return;
    }
  
    try {
      const response = await fetch(GET_FACTORY_API_URL, {
        method: "GET",
        headers: {
          "Authorization": "Bearer " + token,
          "Content-Type": "application/json"
        }
      });
  
      if (!response.ok) throw new Error("HTTP Error " + response.status);
  
      const data = await response.json();
      // console.log("API Response:", data);
  
      // اگر API مستقیم آرایه برگرداند
    //   const items = Array.isArray(data) ? data : Array.isArray(data.results) ? data.results : [];
      const items = data.items;

      // console.log("API Response2:", items);
  
      tableBody.innerHTML = "";
  
      if (items.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="3">داده‌ای وجود ندارد</td></tr>`;
        return;
      }
  
      items.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
        <td data-id="${item.id ?? "-"}" id="data-id" style="display: none, margin: 0px;">${item.id ?? "-"}</td>
          <td>
          <td>${item.crop_year_name ?? "-"}</td>
          <td>${item.title ?? "-"}</td>
          <td>${item.factory_name ?? "-"}</td>
          <td>${item.price ?? "-"}</td>
          <td>${item.date ?? "-"}</td>
          <td>${item.created_at ?? "-"}</td>
          
      <button class="delete-btn">حذف</button>
    </td>
    
        `;
        
        tableBody.appendChild(row);
      });
      // <td id="delete_btn" class="actions-column">
      //                               <button id="delete_btn" class="delete-btn" title="Delete">
      //                                   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      //                                       <polyline points="3 6 5 6 21 6"></polyline>
      //                                       <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
      //                                       <line x1="10" y1="11" x2="10" y2="17"></line>
      //                                       <line x1="14" y1="11" x2="14" y2="17"></line>
      //                                   </svg>
      //                               </button>
      //                           </td>
  
    } catch (error) {
      console.error(error);
      tableBody.innerHTML = `<tr><td colspan="3" class="error">خطا در بارگذاری اطلاعات</td></tr>`;
    }
  }
  
  document.addEventListener("DOMContentLoaded", loadData);


  
//Factory list
//get all factories
const token = localStorage.getItem("authToken");
console.log(token)

async function loadFactories() {
    try {
        const response = await fetch("https://edu-api.havirkesht.ir/factory/?page=1&size=50", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        const data = await response.json();
        console.log("Full API Response:", data);

        const select = document.getElementById("factoryName");
        select.innerHTML = '<option value="">-- انتخاب کارخانه --</option>';

        if (Array.isArray(data.items)) {
            data.items.forEach(factory => {
                const option = document.createElement("option");
                option.value = factory.id ?? "";
                option.textContent = factory.factory_name ?? "بدون نام";
                select.appendChild(option);
            });
        } else {
            console.error("items is not an array:", data.items);
        }

    } catch (error) {
        console.error("Fetch Error:", error);
    }
}
async function loadAgriculturalYears() {
  try {
      const response = await fetch("https://edu-api.havirkesht.ir/crop-year/?page=1&size=50", {
          headers: { "Authorization": `Bearer ${token}` }
      });

      const data = await response.json();

      const select = document.getElementById("agriculturalYear");
      select.innerHTML = '<option value="">-- انتخاب سال --</option>';

      if (Array.isArray(data.items)) {
          data.items.forEach(year => {
              const option = document.createElement("option");
              option.value = year.id;
              option.textContent = year.crop_year_name;   // اگر فیلد نامش چیز دیگری است اصلاح کن
              select.appendChild(option);
          });
      }

  } catch (error) {
      console.error("Year Error:", error);
  }
}

loadFactories();
loadAgriculturalYears();


//Create factory payment
  // const API_URL = "https://edu-api.havirkesht.ir/factory_payment/";
  // const token2 = localStorage.getItem("authToken");

  // document.getElementById("modal-submit-btn").addEventListener("click", async function() {
  //   const paymentTitle = document.getElementById("paymentTitle").value.trim();
  //   const factoryId = document.getElementById("factoryName").value.trim();
  //   const amount = document.getElementById("amount").value.trim();
  //   const paymentDate = document.getElementById("paymentDate").value.trim();
  //   const agriculturalYearId = document.getElementById("agriculturalYear").value.trim();
  //   const messageEl = document.getElementById("message");
  //   console.log(paymentDate)
  
  //   if (!paymentTitle) {
  //     messageEl.innerText = "لطفاً مقدار را وارد کنید";
  //     messageEl.style.color = "red";
  //     return;
  //   }
  
  //   const token2 = localStorage.getItem("authToken");
  //   if (!token2) {
  //     messageEl.innerText = "توکن یافت نشد - لطفاً دوباره لاگین کنید";
  //     messageEl.style.color = "red";
  //     return;
  //   }
  
  //   try {
  //     const response = await fetch(API_URL, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         "Authorization": `Bearer ${token2}`
  //       },
  //       body: JSON.stringify({
  //         title: paymentTitle,
  //         crop_year_id: parseInt(agriculturalYearId, 10),
  //         factory_id: parseInt(factoryId, 10),
  //         date: paymentDate,
  //         price: parseFloat(amount)// نام فیلد را مطابق API تنظیم کن
  //       })
  //     });
  
  //     if (!response.ok) {
  //       const err = await response.json();
  //       throw new Error(err.message || "خطا در ثبت اطلاعات");
  //     }
  
  //     messageEl.innerText = "✅ ثبت با موفقیت انجام شد";
  //     messageEl.style.color = "green";
  //     document.getElementById("cropYearInput").value = ""; // خالی کردن input بعد از ثبت
  
  //   } catch (error) {
  //     console.error(error);
  //     messageEl.innerText = "خطا لطفا دوباره تلاش کنید";
  //     console.log("erorr")
  //     messageEl.style.color = "red";
  //   }
  // });
  
  document.getElementById("paymentForm")
  .addEventListener("submit", async function (e) {
  
      e.preventDefault();
  
      const token = localStorage.getItem("authToken");
      if (!token) {
          alert("No token found");
          return;
      }
  
      const data = {
          crop_year_id: Number(document.getElementById("agriculturalYear").value),
          factory_id: Number(document.getElementById("factoryName").value),
          title: document.getElementById("paymentTitle").value,
          date: document.getElementById("paymentDate").value,
          price: Number(document.getElementById("amount").value)
      };
  
      try {
          const response = await fetch(
              "https://edu-api.havirkesht.ir/factory_payment/",
              {
                  method: "POST",
                  headers: {
                      "Content-Type": "application/json",
                      "Authorization": `Bearer ${token}`
                  },
                  body: JSON.stringify(data)
              }
          );
  
          if (!response.ok) {
              throw new Error("Request failed");
          }
  
          const result = await response.json();
          console.log("Success:", result);
          alert("Payment ثبت شد");
  
      } catch (error) {
          console.error(error);
          alert("Error submitting data");
      }
  });


  //Create factory payment
  // const API_URL = "https://edu-api.havirkesht.ir/factory_payment/";
  // const token2 = localStorage.getItem("authToken");

  // document.getElementById("modal-submit-btn").addEventListener("click", async function() {
  //   const paymentTitle = document.getElementById("paymentTitle").value.trim();
  //   const factoryId = document.getElementById("factoryName").value.trim();
  //   const amount = document.getElementById("amount").value.trim();
  //   const paymentDate = document.getElementById("paymentDate").value.trim();
  //   // let dateValue = document.getElementById("paymentDate").value; // "2026-02-07"
  //   // dateValue = dateValue.replace(/-/g, "/");  
  //   const agriculturalYearId = document.getElementById("agriculturalYear").value.trim();
  //   console.log(paymentTitle)
  //   const messageEl = document.getElementById("message");
  
  //   if (!paymentTitle) {
  //     messageEl.innerText = "لطفاً مقدار را وارد کنید";
  //     messageEl.style.color = "red";
  //     return;
  //   }
  
  //   const token2 = localStorage.getItem("authToken");
  //   if (!token2) {
  //     messageEl.innerText = "توکن یافت نشد - لطفاً دوباره لاگین کنید";
  //     messageEl.style.color = "red";
  //     return;
  //   }
  
  //   try {
  //     const response = await fetch(API_URL, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         "Authorization": `Bearer ${token2}`
  //       },
  //       body: JSON.stringify({
  //         title: paymentTitle,
  //         crop_year_id: parseInt(agriculturalYearId, 10),
  //         factory_id: parseInt(factoryId, 10),
  //         date: paymentDate,
  //         price: parseFloat(amount)// نام فیلد را مطابق API تنظیم کن
  //       })
  //     });
  
  //     if (!response.ok) {
  //       const err = await response.json();
  //       throw new Error(err.message || "خطا در ثبت اطلاعات");
  //     }
  
  //     messageEl.innerText = "✅ ثبت با موفقیت انجام شد";
  //     messageEl.style.color = "green";
  //     document.getElementById("cropYearInput").value = ""; // خالی کردن input بعد از ثبت
  
  //   } catch (error) {
  //     console.error(error);
  //     messageEl.innerText = "✅ ثبت با موفقیت انجام شد";
  //     messageEl.style.color = "red";
  //   }
  // });


  //Delete 

document.addEventListener("DOMContentLoaded", function() {
  const tableBody = document.getElementById("table-body");
  const token = localStorage.getItem("authToken");

  if (!token) {
    alert("توکن یافت نشد!");
    return;
  }

  tableBody.addEventListener("click", async function(e) {
    if (!e.target.classList.contains("delete-btn")) return;

    const row = e.target.closest("tr");
    const idTd = row.querySelector("td"); // اولین td که آیدی داخل آن است
    const id = idTd ? idTd.innerText.trim() : null;

    if (!id) {
      alert("آیدی رکورد یافت نشد");
      return;
    }

    if (!confirm("آیا مطمئن هستید می‌خواهید این رکورد حذف شود؟")) return;

    try {
      const response = await fetch(`https://edu-api.havirkesht.ir/factory_payment/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": "Bearer " + token
        }
      });

      if (!response.ok) throw new Error("خطا در حذف رکورد");

      row.remove(); // حذف ردیف از جدول
      alert("✅ رکورد حذف شد");

    } catch (error) {
      console.error(error);
      alert("❌ خطا در حذف رکورد");
    }
  });
});
