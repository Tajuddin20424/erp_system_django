function loadClassCombo() {
    alert("hello");
    $.ajax({
        url: '/get-class-combo/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            console.log(response);
            let class_list = response.class_list;

            let $select = $('#class_id');

            $select.empty();

            // let options = '<option value="">-- Select Class --</option>';

            $.each(class_list, function (index, c) {
                $select.append(
                    `<option value="${c.id}">${c.name}</option>`
                );
            });

        },
        error: function () {
            alert('Class combo loading failed');
        }
    });
}
// ─────────────────────────────────────────────
// 2. "Load both panels on class selection"
// ─────────────────────────────────────────────
function loadPanels() {

    // LEFT PANEL (ALL SUBJECTS)
    $.ajax({
        url: '/load-available-subjects/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {

            let html = '';

            $.each(response.available_subjects, function (index, s) {
                html += `
                    <div class="subject-item d-flex justify-content-between align-items-center p-2 border-bottom"
                        data-id="${s.id}"
                        data-name="${s.name}"
                        data-type="${s.type}">
                        <span>${s.name} <small class="text-muted">(${s.type})</small></span>
                        <button class="btn btn-sm btn-success addBtn">+ Add</button>
                    </div>
                `;
            });

            $('#leftPanel').html(html || '<p class="text-muted p-3">No subjects found.</p>');
        }
    });

    // RIGHT PANEL EMPTY INIT
    $('#rightPanel').html('<p class="text-muted p-3">No subjects selected yet.</p>');
}

// ─────────────────────────────────────────────
// 3. Combo change — panel reload
// ─────────────────────────────────────────────
// $(document).on('change', '#class_id', function () {
//     let class_id = $(this).val();
//     if (!class_id) {
//         $('#leftPanel').html('<p class="text-muted p-3">Please select a class.</p>');
//         $('#rightPanel').html('<p class="text-muted p-3">Please select a class.</p>');
//         return;
//     }
//     loadPanels(class_id);
// });


$(document).on('click', '.addBtn', function () {

    let item = $(this).closest('.subject-item');
    let id   = item.data('id');
    let name = item.data('name');
    let type = item.data('type');

    // remove left
    item.remove();

    // add right
    $('#rightPanel').find('p').remove();

    $('#rightPanel').append(`
        <div class="subject-item d-flex justify-content-between align-items-center p-2 border-bottom"
            data-id="${id}"
            data-name="${name}"
            data-type="${type}">
            <span>${name} <small class="text-muted">(${type})</small></span>
            <button class="btn btn-sm btn-danger removeBtn">Remove</button>
        </div>
    `);

    if ($('#leftPanel .subject-item').length === 0) {
        $('#leftPanel').html('<p class="text-muted p-3">No subjects found.</p>');
    }
});

$(document).on('click', '.removeBtn', function () {

    let item = $(this).closest('.subject-item');
    let id   = item.data('id');
    let name = item.data('name');
    let type = item.data('type');

    // remove right
    item.remove();

    // add back left
    $('#leftPanel').find('p').remove();

    $('#leftPanel').append(`
        <div class="subject-item d-flex justify-content-between align-items-center p-2 border-bottom"
            data-id="${id}"
            data-name="${name}"
            data-type="${type}">
            <span>${name} <small class="text-muted">(${type})</small></span>
            <button class="btn btn-sm btn-success addBtn">+ Add</button>
        </div>
    `);

    if ($('#rightPanel .subject-item').length === 0) {
        $('#rightPanel').html('<p class="text-muted p-3">No subjects selected yet.</p>');
    }
});

// ─────────────────────────────────────────────
// 6. Save button
// ─────────────────────────────────────────────

$(document).on('click', '#saveBtn', function () {
    let class_id = $('#class_id').val();

    if (!class_id) {
        alert('Please select a class first.');
        return;
    }

    // Get all subject IDs from the right side
    let subject_ids = [];
    $('#rightPanel .subject-item').each(function () {
        subject_ids.push($(this).data('id'));
    });

    if (!confirm('Do you want to Save?')) return;

    $.ajax({
        url: '/save-class-subject/',
        method: 'POST',
        headers: { "X-CSRFToken": csrftoken },
        traditional: true,   // ⭐ IMPORTANT
        data: {
            'class_id': class_id,
            'subject_ids[]': subject_ids
        },
        success: function (response) {
            alert('Saved successfully!');
        },
        error: function () {
            alert('Save failed!');
        }
    });
});


// ─────────────────────────────────────────────
// Page load
// ─────────────────────────────────────────────
$(document).ready(function () {
    loadClassCombo();
    loadPanels();
});