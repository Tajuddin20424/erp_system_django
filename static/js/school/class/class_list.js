function loadClass() {
    $.ajax({
        url: '/load-class/',
        method: 'GET',
        dataType: 'json',
        success: function (response) {
            let class_list = response.class_list;
            let tbody = '';

            $.each(class_list, function (index, c) {
                tbody += `
                    <tr class="list-row"
                        data-id="${c.id}"
                        data-name="${c.name}">

                        <td>${index + 1}</td>
                        <td>${c.id}</td>
                        <td>${c.name}</td>
                        <td>
                            <button class="btn btn-sm btn-warning editBtn" 
                                data-id="${c.id}"
                                data-name="${c.name}">
                                Edit
                            </button>                        
                            <button class="btn btn-sm btn-danger deleteBtn" 
                                data-id="${c.id}">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });

            $('#classTableBody').html(tbody);
        },
        error: function () {
            alert('Failed to load class list...');
        }
    });
}

$(document).ready(function () {
    loadClass();
});