// function loadResultViewExam() {
//     $.ajax({
//         url: '/load-result-view-exam/',
//         method: 'GET',
//         dataType: 'json',
//         success: function (response) {
//             let exam_list = response.exam_list || [];
//             let option = '<option value="">Select Exam</option>';

//             $.each(exam_list, function (index, a) {
//                 option += `<option value="${a.id}">${a.name}</option>`;
//             });

//             $('#exam_id').html(option);
//         }
//     });
// }

// function loadResultViewClass() {
//     $.ajax({
//         url: '/load-result-view-class/',
//         method: 'GET',
//         dataType: 'json',
//         success: function (response) {
//             let class_list = response.class_list || [];
//             let option = '<option value="">Select Class</option>';

//             $.each(class_list, function (index, a) {
//                 option += `<option value="${a.id}">${a.name}</option>`;
//             });

//             $('#class_id').html(option);
//         }
//     });
// }

// function loadResultViewSection(class_id) {
//     $.ajax({
//         url: '/load-result-view-section/',
//         method: 'GET',
//         data: {
//             'class_id': class_id
//         },
//         dataType: 'json',
//         success: function (response) {
//             let section_list = response.section_list || [];
//             let option = '<option value="">Select Section</option>';

//             $.each(section_list, function (index, a) {
//                 option += `<option value="${a.id}">${a.name}</option>`;
//             });

//             $('#section_id').html(option);
//         }
//     });
// }

// function clearResultView() {
//     $('#resultTableBody').html('');
//     $('#viewResultDetailsBody').html('');
//     $('#result_id').val('');
//     $('#edit_exam_date').val('');
//     $('#edit_remarks').val('');
// }

// function searchResultView() {
//     let exam_id = $('#exam_id').val();
//     let class_id = $('#class_id').val();
//     let section_id = $('#section_id').val();

//     if (!exam_id || !class_id || !section_id) {
//         $('#resultTableBody').html('');
//         $('#viewResultDetailsBody').html('');
//         return;
//     }

//     $.ajax({
//         url: '/search-result-view/',
//         method: 'GET',
//         data: {
//             'exam_id': exam_id,
//             'class_id': class_id,
//             'section_id': section_id
//         },
//         dataType: 'json',

//         success: function (response) {
//             let result_list = response.result_list || [];
//             let tbody = '';

//             if (result_list.length === 0) {
//                 tbody = `
//                     <tr>
//                         <td colspan="10" class="text-center text-danger">
//                             No result found for selected exam, class and section.
//                         </td>
//                     </tr>
//                 `;

//                 $('#resultTableBody').html(tbody);
//                 $('#viewResultDetailsBody').html('');
//                 return;
//             }

//             $.each(result_list, function (index, a) {
//                 tbody += `
//                     <tr>
//                         <td>${index + 1}</td>
//                         <td>${a.student_name}</td>
//                         <td>${a.exam_name}</td>
//                         <td>${a.class_name}</td>
//                         <td>${a.section_name}</td>
//                         <td>${a.total_number}</td>
//                         <td>${a.grade_name ?? ''}</td>
//                         <td>${a.remarks ?? ''}</td>
//                         <td>${a.exam_date}</td>
//                         <td>
//                             <button class="btn btn-sm btn-info viewBtn" data-id="${a.id}">
//                                 View
//                             </button>

//                             <button class="btn btn-sm btn-warning editBtn" data-id="${a.id}">
//                                 Edit
//                             </button>

//                             <button class="btn btn-sm btn-danger deleteBtn" data-id="${a.id}">
//                                 Delete
//                             </button>
//                         </td>
//                     </tr>
//                 `;
//             });

//             $('#resultTableBody').html(tbody);
//             $('#viewResultDetailsBody').html('');
//         },

//         error: function (xhr) {
//             console.log(xhr.responseText);
//             alert('Result search failed. Check console.');
//         }
//     });
// }

// $(document).ready(function () {
//     loadResultViewExam();
//     loadResultViewClass();
// });

// $(document).on('change', '#exam_id', function () {
//     searchResultView();
// });

// $(document).on('change', '#class_id', function () {
//     let class_id = $(this).val();

//     $('#section_id').html('<option value="">Select Section</option>');
//     clearResultView();

//     if (class_id) {
//         loadResultViewSection(class_id);
//     }
// });

// $(document).on('change', '#section_id', function () {
//     searchResultView();
// });

// $(document).on('submit', '#searchForm', function (e) {
//     e.preventDefault();
//     searchResultView();
// });

