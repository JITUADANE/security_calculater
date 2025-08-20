document.getElementById('propertyForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const size = document.getElementById('size').value;
    const type = document.getElementById('type').value;
    const rentPrice = document.getElementById('rentPrice').value;
    const address = document.getElementById('address').value;
    const bedrooms = document.getElementById('bedrooms').value;
    const availability = document.getElementById('availability').value;
    const propertyImages = document.getElementById('propertyImages').files;

    // Here you can add your logic to handle the form submission
    // For example, sending the data to a server or storing it locally
    console.log({
        size,
        type,
        rentPrice,
        address,
        bedrooms,
        availability,
        propertyImages
    });

    alert('Property added successfully!');
});