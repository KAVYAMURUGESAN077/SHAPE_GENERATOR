let currentNumber = 1; 

document.getElementById('generateBtn').addEventListener('click', function () {
    const shapeType = document.querySelector('input[name="shape"]:checked').value;
    const count = parseInt(document.getElementById('shapeCount').value);
    const container = document.getElementById('shapesContainer');

    if (isNaN(count) || count <= 0) {
        alert("Please enter a valid number!");
        return;
    }

    for (let i = 0; i < count; i++) {
        const shape = document.createElement('div');
        shape.classList.add('shape', shapeType);
        shape.textContent = currentNumber;
        container.appendChild(shape);
        currentNumber++;
    }
});

