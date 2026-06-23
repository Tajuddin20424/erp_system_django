function loadClass() {

    $.ajax({
        url: '/load-class/',
        method: 'GET',
        dataType: 'json',

        success: function (response) {
            let class_list = response.class_list;
            let option = '<option value="">Select Class</option>';

            $.each(class_list, function (index, a) {
                option += `
                    <option value="${a.id}">
                        ${a.name}
                    </option>
                `;
            });

            $('#class_id').html(option);
        },

        error: function () {
            alert('Failed to load class list...');
        }
    });
}


function loadAvailableSubject() {

    let class_id = $('#class_id').val();

    if (!class_id) {
        $('#availableSubjectTableBody').html('');
        $('#selectedSubjectTableBody').html('');
        return;
    }

    $.ajax({
        url: '/load-available-subject/',
        method: 'GET',
        data: {
            'class_id': class_id
        },
        dataType: 'json',

        success: function (response) {
            let subject_list = response.subject_list;
            let tbody = '';

            $.each(subject_list, function (index, a) {
                tbody += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${a.name}</td>
                        <td>${a.type}</td>
                        <td>
                            <button class="btn btn-sm btn-primary addBtn"
                                data-subject-id="${a.id}">
                                Add
                            </button>
                        </td>
                    </tr>
                `;
            });

            $('#availableSubjectTableBody').html(tbody);
        },

        error: function () {
            alert('Failed to load available subject list...');
        }
    });
}


function loadSelectedSubject() {

    let class_id = $('#class_id').val();

    if (!class_id) {
        $('#selectedSubjectTableBody').html('');
        return;
    }

    $.ajax({
        url: '/load-selected-subject/',
        method: 'GET',
        data: {
            'class_id': class_id
        },
        dataType: 'json',

        success: function (response) {
            let subject_list = response.subject_list;
            let tbody = '';

            $.each(subject_list, function (index, a) {
                tbody += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${a.name}</td>
                        <td>${a.type}</td>
                        <td>
                            <button class="btn btn-sm btn-danger removeBtn"
                                data-subject-id="${a.id}">
                                Remove
                            </button>
                        </td>
                    </tr>
                `;
            });

            $('#selectedSubjectTableBody').html(tbody);
        },

        error: function () {
            alert('Failed to load selected subject list...');
        }
    });
}


$(document).ready(function () {
    loadClass();
});


$(document).on('change', '#class_id', function () {
    loadAvailableSubject();
    loadSelectedSubject();
});


$(document).on('click', '.addBtn', function (e) {
    e.preventDefault();

    let class_id = $('#class_id').val();
    let subject_id = $(this).data('subject-id');

    if (!class_id) {
        alert('Please select class.');
        return;
    }

    $.ajax({
        url: '/add-class-subject-tag/',
        method: 'POST',
        headers: { "X-CSRFToken": csrftoken },
        data: {
            'class_id': class_id,
            'subject_id': subject_id
        },

        success: function (response) {
            if (response.status === 'save') {
                loadAvailableSubject();
                loadSelectedSubject();
            } else {
                alert(response.message || 'Error occured');
            }
        }
    });
});


$(document).on('click', '.removeBtn', function (e) {
    e.preventDefault();

    let class_id = $('#class_id').val();
    let subject_id = $(this).data('subject-id');

    $.ajax({
        url: '/remove-class-subject-tag/',
        method: 'POST',
        headers: { "X-CSRFToken": csrftoken },
        data: {
            'class_id': class_id,
            'subject_id': subject_id
        },

        success: function (response) {
            if (response.status === 'remove') {
                loadAvailableSubject();
                loadSelectedSubject();
            } else {
                alert(response.message || 'Error occured');
            }
        }
    });
});