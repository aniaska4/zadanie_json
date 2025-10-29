// Wczytaj dane z pliku JSON.

// Wyświetl je w HTML w przygotowanej strukturze.

// Zmodyfikuj dane: dodaj do każdego użytkownika pole fullName, które będzie połączeniem firstName i lastName.

// Wyświetl fullName, wiek i listę zainteresowań w HTML.

// Wczytaj dane JSON i wyświetl w HTML

function createNewUser(user) {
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

  return userCard;
}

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
      const newUser = createNewUser(user);     

      userList.appendChild(newUser);
    })
  })

  document.getElementById('user-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Pobierz dane z formularza

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const age = document.getElementById('age').value.trim();
    const interests = document.getElementById('interests').value.trim();
    
    const newUser = {
      firstName,
      lastName,
      age, 
      interests: interests.split(','),
      fullName: `${firstName} ${lastName}`
    }

    const userList = document.querySelector('#user-list');
    const card = createNewUser(newUser);

    userList.appendChild(card);
  })