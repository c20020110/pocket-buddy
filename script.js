// ===== Pocket Buddy 語言設定 =====

let currentLanguage =
  localStorage.getItem("pocketBuddyLanguage") || "zh";


// ===== Pocket Buddy 頁面切換 =====

const features = document.querySelectorAll(".feature");

const featureSection = document.querySelector(".feature-section");
const recordPage = document.querySelector("#recordPage");
const budgetPage = document.querySelector("#budgetPage");
const mealPage = document.querySelector("#mealPage");
const caloriePage = document.querySelector("#caloriePage");
const calorieBackHome = document.querySelector("#calorieBackHome");
const mealBackHome = document.querySelector("#mealBackHome");

const backHome = document.querySelector("#backHome");
const budgetBackHome = document.querySelector("#budgetBackHome");

const bottomNavLinks = document.querySelectorAll(".bottom-nav a");

// 顯示首頁
function showHome() {
  featureSection.hidden = false;
  recordPage.hidden = true;
  budgetPage.hidden = true;
  mealPage.hidden = true;
caloriePage.hidden = true;
  updateNavigation("首頁");
}

// 顯示記帳頁面
function showRecord() {
  featureSection.hidden = true;
  recordPage.hidden = false;
  budgetPage.hidden = true;
mealPage.hidden = true;
caloriePage.hidden = true;

  updateNavigation("記帳");
}

// 顯示預算頁面
function showBudget() {
  featureSection.hidden = true;
  recordPage.hidden = true;
  budgetPage.hidden = false;
mealPage.hidden = true;
caloriePage.hidden = true;

  updateNavigation("預算");
}

// 顯示 AI 三餐推薦頁面
function showMeal() {
  featureSection.hidden = true;
  recordPage.hidden = true;
  budgetPage.hidden = true;
  caloriePage.hidden = true;
  mealPage.hidden = false;
  updateNavigation("三餐");
}

// 顯示熱量管理頁面
function showCalorie() {
  featureSection.hidden = true;
  recordPage.hidden = true;
  budgetPage.hidden = true;
  mealPage.hidden = true;
  caloriePage.hidden = false;
  updateNavigation("熱量");
}

// 熱量頁面返回首頁
calorieBackHome.addEventListener("click", showHome);


// 返回首頁
mealBackHome.addEventListener("click", showHome);

// 更新底部導覽列
function updateNavigation(page) {
  bottomNavLinks.forEach((link) => {
    const label = link.querySelector("span")?.textContent.trim();

    link.classList.toggle("active", label === page);
  });
}

// 回到首頁
backHome.addEventListener("click", showHome);
budgetBackHome.addEventListener("click", showHome);



// 點擊首頁功能
features.forEach((feature) => {
  feature.addEventListener("click", () => {
    const page = feature.dataset.page;

    if (page === "記帳") {
      showRecord();
    } else if (page === "預算") {
      showBudget();
} else if (page === "三餐") {
  showMeal();
} else if (page === "熱量") {
  showCalorie();
} else {
      alert(`你選擇了「${page}」功能！\n這個功能將在下一階段製作。`);
    }
  });
});

// 點擊返回首頁
backHome.addEventListener("click", showHome);



// 點擊底部導覽列
bottomNavLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const page = link.textContent.trim();

    if (page.includes("首頁")) {
      event.preventDefault();
      showHome();
    } else if (page.includes("記帳")) {
      event.preventDefault();
      showRecord();
    } else if (page.includes("三餐")) {
      event.preventDefault();
      showMeal();
    } else if (page.includes("熱量")) {
      event.preventDefault();
      showCalorie();
    }
  });
});


// ===== Pocket Buddy 智慧記帳功能 =====

// 目前選擇的紀錄類型
let recordType = "expense";
// 目前查看的月份
let selectedMonth = getToday().slice(0, 7);
let editingRecordId = null;

// 從 LocalStorage 讀取舊紀錄
let records = [];

try {
  records = JSON.parse(
    localStorage.getItem("pocketBuddyRecords") || "[]"
  );

  if (!Array.isArray(records)) {
    records = [];
  }
} catch (error) {
  records = [];
}

// 取得頁面上的按鈕與輸入欄位
const expenseType = document.querySelector("#expenseType");
const incomeType = document.querySelector("#incomeType");

const recordAmount = document.querySelector("#recordAmount");
const recordCategory = document.querySelector("#recordCategory");
const recordDate = document.querySelector("#recordDate");
const recordNote = document.querySelector("#recordNote");

const saveRecord = document.querySelector("#saveRecord");
const recordList = document.querySelector("#recordList");

// 設定預設日期為今天
function getToday() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

recordDate.value = getToday();

// 切換支出與收入
expenseType.addEventListener("click", () => {
  recordType = "expense";

  expenseType.classList.add("active");
  incomeType.classList.remove("active");
updateCalorieFields();
});

incomeType.addEventListener("click", () => {
  recordType = "income";

  incomeType.classList.add("active");
  expenseType.classList.remove("active");
updateCalorieFields();
});

// 控制飲食熱量欄位顯示
function updateCalorieFields() {
  const shouldShow =
    recordType === "expense" &&
    recordCategory.value === "飲食";

  calorieFields.hidden = !shouldShow;
}
recordCategory.addEventListener("change", updateCalorieFields);
updateCalorieFields();


// 取得熱量估算欄位
const calorieFoodName = document.getElementById("calorieFoodName");
const recordCalories = document.getElementById("recordCalories");
const estimateCalories = document.getElementById("estimateCalories");


// 餐點熱量估算
estimateCalories.addEventListener("click", () => {
  const foodName = calorieFoodName.value.trim();

  if (!foodName) {
    alert("請先輸入餐點名稱！");
    return;
  }

  const calorieDatabase = [
    { keywords: ["雞腿便當", "排骨便當"], calories: 750 },
    { keywords: ["滷肉飯"], calories: 550 },
    { keywords: ["牛肉麵"], calories: 650 },
    { keywords: ["水餃"], calories: 500 },
    { keywords: ["炒飯"], calories: 600 },
    { keywords: ["炒麵"], calories: 550 },
    { keywords: ["蛋餅"], calories: 300 },
    { keywords: ["三明治"], calories: 350 },
    { keywords: ["珍珠奶茶"], calories: 500 },
    { keywords: ["奶茶"], calories: 250 },
    { keywords: ["拿鐵"], calories: 180 },
    { keywords: ["雞胸肉"], calories: 200 },
    { keywords: ["沙拉"], calories: 250 },
    { keywords: ["泡麵"], calories: 450 }
  ];


// 優先查詢使用者自訂食物資料庫
const customFood = customFoodDatabase.find((food) =>
  foodName.includes(food.name) || food.name.includes(foodName)
);

console.log("輸入的餐點名稱：", foodName);
console.log("找到的自訂食物：", customFood);

// 如果自訂資料庫找不到，再查詢內建資料庫
const matchedFood = calorieDatabase.find((food) =>
  food.keywords.some((keyword) => foodName.includes(keyword))
);

if (customFood) {
  recordCalories.value = customFood.calories;
console.log("自訂食物熱量：", customFood.calories);
console.log("填入欄位後的熱量：", recordCalories.value);
} else if (matchedFood) {
  recordCalories.value = matchedFood.calories;
} else {
  recordCalories.value = 500;
  alert("目前沒有這項餐點的資料，先以 500 大卡作為暫時估值，請依實際份量自行調整！");
}

});



