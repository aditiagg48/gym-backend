async function changePassword() {

    const oldPassword =
      document.getElementById(
        'oldPassword'
      ).value;
  
    const newPassword =
      document.getElementById(
        'newPassword'
      ).value;
  
    const confirmPassword =
      document.getElementById(
        'confirmPassword'
      ).value;
  
    if (
      newPassword !==
      confirmPassword
    ) {
      alert(
        'Passwords do not match'
      );
      return;
    }
  
    const email =
      localStorage.getItem(
        'adminEmail'
      );
  
    try {
  
      const response =
        await fetch(
          'http://localhost:3000/member/admin/change-password',
          {
            method: 'POST',
  
            headers: {
              'Content-Type':
              'application/json'
            },
  
            body: JSON.stringify({
              email,
              oldPassword,
              newPassword
            })
          }
        );
  
      const data =
        await response.json();
  
      alert(data.message);
  
    } catch(error) {
  
      console.log(error);
    }
  }