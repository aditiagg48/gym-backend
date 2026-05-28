async function login() {

    const email =
      document.getElementById(
        'email'
      ).value;
  
    const password =
      document.getElementById(
        'password'
      ).value;
  
    try {
  
      const response =
        await fetch(
          'http://localhost:3000/member/admin/login',
          {
            method: 'POST',
  
            headers: {
              'Content-Type':
              'application/json'
            },
  
            body: JSON.stringify({
              email,
              password
            })
          }
        );
  
      const data =
        await response.json();
  
      if (
        data.message ===
        'Login successful'
      ) {
  
        localStorage.setItem(
          'adminLoggedIn',
          'true'
        );

        localStorage.setItem(
            'adminEmail',
            email
          );
        
  
        window.location.href =
          'admin.html';
  
      } else {
  
        alert(data.message);
      }
  
    } catch(error) {
  
      console.log(error);
    }
  }