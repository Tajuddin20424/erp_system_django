function loadSection() {
    $.ajax({
        url: '/load-section/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let section_list = response.section_list;
            let tbody = '';

            $.each(section_list, function (index, s) {
                tbody += `
                    <tr class="list-row"
                        data-id="${s.id}"
                        data-name="${s.name}">

                        <td>${index + 1}</td>
                        <td>${s.id}</td>
                        <td>${s.name}</td>
                        <td>
                            <button class="btn btn-sm btn-warning editBtn" 
                                data-id="${s.id}"
                                data-name="${s.name}">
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

            $('#sectionTableBody').html(tbody);
        },
        error: function () {
            alert('Failed to load section list...');
        }
    });
}

$(document).ready(function () {
    loadSection();
});