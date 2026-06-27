
function loadExamName() {
    $.ajax({
        url: '/load-exam-name/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let exam_list = response.data;
            let tbody = '';
            let datalistOptions = ''; // ড্রপডাউনের জন্য ভেরিয়েবল

            if (exam_list && exam_list.length > 0) {
                let uniqueNames = [];

                $.each(exam_list, function (index, a) {
                    // টেবিল রো তৈরি
                    tbody += `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${a.id}</td>
                            <td>${a.name}</td>
                            <td>
                                <button class="btn btn-sm btn-warning editBtn" data-id="${a.id}">Edit</button>
                                <button class="btn btn-sm btn-danger deleteBtn" data-id="${a.id}">Delete</button>
                            </td>
                        </tr>
                    `;

                    // ড্রপডাউন সাজেশনে ইউনিক নাম ইনসার্ট করা (Midterm, Final ইত্যাদি)
                    if (!uniqueNames.includes(a.name)) {
                        uniqueNames.push(a.name);
                        datalistOptions += `<option value="${a.name}"></option>`;
                    }
                });
            } else {
                tbody = '<tr><td colspan="4" class="text-center">No exam data available.</td></tr>';
            }

            $('#examTableBody').html(tbody);
            $('#examListOptions').html(datalistOptions); // HTML-এর ডাটালিস্ট আপডেট
        },
        error: function () {
            alert('Failed to load exam list...');
        }
    });
}

// পেজ লোড হওয়ার সাথে সাথে রান হবে
$(document).ready(function () {
    loadExamName();
});

let mode = "save";

// সেভ এবং আপডেট হ্যান্ডলার
$(document).on('click', '#saveBtn', function (e) {
    e.preventDefault();

    let exam_id = $('#exam_id').val();
    let name = $('#name').val();

    if (!name) {
        alert('Please enter exam name.');
        return;
    }

    if (mode === 'save') {
        $.ajax({
            url: '/save-exam-name/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: { 'name': name },
            success: function (response) {
                if (response.status === true) {
                    alert('Saved successfully');
                    $('#exam_id').val('');
                    $('#name').val('');
                    loadExamName();
                } else {
                    alert(response.message || 'Error occurred while saving.');
                }
            },
            error: function() {
                alert('Server error occurred.');
            }
        });
    } else if (mode === 'update') {
        $.ajax({
            url: '/update-exam-name/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'exam_id': exam_id,
                'name': name
            },
            success: function (response) {
                if (response.status === true) {
                    alert('Updated successfully');
                    $('#exam_id').val('');
                    $('#name').val('');
                    mode = "save";
                    $('#saveBtn').text('💾 Save');
                    loadExamName();
                } else {
                    alert(response.message || 'Error occurred while updating.');
                }
            },
            error: function() {
                alert('Server error occurred.');
            }
        });
    }
});

// এডিট বাটন লজিক
$(document).on('click', '.editBtn', function (e) {
    e.preventDefault();
    let id = $(this).data('id');

    $.ajax({
        url: '/fetch-exam-name/',
        method: 'GET',
        data: { 'id': id },
        dataType: 'json',
        success: function (response) {
            if (response.status === true && response.data.length > 0) {
                $('#exam_id').val(response.data[0].id);
                $('#name').val(response.data[0].name);

                mode = "update";
                $('#saveBtn').text('🔄 Update');
            }
        }
    });
});

// ডিলিট বাটন লজিক
$(document).on('click', '.deleteBtn', function (e) {
    e.preventDefault();
    let exam_id = $(this).data('id');

    if (confirm('Are you sure you want to delete this exam name?')) {
        $.ajax({
            url: '/remove-exam-name/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: { 'exam_id': exam_id },
            success: function (response) {
                if (response.status === true) {
                    alert('Deleted successfully');
                    loadExamName();
                } else {
                    alert(response.message || 'Error occurred while deleting.');
                }
            },
            error: function() {
                alert('Server error occurred.');
            }
        });
    }
});