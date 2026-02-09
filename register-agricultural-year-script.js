// Initialize dropdown menus on page load
document.addEventListener('DOMContentLoaded', function () {
    initializeDropdownMenus();
    initializeModalFunctionality();
    initializeTableFunctionality();
    initializeSearch();
    initializeYearDropdown();
});

// Initialize sidebar dropdown menus
function initializeDropdownMenus() {
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

    dropdownToggles.forEach((toggle) => {
        toggle.addEventListener('click', function (e) {
            e.preventDefault();
            const parent = this.closest('.nav-item');
            const dropdownMenu = parent.querySelector('.dropdown-menu');
            const arrow = this.querySelector('.dropdown-arrow');

            if (!dropdownMenu) return;

            // Close other dropdowns
            document.querySelectorAll('.nav-item').forEach((item) => {
                if (item !== parent) {
                    const otherMenu = item.querySelector('.dropdown-menu');
                    const otherArrow = item.querySelector('.dropdown-arrow');
                    if (otherMenu) {
                        otherMenu.style.display = 'none';
                    }
                    if (otherArrow) {
                        otherArrow.style.transform = 'rotate(0deg)';
                    }
                }
            });

            // Toggle current dropdown
            const isOpen = dropdownMenu.style.display === 'block';
            dropdownMenu.style.display = isOpen ? 'none' : 'block';
            if (arrow) {
                arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(90deg)';
            }
        });
    });
}

// Initialize modal functionality
function initializeModalFunctionality() {
    const createBtn = document.getElementById('create-btn');
    const createModal = document.getElementById('create-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalCloseBtn = document.querySelector('.modal-close');
    const modalCancelBtn = document.getElementById('modal-cancel-btn');
    const modalSubmitBtn = document.getElementById('modal-submit-btn');
    const yearNameInput = document.getElementById('year-name-input');

    // Open modal
    createBtn.addEventListener('click', function () {
        createModal.classList.remove('hidden');
        modalOverlay.classList.remove('hidden');
        yearNameInput.focus();
    });

    // Close modal
    function closeModal() {
        createModal.classList.add('hidden');
        modalOverlay.classList.add('hidden');
        yearNameInput.value = '';
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalCancelBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Submit modal
    modalSubmitBtn.addEventListener('click', function () {
        const yearName = yearNameInput.value.trim();

        if (yearName === '') {
            alert('لطفاً نام سال را وارد کنید');
            return;
        }

        // Add new row to table
        const tableBody = document.getElementById('table-body');
        const newRow = document.createElement('tr');
        const today = new Date().toLocaleDateString('fa-IR');

        newRow.innerHTML = `
            <td class="actions-column">
                <button class="delete-btn" title="حذف">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </td>
            <td>${today}</td>
            <td>${yearName}</td>
        `;

        tableBody.appendChild(newRow);

        // Add delete functionality to new row
        const deleteBtn = newRow.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', function () {
            if (confirm('آیا مطمئن هستید می‌خواهید این رکورد را حذف کنید؟')) {
                newRow.remove();
            }
        });

        // Update dropdown with new year
        const dropdown = document.getElementById('agricultural-year-select');
        const option = document.createElement('option');
        option.value = yearName;
        option.textContent = yearName;
        dropdown.appendChild(option);

        closeModal();
    });

    // Allow Enter key to submit
    yearNameInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            modalSubmitBtn.click();
        }
    });
}

// Initialize table delete functionality
function initializeTableFunctionality() {
    const deleteButtons = document.querySelectorAll('.delete-btn');

    deleteButtons.forEach((btn) => {
        btn.addEventListener('click', function () {
            const row = this.closest('tr');
            if (confirm('Are you sure you want to delete this record?')) {
                row.remove();
            }
        });
    });
}

