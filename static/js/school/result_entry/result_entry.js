// function loadResultExam() {
//     $.ajax({
//         url: '/load-result-exam/',
//         method: 'GET',
//         dataType: 'json',
//         success: function (response) {
//             let exam_list = response.exam_list;
//             let option = '<option value="">Select Exam</option>';

//             $.each(exam_list, function (index, a) {
//                 option += `<option value="${a.id}">${a.name}</option>`;
//             });

//             $('#exam_id').html(option);
//         }
//     });
// }

// function loadResultClass() {
//     $.ajax({
//         url: '/load-result-class/',
//         method: 'GET',
//         dataType: 'json',
//         success: function (response) {
//             let class_list = response.class_list;
//             let option = '<option value="">Select Class</option>';

//             $.each(class_list, function (index, a) {
//                 option += `<option value="${a.id}">${a.name}</option>`;
//             });

//             $('#class_id').html(option);
//         }
//     });
// }

// function loadResultSection(class_id) {
//     $.ajax({
//         url: '/load-result-section/',
//         method: 'GET',
//         data: { 'class_id': class_id },
//         dataType: 'json',
//         success: function (response) {
//             let section_list = response.section_list;
//             let option = '<option value="">Select Section</option>';

//             $.each(section_list, function (index, a) {
//                 option += `<option value="${a.id}">${a.name}</option>`;
//             });

//             $('#section_id').html(option);
//         }
//     });
// }

// function loadResultStudent(class_id, section_id) {
//     $.ajax({
//         url: '/load-result-student/',
//         method: 'GET',
//         data: {
//             'class_id': class_id,
//             'section_id': section_id
//         },
//         dataType: 'json',
//         success: function (response) {
//             let student_list = response.student_list;
//             let option = '<option value="">Select Student</option>';

//             $.each(student_list, function (index, a) {
//                 option += `<option value="${a.id}">${a.name}</option>`;
//             });

//             $('#student_id').html(option);
//         }
//     });
// }

// function loadResultSubject(student_id, class_id) {
//     $.ajax({
//         url: '/load-result-subject/',
//         method: 'GET',
//         data: {
//             'student_id': student_id,
//             'class_id': class_id
//         },
//         dataType: 'json',
//         success: function (response) {
//             let subject_list = response.subject_list;
//             let tbody = '';

//             if (subject_list && subject_list.length > 0) {
//                 $.each(subject_list, function (index, a) {
//                     tbody += `
//                         <tr>
//                             <td>${index + 1}</td>
//                             <td>
//                                 ${a.name}
//                                 <input type="hidden" class="subject_id" value="${a.id}">
//                             </td>
//                             <td>${a.type}</td>
//                             <td>
//                                 <input type="number" class="form-control subject_number" min="0" max="100" required>
//                             </td>
//                         </tr>
//                     `;
//                 });
//             } else {
//                 tbody = '<tr><td colspan="4" class="text-center text-danger">No subjects found for this class.</td></tr>';
//             }

//             $('#resultSubjectTableBody').html(tbody);
//         }
//     });
// }

// // ডকুমেন্ট রেডি হলে ইনিশিয়াল ড্রপডাউন লোড করা
// $(document).ready(function () {
//     loadResultExam();
//     loadResultClass();
// });

// // ক্লাস চেঞ্জ হ্যান্ডলার
// $(document).on('change', '#class_id', function () {
//     let class_id = $(this).val();

//     $('#section_id').html('<option value="">Select Section</option>');
//     $('#student_id').html('<option value="">Select Student</option>');
//     $('#resultSubjectTableBody').html('');

//     if (class_id) {
//         loadResultSection(class_id);
//     }
// });

// // সেকশন চেঞ্জ হ্যান্ডলার
// $(document).on('change', '#section_id', function () {
//     let class_id = $('#class_id').val();
//     let section_id = $(this).val();

//     $('#student_id').html('<option value="">Select Student</option>');
//     $('#resultSubjectTableBody').html('');

//     if (class_id && section_id) {
//         loadResultStudent(class_id, section_id);
//     }
// });

// // স্টুডেন্ট চেঞ্জ হ্যান্ডলার
// $(document).on('change', '#student_id', function () {
//     let student_id = $(this).val();
//     let class_id = $('#class_id').val();

//     $('#resultSubjectTableBody').html('');

