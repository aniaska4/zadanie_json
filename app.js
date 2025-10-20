// Wczytaj dane z pliku JSON.

// Wyświetl je w HTML w przygotowanej strukturze.

// Zmodyfikuj dane: dodaj do każdego użytkownika pole fullName, które będzie połączeniem firstName i lastName.

// Wyświetl fullName, wiek i listę zainteresowań w HTML.

// Wczytaj dane JSON i wyświetl w HTML

fetch('data.json')
  .then(response => response.json())
  .then(data => {
    const users = data.users.map(user => {
      return {
        age:  user.age, 
        interests: user.interests,
        fullName: `${user.firstName} ${user.lastName}`
      }
    })
    
    const userList = document.querySelector('#user-list');

    users.forEach(user => {
      const userCard = document.createElement('div');

      userCard.classList.add('user-card');

      userCard.innerHTML = `
        <h2> ${user.fullName} </h2>
        <p> ${user.age} </p>
        <p> Zainteresowania: </p>
        <ul>
          ${user.interests.map(interest =>  `<li>${interest}</li>`)}
        </ul>   
      `;

      userList.appendChild(userCard);
    })

  })

  // <div class="card-name">
  // <h2></h2>
  // <p></p>
  // <p></p>