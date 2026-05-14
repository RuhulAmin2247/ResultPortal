let students = [];
let studentsLoaded = false;

fetch('students.json')
  .then(response => {
    if (!response.ok) throw new Error('Network response was not ok');
    return response.json();
  })
  .then(data => {
    students = data;
    studentsLoaded = true;
  })
  .catch(err => {
    console.error('Failed to load students.json', err);
  });


function searchResult() {
    const rollInput = document.getElementById('rollInput').value.trim();
    const resultDisplay = document.getElementById('resultDisplay');
    const errorMsg = document.getElementById('errorMsg');

  if (!studentsLoaded) {
    resultDisplay.style.display = 'none';
    errorMsg.style.display = 'block';
    errorMsg.textContent = 'ডেটা লোড হচ্ছে — কিছু সেকেন্ড অপেক্ষা করুন বা পেজ রিলোড করুন।';
    return;
  }

    // সার্চ লজিক
    const student = students.find(s => s["Roll No."] === rollInput);

    if (student) {
        errorMsg.style.display = 'none';
        resultDisplay.style.display = 'block';
        
        resultDisplay.innerHTML = `
            <h3>ফলাফল:</h3>
            <p><strong>নাম:</strong> ${student["Name of Candidates"]}</p>
            <p><strong>রোল:</strong> ${student["Roll No."]}</p>
            <p><strong>YGPA:</strong> ${student["YGPA"]}</p>
            <p><strong>মেরিট পজিশন:</strong> ${student["Merit"] || 'N/A'}</p>
            <p><strong>ফেইল সাবজেক্ট:</strong> ${student["F Grade"] || 'None'}</p>
        `;
    } else {
        resultDisplay.style.display = 'none';
        errorMsg.style.display = 'block';
    }
}