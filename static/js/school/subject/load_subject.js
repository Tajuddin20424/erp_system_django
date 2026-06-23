function loadSubject() {
    $.ajax({
        url: '/load-subject/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let subject_list = response.subject_list;
            let tbody = '';

            $.each(subject_list, function (index, s) {
                tbody += `
                    <tr class="list-row"
                        data-id="${s.id}"
                        data-name="${s.name}"
                        data-type="${s.type}">

                        <td>${index + 1}</td>
                        <td>${s.id}</td>
                        <td>${s.name}</td>
                        <td>${s.type}</td>
                        <td>
                            <button class="btn btn-sm btn-warning editBtn" 
                                data-id="${s.id}"
                                data-name="${s.name}"
                                data-type="${s.type}">
                                Edit
                            </button>                        
                            <button class="btn btn-sm btn-danger deleteBtn" 
                                data-id="${s.id}">
                                Delete
                            </button>
                        </td>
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

$(document).ready(function () {
    loadSubject();
});