function loadResultGrade() {
    $.ajax({
        url: '/load-result-grade/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            // response.data থেকে লিস্ট রিড করা হচ্ছে
            let grade_list = response.data; 
            let tbody = '';

            if (grade_list && grade_list.length > 0) {
                $.each(grade_list, function (index, a) {
                    tbody += `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${a.id}</td>
                            <td>${a.grade_name}</td>
                            <td>${a.grade_num}</td>
                            <td>${a.percentage_from}</td>
                            <td>${a.percentage_to}</td>
                            <td>
                                <button class="btn btn-sm btn-warning editBtn" data-id="${a.id}">Edit</button>
                                <button class="btn btn-sm btn-danger deleteBtn" data-id="${a.id}">Delete</button>
                            </td>
                        </tr>
                    `;
                });
            } else {
                tbody = '<tr><td colspan="7" class="text-center">No grade data available.</td></tr>';
            }

            $('#gradeTableBody').html(tbody);
        },
        error: function () {
            alert('Failed to load grade list...');
        }
    });
}

$(document).ready(function () {
    loadResultGrade();
});

let mode = "save";

$(document).on('click', '#saveBtn', function (e) {
    e.preventDefault();

    let grade_id = $('#grade_id').val();
    let grade_name = $('#grade_name').val();
    let grade_num = $('#grade_num').val();
    let percentage_from = $('#percentage_from').val();
    let percentage_to = $('#percentage_to').val();

    if (!grade_name) {
        alert('Please enter grade name.');
        return;
    }

    if (mode === 'save') {
        $.ajax({
            url: '/save-result-grade/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'grade_name': grade_name,
                'grade_num': grade_num,
                'percentage_from': percentage_from,
                'percentage_to': percentage_to
            },
            success: function (response) {
                if (response.status === true) {
                    alert('Saved successfully');
                    loadResultGrade();

                    $('#grade_id').val('');
                    $('#grade_name').val('');
                    $('#grade_num').val('');
                    $('#percentage_from').val('');
                    $('#percentage_to').val('');
                } else {
                    alert(response.message || 'Error occurred while saving.');
                }
            }
        });
    } else if (mode === 'update') {
        $.ajax({
            url: '/update-result-grade/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'grade_id': grade_id,
                'grade_name': grade_name,
                'grade_num': grade_num,
                'percentage_from': percentage_from,
                'percentage_to': percentage_to
            },
            success: function (response) {
                if (response.status === true) {
                    alert('Updated successfully');
                    loadResultGrade();

                    $('#grade_id').val('');
                    $('#grade_name').val('');
                    $('#grade_num').val('');
                    $('#percentage_from').val('');
                    $('#percentage_to').val('');

                    mode = "save";
                    $('#saveBtn').text('Save');
                } else {
                    alert(response.message || 'Error occurred while updating.');
                }
            }
        });
    }
});

$(document).on('click', '.editBtn', function (e) {
    e.preventDefault();
    let id = $(this).data('id');

    $.ajax({
        url: '/fetch-result-grade/',
        method: 'GET',
        data: { 'id': id },
        dataType: 'json',
        success: function (response) {
            if (response.status === true && response.data.length > 0) {
                $('#grade_id').val(response.data[0].id);
                $('#grade_name').val(response.data[0].grade_name);
                $('#grade_num').val(response.data[0].grade_num);
                $('#percentage_from').val(response.data[0].percentage_from);
                $('#percentage_to').val(response.data[0].percentage_to);

                mode = "update";
                $('#saveBtn').text('Update');
            }
        }
    });
});

$(document).on('click', '.deleteBtn', function (e) {
    e.preventDefault();
    let grade_id = $(this).data('id');

    if (confirm('Are you sure you want to delete this grade?')) {
        $.ajax({
            url: '/remove-result-grade/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: { 'grade_id': grade_id },
            success: function (response) {
                if (response.status === true) {
                    alert('Deleted successfully');
                    loadResultGrade();
                } else {
                    alert(response.message || 'Error occurred while deleting.');
                }
            }
        });
    }
});