// $(document).on('click', '.viewBtn', function (e) {
//     e.preventDefault();

//     let result_id = $(this).data('id');
//     $('#result_id').val(result_id);

//     $.ajax({
//         url: '/load-result-details/',
//         method: 'GET',
//         data: {
//             'result_id': result_id
//         },
//         dataType: 'json',

//         success: function (response) {
//             let details_list = response.details_list || [];
//             let tbody = '';

//             if (details_list.length === 0) {
//                 tbody = `
//                     <tr>
//                         <td colspan="5" class="text-center text-danger">
//                             No subject details found.
//                         </td>
//                     </tr>
//                 `;

//                 $('#viewResultDetailsBody').html(tbody);
//                 return;
//             }

//             $.each(details_list, function (index, a) {
//                 tbody += `
//                     <tr>
//                         <td>${index + 1}</td>
//                         <td>${a.subject_name}</td>
//                         <td>${a.subject_type}</td>
//                         <td>${a.subject_number}</td>
//                         <td>${a.grade_name ?? ''}</td>
//                     </tr>
//                 `;
//             });

//             $('#viewResultDetailsBody').html(tbody);
//         },

//         error: function (xhr) {
//             console.log(xhr.responseText);
//             alert('Result details failed. Check console.');
//         }
//     });
// });

// $(document).on('click', '.editBtn', function (e) {
//     e.preventDefault();

//     let result_id = $(this).data('id');
//     $('#result_id').val(result_id);

//     $.ajax({
//         url: '/fetch-result-edit/',
//         method: 'GET',
//         data: {
//             'result_id': result_id
//         },
//         dataType: 'json',

//         success: function (response) {
//             if (response.status === 'success') {
//                 $('#edit_exam_date').val(response.main_data.exam_date);
//                 $('#edit_remarks').val(response.main_data.remarks);

//                 let subject_list = response.subject_list || [];
//                 let tbody = '';

//                 $.each(subject_list, function (index, a) {
//                     tbody += `
//                         <tr>
//                             <td>${index + 1}</td>
//                             <td>
//                                 ${a.subject_name}
//                                 <input type="hidden" class="subject_id" value="${a.subject_id}">
//                             </td>
//                             <td>${a.subject_type}</td>
//                             <td>
//                                 <input type="number" class="form-control subject_number" value="${a.subject_number}">
//                             </td>
//                             <td>-</td>
//                         </tr>
//                     `;
//                 });

//                 $('#viewResultDetailsBody').html(tbody);
//                 $('#editResultDetailsBody').html(tbody);
//             }
//         },

//         error: function (xhr) {
//             console.log(xhr.responseText);
//             alert('Fetch edit data failed. Check console.');
//         }
//     });
// });

// $(document).on('click', '#updateBtn', function (e) {
//     e.preventDefault();

//     let result_id = $('#result_id').val();
//     let exam_date = $('#edit_exam_date').val();
//     let remarks = $('#edit_remarks').val();

//     let subject_ids = [];
//     let subject_numbers = [];

//     $('.subject_id').each(function () {
//         subject_ids.push($(this).val());
//     });

//     $('.subject_number').each(function () {
//         subject_numbers.push($(this).val());
//     });

//     if (!result_id) {
//         alert('Please select result first.');
//         return;
//     }

//     for (let i = 0; i < subject_numbers.length; i++) {
//         if (subject_numbers[i] === '') {
//             alert('Please enter all subject numbers.');
//             return;
//         }
//     }

//     $.ajax({
//         url: '/update-result-entry/',
//         method: 'POST',
//         headers: {
//             "X-CSRFToken": csrftoken
//         },
//         data: {
//             'result_id': result_id,
//             'exam_date': exam_date,
//             'remarks': remarks,
//             'subject_ids': subject_ids,
//             'subject_numbers': subject_numbers
//         },
//         traditional: true,

//         success: function (response) {
//             if (response.status === 'update') {
//                 alert('Result updated successfully');

//                 searchResultView();
//                 $('#viewResultDetailsBody').html('');
//                 $('#editResultDetailsBody').html('');
//                 $('#result_id').val('');
//                 $('#edit_exam_date').val('');
//                 $('#edit_remarks').val('');
//             }
//         },

//         error: function (xhr) {
//             console.log(xhr.responseText);
//             alert('Update failed. Check console.');
//         }
//     });
// });

// $(document).on('click', '.deleteBtn', function (e) {
//     e.preventDefault();

