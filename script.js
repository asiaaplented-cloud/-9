// Initial Mock Data
let lectures = [
    {
        id: 1,
        topic: "أساسيات البرمجة",
        start: "09:00",
        end: "11:00",
        count: 20,
        present: "أحمد, محمد, سارة",
        absent: "علي, يوسف",
        payment: "completed"
    },
    {
        id: 2,
        topic: "تصميم الواجهات CSS",
        start: "12:00",
        end: "14:00",
        count: 15,
        present: "منى, هدى",
        absent: "لا يوجد",
        payment: "pending"
    }
];

function renderTable() {
    const tbody = document.querySelector('#lectureTable tbody');
    tbody.innerHTML = ""; // Clear existing rows

    lectures.forEach((lecture, index) => {
        const row = document.createElement('tr');
        
        const paymentBadge = lecture.payment === 'completed' 
            ? '<span class="badge badge-paid">مكتمل</span>' 
            : '<span class="badge badge-unpaid">غير مكتمل</span>';

        row.innerHTML = `
            <td>${lecture.topic}</td>
            <td>${lecture.start}</td>
            <td>${lecture.end}</td>
            <td>${lecture.count}</td>
            <td class="attendance-details">
                <span class="present-text"><strong>حضر:</strong> ${lecture.present}</span>
                <span class="absent-text"><strong>غاب:</strong> ${lecture.absent}</span>
            </td>
            <td>${paymentBadge}</td>
            <td><button onclick="deleteLecture(${index})" style="color:red; border:none; background:none; cursor:pointer;">حذف</button></td>
        `;
        tbody.appendChild(row);
    });
}

function addLecture() {
    // Get values from inputs
    const topic = document.getElementById('topic').value;
    const start = document.getElementById('startTime').value;
    const end = document.getElementById('endTime').value;
    const count = document.getElementById('studentCount').value;
    const present = document.getElementById('attendees').value || "لا يوجد";
    const absent = document.getElementById('absentees').value || "لا يوجد";
    const payment = document.getElementById('paymentStatus').value;

    if (topic === "" || start === "" || end === "") {
        alert("يرجى ملء البيانات الأساسية (العنوان والوقت)");
        return;
    }

    const newLecture = {
        id: Date.now(),
        topic,
        start,
        end,
        count,
        present,
        absent,
        payment
    };

    lectures.push(newLecture);
    renderTable();
    clearForm();
}

function deleteLecture(index) {
    if(confirm("هل أنت متأكد من حذف هذا السجل؟")) {
        lectures.splice(index, 1);
        renderTable();
    }
}

function clearForm() {
    document.getElementById('topic').value = '';
    document.getElementById('startTime').value = '';
    document.getElementById('endTime').value = '';
    document.getElementById('studentCount').value = '';
    document.getElementById('attendees').value = '';
    document.getElementById('absentees').value = '';
}

// Initial Render
renderTable();