//     if (student_id && class_id) {
//         loadResultSubject(student_id, class_id);
//     }
// });

// // ফর্ম সাবমিট ও সেভ প্রসেস
// $(document).on('submit', '#resultEntryForm', function (e) {
//     e.preventDefault();

//     let exam_id = $('#exam_id').val();
//     let exam_date = $('#exam_date').val();
//     let class_id = $('#class_id').val();
//     let section_id = $('#section_id').val();
//     let student_id = $('#student_id').val();

//     let subject_ids = [];
//     let subject_numbers = [];

//     $('.subject_id').each(function () {
//         subject_ids.push($(this).val());
//     });

//     $('.subject_number').each(function () {
//         subject_numbers.push($(this).val());
//     });

//     // ভ্যালিডেশন চেক
//     if (!exam_id) { alert('Please select exam.'); return; }
//     if (!exam_date) { alert('Please select exam date.'); return; }
//     if (!class_id) { alert('Please select class.'); return; }
//     if (!section_id) { alert('Please select section.'); return; }
//     if (!student_id) { alert('Please select student.'); return; }
//     if (subject_ids.length === 0) { alert('No subject found.'); return; }

//     for (let i = 0; i < subject_numbers.length; i++) {
//         if (subject_numbers[i] === '') {
//             alert('Please enter all subject numbers.');
//             return;
//         }
//     }

//     $.ajax({
//         url: '/save-result-entry/',
//         method: 'POST',
//         headers: { "X-CSRFToken": csrftoken },
//         data: {
//             'exam_id': exam_id,
//             'exam_date': exam_date,
//             'class_id': class_id,
//             'section_id': section_id,
//             'student_id': student_id,
//             'remarks': $('#remarks').val(),
//             'subject_ids': subject_ids,
//             'subject_numbers': subject_numbers
//         },
//         traditional: true,
//         success: function (response) {
//             if (response.status === 'save') {
//                 alert('Result saved successfully');
                
//                 // ফর্ম রিসেট ও ক্লিনআপ করা
//                 $('#resultEntryForm')[0].reset();
//                 $('#section_id').html('<option value="">Select Section</option>');
//                 $('#student_id').html('<option value="">Select Student</option>');
//                 $('#resultSubjectTableBody').html('');
//             } else {
//                 alert(response.message || 'Error occurred');
//             }
//         },
//         error: function (xhr) {
//             console.log(xhr.responseText);
//             alert('Failed to save result.');
//         }
//     });
// });





function loadResultExam() {
    $.ajax({
        url: '/load-result-exam/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let exam_list = response.exam_list;
            let option = '<option value="">Select Exam</option>';

            $.each(exam_list, function (index, a) {
                option += `<option value="${a.id}">${a.name}</option>`;
            });

            $('#exam_id').html(option);
        }
    });
}

function loadResultClass() {
    $.ajax({
        url: '/load-result-class/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let class_list = response.class_list;
            let option = '<option value="">Select Class</option>';

            $.each(class_list, function (index, a) {
                option += `<option value="${a.id}">${a.name}</option>`;
            });

            $('#class_id').html(option);
        }
    });
}

function loadResultSection(class_id) {
    $.ajax({
        url: '/load-result-section/',
        method: 'GET',
        data: { 'class_id': class_id },
        dataType: 'json',
        success: function (response) {
            let section_list = response.section_list;
            let option = '<option value="">Select Section</option>';

            $.each(section_list, function (index, a) {
                option += `<option value="${a.id}">${a.name}</option>`;
            });

            $('#section_id').html(option);
        }
    });
}

function loadResultStudent(class_id, section_id) {
    $.ajax({
        url: '/load-result-student/',
        method: 'GET',
        data: {
            'class_id': class_id,
            'section_id': section_id
        },
        dataType: 'json',
        success: function (response) {
            let student_list = response.student_list;
            let option = '<option value="">Select Student</option>';

            if (student_list && student_list.length > 0) {
                $.each(student_list, function (index, a) {
                    option += `<option value="${a.id}">${a.name}</option>`;
                });
            } else {
                option = '<option value="">No Students Found</option>';
            }

            $('#student_id').html(option);
        },
        error: function() {
            $('#student_id').html('<option value="">Error loading students</option>');
        }
    });
}

