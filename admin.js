if (
    localStorage.getItem(
      'adminLoggedIn'
    ) !== 'true'
  ) {
  
    window.location.href =
      'login.html';
  }
fetch('http://localhost:3000/member/get')
  .then(response => response.json())
  .then(data => {

    const table =
      document.getElementById('memberTable');

    data.forEach(member => {

      table.innerHTML += `
        <tr>
  <td>${member.name}</td>
  <td>${member.email}</td>
  <td>${member.phone}</td>
  <td>₹${member.amount}</td>

  <td>
    <button
      onclick="deleteMember(
        '${member._id}'
      )"
    >
      Delete
    </button>
  </td>
</tr>
`;
    });

  })
  .catch(error => {
    console.log(error);
  });

  function logout() {

    localStorage.removeItem(
      'adminLoggedIn'
    );
  
    localStorage.removeItem(
      'adminEmail'
    );
  
    window.location.href =
      'login.html';
  };
  async function deleteMember(id){

    const confirmDelete =
      confirm(
        'Are you sure?'
      );
  
    if(!confirmDelete){
      return;
    }
  
    try{
  
      const response =
        await fetch(
          `http://localhost:3000/member/delete/${id}`,
          {
            method:'DELETE'
          }
        );
  
      const data =
        await response.json();
  
      alert(data.message);
  
      location.reload();
  
    } catch(error){
  
      console.log(error);
    }
  }