// 儲存紀錄
saveRecord.addEventListener("click", () => {
  const amount = Number(recordAmount.value);
  const category = recordCategory.value;
  const date = recordDate.value;
  const note = recordNote.value.trim();

  // 檢查資料
  if (!Number.isFinite(amount) || amount <= 0) {
    alert("請輸入正確的金額！");
    return;
  }

  if (!date) {
    alert("請選擇日期！");
    return;
  }

// 取得原本的紀錄（如果目前是編輯）
const oldRecord =
  editingRecordId !== null
    ? records.find((record) => record.id === editingRecordId)
    : null;

// 建立新紀錄
const newRecord = {
  ...(oldRecord || {}),
  id: editingRecordId !== null ? editingRecordId : Date.now(),
  type: recordType,
  amount: amount,
  category: category,
  date: date,
  note: note,

  // 儲存飲食熱量
  foodName:
    recordType === "expense" && category === "飲食"
      ? calorieFoodName.value.trim()
      : "",

  calories:
    recordType === "expense" && category === "飲食"
      ? Number(recordCalories.value) || 0
      : 0
};


// 判斷目前是新增還是編輯
if (editingRecordId !== null) {

  // 更新原本的紀錄
  records = records.map((record) =>
    record.id === editingRecordId
      ? newRecord
      : record
  );

  editingRecordId = null;

  saveRecord.textContent = "＋ 儲存紀錄";

} else {

  // 新增一筆紀錄
  records.push(newRecord);

}

// 儲存到瀏覽器
localStorage.setItem(
  "pocketBuddyRecords",
  JSON.stringify(records)
);

// 清空輸入欄位
recordAmount.value = "";
recordNote.value = "";
calorieFoodName.value = "";
recordCalories.value = "";
recordDate.value = getToday();

recordType = "expense";
expenseType.classList.add("active");
incomeType.classList.remove("active");

  // 更新畫面
  renderRecords();

  alert("紀錄已成功儲存！♡");
});


// 顯示所有紀錄
function renderRecords() {
  const isEnglish = currentLanguage === "en";

  recordList.replaceChildren();

  if (records.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.textContent = isEnglish
      ? "No records yet ♡"
      : "目前還沒有紀錄 ♡";

    recordList.appendChild(emptyMessage);
  }

  // 分類中英文對照
  const categoryNames = {
    "飲食": "Food",
    "交通": "Transportation",
    "購物": "Shopping",
    "娛樂": "Entertainment",
    "生活用品": "Daily Essentials",
    "學習": "Education",
    "其他": "Others"
  };

  // 篩選本月紀錄
  const monthlyRecords = records.filter((record) =>
    record.date.startsWith(selectedMonth)
  );

  // 新的紀錄顯示在最上面
  const sortedRecords = [...monthlyRecords].sort((a, b) =>
    b.date.localeCompare(a.date) || b.id - a.id
  );

  sortedRecords.forEach((record) => {
    const item = document.createElement("div");
    item.className = "record-item";

    const info = document.createElement("div");

    // 分類名稱
    const title = document.createElement("strong");
    title.textContent = isEnglish
      ? (categoryNames[record.category] || record.category)
      : record.category;

    // 日期與備註
    const detail = document.createElement("p");
    detail.textContent =
      `${record.date}${record.note ? " · " + record.note : ""}`;

    info.appendChild(title);
    info.appendChild(detail);

    // 金額
    const amount = document.createElement("strong");
    const isIncome = record.type === "income";

    amount.className = isIncome ? "income" : "expense";
    amount.textContent =
      `${isIncome ? "+" : "-"}$${Number(record.amount).toLocaleString("zh-TW")}`;

    // 編輯按鈕
    const editButton = document.createElement("button");
    editButton.textContent = isEnglish ? "Edit" : "編輯";
    editButton.className = "edit-record";

    editButton.addEventListener("click", () => {
      // 將原本資料帶回輸入欄位
      recordType = record.type;

      recordAmount.value = record.amount;
      recordCategory.value = record.category;
      recordDate.value = record.date;
      recordNote.value = record.note || "";

      // 帶回原本的餐點名稱與熱量
      calorieFoodName.value = record.foodName || "";
      recordCalories.value = record.calories || "";

      // 更新熱量欄位顯示
      updateCalorieFields();

      // 更新收入與支出按鈕
      expenseType.classList.toggle("active", recordType === "expense");
      incomeType.classList.toggle("active", recordType === "income");

      // 暫存正在編輯的紀錄 ID
      editingRecordId = record.id;

      // 更改儲存按鈕文字
      saveRecord.textContent = isEnglish ? "Save Changes" : "儲存修改";

      // 滾動到輸入表單
      document.querySelector(".record-form").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    // 刪除按鈕
    const deleteButton = document.createElement("button");
    deleteButton.textContent = isEnglish ? "Delete" : "刪除";
    deleteButton.className = "delete-record";

    deleteButton.addEventListener("click", () => {
      const confirmed = confirm(
        isEnglish
          ? "Are you sure you want to delete this record?"
          : "確定要刪除這筆紀錄嗎？"
      );

      if (!confirmed) return;

      records = records.filter((item) => item.id !== record.id);

      localStorage.setItem(
        "pocketBuddyRecords",
        JSON.stringify(records)
      );

      renderRecords();
    });

    // 顯示所有內容
    item.appendChild(info);
    item.appendChild(amount);
    item.appendChild(editButton);
    item.appendChild(deleteButton);

    recordList.appendChild(item);
  });

  // 計算本月收入
  const income = monthlyRecords
    .filter((record) => record.type === "income")
    .reduce((sum, record) => sum + Number(record.amount), 0);

  // 計算本月支出
  const expense = monthlyRecords
    .filter((record) => record.type === "expense")
    .reduce((sum, record) => sum + Number(record.amount), 0);

  const balance = income - expense;

  document.querySelector("#totalIncome").textContent =
    `+$${income.toLocaleString("zh-TW")}`;

  document.querySelector("#totalExpense").textContent =
    `-$${expense.toLocaleString("zh-TW")}`;

  document.querySelector("#totalBalance").textContent =
    `${balance < 0 ? "-$" : "$"}${Math.abs(balance).toLocaleString("zh-TW")}`;

  renderCategoryAnalysis();
}




function renderCategoryAnalysis() {

  // 只統計目前月份的支出
  const expenses = records.filter((record) =>
    record.date.startsWith(selectedMonth) &&
    record.type === "expense"
  );

  // 計算總支出
  const total = expenses.reduce((sum, record) =>
    sum + Number(record.amount), 0
  );

  analysisTotal.textContent =
    `$${total.toLocaleString("zh-TW")}`;

  // 沒有支出紀錄
  if (expenses.length === 0) {
    categoryList.innerHTML = "<p>目前還沒有消費紀錄 ♡</p>";
    return;
  }

  // 統計分類金額
  const categoryTotals = {};

  expenses.forEach((record) => {
    const category = record.category;

    categoryTotals[category] =
      (categoryTotals[category] || 0) +
      Number(record.amount);
  });

  // 金額由大到小排列
  const sortedCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1]);

  const colors = [
    "#c58e72",
    "#a89b77",
    "#82927c",
    "#9b8ba8",
    "#b7a58d",
    "#bd987e",
    "#8d9b9a"
  ];

  // 顯示分類
  categoryList.innerHTML = sortedCategories.map(
    ([category, amount], index) => {

      const percentage = (amount / total) * 100;

      return `
        <div class="category-row">
          <div class="category-info">
            <span>${category}</span>
            <span>
              $${amount.toLocaleString("zh-TW")}
              (${percentage.toFixed(1)}%)
            </span>
          </div>

          <div class="category-bar">
            <div
              class="category-fill"
              style="
                width: ${percentage}%;
                background: ${colors[index % colors.length]};
              "
            ></div>
          </div>
        </div>
      `;
    }
  ).join("");
}

