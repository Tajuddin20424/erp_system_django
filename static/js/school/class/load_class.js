

// State Controller
let mode = "save";   // Global variable

// Save and Update Click Event
$(document).on('click', '#saveBtn', function (e) {
    e.preventDefault();

    let name = $('#name').val().trim();
    let class_id = $('#class_id').val();

    if (!name) {
        alert("Please enter class name.");
        return;
    }
            
    if (mode === 'save') {
        $.ajax({
            url: '/save-class/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'name': name
            },
            success: function (response) {
                alert("Saved successfully");
                loadClass();
                $('#name').val('');
                $('#class_id').val('');
            },
            error: function() {
                alert("Error saving class.");
            }
        });
    } else if (mode === 'update') {
        $.ajax({
            url: '/update-class/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'name': name,
                'class_id': class_id  // ✅ sub_id পরিবর্তন করে class_id ঠিক করা হয়েছে
            },
            success: function (response) {
                alert("Updated successfully");
                loadClass();
                $('#name').val('');
                $('#class_id').val('');
                mode = "save";
                $('#saveBtn').text('💾 Save');
            },
            error: function() {
                alert("Error updating class.");
            }
        });
    }
});

// Edit Button Handler
$(document).on('click', '.editBtn', function(e) {
    e.preventDefault();

    $('#name').val($(this).data('name'));
    $('#class_id').val($(this).data('id'));

    mode = 'update';
    $('#saveBtn').text('Update');
});

// Delete Button Handler
$(document).on('click', '.deleteBtn', function (e) {
    e.preventDefault();
    
    let class_id = $(this).data('id');
    
    if (confirm("Are you sure you want to delete this class?")) {
        $.ajax({
            url: '/delete-class/',  // ✅ নিশ্চিত করুন আপনার views.py-তে delete_class তৈরি করা আছে
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'class_id': class_id
            },
            success: function (response) {
                alert("Deleted successfully");
                loadClass();
                
                // এডিটিং মোডে থাকা অবস্থায় ডিলিট করলে ফর্ম রিসেট হবে
                if ($('#class_id').val() == class_id) {
                    $('#name').val('');
                    $('#class_id').val('');
                    mode = "save";
                    $('#saveBtn').text('💾 Save');
                }
            },
            error: function () {
                alert("Failed to delete class...");
            }
        });
    }
});