// Initialize year dropdown selection
function initializeYearDropdown() {
    const dropdown = document.getElementById('agricultural-year-select');
    const displaySpan = document.getElementById('selected-year-display');

    if (dropdown) {
        dropdown.addEventListener('change', function () {
            if (this.value) {
                // displaySpan.textContent = `انتخاب شده: ${this.value}`;
                displaySpan.textContent = `انتخاب شده: ${this.options[this.selectedIndex].text}`;
            } else {
                displaySpan.textContent = '';
            }
        });
    }
}

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('table-search');
    const tableBody = document.getElementById('table-body');

    if (!searchInput || !tableBody) return;

    searchInput.addEventListener('keyup', function () {
        const searchTerm = this.value.toLowerCase();
        const rows = tableBody.querySelectorAll('tr');

        rows.forEach((row) => {
            // Get the last cell (which contains the agricultural year in our column order)
            const cells = row.querySelectorAll('td');
            const yearCell = cells[cells.length - 1]; // Last column is the year
            const yearText = yearCell ? yearCell.textContent.toLowerCase() : '';

            if (yearText.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

  // Handle dropdown selection
document.addEventListener('DOMContentLoaded', function () {
  const dropdown = document.getElementById('agricultural-year-select');
  const displaySpan = document.getElementById('selected-year-display');
  console.log(dropdown)
  dropdown.addEventListener('change', function () {
      if (this.value) {
          // displaySpan.textContent = `Selected: ${this.value}`;
          displaySpan.textContent = this.options[this.selectedIndex].text;
          localStorage.setItem("crop_year_selected", displaySpan.textContent);
          
      } else {
          displaySpan.textContent = '';
      }
  });
});


// get all crops
const GET_CROP_API_URL = "https://edu-api.havirkesht.ir/crop-year/?page=1&size=50";

async function loadData() {
    const tableBody = document.getElementById("table-body");
    const token = localStorage.getItem("authToken");
  
    if (!token) {
      tableBody.innerHTML = `<tr><td colspan="3" class="error">توکن یافت نشد</td></tr>`;
      return;
    }
  
    try {
      const response = await fetch(GET_CROP_API_URL, {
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
        const select = document.getElementById("agricultural-year-select");
        const option = document.createElement("option");
        option.value = item.id;        // اگر id داری
        option.textContent = item.crop_year_name; // فیلد سال از API
        select.appendChild(option);
        // document.getElementById("ccrb").innerText = current_contractor_remaining_balance;
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${item.crop_year_name ?? "-"}</td>
          <td>${item.created_at ?? "-"}</td>
          <td data-id="${item.id ?? "-"}" id="data-id" style="display: none;">${item.id ?? "-"}</td>
          
                                <td>
      <button class="delete-btn">حذف</button>
    </td>
        `;
        tableBody.appendChild(row);
      });
  
    } catch (error) {
      console.error(error);
      tableBody.innerHTML = `<tr><td colspan="3" class="error">خطا در بارگذاری اطلاعات</td></tr>`;
    }
  }
  
  document.addEventListener("DOMContentLoaded", loadData);


  // Create new crop year
  const API_URL = "https://edu-api.havirkesht.ir/crop-year/";

  document.getElementById("modal-submit-btn").addEventListener("click", async function() {
    const inputValue = document.getElementById("year-name-input").value.trim();
    console.log(inputValue)
    const messageEl = document.getElementById("message");
  
    if (!inputValue) {
      messageEl.innerText = "لطفاً مقدار را وارد کنید";
      messageEl.style.color = "red";
      return;
    }
  
    const token = localStorage.getItem("authToken");
    if (!token) {
      messageEl.innerText = "توکن یافت نشد - لطفاً دوباره لاگین کنید";
      messageEl.style.color = "red";
      return;
    }
  
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({
          crop_year_name: inputValue // نام فیلد را مطابق API تنظیم کن
        })
      });
  
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "خطا در ثبت اطلاعات");
      }
  
      messageEl.innerText = "✅ ثبت با موفقیت انجام شد";
      messageEl.style.color = "green";
      document.getElementById("cropYearInput").value = ""; // خالی کردن input بعد از ثبت
  
    } catch (error) {
      console.error(error);
      messageEl.innerText = "❌ خطا در ثبت اطلاعات";
      messageEl.style.color = "red";
    }
  });
  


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
        const response = await fetch(`https://edu-api.havirkesht.ir/crop-year/${id}`, {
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
  