// 網頁開啟時載入紀錄
renderRecords();


// ===== 月份切換功能 =====

const prevMonth = document.querySelector("#prevMonth");
const nextMonth = document.querySelector("#nextMonth");
const currentMonthLabel = document.querySelector("#currentMonthLabel");

// 更新月份標題
function updateMonthLabel() {
  const [year, month] = selectedMonth.split("-");

  if (currentLanguage === "en") {
    const date = new Date(Number(year), Number(month) - 1);

    const monthName = date.toLocaleString("en-US", {
      month: "long"
    });

    currentMonthLabel.textContent = `${monthName} ${year}`;
  } else {
    currentMonthLabel.textContent =
      `${year} 年 ${Number(month)} 月`;
  }
}

// 切換月份
function changeMonth(amount) {
  const [year, month] = selectedMonth.split("-").map(Number);

  const newDate = new Date(year, month - 1 + amount, 1);

  const newYear = newDate.getFullYear();
  const newMonth = String(newDate.getMonth() + 1).padStart(2, "0");

  selectedMonth = `${newYear}-${newMonth}`;

  // 保留原本日期的日數
  const currentDay = recordDate.value
    ? Number(recordDate.value.split("-")[2])
    : new Date().getDate();

  // 避免日期超過該月份的最後一天
  const lastDay = new Date(
    newYear,
    newDate.getMonth() + 1,
    0
  ).getDate();

  const day = String(
    Math.min(currentDay, lastDay)
  ).padStart(2, "0");

recordDate.value = `${selectedMonth}-${day}`;

updateSelectedDateLabel(); // 同步更新日期按鈕文字

updateMonthLabel();
renderRecords();
}

// 上個月
prevMonth.addEventListener("click", () => {
  changeMonth(-1);
});

// 下個月
nextMonth.addEventListener("click", () => {
  changeMonth(1);
});

// 初始顯示
updateMonthLabel();

// ===== 消費分類統計 =====
function renderCategoryAnalysis() {

  // 只統計目前月份的支出
  const expenses = records.filter((record) =>
    record.date.startsWith(selectedMonth) &&
    record.type === "expense"
  );

  // 計算本月總支出
  const total = expenses.reduce((sum, record) =>
    sum + Number(record.amount), 0
  );

  analysisTotal.textContent = `$${total.toLocaleString("zh-TW")}`;

  // 沒有支出紀錄時
  if (expenses.length === 0) {
    categoryList.innerHTML = "<p>目前還沒有消費紀錄 ♡</p>";
    return;
  }

  // 統計每個分類的金額
  const categoryTotals = {};

  expenses.forEach((record) => {
    const category = record.category;

    categoryTotals[category] =
      (categoryTotals[category] || 0) +
      Number(record.amount);
  });

  // 依照金額由大到小排列
  const sortedCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1]);

  // 分類顏色
  const colors = [
    "#c58e72",
    "#a89b77",
    "#82927c",
    "#9b8ba8",
    "#b7a58d",
    "#bd987e",
    "#8d9b9a"
  ];

  // 顯示分類統計
  categoryList.innerHTML = sortedCategories.map(
    ([category, amount], index) => {

      const percentage = (amount / total) * 100;

      return `
        <div class="category-row">
          <div class="category-info">
            <span>${category}</span>
            <span>
              $${amount.toLocaleString("zh-TW")}
              (${percentage.toFixed(1)}%)
            </span>
          </div>

          <div class="category-bar">
            <div
              class="category-fill"
              style="
                width: ${percentage}%;
                background: ${colors[index % colors.length]};
              "
            ></div>
          </div>
        </div>
      `;
    }
  ).join("");
}

// ===== Pocket Buddy 自訂手帳月曆 =====

const calendarToggle = document.querySelector("#calendarToggle");
const calendarPopup = document.querySelector("#calendarPopup");
const calendarPrev = document.querySelector("#calendarPrev");
const calendarNext = document.querySelector("#calendarNext");
const calendarMonth = document.querySelector("#calendarMonth");
const calendarDays = document.querySelector("#calendarDays");
const selectedDateLabel = document.querySelector("#selectedDateLabel");

