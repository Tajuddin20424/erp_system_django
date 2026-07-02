function loadResultViewExam() {
    $.ajax({
        url: '/load-result-view-exam/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let exam_list = response.exam_list || [];
            let option = '<option value="">Select Exam</option>';
            $.each(exam_list, function (index, a) {
                option += `<option value="${a.id}">${a.name}</option>`;
            });
            $('#exam_id').html(option);
        }
    });
}

function loadResultViewClass() {
    $.ajax({
        url: '/load-result-view-class/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let class_list = response.class_list || [];
            let option = '<option value="">Select Class</option>';
            $.each(class_list, function (index, a) {
                option += `<option value="${a.id}">${a.name}</option>`;
            });
            $('#class_id').html(option);
        }
    });
}

function loadResultViewSection(class_id) {
    $.ajax({
        url: '/load-result-view-section/',
        method: 'GET',
        data: { 'class_id': class_id },
        dataType: 'json',
        success: function (response) {
            let section_list = response.section_list || [];
            let option = '<option value="">Select Section</option>';
            $.each(section_list, function (index, a) {
                option += `<option value="${a.id}">${a.name}</option>`;
            });
            $('#section_id').html(option);
        }
    });
}

function loadResultViewStudents(class_id, section_id) {
    $.ajax({
        url: '/load-result-view-students/',
        method: 'GET',
        data: {
            'class_id': class_id,
            'section_id': section_id
        },
        dataType: 'json',
        success: function (response) {
            let student_list = response.student_list || [];
            let option = '<option value="">Select Student</option>';
            $.each(student_list, function (index, a) {
                option += `<option value="${a.id}">${a.name}</option>`;
            });
            $('#student_id').html(option);
        },
        error: function (xhr) {
            console.log(xhr.responseText);
        }
    });
}

function clearResultView() {
    $('#viewResultDetailsBody').html('');
    $('#resultTableFoot').hide();
    $('#totalMarkText').text('0');
    $('#gpaText').text('0.00');
}

function loadSingleStudentResultDetails() {
    let student_id = $('#student_id').val();
    let exam_id = $('#exam_id').val();

    if (!student_id || !exam_id) {
        clearResultView();
        $('#viewResultDetailsBody').html(`
            <tr>
                <td colspan="5" class="text-center text-warning fw-bold">Select parameters properly to load result grid.</td>
            </tr>
        `);
        return;
    }

    $.ajax({
        url: '/load-result-details/',
        method: 'GET',
        data: {
            'result_id': student_id,
            'exam_id': exam_id
        },
        dataType: 'json',
        success: function (response) {
            let details_list = response.details_list || [];
            let tbody = '';
            let totalMarks = 0;
            let totalSubjects = details_list.length;

            if (totalSubjects === 0) {
                tbody = `
                    <tr>
                        <td colspan="5" class="text-center text-danger fw-bold">No result records found for this student.</td>
                    </tr>
                `;
                $('#viewResultDetailsBody').html(tbody);
                $('#resultTableFoot').hide();
                return;
            }

            $.each(details_list, function (index, a) {
                let mark = parseFloat(a.subject_number) || 0;
                totalMarks += mark;

                tbody += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${a.subject_name}</td>
                        <td>${a.subject_type}</td>
                        <td>${mark}</td>
                        <td><span class="badge bg-success text-white fw-bold">${a.grade_name || '-'}</span></td>
                    </tr>
                `;
            });

            let avgMark = totalMarks / totalSubjects;
            let gpa = 0.00;
            
            if (avgMark >= 80) gpa = 4.00;
            else if (avgMark >= 70) gpa = 3.67;
            else if (avgMark >= 60) gpa = 3.00;
            else if (avgMark >= 50) gpa = 2.50;
            else if (avgMark >= 40) gpa = 2.00;
            else gpa = 0.00;

            $('#viewResultDetailsBody').html(tbody);
            $('#totalMarkText').text(totalMarks);
            $('#gpaText').text(gpa.toFixed(2));
            $('#resultTableFoot').show();
        },
        error: function (xhr) {
            console.log(xhr.responseText);
            clearResultView();
            $('#viewResultDetailsBody').html(`
                <tr>
                    <td colspan="5" class="text-center text-danger fw-bold">Failed to load result details from server.</td>
                </tr>
            `);
        }
    });
}

// ── Event Listeners ──────────────────────────────────────────────────
$(document).ready(function () {
    loadResultViewExam();
    loadResultViewClass();
    
    // "Setup initial message"
    $('#viewResultDetailsBody').html(`
        <tr>
            <td colspan="5" class="text-center text-warning fw-bold">Select parameters properly to load result grid.</td>
        </tr>
    `);
});

$(document).on('change', '#exam_id', function () {
    loadSingleStudentResultDetails();
});

$(document).on('change', '#class_id', function () {
    let class_id = $(this).val();
    $('#section_id').html('<option value="">Select Section</option>');
    $('#student_id').html('<option value="">Select Student</option>');
    clearResultView();
    $('#viewResultDetailsBody').html(`
        <tr>
            <td colspan="5" class="text-center text-warning fw-bold">Select parameters properly to load result grid.</td>
        </tr>
    `);
    
    if (class_id) {
        loadResultViewSection(class_id);
    }
});

$(document).on('change', '#section_id', function () {
    let class_id = $('#class_id').val();
    let section_id = $(this).val();
    $('#student_id').html('<option value="">Select Student</option>');
    clearResultView();
    $('#viewResultDetailsBody').html(`
        <tr>
            <td colspan="5" class="text-center text-warning fw-bold">Select parameters properly to load result grid.</td>
        </tr>
    `);

    if (class_id && section_id) {
        loadResultViewStudents(class_id, section_id);
    }
});

$(document).on('change', '#student_id', function () {
    loadSingleStudentResultDetails();
});