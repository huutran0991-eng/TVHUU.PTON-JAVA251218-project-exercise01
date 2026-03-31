// Local Storageからデータを取得（なければ空配列）
let courses = JSON.parse(localStorage.getItem("courses")) || [];
let editIndex = -1; // -1なら追加モード、0以上なら編集モード

document.addEventListener("DOMContentLoaded", renderTable);

// --- 1. テーブルへの表示機能 ---
function renderTable() {
    const tbody = document.querySelector(".data-table tbody");
    tbody.innerHTML = ""; // 一旦クリア
    courses.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.code}</td>
                <td>${item.name}</td>
                <td>${item.time}</td>
                <td>${item.status}</td>
                <td>
                    <button class="edit-btn" onclick="openEditModal(${index})">Sửa</button>
                    <button class="delete-btn" onclick="deleteCourse(${index})">Xóa</button>
                </td>
            </tr>`;
    });
};

// --- 2. 保存機能 (Add & Update) ---

document.getElementById("saveBtn").addEventListener("click", () => {
    const code = document.getElementById("courseCode").value.trim();
    const name = document.getElementById("courseName").value.trim();
    const time = document.getElementById("courseTime").value.trim();
    const status = document.querySelector('input[name="status"]:checked').value;

    if (!code || !name || !time) return alert("Vui lòng nhập đủ thông tin!");
  
    
    const newCourse = { code, name, time, status }; //配列を設定して後で追加なのか、編集なのか、プログラミングが判断する
    //編集だと今配列の中に存在
    //新規追加だと配列の中に存在しない
    if (editIndex === -1) { //モードリセットする
        // 追加
        courses.push(newCourse);
    } else {
        // 編集（上書き）
        courses[editIndex] = newCourse;
        editIndex = -1; // モードリセット
    }

    localStorage.setItem("courses", JSON.stringify(courses)); // Local Storageへ保存
    closeModal();
    renderTable();
});

// --- 3. 削除機能 (Delete) ---
function deleteCourse(index) {
    if (confirm("Bạn chắc chắn muốn xóa?")) {
        courses.splice(index, 1); // 配列から削除
        localStorage.setItem("courses", JSON.stringify(courses));
        renderTable();
    }
}

// モーダル操作関数
function openAddModal() {
    editIndex = -1;
    document.getElementById("modalTitle").innerText = "Modal - Thêm mới khóa học";
    document.getElementById("saveBtn").innerText = "Thêm mới";
    document.getElementById("courseCode").readOnly = false;
    clearForm();
    document.getElementById("courseModal").style.display = "flex";
}

function openEditModal(index) {
    editIndex = index;
    const data = courses[index];
    document.getElementById("modalTitle").innerText = "Modal - Cập nhật khóa học";
    document.getElementById("saveBtn").innerText = "Cập nhật";

    // 値をフォームにセット
    document.getElementById("courseCode").value = data.code;
    document.getElementById("courseCode").readOnly = true; // IDは編集不可にするのが一般的
    document.getElementById("courseName").value = data.name;
    document.getElementById("courseTime").value = data.time;

    document.getElementById("courseModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("courseModal").style.display = "none";
}

function clearForm() {
    document.getElementById("courseCode").value = "";
    document.getElementById("courseName").value = "";
    document.getElementById("courseTime").value = "";
}