// 月曆目前顯示的月份
let calendarViewDate = new Date();

// 更新日期按鈕上的文字
function updateSelectedDateLabel() {
  if (!recordDate.value) {
    selectedDateLabel.textContent =
      currentLanguage === "en" ? "Select Date" : "選擇日期";
    return;
  }

  const [year, month, day] = recordDate.value.split("-");

  if (currentLanguage === "en") {
    const date = new Date(recordDate.value + "T00:00:00");

    selectedDateLabel.textContent = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  } else {
    selectedDateLabel.textContent =
      `${year} 年 ${Number(month)} 月 ${Number(day)} 日`;
  }
}

  
// 顯示月曆
function renderCalendar() {
  const year = calendarViewDate.getFullYear();
  const month = calendarViewDate.getMonth();

if (currentLanguage === "en") {
  const monthName = calendarViewDate.toLocaleString("en-US", {
    month: "long"
  });

  calendarMonth.textContent = `${monthName} ${year}`;
} else {
  calendarMonth.textContent =
    `${year} 年 ${month + 1} 月`;
}

  calendarDays.replaceChildren();

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  // 補上月份開始前的空格
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("button");
    empty.type = "button";
    empty.className = "empty";
    empty.disabled = true;
    calendarDays.appendChild(empty);
  }

  const today = getToday();

  // 建立每一天的按鈕
  for (let day = 1; day <= lastDate; day++) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = day;


    const dateString =
      `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    if (dateString === today) {
      button.classList.add("today");
    }

    if (dateString === recordDate.value) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      recordDate.value = dateString;

      updateSelectedDateLabel();
      renderCalendar();

      calendarPopup.hidden = true;
    });

    calendarDays.appendChild(button);
  }
}

// 點擊日期欄，開啟月曆
calendarToggle.addEventListener("click", () => {
  if (recordDate.value) {
    const [year, month] = recordDate.value.split("-").map(Number);
    calendarViewDate = new Date(year, month - 1, 1);
  }

  renderCalendar();
  updateSelectedDateLabel();
  calendarPopup.hidden = !calendarPopup.hidden;
});


// 月曆切換月份，同步更新選取日期
function changeCalendarMonth(amount) {
  const [year, month, day] = recordDate.value.split("-").map(Number);

  const newDate = new Date(year, month - 1 + amount, 1);
  const newYear = newDate.getFullYear();
  const newMonth = newDate.getMonth() + 1;

  // 取得新月份最後一天
  const lastDay = new Date(
    newYear,
    newMonth,
    0
  ).getDate();

  // 保留原本日期，必要時調整至月底
  const newDay = Math.min(day, lastDay);

  recordDate.value =
    `${newYear}-${String(newMonth).padStart(2, "0")}-${String(newDay).padStart(2, "0")}`;

  calendarViewDate = new Date(newYear, newMonth - 1, 1);

 updateSelectedDateLabel();

// 同步上方記帳月份與統計
selectedMonth =
  `${newYear}-${String(newMonth).padStart(2, "0")}`;

updateMonthLabel();
renderRecords();

renderCalendar();
}

// 上一個月
calendarPrev.addEventListener("click", () => {
  changeCalendarMonth(-1);
});

// 下一個月
calendarNext.addEventListener("click", () => {
  changeCalendarMonth(1);
});


// 初始化
updateSelectedDateLabel();
renderCalendar();
// ===== Pocket Buddy 每月預算儲存 =====

const monthlyBudgetInput = document.querySelector("#monthlyBudget");
const saveBudgetButton = document.querySelector("#saveBudget");

// 預算總覽顯示元素
const budgetTotal = document.querySelector("#budgetTotal");
const budgetUsed = document.querySelector("#budgetUsed");
const budgetRemaining = document.querySelector("#budgetRemaining");
const budgetProgressBar = document.querySelector("#budgetProgressBar");
const budgetProgressText = document.querySelector("#budgetProgressText");

// 分類預算元素
const budgetCategory = document.querySelector("#budgetCategory");
const categoryBudgetAmount = document.querySelector("#categoryBudgetAmount");
const saveCategoryBudget = document.querySelector("#saveCategoryBudget");
const categoryBudgetList = document.querySelector("#categoryBudgetList");

// 讀取已儲存的預算
let budgets = {};

try {
  budgets = JSON.parse(
    localStorage.getItem("pocketBuddyBudgets") || "{}"
  );
} catch (error) {
  budgets = {};
}

// 讀取各月份的分類預算
let categoryBudgets = {};

try {
  categoryBudgets = JSON.parse(
    localStorage.getItem("pocketBuddyCategoryBudgets") || "{}"
  );
} catch (error) {
  categoryBudgets = {};
}

// 載入目前月份的預算
function loadBudget() {
  monthlyBudgetInput.value = budgets[selectedMonth] || "";
}

// 進入預算頁面時載入
const originalShowBudget = showBudget;

showBudget = function () {
  originalShowBudget();
  loadBudget();
  renderBudget();
  renderCategoryBudgets();
};

// ===== 更新首頁本月剩餘生活費 =====
function updateHomeBudget() {
console.log("updateHomeBudget 已經執行！");

  const total = Number(budgets[selectedMonth] || 0);

  const used = records
    .filter((record) =>
      record.type === "expense" &&
      record.date.startsWith(selectedMonth)
    )
    .reduce((sum, record) => sum + Number(record.amount), 0);

  const remaining = total - used;

// 更新首頁預算進度條
const progress = document.querySelector(".budget-progress");

if (progress) {
  const percentage = total > 0
    ? Math.min((used / total) * 100, 100)
    : 0;

  progress.style.width = `${percentage}%`;
  progress.style.backgroundColor = "#80604a";
}

  const remainingBudgetElement =
    document.getElementById("remainingBudget");

  if (remainingBudgetElement) {
    remainingBudgetElement.textContent =
      `$${remaining.toLocaleString()}`;
  }
}

// 網頁載入後更新首頁預算
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", updateHomeBudget);
} else {
  updateHomeBudget();
}

// 更新預算總覽
function renderBudget() {
  const total = Number(budgets[selectedMonth] || 0);

  // 計算本月所有支出
  const used = records
    .filter((record) =>
      record.type === "expense" &&
      record.date.startsWith(selectedMonth)
    )
    .reduce((sum, record) => sum + Number(record.amount), 0);

  const remaining = total - used;

 // 更新金額
  budgetTotal.textContent = `$${total.toLocaleString()}`;
  budgetUsed.textContent = `$${used.toLocaleString()}`;
  budgetRemaining.textContent = `$${remaining.toLocaleString()}`;

  // 更新進度條
  const percentage = total > 0
    ? Math.min((used / total) * 100, 100)
    : 0;

  budgetProgressBar.style.width = `${percentage}%`;

// 根據預算使用比例改變進度條顏色
if (used > total && total > 0) {
  budgetProgressBar.style.backgroundColor = "#B96B5D";
} else if (percentage >= 80) {
  budgetProgressBar.style.backgroundColor = "#C49A50";
} else {
  budgetProgressBar.style.backgroundColor = "#8D9B76";
}


  // 更新提示文字
  const isEnglish = currentLanguage === "en";

  if (total === 0) {
    budgetProgressText.textContent = isEnglish
      ? "Please set your monthly budget first ♡"
      : "請先設定本月預算 ♡";

  } else if (used > total) {
    budgetProgressText.textContent = isEnglish
      ? "You've exceeded your budget. Remember to adjust your upcoming expenses!"
      : "已超出預算，記得調整接下來的支出！";

  } else if (percentage >= 80) {
    budgetProgressText.textContent = isEnglish
      ? "You're getting close to your budget limit. Keep an eye on your spending!"
      : "快接近預算上限囉，稍微留意花費！";

  } else {
    budgetProgressText.textContent = isEnglish
      ? "You're doing amazing! Keep up the good work~ ♡"
       : "目前控制得很好，繼續保持~";
  }
}


// 儲存目前月份的預算
saveBudgetButton.addEventListener("click", () => {
  const amount = Number(monthlyBudgetInput.value);

  if (!amount || amount <= 0) {
    alert("請輸入大於 0 的預算金額 ♡");
    return;
  }

  budgets[selectedMonth] = amount;

  localStorage.setItem(
  "pocketBuddyBudgets",
  JSON.stringify(budgets)
);

renderBudget();
updateHomeBudget();

alert("本月預算已儲存成功！♡");
});


// 顯示分類預算清單與使用狀況
function renderCategoryBudgets() {
  const currentBudgets = categoryBudgets[selectedMonth] || {};

  categoryBudgetList.replaceChildren();

  const categories = Object.entries(currentBudgets);

  const isEnglish = currentLanguage === "en";

  if (categories.length === 0) {
    categoryBudgetList.textContent = isEnglish
      ? "No category budgets yet"
      : "目前還沒有分類預算";
    return;
  }

  const categoryNames = {
    "飲食": "Food",
    "交通": "Transportation",
    "購物": "Shopping",
    "娛樂": "Entertainment",
    "生活用品": "Daily Essentials",
    "學習": "Education",
    "其他": "Others"
  };

  categories.forEach(([category, amount]) => {

    const used = records
      .filter((record) =>
        record.type === "expense" &&
        record.date.startsWith(selectedMonth) &&
        record.category === category
      )
      .reduce((sum, record) => sum + Number(record.amount), 0);

    const remaining = Number(amount) - used;

    const item = document.createElement("div");
    item.className = "category-budget-item";

    const title = document.createElement("h3");
    title.textContent = isEnglish
      ? (categoryNames[category] || category)
      : category;

    const detail = document.createElement("p");
    detail.textContent = isEnglish
      ? `Budget $${Number(amount).toLocaleString()} | Spent $${used.toLocaleString()}`
      : `預算 $${Number(amount).toLocaleString()}｜已用 $${used.toLocaleString()}`;

    const result = document.createElement("p");

    if (remaining < 0) {
      result.textContent = isEnglish
        ? `Over budget by $${Math.abs(remaining).toLocaleString()}`
        : `已超支 $${Math.abs(remaining).toLocaleString()}`;
    } else {
      result.textContent = isEnglish
        ? `Remaining $${remaining.toLocaleString()}`
        : `剩餘 $${remaining.toLocaleString()}`;
    }

    // 計算預算使用比例
    const percentage = Number(amount) > 0
      ? Math.min((used / Number(amount)) * 100, 100)
      : 0;

    // 建立進度條
    const progress = document.createElement("div");
    progress.className = "category-budget-progress";

    const progressBar = document.createElement("div");
    progressBar.className = "category-budget-progress-bar";
    progressBar.style.width = `${percentage}%`;

    progress.appendChild(progressBar);

    // 建立操作按鈕區
    const actions = document.createElement("div");
    actions.className = "category-budget-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = isEnglish ? "✎ Edit" : "✎ 編輯";
    editButton.className = "category-budget-edit";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = isEnglish ? "🗑 Delete" : "🗑 刪除";
    deleteButton.className = "category-budget-delete";

    actions.append(editButton, deleteButton);

    // 編輯分類預算
    editButton.addEventListener("click", () => {
      const input = prompt(
        isEnglish
          ? `Enter the new budget for "${categoryNames[category] || category}":`
          : `請輸入「${category}」的新預算金額：`,
        amount
      );

      if (input === null) return;

      const newAmount = Number(input);

      if (!Number.isFinite(newAmount) || newAmount <= 0) {
        alert(isEnglish
          ? "Please enter a valid amount greater than 0!"
          : "請輸入大於 0 的有效金額！");
        return;
      }

      const total = Number(budgets[selectedMonth] || 0);

      const allocated = Object.entries(
        categoryBudgets[selectedMonth]
      )
        .filter(([name]) => name !== category)
        .reduce((sum, [, value]) => sum + Number(value), 0);

      const available = total - allocated;

      if (newAmount > available) {
        alert(
          isEnglish
            ? `This exceeds the available budget! Maximum available: $${Math.max(available, 0).toLocaleString()}`
            : `超出可分配額度囉！目前最多只能安排 $${Math.max(available, 0).toLocaleString()} ♡`
        );
        return;
      }

      categoryBudgets[selectedMonth][category] = newAmount;

      localStorage.setItem(
        "pocketBuddyCategoryBudgets",
        JSON.stringify(categoryBudgets)
      );

      renderCategoryBudgets();

      alert(isEnglish
        ? "Category budget updated successfully!"
        : "分類預算修改成功！♡");
    });

    // 刪除分類預算
    deleteButton.addEventListener("click", () => {
      const confirmed = confirm(
        isEnglish
          ? "Are you sure you want to delete this category budget?"
          : "確定要刪除這個分類預算嗎？"
      );

      if (!confirmed) return;

      delete categoryBudgets[selectedMonth][category];

      localStorage.setItem(
        "pocketBuddyCategoryBudgets",
        JSON.stringify(categoryBudgets)
      );

      renderCategoryBudgets();
    });

    item.append(title, detail, progress, result, actions);
    categoryBudgetList.appendChild(item);
  });
}

// 儲存分類預算
saveCategoryBudget.addEventListener("click", () => {
  const category = budgetCategory.value;
  const amount = Number(categoryBudgetAmount.value);

  // 檢查是否已設定總預算
  const total = Number(budgets[selectedMonth] || 0);

  if (total <= 0) {
    alert("請先設定並儲存本月總預算，才能安排分類額度 ♡");
    return;
  }

  // 檢查分類預算金額
  if (!amount || amount <= 0) {
    alert("請輸入大於 0 的分類預算金額！");
    return;
  }

  if (!categoryBudgets[selectedMonth]) {
    categoryBudgets[selectedMonth] = {};
  }

  // 計算其他分類已分配的金額
  const currentBudgets = categoryBudgets[selectedMonth];

  const allocated = Object.entries(currentBudgets)
    .filter(([name]) => name !== category)
    .reduce((sum, [, value]) => sum + Number(value), 0);

  // 計算剩餘可分配額度
  const available = total - allocated;
console.log("目前月份：", selectedMonth);
console.log("總預算：", total);
console.log("分類預算資料：", currentBudgets);
console.log("已分配金額：", allocated);
console.log("剩餘可分配：", available);

  // 檢查是否超過總預算
  if (amount > available) {
    alert(
      `本月可分配的預算已經用完囉！\n目前剩餘可安排金額：$${Math.max(available, 0).toLocaleString()}\n請調整現有分類，或增加總預算再試試吧 ♡`
    );
    return;
  }

  // 儲存分類預算
  categoryBudgets[selectedMonth][category] = amount;

  localStorage.setItem(
    "pocketBuddyCategoryBudgets",
    JSON.stringify(categoryBudgets)
  );

  renderCategoryBudgets();

  alert(`${category}分類預算已儲存成功！`);
});


// ===== Pocket Buddy 餐點資料庫 =====

const mealDatabase = [
  // 中式
  { name: "蛋餅", type: "中式", price: 35, tags: ["蛋", "麵粉"] },
  { name: "飯糰", type: "中式", price: 40, tags: ["米", "蛋"] },
  { name: "雞肉便當", type: "中式", price: 90, tags: ["雞肉", "米"] },
  { name: "滷肉飯", type: "中式", price: 55, tags: ["豬肉", "米"] },
  { name: "水餃", type: "中式", price: 70, tags: ["豬肉", "麵粉"] },
  { name: "蔬菜炒飯", type: "中式", price: 75, tags: ["蛋", "蔬菜", "米"] },

  // 日式
  { name: "日式咖哩飯", type: "日式", price: 100, tags: ["雞肉", "米"] },
  { name: "鮭魚飯糰", type: "日式", price: 45, tags: ["魚", "米"] },
  { name: "親子丼", type: "日式", price: 110, tags: ["雞肉", "蛋", "米"] },
  { name: "烏龍麵", type: "日式", price: 85, tags: ["麵粉"] },
  { name: "壽司", type: "日式", price: 120, tags: ["魚", "米"] },

  // 韓式
  { name: "韓式拌飯", type: "韓式", price: 100, tags: ["牛肉", "蛋", "蔬菜", "米"] },
  { name: "韓式豆腐鍋", type: "韓式", price: 120, tags: ["豆腐", "海鮮"] },

  // 西式
  { name: "火腿蛋吐司", type: "西式", price: 50, tags: ["豬肉", "蛋", "麵包"] },
  { name: "雞肉三明治", type: "西式", price: 65, tags: ["雞肉", "麵包"] },
  { name: "奶油義大利麵", type: "西式", price: 120, tags: ["牛奶", "麵粉"] },

  // 輕食
  { name: "雞胸肉沙拉", type: "輕食", price: 100, tags: ["雞肉", "蔬菜"] },
  { name: "蔬菜蛋吐司", type: "輕食", price: 55, tags: ["蛋", "蔬菜", "麵包"] },
  { name: "優格水果碗", type: "輕食", price: 85, tags: ["牛奶", "水果"] }
];


 // ===== 使用者自訂食物資料庫 =====

let customFoodDatabase = JSON.parse(
  localStorage.getItem("pocketBuddyCustomFoods") || "[]"
);
console.log("目前自訂食物資料：", customFoodDatabase);

// 儲存使用者新增的食物
function saveCustomFoodDatabase() {
  localStorage.setItem(
    "pocketBuddyCustomFoods",
    JSON.stringify(customFoodDatabase)
  );
}


// 新增使用者自訂食物
document.getElementById("addCustomFood").addEventListener("click", () => {
  const name = document.getElementById("customFoodName").value.trim();
  const calories = Number(document.getElementById("customFoodCalories").value);
  const type = document.getElementById("customFoodType").value;

  if (!name) {
    alert(
  currentLanguage === "zh"
    ? "請輸入食物名稱！"
    : "Please enter a food name!"
);
    return;
  }

  if (document.getElementById("customFoodCalories").value === "" || calories < 0 || !Number.isFinite(calories)) {
    alert("請輸入有效的熱量！");
    return;
  }

  customFoodDatabase.push({
    name: name,
    calories: calories,
    type: type
  });

  saveCustomFoodDatabase();
renderCustomFoodList();

// 網頁載入時顯示已收藏的食物
renderCustomFoodList();

  document.getElementById("customFoodName").value = "";
  document.getElementById("customFoodCalories").value = "";

  alert("食物已成功收藏！♡");
});



// ===== 顯示使用者收藏的食物 =====

function renderCustomFoodList() {
  const customFoodList = document.getElementById("customFoodList");

  if (!customFoodList) return;

  customFoodList.innerHTML = "";

  if (customFoodDatabase.length === 0) {
    customFoodList.innerHTML = "<p>目前還沒有收藏的食物 ♡</p>";
    return;
  }

  customFoodDatabase.forEach((food, index) => {
    const item = document.createElement("div");
    item.className = "custom-food-item";

    const info = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = food.name;

    const detail = document.createElement("p");
    detail.textContent = `${food.type}・${food.calories} 大卡`;

    info.appendChild(name);
    info.appendChild(detail);

    // 編輯按鈕
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "編輯";

    editButton.addEventListener("click", () => {
      const newName = prompt("請輸入新的食物名稱：", food.name);
      if (newName === null) return;

      if (!newName.trim()) {
        alert("食物名稱不能空白！");
        return;
      }

      const newCalories = prompt("請輸入新的熱量：", food.calories);
      if (newCalories === null) return;

      if (newCalories.trim() === "" || !Number.isFinite(Number(newCalories)) || Number(newCalories) < 0) {
        alert("請輸入有效的熱量！");
        return;
      }

      const newType = prompt("請輸入新的分類：", food.type);
      if (newType === null) return;

      if (!newType.trim()) {
        alert("食物分類不能空白！");
        return;
      }

      customFoodDatabase[index] = {
        name: newName.trim(),
        calories: Number(newCalories),
        type: newType.trim()
      };

      saveCustomFoodDatabase();
      renderCustomFoodList();

      alert("食物資料已更新！♡");
    });

    // 刪除按鈕
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "刪除";

    deleteButton.addEventListener("click", () => {
      if (!confirm(`確定要刪除「${food.name}」嗎？`)) return;

      customFoodDatabase.splice(index, 1);

      saveCustomFoodDatabase();
      renderCustomFoodList();

      alert("食物已刪除！");
    });

    item.appendChild(info);
    item.appendChild(editButton);
    item.appendChild(deleteButton);

    customFoodList.appendChild(item);
  });
}

// 網頁載入後，自動顯示已收藏的食物
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderCustomFoodList);
} else {
  renderCustomFoodList();
}

// ===== 已收藏食物展開與收合 =====

const toggleCustomFood = document.getElementById("toggleCustomFood");
const customFoodArrow = document.getElementById("customFoodArrow");
const customFoodList = document.getElementById("customFoodList");

if (toggleCustomFood && customFoodArrow && customFoodList) {
  toggleCustomFood.addEventListener("click", () => {
    const isHidden = customFoodList.hidden;

    customFoodList.hidden = !isHidden;
    customFoodArrow.textContent = isHidden ? "⌃" : "⌄";
  });
}


// ===== AI 三餐推薦：讀取使用者條件 =====

const mealBudget = document.querySelector("#mealBudget");
const mealPreference = document.querySelector("#mealPreference");
const mealNote = document.querySelector("#mealNote");
const recommendMeal = document.querySelector("#recommendMeal");
const mealResult = document.querySelector("#mealResult");

// 點擊推薦按鈕
recommendMeal.addEventListener("click", () => {
  const budget = Number(mealBudget.value);
  const preference = mealPreference.value;
  const note = mealNote.value.trim();

  // 檢查餐費預算
  if (!budget || budget <= 0) {
    alert("請輸入今天的餐費預算喔！");
    mealBudget.focus();
    return;
  }

 // 根據飲食偏好篩選餐點
let filteredMeals = mealDatabase.filter((meal) => {
  return preference === "不限" || meal.type === preference;
});

// 檢查是否有符合的餐點
if (filteredMeals.length === 0) {
  mealResult.innerHTML = `
    <div class="meal-result-card">
      <h2>♡ 暫時找不到合適的餐點</h2>
      <p>試試其他飲食偏好吧！</p>
    </div>
  `;
  return;
}

// 顯示符合條件的餐點
mealResult.innerHTML = `
  <div class="meal-result-card">
    <h2>♡ 推薦給你的餐點</h2>
    ${filteredMeals.map((meal) => `
      <div class="meal-item">
        <h3>${meal.name}</h3>
        <p>料理類型：${meal.type}</p>
        <p>預估價格：$${meal.price}</p>
      </div>
    `).join("")}
  </div>
