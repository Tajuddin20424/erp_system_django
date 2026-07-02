
function loadAdmissionClass() {
    $.ajax({
        url: '/load-admission-class/',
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

function loadAdmissionSection(class_id) {
    $.ajax({
        url: '/load-admission-section/',
        method: 'GET',
        data: {
            'class_id': class_id
        },
        dataType: 'json',
        success: function (response) {
            let section_list = response.section_list;
            let option = '<option value="">Select Section</option>';

            $.each(section_list, function (index, a) {
                option += `
                    <option value="${a.id}">
                        ${a.name}
                    </option>
                `;
            });

            $('#section_id').html(option);
        },
        error: function () {
            alert('Failed to load section list...');
        }
    });
}

function loadAdmissionSubject(class_id) {
    $.ajax({
        url: '/load-admission-subject/',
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
                        <td>
                            <input 
                                type="checkbox" 
                                class="subjectCheck" 
                                name="subject_ids"
                                value="${a.id}" 
                                >
                        </td>
                        <td>${a.name}</td>
                        <td>${a.type}</td>
                    </tr>
                `;
            });

            $('#subjectTableBody').html(tbody);
        },
        error: function () {
            alert('Failed to load subject list...');
        }
    });
}

// "Load classes when the document is ready"
$(document).ready(function () {
    loadAdmissionClass();
});

// "When class is changed, clear and load section and subject"
$(document).on('change', '#class_id', function () {
    let class_id = $(this).val();

    $('#section_id').html('<option value="">Select Section</option>');
    $('#subjectTableBody').html('');

    if (class_id) {
        loadAdmissionSection(class_id);
        loadAdmissionSubject(class_id);
    }
});

// "Form submit handler"
$(document).on('submit', '#studentAdmissionForm', function (e) {
    e.preventDefault();

    // "Validation for data check"
    let name = $('#name').val();
    let admission_date = $('#admission_date').val();
    let class_id = $('#class_id').val();
    let section_id = $('#section_id').val();

    let subject_ids = [];
    $('.subjectCheck:checked').each(function () {
        subject_ids.push($(this).val());
    });

    if (!name) { alert('Please enter student name.'); return; }
    if (!admission_date) { alert('Please select admission date.'); return; }
    if (!class_id) { alert('Please select class.'); return; }
    if (!section_id) { alert('Please select section.'); return; }
    if (subject_ids.length === 0) { alert('Please select subject.'); return; }

    // "FormData object for safe data submission"
    let formElement = document.getElementById('studentAdmissionForm');
    let formData = new FormData(formElement);

    // "Append the selected subject IDs in the correct array format"
    formData.delete('subject_ids'); // "Remove the default blank value"
    $.each(subject_ids, function(index, value) {
        formData.append('subject_ids', value);
    });

    $.ajax({
        url: '/save-student-admission/',
        method: 'POST',
        headers: {
            "X-CSRFToken": csrftoken // "Global CSRF token pass"
        },
        data: formData,
        processData: false, // "Must set false in these 2 lines to use FormData"
        contentType: false,
        success: function (response) {
            if (response.status === 'save') {
                alert('Admission saved successfully. Student ID: ' + response.student_id);
                $('#studentAdmissionForm')[0].reset();
                $('#section_id').html('<option value="">Select Section</option>');
                $('#subjectTableBody').html('');
            } else {
                alert(response.message || 'Error occurred');
            }
        },
        error: function () {
            alert('Failed to save admission.');
        }
    });
});