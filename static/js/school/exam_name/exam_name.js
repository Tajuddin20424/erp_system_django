function loadExamName() {
    $.ajax({
        url: '/load-exam-name/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            // views.py থেকে 'data' আসছে, তাই response.data ব্যবহার করতে হবে
            let exam_list = response.data;
            let tbody = '';

            if (exam_list && exam_list.length > 0) {
                $.each(exam_list, function (index, a) {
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
                });
            } else {
                tbody = '<tr><td colspan="4" class="text-center">No exam data available.</td></tr>';
            }

            $('#examTableBody').html(tbody);
        },
        error: function () {
            alert('Failed to load exam list...');
        }
    });
}

// পেজ লোড হওয়ার সাথে সাথে ডেটা আসবে
$(document).ready(function () {
    loadExamName();
});

let mode = "save";

// ফর্ম সাবমিট অথবা সেভ বাটনে ক্লিক হ্যান্ডেল করা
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
                    
                    // ফর্ম ক্লিয়ার এবং টেবিল রিলোড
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
                    
                    // ফর্ম রিসেট, মোড রিসেট এবং টেবিল রিলোড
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

// ডিলিট বাটন লजিক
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
                // views.py থেকে status: True আসে, তাই এটি ফিক্স করা হলো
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