//     let result_id = $(this).data('id');

//     if (!confirm('Are you sure you want to delete this result?')) {
//         return;
//     }

//     $.ajax({
//         url: '/delete-result-entry/',
//         method: 'POST',
//         headers: {
//             "X-CSRFToken": csrftoken
//         },
//         data: {
//             'result_id': result_id
//         },

//         success: function (response) {
//             if (response.status === 'remove') {
//                 alert('Deleted successfully');

//                 searchResultView();
//                 $('#viewResultDetailsBody').html('');
//                 $('#result_id').val('');
//                 $('#edit_exam_date').val('');
//                 $('#edit_remarks').val('');
//             }
//         },

//         error: function (xhr) {
//             console.log(xhr.responseText);
//             alert('Delete failed. Check console.');
//         }
//     });
// });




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
        data: {
            'class_id': class_id
        },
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

function clearResultView() {
    $('#resultTableBody').html('');
    $('#viewResultDetailsBody').html('');
    $('#editResultDetailsBody').html('');
    $('#result_id').val('');
    $('#edit_exam_date').val('');
    $('#edit_remarks').val('');
}

function searchResultView() {
    let exam_id = $('#exam_id').val();
    let class_id = $('#class_id').val();
    let section_id = $('#section_id').val();

    if (!exam_id || !class_id || !section_id) {
        clearResultView();
        return;
    }

    $.ajax({
        url: '/search-result-view/',
        method: 'GET',
        data: {
            'exam_id': exam_id,
            'class_id': class_id,
            'section_id': section_id
        },
        dataType: 'json',
        success: function (response) {
            let result_list = response.result_list || [];
            let tbody = '';

            if (result_list.length === 0) {
                tbody = `
                    <tr>
                        <td colspan="10" class="text-center text-danger fw-bold">
                            No result found for selected exam, class and section.
                        </td>
                    </tr>
                `;
                $('#resultTableBody').html(tbody);
                $('#viewResultDetailsBody').html('');
                $('#editResultDetailsBody').html('');
                return;
            }

            $.each(result_list, function (index, a) {
                tbody += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${a.student_name}</td>
                        <td>${a.exam_name}</td>
                        <td>${a.class_name}</td>
                        <td>${a.section_name}</td>
                        <td>${a.total_number}</td>
                        <td><span class="badge bg-success">${a.grade_name ?? ''}</span></td>
                        <td>${a.remarks ?? ''}</td>
                        <td>${a.exam_date}</td>
                        <td>
                            <button class="btn btn-sm btn-info viewBtn" data-id="${a.id}" data-exam-id="${a.exam_id}">
                                View
                            </button>
                            <button class="btn btn-sm btn-warning editBtn" data-id="${a.id}" data-exam-id="${a.exam_id}">
                                Edit
                            </button>
                            <button class="btn btn-sm btn-danger deleteBtn" data-id="${a.id}" data-exam-id="${a.exam_id}">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });

            $('#resultTableBody').html(tbody);
        },
        error: function (xhr) {
            console.log(xhr.responseText);
            alert('Result search failed. Check console.');
        }
    });
}

$(document).ready(function () {
    loadResultViewExam();
    loadResultViewClass();
});

$(document).on('change', '#exam_id', function () {
    searchResultView();
});

$(document).on('change', '#class_id', function () {
    let class_id = $(this).val();
    $('#section_id').html('<option value="">Select Section</option>');
    clearResultView();
    if (class_id) {
        loadResultViewSection(class_id);
    }
});

$(document).on('change', '#section_id', function () {
    searchResultView();
});

$(document).on('submit', '#searchForm', function (e) {
    e.preventDefault();
    searchResultView();
});

