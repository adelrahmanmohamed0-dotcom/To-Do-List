// عناصر ال DOM
let task = document.getElementById("task");
let btn = document.querySelector(".btn");
let search = document.querySelector(".search");
let text = document.querySelector(".text");
let clear = document.querySelector(".clear");

// تحميل المهام عند فتح الصفحة
document.addEventListener("DOMContentLoaded", getTasks);

btn.addEventListener("click", addTask);
clear.addEventListener("click", clearAll);
search.addEventListener("keyup", filterTask);

//------------------------functions-------------------------------

// اضافة مهمة
function addTask() {
  let taskValue = task.value.trim();
  if (taskValue === "") {
    alert("اضف مهمة!");
    return;
  }

  // الحصول على التاريخ والوقت الحالي
  let now = new Date();

  // اليوم بالعربي
  let dayArabic = now.toLocaleDateString("ar-EG", { weekday: "long" });

  // التاريخ: يوم / شهر (رقم) / سنة
  let day = String(now.getDate()).padStart(2, "0");
  let month = String(now.getMonth() + 1).padStart(2, "0"); // الشهر يبدأ من 0
  let year = now.getFullYear();

  // الوقت: ساعة + دقيقة بصيغة 12 + (ص/م)
  let hours = now.getHours();
  let minutes = String(now.getMinutes()).padStart(2, "0");
  let ampm = hours >= 12 ? "م" : "ص"; 
  hours = hours % 12 || 12; // تحويل لـ 12 ساعة
  let time = `${hours}:${minutes} ${ampm}`;

  // دمج اليوم بالعربي مع التاريخ والوقت
  let dateString = `${dayArabic}، ${day}/${month}/${year} - ${time}`;

  // إنشاء مهمة جديدة فيها id + النص + completed + التاريخ
  let newTask = {
    id: Date.now(),
    text: taskValue,
    completed: false,
    date: dateString,
  };

  createTask(newTask);
  storeTask(newTask);

  task.value = "";
}

// انشاء عنصر مهمة
function createTask(taskObj) {
  let li = document.createElement("li");

  // نحط الـ id في data attribute
  li.setAttribute("data-id", taskObj.id);

  // لو المهمة متشطبّة من قبل كده
  if (taskObj.completed) {
    li.classList.add("completed");
  }

  // محتوى المهمة (النص + التاريخ)
  let spanText = document.createElement("span");
  spanText.textContent = taskObj.text;

  let spanDate = document.createElement("small");
  spanDate.textContent = ` (${taskObj.date})`;
  spanDate.style.marginLeft = "10px";
  spanDate.style.color = "gray";

  li.appendChild(spanText);
  li.appendChild(spanDate);

  // التشطيب على العنصر
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    toggleCompleted(taskObj.id);
  });

  // زرار المسح
  let delet = document.createElement("button");
  delet.textContent = "X";
  delet.classList.add("delete");
  delet.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    removeLocal(taskObj.id); // المسح حسب الـ id
  });

  li.appendChild(delet);
  text.appendChild(li);
}

// مسح الكل
function clearAll() {
  text.innerHTML = "";
  localStorage.removeItem("tasks");
}

// زرار البحث
function filterTask(e) {
  let textt = e.target.value.toLowerCase();
  document.querySelectorAll(".text li").forEach((taskin) => {
    if (taskin.firstChild.textContent.toLowerCase().includes(textt)) {
      taskin.style.display = "flex";
    } else {
      taskin.style.display = "none";
    }
  });
}

// تخزين فى اللوكل
function storeTask(taskObj) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(taskObj);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// تحميل المهام
function getTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((t) => {
    createTask(t);
  });
}

// مسح من اللوكل
function removeLocal(taskId) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => t.id !== taskId);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// تحديث حالة completed
function toggleCompleted(taskId) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map((t) => {
    if (t.id === taskId) {
      t.completed = !t.completed;
    }
    return t;
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