`;
});


/* ===== Pocket Buddy 熱量管理 ===== */

const dailyCalorieGoal = document.querySelector("#dailyCalorieGoal");
const saveCalorieGoal = document.querySelector("#saveCalorieGoal");

const calorieGoalDisplay = document.querySelector("#calorieGoal");

const calorieGoalKey = "pocketBuddyCalorieGoal";

// 熱量日記目前選擇的日期
let selectedCalorieDate = getToday();

// 日期顯示
const calorieDateLabel = document.querySelector("#calorieDateLabel");
const caloriePrevDay = document.querySelector("#caloriePrevDay");
const calorieNextDay = document.querySelector("#calorieNextDay");

// 熱量月曆需要的元素
const calorieCalendar = document.querySelector("#calorieCalendar");
const calorieCalendarMonth = document.querySelector("#calorieCalendarMonth");
const calorieCalendarDays = document.querySelector("#calorieCalendarDays");

const calorieCalendarPrev = document.querySelector("#calorieCalendarPrev");
const calorieCalendarNext = document.querySelector("#calorieCalendarNext");

// 月曆目前顯示的月份
let calorieCalendarViewDate = new Date(
  selectedCalorieDate + "T00:00:00"
);

// 繪製熱量月曆
function renderCalorieCalendar() {
  const year = calorieCalendarViewDate.getFullYear();
  const month = calorieCalendarViewDate.getMonth();

// 更新月份標題
if (currentLanguage === "en") {
  const monthName = calorieCalendarViewDate.toLocaleString("en-US", {
    month: "long"
  });

  calorieCalendarMonth.textContent = `${monthName} ${year}`;
} else {
  calorieCalendarMonth.textContent =
    `${year} 年 ${month + 1} 月`;
}  // 取得當月第一天是星期幾
  const firstDay = new Date(year, month, 1).getDay();

  // 取得當月總天數
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 清空原本日期
  calorieCalendarDays.innerHTML = "";

  // 補上月份前面的空白
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("span");
    calorieCalendarDays.appendChild(empty);
  }

  // 建立每一天
  for (let day = 1; day <= daysInMonth; day++) {
    const dateString = [
      year,
      String(month + 1).padStart(2, "0"),
      String(day).padStart(2, "0")
    ].join("-");

const button = document.createElement("button");
button.type = "button";
button.textContent = day;

// 未來日期不可選擇
if (dateString > getToday()) {
  button.disabled = true;
}

    // 標記今天
    if (dateString === getToday()) {
      button.classList.add("today");
    }

    // 標記目前選擇的日期
    if (dateString === selectedCalorieDate) {
      button.classList.add("selected");
    }

// 有飲食紀錄的日期加上小圓點
const hasFoodRecord = records.some((record) =>
  record.type === "expense" &&
  record.category === "飲食" &&
  record.date === dateString
);

if (hasFoodRecord) {
  button.classList.add("has-food-record");
}

    // 選擇日期
    button.addEventListener("click", () => {
      selectedCalorieDate = dateString;

      updateCalorieDateLabel();
      updateDailyCalories();
      renderCalorieCalendar();

      calorieCalendar.hidden = true;
    });

    calorieCalendarDays.appendChild(button);
  }
}

// 點擊日期標題，開啟或收起月曆
calorieDateLabel.addEventListener("click", () => {
  calorieCalendar.hidden = !calorieCalendar.hidden;

  if (!calorieCalendar.hidden) {
    calorieCalendarViewDate = new Date(
      selectedCalorieDate + "T00:00:00"
    );

    renderCalorieCalendar();
  }
});

// 切換月曆月份
function changeCalorieCalendarMonth(offset) {
  calorieCalendarViewDate.setMonth(
    calorieCalendarViewDate.getMonth() + offset,
    1
  );

  renderCalorieCalendar();
}

// 上個月
calorieCalendarPrev.addEventListener("click", () => {
  changeCalorieCalendarMonth(-1);
});

// 下個月
calorieCalendarNext.addEventListener("click", () => {
  changeCalorieCalendarMonth(1);
});

// 更新熱量日記日期標題
function updateCalorieDateLabel() {
  const date = new Date(selectedCalorieDate + "T00:00:00");

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if (currentLanguage === "en") {
    calorieDateLabel.textContent = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  } else {
    calorieDateLabel.textContent =
      `${year} 年 ${month} 月 ${day} 日`;
  }
}
// 切換熱量日記日期
function changeCalorieDate(offset) {
  const date = new Date(selectedCalorieDate + "T00:00:00");

  date.setDate(date.getDate() + offset);

  selectedCalorieDate = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");

  updateCalorieDateLabel();
  updateDailyCalories();
  calorieCalendarViewDate = new Date(
    selectedCalorieDate + "T00:00:00"
  );
}

// 前一天
caloriePrevDay.addEventListener("click", () => {
  changeCalorieDate(-1);
});

// 後一天
calorieNextDay.addEventListener("click", () => {
  changeCalorieDate(1);
});

// 計算今日攝取熱量
function updateDailyCalories() {
  const today = selectedCalorieDate;

  const todayCalories = records
    .filter((record) =>
      record.type === "expense" &&
      record.category === "飲食" &&
      record.date === today
    )
    .reduce((total, record) => {
      return total + (Number(record.calories) || 0);
    }, 0);

  const goal = Number(localStorage.getItem(calorieGoalKey)) || 0;

  calorieConsumedDisplay.textContent =
    todayCalories.toLocaleString() + " kcal";

  calorieRemainingDisplay.textContent =
    (goal - todayCalories).toLocaleString() + " kcal";
}

// 今日攝取與剩餘熱量
const calorieConsumedDisplay = document.querySelector("#calorieConsumed");
const calorieRemainingDisplay = document.querySelector("#calorieRemaining");

// 載入每日熱量目標
function loadCalorieGoal() {
  const savedGoal = localStorage.getItem(calorieGoalKey);

  if (savedGoal) {
    dailyCalorieGoal.value = savedGoal;
    calorieGoalDisplay.textContent =
      Number(savedGoal).toLocaleString() + " kcal";
  }
}

// 儲存每日熱量目標
saveCalorieGoal.addEventListener("click", () => {
  const goal = Number(dailyCalorieGoal.value);

  if (!goal || goal <= 0) {
    alert("請輸入正確的每日熱量目標喔！");
    dailyCalorieGoal.focus();
    return;
  }

  localStorage.setItem(calorieGoalKey, goal);

  calorieGoalDisplay.textContent =
    goal.toLocaleString() + " kcal";

  alert("每日熱量目標已儲存！♡");
});

// 開啟熱量頁面時載入目標
const originalShowCalorie = showCalorie;

showCalorie = function () {
  originalShowCalorie();

  // 每次進入熱量頁面，都回到今天
  selectedCalorieDate = getToday();

  updateCalorieDateLabel();
  loadCalorieGoal();
  updateDailyCalories();
};


// ===== Pocket Buddy 中英文切換 =====


// 取得翻譯文字
function t(key) {
  const words = {
    delete: {
      zh: "刪除",
      en: "Delete"
    },
    edit: {
      zh: "編輯",
      en: "Edit"
    },
    save: {
      zh: "儲存",
      en: "Save"
    }
  };

  return words[key]?.[currentLanguage] || key;
}

const languageToggle =
  document.getElementById("languageToggle");

// ===== 更新語言 =====
function updateLanguage() {

  // 更新一般文字
  document.querySelectorAll("[data-zh][data-en]").forEach((element) => {
    element.innerHTML = element.dataset[currentLanguage];
  });

  // 更新下拉選單文字
  document.querySelectorAll("option[data-zh][data-en]").forEach((option) => {
    option.textContent = option.dataset[currentLanguage];
  });

  // 更新輸入框提示文字
  document.querySelectorAll("[data-zh-placeholder][data-en-placeholder]").forEach((element) => {
    element.placeholder =
      element.dataset[currentLanguage + "Placeholder"];
  });

  // 更新語言切換按鈕
  if (languageToggle) {
    languageToggle.textContent =
      currentLanguage === "zh" ? "中 / EN" : "EN / 中";
  }
// 同步更新動態分類預算清單
if (typeof renderCategoryBudgets === "function") {
  renderCategoryBudgets();
}

// 同步更新動態記帳紀錄
if (typeof renderRecords === "function") {
  renderRecords();
}

// 同步更新熱量日記日期
if (typeof updateCalorieDateLabel === "function") {
  updateCalorieDateLabel();
}

// 同步更新熱量月曆
if (typeof renderCalorieCalendar === "function") {
  renderCalorieCalendar();
}
// 同步更新記帳日期
if (typeof updateSelectedDateLabel === "function") {
  updateSelectedDateLabel();
}

// 同步更新記帳月份
if (typeof updateMonthLabel === "function") {
  updateMonthLabel();
}

// 同步更新記帳月曆
if (typeof renderCalendar === "function") {
  renderCalendar();
}
}


// ===== 點擊切換語言 =====
if (languageToggle) {

  languageToggle.addEventListener("click", () => {

    currentLanguage =
      currentLanguage === "zh" ? "en" : "zh";

    localStorage.setItem(
      "pocketBuddyLanguage",
      currentLanguage
    );

    updateLanguage();

  });

}


// ===== 網頁載入時套用語言 =====
updateLanguage();
// 網頁載入時套用語言
updateLanguage();


// 網頁載入時套用語言
updateLanguage();