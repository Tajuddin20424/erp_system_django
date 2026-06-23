// --- STATE MANAGEMENT ---
let mode = "save";   // Global mode control

// --- SAVE / UPDATE CLICK HANDLER ---
$(document).on('click', '#saveBtn', function (e) {
    e.preventDefault();

    let name = $('#name').val().trim();
    let subType = $('#subType').val();
    let sub_id = $('#sub_id').val(); // ✅ HTML এর হিডেন ইনপুটের সাথে সিঙ্ক করা হয়েছে

    if (!name) {
        alert("Please enter subject name.");
        return;
    }
        
    if (mode === 'save') {
        $.ajax({
            url: '/save-subject/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'name': name,
                'type': subType
            },
            success: function (response) {
                alert("Saved successfully");
                loadSubject();
                // Clear Form
                $('#name').val('');
                $('#subType').val('Fixed');
                $('#sub_id').val('');
            },
            error: function() {
                alert("Error saving subject.");
            }
        });
    } else if (mode === 'update') {
        $.ajax({
            url: '/update-subject/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'name': name,
                'type': subType,
                'sub_id': sub_id
            },
            success: function (response) {
                alert("Updated successfully");
                loadSubject();
                
                // Clear Form & Reset State back to Save
                $('#name').val('');
                $('#subType').val('Fixed');
                $('#sub_id').val('');
                mode = "save";
                $('#saveBtn').text('💾 Save'); 
            },
            error: function() {
                alert("Error updating subject.");
            }
        });
    }
});

// --- EDIT BUTTON CLICK HANDLER ---
$(document).on('click', '.editBtn', function(e) {
    e.preventDefault();

    // Populate the form fields with data attributes
    $('#name').val($(this).data('name'));
    $('#subType').val($(this).data('type'));
    $('#sub_id').val($(this).data('id')); // ✅ সঠিক আইডি ইনজেক্ট হচ্ছে

    // Shift to update mode
    mode = 'update';
    $('#saveBtn').text('Update');
});

// --- DELETE BUTTON CLICK HANDLER ---
$(document).on('click', '.deleteBtn', function (e) {
    e.preventDefault();
    
    let sub_id = $(this).data('id');
    
    if (confirm("Are you sure you want to delete this subject?")) {
        $.ajax({
            url: '/delete-subject/',  
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'sub_id': sub_id
            },
            success: function (response) {
                alert("Deleted successfully");
                loadSubject(); 
                
                // If they are currently editing the item they just deleted, clear the form
                if ($('#sub_id').val() == sub_id) {
                    $('#name').val('');
                    $('#subType').val('Fixed');
                    $('#sub_id').val('');
                    mode = "save";
                    $('#saveBtn').text('💾 Save');
                }
            },
            error: function () {
                alert("Failed to delete subject...");
            }
        });
    }
});