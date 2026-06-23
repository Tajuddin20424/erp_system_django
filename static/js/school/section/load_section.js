

// State Controller
let mode = "save";   // Global Variable

// Save & Update Handler
$(document).on('click', '#saveBtn', function (e) {
    e.preventDefault();

    let name = $('#name').val().trim();
    let sec_id = $('#sec_id').val(); // ✅ সাবজেক্টের বদলে সেকশনের সঠিক আইডি ধরা হয়েছে

    if (!name) {
        alert("Please enter section name.");
        return;
    }
            
    if (mode === 'save') {
        $.ajax({
            url: '/save-section/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'name': name
            },
            success: function (response) {
                alert("Saved successfully");
                loadSection();
                $('#name').val('');
                $('#sec_id').val('');
            },
            error: function() {
                alert("Error saving section.");
            }
        });
    } else if (mode === 'update') {
        $.ajax({
            url: '/update-section/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'name': name,
                'sec_id': sec_id  // ✅ সঠিক কি (key) পাঠানো হচ্ছে যা views.py এ ম্যাচ করবে
            },
            success: function (response) {
                alert("Updated successfully");
                loadSection();
                $('#name').val('');
                $('#sec_id').val('');
                mode = "save";
                $('#saveBtn').text('💾 Save');
            },
            error: function() {
                alert("Error updating section.");
            }
        });
    }
});

// Edit Button Handler
$(document).on('click', '.editBtn', function(e) {
    e.preventDefault();

    $('#name').val($(this).data('name'));
    $('#sec_id').val($(this).data('id')); // ✅ সঠিক সেকশন আইডিতে ডেটা পুশ হচ্ছে

    mode = 'update';
    $('#saveBtn').text('Update');
});

// ✅ নতুন ডিলিট হ্যান্ডলার যুক্ত করা হয়েছে যা আগে ছিল না
$(document).on('click', '.deleteBtn', function (e) {
    e.preventDefault();
    
    let sec_id = $(this).data('id');
    
    if (confirm("Are you sure you want to delete this section?")) {
        $.ajax({
            url: '/delete-section/',
            method: 'POST',
            headers: { "X-CSRFToken": csrftoken },
            data: {
                'sec_id': sec_id
            },
            success: function (response) {
                alert("Deleted successfully");
                loadSection();
                
                // এডিটিং এর সময় ডিলিট চাপলে ফর্ম ক্লিয়ার হবে
                if ($('#sec_id').val() == sec_id) {
                    $('#name').val('');
                    $('#sec_id').val('');
                    mode = "save";
                    $('#saveBtn').text('💾 Save');
                }
            },
            error: function () {
                alert("Failed to delete section...");
            }
        });
    }
});