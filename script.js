// @ts-nocheck
// https://api.github.com/users/<your name>


const container = document.querySelector(".hero .container");
const reposList = document.querySelector(".repos-list");
const search = document.getElementById("search");
const searchBtn = document.querySelector(".search-btn");
const repoHeader = document.querySelector(".repo-header")
const $showError =   document.querySelector(".show-error"); 
searchBtn.addEventListener("click", () => {
  if (search.value) {
    GetUser();
  }
})

function GetUser() {
  const user = search.value;
  const url = `https://api.github.com/users/${user}`;
  
  GrabprofileData(url).then((data) => {
    if (!data) {
      container.innerHTML = "";
      reposList.innerHTML = "";
      repoHeader.classList.add("hidden");
      return;
    }
    GenrateProfileHtml(data);
  });
}

async function GrabprofileData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("User not found");
    const result = await response.json();
    GrabRepoData(result.repos_url).then((data) => {
      GenrateRepoHtml(data);
    });
    hideError();
    return result;
  } catch (error){
    showError();
    return null;
  }
}



async function GrabRepoData(url) {
  const response = await fetch(url);
  console.log(response);
  const result = await response.json();
  return result;
}




function GenrateProfileHtml(data) {

  if (!data) {
    container.innerHTML = " ";
    reposList.innerHTML = "";
    repoHeader.classList.add("hidden");
    return
  }
  let html = `<div class="hero-wrapper">
    <img src="${data.avatar_url}" width="130" height="130" class="hero-img">
    <div class="hero-content">
      <h1 class="name">${data.name || data.login}</h1>
      <p class="username">@${data.login}</p>
      <h4 class="passion">${data.bio || "No Bio Available"}</h4>
      <div class="user-desc">
        <p class="user-location-div">
          <ion-icon name="location-sharp"></ion-icon>
          <span class="user-location">${data.location || "Not specified"}</span>
        </p>
        <p class="user-joining-date-div">
          <ion-icon name="calendar-sharp"></ion-icon>
          <span class="user-joining-date">${formateDate(data.created_at) || "Not Found"}</span>
        </p>
      </div>
      <a href="${data.html_url}">
      <button class="view-profile-btn">View Profile</button>
      </a>
    </div>
    </div>
    <div class="hero-cards">
      <div class="card">
        <ion-icon name="people-sharp"></ion-icon>
        <span>${data.followers || "0"} followers</span>
      </div>
      <div class="card">
        <ion-icon name="people-sharp"></ion-icon>
        <span>${data.following || "0"} following</span>
      </div>
      <div class="card">
        <img src="./code-branch-solid-full.svg"  width="20" height="20">
        <span>${data.public_repos || "0"} repositories</span>
      </div>
    </div>
    <div class="hero-description">
      <div class="decsrpition">
        <ion-icon name="business-sharp"></ion-icon>
        <span>${data.company || "Not specified"} </span>
      </div>
      <div class="decsrpition">
        <ion-icon name="link-sharp"></ion-icon>
        <span>${data.blog || "Not specified"} </span>
      </div>
      <div class="decsrpition">
        <ion-icon name="logo-twitter"></ion-icon>
        <span>${data.twitter_username || "Not specified"} </span>
      </div>
    </div>`
  container.innerHTML = html;
}

function GenrateRepoHtml(data) {
  if (!data) return;
  repoHeader.classList.remove("hidden");
  data.forEach((repo) => {
    let html = ` <div class="repo">
        <p class="repo-heading">
          <img src="./code-branch-solid-full.svg" width="24" height="24">
          <span class="repo-title">${repo.name}</span>
        </p>
        <p class="repo-decs">
          ${repo.description || "No description available"}
        </p>
        <div class="repo-features">
          <p class="repo-language">
            <ion-icon name="ellipse-sharp"></ion-icon>
            <span class="language">${repo.language || "Unknown"}</span>
          </p>
          <p class="repo-stars">
            <ion-icon name="star-sharp"></ion-icon>
            <span class="stars">${repo.stargazers_count}</span>
          </p>
          <p class="repo-branches">
           <ion-icon name="git-branch-sharp"></ion-icon>
            <span class="branches">${formateDate(repo.updated_at)}</span>
          </p>
          <p class="repo-last-update">
           <ion-icon name="refresh-circle-sharp"></ion-icon>
            <span class="last-update">May 7,2025</span>
          </p>
        </div>
      </div>`;
    reposList.innerHTML += html;
  })

}

function formateDate(date) {
  const joindate = new Date(date);
  const formatterMonthYear = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit'
  });
  return formatterMonthYear.format(joindate)
}

function showError(){
 $showError.classList.add("active");
 console.log("Error");
 
}
function hideError(){
 $showError.classList.remove("active");
}