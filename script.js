import store from './profileStore.js';
import {addProfile, removeProfile, calculateAverageAge} from './profileActions.js';

const profileName = document.getElementById('profileName');
const profileAge = document.getElementById('profileAge');
const profileId = document.getElementById('profileId');
const addProfileBtn = document.getElementById('addProfileBtn');
const removeProfileId = document.getElementById('removeProfileId');
const removeProfileBtn = document.getElementById('removeProfileBtn');
const profileList = document.getElementById('profileList');
const averageAgeDisplay = document.getElementById('averageAgeDisplay');



addProfileBtn.addEventListener('click', () => {
  const name = profileName.value;
  const age = parseInt(profileAge.value);
  const id = parseInt(profileId.value);

  if (name && age && id) {
    store.dispatch(addProfile({ id, name, age }));
    profileName.value = '';
    profileAge.value = '';
    profileId.value = '';
  }

  store.dispatch(calculateAverageAge());
});

removeProfileBtn.addEventListener('click', () => {
  const id = parseInt(removeProfileId.value);
  if (id) {
    store.dispatch(removeProfile(id));
    removeProfileId.value = '';
    store.dispatch(calculateAverageAge());
  }
});

const renderProfiles = () => {
  const state = store.getState();
  profileList.innerHTML = '';
  state.profiles.forEach(profile => {
    const li = document.createElement('li');
    li.textContent = `ID: ${profile.id}, Name: ${profile.name}, Age: ${profile.age}`;
    profileList.appendChild(li);
  });
};

const renderAverageAge = () => {
  const state = store.getState();
  averageAgeDisplay.textContent = state.averageAge.toFixed(2);
};

store.subscribe(() => {
  renderProfiles();
  renderAverageAge();
}); 