// View Details
$(document).on('click', '.viewBtn', function (e) {
    e.preventDefault();
    let result_id = $(this).data('id');
    let exam_id = $(this).data('exam-id');
    
    $('#result_id').val(result_id);
    $('#result_id').attr('data-exam-id', exam_id); // এক্সাম আইডি স্টোর করে রাখা হলো

    $.ajax({
        url: '/load-result-details/',
        method: 'GET',
        data: {
            'result_id': result_id,
            'exam_id': exam_id
        },
        dataType: 'json',
        success: function (response) {
            let details_list = response.details_list || [];
            let tbody = '';

            if (details_list.length === 0) {
                tbody = `
                    <tr>
                        <td colspan="5" class="text-center text-danger">No subject details found.</td>
                    </tr>
                `;
                $('#viewResultDetailsBody').html(tbody);
                return;
            }

            $.each(details_list, function (index, a) {
                tbody += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${a.subject_name}</td>
                        <td>${a.subject_type}</td>
                        <td>${a.subject_number}</td>
                        <td>${a.grade_name ?? ''}</td>
                    </tr>
                `;
            });

            $('#viewResultDetailsBody').html(tbody);
            $('#editResultDetailsBody').html(''); // ভিউ করার সময় এডিট প্যানেল ফাকা করা হচ্ছে
        },
        error: function (xhr) {
            console.log(xhr.responseText);
        }
    });
});

// Edit Button Click
$(document).on('click', '.editBtn', function (e) {
    e.preventDefault();
    let result_id = $(this).data('id');
    let exam_id = $(this).data('exam-id');
    
    $('#result_id').val(result_id);
    $('#result_id').attr('data-exam-id', exam_id);

    $.ajax({
        url: '/fetch-result-edit/',
        method: 'GET',
        data: {
            'result_id': result_id,
            'exam_id': exam_id
        },
        dataType: 'json',
        success: function (response) {
            if (response.status === 'success') {
                $('#edit_exam_date').val(response.main_data.exam_date);
                $('#edit_remarks').val(response.main_data.remarks);

                let subject_list = response.subject_list || [];
                let tbody = '';

                $.each(subject_list, function (index, a) {
                    tbody += `
                        <tr>
                            <td>${index + 1}</td>
                            <td>
                                ${a.subject_name}
                                <input type="hidden" class="subject_id" value="${a.subject_id}">
                            </td>
                            <td>${a.subject_type}</td>
                            <td>
                                <input type="number" class="form-control subject_number" value="${a.subject_number}" step="any">
                            </td>
                            <td>-</td>
                        </tr>
                    `;
                });

                $('#editResultDetailsBody').html(tbody);
                $('#viewResultDetailsBody').html(''); // এডিট মোডে ভিউ প্যানেল ফাকা রাখা হলো
            }
        },
        error: function (xhr) {
            console.log(xhr.responseText);
        }
    });
});

// Update Action
$(document).on('click', '#updateBtn', function (e) {
    e.preventDefault();

    let result_id = $('#result_id').val();
    let exam_id = $('#result_id').attr('data-exam-id');
    let exam_date = $('#edit_exam_date').val();
    let remarks = $('#edit_remarks').val();

    let subject_ids = [];
    let subject_numbers = [];

    $('#editResultDetailsBody .subject_id').each(function () {
        subject_ids.push($(this).val());
    });

    $('#editResultDetailsBody .subject_number').each(function () {
        subject_numbers.push($(this).val());
    });

    if (!result_id || !exam_id) {
        alert('Please select a result to edit first.');
        return;
    }

    for (let i = 0; i < subject_numbers.length; i++) {
        if (subject_numbers[i] === '') {
            alert('Please enter numbers for all subjects.');
            return;
        }
    }

    $.ajax({
        url: '/update-result-entry/',
        method: 'POST',
        headers: {
            "X-CSRFToken": csrftoken
        },
        data: {
            'result_id': result_id,
            'exam_id': exam_id,
            'exam_date': exam_date,
            'remarks': remarks,
            'subject_ids': subject_ids,
            'subject_numbers': subject_numbers
        },
        traditional: true,
        success: function (response) {
            if (response.status === 'update') {
                alert('Result updated successfully!');
                searchResultView();
                clearResultView();
            } else {
                alert('Failed: ' + response.message);
            }
        },
        error: function (xhr) {
            console.log(xhr.responseText);
            alert('Update failed. Check console.');
        }
    });
});

// Delete Action
$(document).on('click', '.deleteBtn', function (e) {
    e.preventDefault();
    let result_id = $(this).data('id');
    let exam_id = $(this).data('exam-id');

    if (!confirm('Are you sure you want to delete this result?')) {
        return;
    }

    $.ajax({
        url: '/delete-result-entry/',
        method: 'POST',
        headers: {
            "X-CSRFToken": csrftoken
        },
        data: {
            'result_id': result_id,
            'exam_id': exam_id
        },
        success: function (response) {
            if (response.status === 'remove') {
                alert('Deleted successfully');
                searchResultView();
                clearResultView();
            } else {
                alert('Delete failed: ' + response.message);
            }
        },
        error: function (xhr) {
            console.log(xhr.responseText);
            alert('Delete failed. Check console.');
        }
    });
});