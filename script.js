function getdeta() {
  let name = document.getElementById("name-input").value;
  let age = document.getElementById("age-input").value;
  let roll = document.getElementById("roll-input").value;
  let className = document.getElementById("class-input").value;

  let output = `
    <table border="1" cellpadding="10" cellspacing="0">
      <tr>
        <th>Name</th>
        <th>Age</th>
        <th>Roll</th>
        <th>Class</th>
      </tr>
      <tr>
        <td>${name}</td>
        <td>${age}</td>
        <td>${roll}</td>
        <td>${className}</td>
      </tr>
    </table>
  `;

  document.getElementById("inputdeta").innerHTML = output;
}
