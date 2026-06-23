function loadClass() {
    $.ajax({
        url: '/load-class/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let class_list = response.class_list;
            let option = '<option value="">Select Class</option>';
            $.each(class_list, function (index, a) {
                option += '<option value="' + a.id + '">' + a.name + '</option>';
            });
            $('#class_id').html(option);
        }
    });
}

function loadSection() {
    $.ajax({
        url: '/load-section/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let section_list = response.section_list;
            let html = '';
            $.each(section_list, function (index, a) {
                html += '<div class="form-check">';
                html += '  <input class="form-check-input sectionCheck" type="checkbox" value="' + a.id + '" id="section_' + a.id + '">';
                html += '  <label class="form-check-label" for="section_' + a.id + '">' + a.name + '</label>';
                html += '</div>';
            });
            $('#sectionList').html(html);
        }
    });
}

function loadClassSectionTag() {
    $.ajax({
        url: '/load-class-section-tag/',
        method: 'GET',
        dataType: 'json',
        cache: false, 
        success: function (response) {
            console.log("Fixed Debug:", response);
            
            let tag_list = response.data; 
            let tbody = '';

            if (tag_list && tag_list.length > 0) {
                for (let i = 0; i < tag_list.length; i++) {
                    let item = tag_list[i];
                    let sl = i + 1;
                    
                    // 🎯 সেকশন নাম বের করার জন্য মাল্টিপল-কী Fallback (১০০% সেফটি চেক)
                    let displayedSections = 'No Section';
                    if (item.section_names) {
                        displayedSections = item.section_names;
                    } else if (item.sections) {
                        displayedSections = item.sections;
                    } else if (item.section_name) {
                        displayedSections = item.section_name;
                    }
                    
                    tbody += '<tr class="list-row">';
                    tbody += '  <td>' + sl + '</td>';
                    tbody += '  <td>' + item.class_id + '</td>';
                    tbody += '  <td>' + item.class_name + '</td>';
                    tbody += '  <td><strong>' + displayedSections + '</strong></td>';
                    tbody += '  <td class="text-center">';
                    tbody += '    <button class="btn btn-sm btn-warning editBtn me-1" data-class-id="' + item.class_id + '">Edit</button>';
                    tbody += '    <button class="btn btn-sm btn-danger deleteBtn" data-class-id="' + item.class_id + '">Delete</button>';
                    tbody += '  </td>';
                    tbody += '</tr>';
                }
            } else {
                tbody = '<tr><td colspan="5" class="text-center text-muted py-3">No data found</td></tr>';
            }
            $('#classSectionTagTableBody').empty().html(tbody);
        },
        error: function(xhr) {
            console.log("AJAX Error:", xhr.responseText);
        }
    });
}

$(document).ready(function () {
    loadClass();
    loadSection();
    loadClassSectionTag();
});

let mode = "save";

$(document).on('click', '#saveBtn', function (e) {
    e.preventDefault();
    let class_id = $('#class_id').val();
    let section_ids = [];

    $('.sectionCheck:checked').each(function () {
        section_ids.push($(this).val());
    });

    if (!class_id) { alert("Please select class."); return; }
    if (section_ids.length === 0) { alert("Please select section."); return; }

    let url = (mode === 'save') ? '/save-class-section-tag/' : '/update-class-section-tag/';

    $.ajax({
        url: url,
        method: 'POST',
        headers: { "X-CSRFToken": csrftoken },
        data: {
            'class_id': class_id,
            'section_ids': section_ids
        },
        traditional: true,
        success: function (response) {
            alert(mode === 'save' ? "Saved successfully" : "Updated successfully");
            
            // ফর্ম ক্লিয়ার করা
            $('#tag_id').val('');
            $('#class_id').val('');
            $('.sectionCheck').prop('checked', false);
            mode = "save";
            $('#saveBtn').html('💾 Save');

            // ১০০ মিলি-сеকেন্ড ডিলে দিয়ে ইনস্ট্যান্ট রিয়েল-টাইম রিফ্রেশ
            setTimeout(function() {
                loadClassSectionTag();
            }, 100);
        },
        error: function(xhr) {
            alert("Error saving data!");
            console.log("Save Error:", xhr.responseText);
        }
    });
});

$(document).on('click', '.editBtn', function (e) {
    e.preventDefault();
    let class_id = $(this).data('class-id');
    $.ajax({
        url: '/fetch-class-section-tag-data/',
        method: 'GET',
        data: { 'class_id': class_id },
        dataType: 'json',
        success: function (response) {
            $('#tag_id').val(response.class_id);
            $('#class_id').val(response.class_id);
            $('.sectionCheck').prop('checked', false);
            $.each(response.section_ids, function (index, id) {
                $('#section_' + id).prop('checked', true);
            });
            mode = "update";
            $('#saveBtn').text('Update');
        }
    });
});

$(document).on('click', '.deleteBtn', function (e) {
    e.preventDefault();
    if (!confirm("Are you sure?")) return;
    let class_id = $(this).data('class-id');
    $.ajax({
        url: '/remove-class-section-tag/',
        method: 'POST',
        headers: { "X-CSRFToken": csrftoken },
        data: { 'class_id': class_id },
        success: function (response) {
            if (response.status === 'remove') {
                alert("Deleted successfully");
                
                $('#class_id').val('');
                $('.sectionCheck').prop('checked', false);
                mode = "save";
                $('#saveBtn').html('💾 Save');
                
                setTimeout(function() {
                    loadClassSectionTag();
                }, 100);
            }
        }
    });
});