function loadResultSubject(student_id, class_id) {
    $.ajax({
        url: '/load-result-subject/',
        method: 'GET',
        data: {
            'student_id': student_id,
            'class_id': class_id
        },
        dataType: 'json',
        success: function (response) {
            let subject_list = response.subject_list;
            let tbody = '';

            if (subject_list && subject_list.length > 0) {
                $.each(subject_list, function (index, a) {
                    tbody += `
                        <tr>
                            <td>${index + 1}</td>
                            <td>
                                ${a.name}
                                <input type="hidden" class="subject_id" value="${a.id}">
                            </td>
                            <td>${a.type}</td>
                            <td>
                                <input type="number" class="form-control subject_number" min="0" max="100" required>
                            </td>
                        </tr>
                    `;
                });
            } else {
                tbody = '<tr><td colspan="4" class="text-center text-danger">No subjects found for this class.</td></tr>';
            }

            $('#resultSubjectTableBody').html(tbody);
        }
    });
}

// ডকুমেন্ট রেডি হলে ইনিশিয়াল ড্রপডাউন লোড করা
$(document).ready(function () {
    loadResultExam();
    loadResultClass();
});

// ক্লাস চেঞ্জ হ্যান্ডলার
$(document).on('change', '#class_id', function () {
    let class_id = $(this).val();

    $('#section_id').html('<option value="">Select Section</option>');
    $('#student_id').html('<option value="">Select Student</option>');
    $('#resultSubjectTableBody').html('');

    if (class_id) {
        loadResultSection(class_id);
    }
});

// সেকশন চেঞ্জ হ্যান্ডলার
$(document).on('change', '#section_id', function () {
    let class_id = $('#class_id').val();
    let section_id = $(this).val();

    $('#student_id').html('<option value="">Select Student</option>');
    $('#resultSubjectTableBody').html('');

    if (class_id && section_id) {
        loadResultStudent(class_id, section_id);
    }
});

// স্টুডেন্ট চেঞ্জ হ্যান্ডলার
$(document).on('change', '#student_id', function () {
    let student_id = $(this).val();
    let class_id = $('#class_id').val();

    $('#resultSubjectTableBody').html('');

    if (student_id && class_id) {
        loadResultSubject(student_id, class_id);
    }
});

// ফর্ম সাবমিট ও সেভ প্রসেস
$(document).on('submit', '#resultEntryForm', function (e) {
    e.preventDefault();

    let exam_id = $('#exam_id').val();
    let exam_date = $('#exam_date').val();
    let class_id = $('#class_id').val();
    let section_id = $('#section_id').val();
    let student_id = $('#student_id').val();

    let subject_ids = [];
    let subject_numbers = [];

    $('.subject_id').each(function () {
        subject_ids.push($(this).val());
    });

    $('.subject_number').each(function () {
        subject_numbers.push($(this).val());
    });

    // ভ্যালিডেশন চেক
    if (!exam_id) { alert('Please select exam.'); return; }
    if (!exam_date) { alert('Please select exam date.'); return; }
    if (!class_id) { alert('Please select class.'); return; }
    if (!section_id) { alert('Please select section.'); return; }
    if (!student_id) { alert('Please select student.'); return; }
    if (subject_ids.length === 0) { alert('No subject found.'); return; }

    for (let i = 0; i < subject_numbers.length; i++) {
        if (subject_numbers[i] === '') {
            alert('Please enter all subject numbers.');
            return;
        }
    }

    $.ajax({
        url: '/save-result-entry/',
        method: 'POST',
        headers: { "X-CSRFToken": csrftoken },
        data: {
            'exam_id': exam_id,
            'exam_date': exam_date,
            'class_id': class_id,
            'section_id': section_id,
            'student_id': student_id,
            'remarks': $('#remarks').val(),
            'subject_ids': subject_ids,
            'subject_numbers': subject_numbers
        },
        traditional: true,
        success: function (response) {
            if (response.status === 'save') {
                alert('Result saved successfully');
                
                // ফর্ম রিসেট ও ক্লিনআপ করা
                $('#resultEntryForm')[0].reset();
                $('#section_id').html('<option value="">Select Section</option>');
                $('#student_id').html('<option value="">Select Student</option>');
                $('#resultSubjectTableBody').html('');
            } else {
                alert(response.message || 'Error occurred');
            }
        },
        error: function (xhr) {
            console.log(xhr.responseText);
            alert('Failed to save result.');
        }
    });
});