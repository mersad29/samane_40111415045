// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeDropdowns();
    initializeSearch();
    initializeHamburger();
});

function initializeDropdowns() {
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(event) {
            event.preventDefault();
            
            // Toggle active state
            const isActive = this.classList.contains('active');
            
            // Close all other dropdowns
            document.querySelectorAll('.dropdown-toggle.active').forEach(other => {
                if (other !== this) {
                    other.classList.remove('active');
                    const nextMenu = other.nextElementSibling;
                    if (nextMenu && nextMenu.classList.contains('dropdown-menu')) {
                        nextMenu.style.display = 'none';
                    }
                }
            });
            
            // Toggle current dropdown
            this.classList.toggle('active');
            const dropdownMenu = this.nextElementSibling;
            if (dropdownMenu && dropdownMenu.classList.contains('dropdown-menu')) {
                dropdownMenu.style.display = isActive ? 'none' : 'block';
            }
        });
    });
}

function initializeSearch() {
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');

    if (!searchBtn || !searchInput) return;

    // Search button click handler
    searchBtn.addEventListener('click', function() {
        const searchQuery = searchInput.value.trim();
        if (searchQuery) {
            console.log('[v0] Searching for:', searchQuery);
        }
    });

    // Allow search on Enter key
    searchInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            searchBtn.click();
        }
    });
}

function initializeHamburger() {
    const hamburger = document.getElementById('hamburger');
    const sidebarNav = document.querySelector('.sidebar-nav');

    if (!hamburger || !sidebarNav) return;

    hamburger.addEventListener('click', function() {
        sidebarNav.style.display = sidebarNav.style.display === 'none' ? 'block' : 'none';
        hamburger.classList.toggle('active');
    });
}

// get user API

function parseJwt(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  }
  
  async function loadUsername() {
    const token = localStorage.getItem("authToken");
    if (!token) return;
  
    const decoded = parseJwt(token);
    const userId = decoded.user_id || decoded.sub;
  
    try {
      const response = await fetch(`https://edu-api.havirkesht.ir/users/${userId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
      });
  
      const data = await response.json();
      console.log(data.username)
  
      // assuming API returns { username: "..." }
      document.getElementById("user_name").innerText = data.username;
  
    } catch (err) {
      console.error(err);
    }
  }
  
  loadUsername();

//GET Full Report
const REPORT_API = "https://edu-api.havirkesht.ir/report-full/?crop_year_id=13";

    async function loadRemainingBalance() {
      const token = localStorage.getItem("authToken");
      if (!token) {
        window.location.href = "login.html";
        return;
      }

      try {
        const response = await fetch(REPORT_API, {
          method: "POST",
          headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({}) // اگر API نیاز به payload دارد، اینجا اضافه کنید
        });

        if (!response.ok) {
          throw new Error("خطا در دریافت گزارش");
        }

        const data = await response.json();

    const crop_year_selected = localStorage.getItem("crop_year_selected");
    document.getElementById("cyn").innerText = crop_year_selected;
    document.getElementById("ccrb").innerText = data.current_contractor_remaining_balance;
    document.getElementById("fcc").innerText = data.farmers_commitment_count;
    document.getElementById("total_delivered_tonnage").innerText = data.total_delivered_tonnage;
    document.getElementById("total_farmers_debt").innerText = data.total_farmers_debt;
    document.getElementById("total_farmers_receivable").innerText = data.total_farmers_receivable;
    document.getElementById("farmers_remaining_settlement").innerText = data.farmers_remaining_settlement;
    document.getElementById("contractor_fee").innerText = data.contractor_fee;
    document.getElementById("contractor_seed_profit").innerText = data.contractor_seed_profit;
    document.getElementById("contractor_pesticide_profit").innerText = data.contractor_pesticide_profit;
    document.getElementById("overall_contractor_status").innerText = data.overall_contractor_status;
    // document.getElementById("report_generated_at").innerText = data.report_generated_at;

      } catch (error) {
        console.error("Error loading balance:", error);
        document.getElementById("remainingBalance").innerText = "خطا در بارگذاری موجودی";
      }
    }

    document.addEventListener("DOMContentLoaded", loadRemainingBalance);


